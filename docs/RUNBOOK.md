# Operations runbook

What to do when the live site misbehaves. Security incidents (malware,
phishing, data leak, unauthorized access…) follow the six playbooks of the
private incident dashboard (`/admin/incidents`, `lib/incidentPlaybooks.ts`);
this page covers the **operational** side: the site, its checks and its
deployments.

Production: Vercel project `aicha-imene-dahoumane-portfolio`, region `fra1`,
deployed from `main`.

## Signals

| Signal | Where | Frequency |
|---|---|---|
| Health checks (`runHealthChecks()`) | `/api/cron/ping` → `ALERT_WEBHOOK_URL` when the overall status is not `operational` | Daily, 08:00 UTC (`vercel.json`) |
| Public status page | `/en/status` (warns when the last check is older than 48 h) | On each visit |
| Raw health JSON | `GET /api/health` (`lastStoredCheckAt`) | On request |
| Drift check | GitHub Actions `Drift Check`: fails when production ≠ `main` HEAD, warns when monitoring data is older than 48 h | Daily, 06:00 UTC |
| Server errors | `instrumentation.ts` → `ALERT_WEBHOOK_URL` (rate limited, no request data) | On error |
| CSP violations | `/api/csp-report` (logs) | On violation |
| Content safety | GitHub Actions `Content publish safety` (`npm run content:safety`), plus `__tests__/content-checks.test.ts` in CI | Daily, 05:00 UTC, and every PR |

## 1. The site is down or returns 5xx

1. Confirm from outside: `curl -sI https://aicha-imene-dahoumane-portfolio.vercel.app/en`.
2. Vercel dashboard → Deployments: is the current production deployment
   `READY`? Read its runtime logs and errors.
3. If the outage started with the last deployment: **Instant Rollback** to the
   previous production deployment (Vercel dashboard → Deployments → ⋯ →
   Rollback). Rolling back first, fixing second keeps the downtime short.
4. Fix on a branch, open a PR (CI must pass), merge: the fix redeploys
   production and the next Drift Check confirms prod = `main`.
5. Record the incident in `/admin/incidents` (timeline, cause, fix).

## 2. A health check is `degraded` or `outage`

The alert lists the failing services.

| Service | Likely cause | Action |
|---|---|---|
| Cache (Upstash Redis) | Upstash incident, rotated or missing credentials | Check the Upstash status page; check `UPSTASH_REDIS_REST_URL` / `_TOKEN` in Vercel. Write routes (contact) refuse requests while Redis is down: this is intended. |
| Contact form | Formhook unreachable (5xx, timeout) or `FORMHOOK_ENDPOINT` missing in production | Check Formhook and `FORMHOOK_ENDPOINT` / `FORMHOOK_AUTH_TOKEN` in Vercel; the contact e-mail stays available on the site. |
| Content integrity | A featured project lost its case study, or a locale is missing | Run `npm run content:safety` and `npm test` locally; fix `content/`. |
| Security cluster integrity | No published project keeps `isSecurity` | Restore the flag in `content/projects.ts`. |

## 3. Monitoring data is stale (> 48 h)

The status page shows a warning and the Drift Check raises a warning.

1. Vercel dashboard → Cron Jobs: did `/api/cron/ping` run? Read its logs.
2. `401` in the logs: `CRON_SECRET` is missing or was rotated; `503`: the
   secret is not configured at all.
3. A failed Redis write is a real failure of the job: see the Redis row above.
4. After the fix, trigger the cron once from the dashboard and check
   `lastStoredCheckAt` on `/api/health`.

## 4. Drift detected (production ≠ `main`)

1. Compare the two SHAs printed by the workflow.
2. A production build failed after the last merge → read the build logs, fix,
   merge again.
3. Production was promoted or rolled back by hand → if it was on purpose,
   note it in the incident; otherwise redeploy `main`.

## 5. Spike of CSP reports

1. Read the reports (blocked URI, directive).
2. A third-party script injected by an extension is noise; a blocked first-party
   script after a deployment is a bug in `proxy.ts` (nonce) or `next.config.mjs`.
3. Never fix a CSP report by loosening `script-src`: fix the code that needs it.

## 6. A secret may have leaked

1. Rotate it first (Vercel environment variables, then redeploy), investigate
   second.
2. Follow the "data leak" playbook in `/admin/incidents`.
3. gitleaks runs in CI and as a pre-commit hook; if a secret reached the
   repository, rotating is mandatory: rewriting history alone is not enough.

## After every incident

- Close the incident in `/admin/incidents` with its cause and fix.
- If a check missed the problem, add one (health check, test or CI step).
