# Security Policy

## Contact for Responsible Disclosure

If you discover a security vulnerability in this portfolio, please report it responsibly:

**Email** : ai.dahoumane@proton.me

Please **do not** open a public GitHub issue for security vulnerabilities.

---

## Supported Versions

This portfolio is a single-version application. Security fixes are applied to the current production deployment only.

| Version | Supported |
|---------|-----------|
| Latest (main) | ✅ |
| Older commits | ❌ |

---

## Security Measures in Place

### HTTP Headers

The following security headers are set on all responses — static headers via `next.config.mjs`, the per-request CSP via `proxy.ts`:

| Header | Value | Purpose |
|--------|-------|---------|
| `X-Frame-Options` | `DENY` | Prevents clickjacking — blocks all iframe embedding |
| `X-Content-Type-Options` | `nosniff` | Prevents MIME type sniffing attacks |
| `Referrer-Policy` | `strict-origin-when-cross-origin` | Limits referrer leakage to same-origin only |
| `Permissions-Policy` | `accelerometer=(), camera=(), clipboard-read=(), display-capture=(), encrypted-media=(), fullscreen=(self), geolocation=(), gyroscope=(), magnetometer=(), microphone=(), midi=(), payment=(), serial=(), usb=(), xr-spatial-tracking=()` | Disables unused sensitive browser APIs (including modern APIs exploitable via third-party scripts) |
| `Content-Security-Policy` | (see below) | Allowlists trusted sources for scripts, styles, frames, and API calls |
| `Strict-Transport-Security` | `max-age=63072000; includeSubDomains; preload` | Enforces HTTPS for 2 years (HSTS preload) |
| `Cross-Origin-Opener-Policy` | `same-origin` | Prevents cross-origin window access (Spectre, `window.opener` hijack) |
| `Cross-Origin-Resource-Policy` | `same-origin` | Prevents other origins from embedding site resources |
| `X-Powered-By` | *(suppressed)* | Framework fingerprinting disabled via `poweredByHeader: false` |
| `Report-To` | `{"group":"csp-endpoint","max_age":86400,...}` | Reporting API v0 — routes CSP violations to `/api/csp-report` (Chrome, Edge) |
| `Reporting-Endpoints` | `csp-endpoint="/api/csp-report"` | Reporting API v1 — modern Chrome 96+ endpoint declaration |

#### Content Security Policy (CSP)

Production policy, as built by `buildCSP()` in `proxy.ts`:

```
default-src 'self'
script-src 'self' 'nonce-{per-request}' 'strict-dynamic'
style-src 'self' 'unsafe-inline'
img-src 'self' data:
font-src 'self'
frame-src 'none'
connect-src 'self'
object-src 'none'
base-uri 'self'
form-action 'self'
worker-src 'self'
frame-ancestors 'none'
report-uri /api/csp-report
report-to csp-endpoint
```

Upstash Redis and Formhook are called server-side only, so neither appears in `connect-src`. No third-party script, stylesheet or frame is allowed: booking a call is a plain link to a Proton Calendar booking page, opened in a new tab. A second, report-only policy (`require-trusted-types-for 'script'`) reports Trusted Types violations to `/api/csp-report?ro=1` without blocking. Logged CSP reports have their URL query strings and fragments stripped, so tokens carried in URLs never reach the logs. Both report formats are parsed: CSP Level 2 (`{"csp-report": …}`, Firefox and Safari) and the Reporting API (`[{"type": "csp-violation", "body": …}]`, Chrome and Edge), see `lib/security/cspReport.ts`. Critical-violation alerts only carry normalised values (directive name, blocked origin or keyword, page path — never raw report text), disable webhook mentions, only fire for this site's pages, are de-duplicated per (directive, blocked origin) fingerprint with a global cap, and reports over 16 KB are ignored.

**Nonce-based CSP** — `'unsafe-inline'` has been removed from `script-src`. A cryptographically unique nonce (`btoa(crypto.randomUUID())`) is generated per request in `proxy.ts` using the Web Crypto API. The nonce is:
- Injected into the `Content-Security-Policy` response header as `'nonce-{value}'`
- Forwarded to Server Components via the `x-nonce` request header
- Applied to Next.js hydration scripts; scripts they load afterwards are trusted through `'strict-dynamic'`
- No analytics or tracking script is loaded

Any inline script without a matching nonce is blocked by the browser. `'unsafe-eval'` is retained in development only (webpack HMR).

#### Known limitation: `'unsafe-inline'` in `style-src`

`'unsafe-inline'` remains in `style-src`, and is the weakest point of the policy. It is kept on purpose:

- **Why it is needed** — React `style={{…}}` attributes (about twenty components: positioned menus, progress bars, gradients) and Framer Motion animations set inline `style` attributes. A nonce only covers `<style>` elements, never `style` attributes; allowing those without `'unsafe-inline'` would require `'unsafe-hashes'` and one hash per value, which dynamic values (positions, progress) make impossible.
- **Residual risk** — Injected CSS cannot run JavaScript, but it can still restyle the page (UI redress) or leak data through attribute selectors that load images. Both require an attacker to inject markup first.
- **What contains it** — No user-supplied HTML is ever rendered: content is authored in the repository (MDX, TypeScript), form inputs are sent by e-mail and never displayed, and `dangerouslySetInnerHTML` is used only for JSON-LD built with `JSON.stringify`. `img-src 'self' data:` and `connect-src 'self'` block the image or request to a third-party origin that CSS exfiltration needs.

Removing it is not planned unless the site starts rendering third-party or user-supplied content.

#### Trade-off: every page is rendered per request

The nonce must change on every response, so pages cannot be served from a static or CDN cache: HTML responses are `Cache-Control: private, no-store` and every page is server-rendered on demand (`ƒ` in the build output). This is a deliberate choice documented in `app/[locale]/layout.tsx`. Its cost is measured and acceptable at the current traffic (about 220 KB of compressed JavaScript per page, local LCP under 0.5 s; static assets under `/_next/static` stay immutable and cached). If traffic grows, the alternative to evaluate is a hash-based CSP for pages without dynamic inline scripts, which would allow static rendering for those pages.

---

### Rate Limiting

All write and sensitive endpoints are rate-limited via **Upstash Redis** (sliding window algorithm):

| Endpoint | Limit | Window | Purpose |
|----------|-------|--------|---------|
| `POST /api/contact` | 5 requests | 10 minutes / IP | Anti-spam, anti-flood |
| `POST /api/testimonial-submit` | 3 requests | 24 hours / IP | Anti-spam |
| `POST /api/cache/invalidate` | 10 requests | 60 seconds / IP | DoS protection on cache invalidation |
| `POST /api/revalidate` | 10 requests | 60 seconds / IP | Protects ISR invalidation against REVALIDATE_SECRET brute-force |
| `GET /api/health` | 30 requests | 60 seconds / IP | Prevents infrastructure probing in a loop |
| `POST /api/csp-report` | 20 requests | 60 seconds / IP | Prevents flood of CSP violation reports (replaces in-memory counter, cold-start safe) |
| `POST /api/admin/testimonial-invite` | 5 failed attempts | 15 minutes / IP | Bearer `TESTIMONIAL_INVITE_ADMIN_TOKEN` (dedicated, 32+ chars, never `ADMIN_PASSWORD`); failures share the `/admin` counter; fail closed if Redis is down |
| `POST /api/errors` | 10 requests | 60 seconds / IP | Client error reporting — absorbs crash-loop bursts, protected against flood |
| `GET /api/blog/latest` | 30 requests | 60 seconds / IP | Public read route |
| `GET /api/search` | 30 searches | 60 seconds / IP | Public full-text search; empty or 1-character queries are not counted; 429 responses are `no-store`; fails **open** without Upstash (read-only route) |
| `GET /admin/*` and admin server actions | 5 failed attempts | 15 minutes / IP | **Brute-force protection** on HTTP Basic Auth — only failed authentications consume the quota; once it is exhausted, requests are refused before the credentials are checked. The same counter (`lib/security/adminLockout.ts`) runs in `requireAdminAuth()`, because a server action can be POSTed to any path with a `Next-Action` header, outside the `/admin` proxy. A Redis error or timeout counts as a refusal |

IP extraction prioritises `x-real-ip` (injected by Vercel, not attacker-controlled) with `x-forwarded-for` as fallback.

Request bodies of the public JSON routes are size-capped before any parsing or validation (`lib/security/readJsonBody.ts`): 32 KB for `/api/contact` and `/api/testimonial-submit`, 16 KB for `/api/errors`, `413` beyond. Both the declared `Content-Length` and the bytes actually read are checked, so a chunked or mislabelled body cannot make the function buffer more.

**No IP in clear in Redis**: every limiter key is replaced by a truncated HMAC-SHA-256 keyed with `IP_HASH_SALT` before it reaches Upstash (`pseudonymizeKey()` in `lib/ratelimit.ts`). Without the salt (local development, CI) keys stay readable.

**Behaviour when Redis is degraded** (current state, documented as is):

| Situation | Effect |
|-----------|--------|
| Upstash variables missing in production | Fail-closed on write routes (contact, testimonials, revalidation, cache invalidation, `/admin`); read-only and telemetry routes (search, latest posts, health, CSP reports, error reports) stay open |
| Upstash variables missing in development / CI | Permissive — `success: true` |
| Redis throws (quota, network, token) in production | Same rule through `safeLimit()`: write routes refuse the request (fail-closed), read-only and telemetry routes opt in with `failOpen: true`; `/admin` is always fail-closed (`lib/security/adminLockout.ts`), including when Upstash answers after its 500 ms timeout (`reason: "timeout"`, which the library reports as a success) |
| Redis slower than 500 ms (Upstash `timeout`) | The request is allowed: a slow Redis is not treated as an error |

Write routes fail closed so that an Upstash outage never silently disables flood protection; read-only routes stay open because blocking them would hide the outage without protecting anything. The 500 ms timeout is the remaining fail-open case.

---

### Admin Dashboard (`/admin`)

- Protected by HTTP Basic Auth (credentials from `ADMIN_USERNAME` / `ADMIN_PASSWORD` environment variables, compared in constant time)
- `ADMIN_PASSWORD` is validated at 16 characters minimum by `lib/env.ts` (production start-up fails below that: `validateEnv()` runs from `instrumentation.ts` when `VERCEL_ENV=production`); 24 or more random characters are recommended (see the rotation table below)
- Rate-limited: **5 failed attempts per 15 minutes per IP** (`proxy.ts`; IPv6 clients are counted per /64 network, see `lib/security/ipBucket.ts`). Only requests that carry credentials and fail consume the quota — not authenticated requests, nor the browser's first 401 challenge; an exhausted quota is refused before the credentials are checked
- Credentials are decoded as UTF-8 (`lib/security/basicAuth.ts`), as announced by the `charset="UTF-8"` challenge
- Always routed through the middleware: the matcher lists `/admin/:path*` explicitly, and only real static file extensions (not any path containing a dot) are excluded elsewhere
- Never cached by the service worker (`/admin` is network-only in `public/sw-template.js`), so admin pages and invitation links are not stored in the browser cache
- Returns `503` if credentials are not configured
- Metadata set to `robots: { index: false, follow: false }` — not indexed by search engines
- Not linked from public navigation

---

### Contact Form

- Rate-limited via Upstash Redis (5 req / 10 min / IP) — Redis holds only a per-IP counter, never message content
- **Honeypot field** (`company`) filters automated bots — silent 200 response on detection
- Origin validation (production only): the `Origin` header must match either the configured site origin (`NEXT_PUBLIC_SITE_URL` / `SITE_URL`) **or** be same-origin with the host actually serving the route (`x-forwarded-host`), so real submissions from any of the deployment's hostnames pass; Origin-less or cross-site requests are rejected. See `isAllowedOrigin()` in `lib/contactValidation.ts`.
- Input validation server-side: name (2–80 chars), email (regex + 254 char cap), message (10–2000 chars), topic enum, max 3 URLs
- **No server-side persistence**: the submission is forwarded to Formhook (email delivery, EU-hosted) and nothing is stored at rest — no database write, no IP or User-Agent kept with the message. On success only the topic and locale are logged (no PII).

---

### Data storage

The site has **no database**. Content (projects, blog, about page, certifications) lives in the repository and is served from `content/`. Upstash Redis, reached server-side only, holds:

| Data | Key | Retention |
|------|-----|-----------|
| Uptime history (one batch per daily cron run, no personal data) | `portfolio:uptime:history` | 30 days, key expires after 35 days without writes |
| Incident dashboard (`/admin/incidents`, demo, no visitor data) | `portfolio:incidents`, `portfolio:incident:<uuid>` | Until deleted |
| Used testimonial invitations (signature of the link, no personal data) | `portfolio:testimonial:used:*` | Until the invitation expires |
| Rate-limit counters (pseudonymised with `IP_HASH_SALT`, IPv6 per /64) | `portfolio:rl:*` | Sliding window |
| Content cache (projects, About page), prefixed by environment and commit so a preview never feeds production; "not found" results are never stored | `content:<env>:<sha>:*` | 5–10 minutes |
| Uptime views cache (`/status`, `/api/health`) | `portfolio:uptime:*` (except history) | 1–5 minutes |

Contact messages and testimonials are forwarded by e-mail (Formhook) and never stored. Supabase was retired in October 2026: the former project and its tables are no longer used by the site; its SQL history and scripts are archived in `docs/archive/supabase/` and `scripts/archive/db/`, and the Supabase client is no longer installed.

#### Former Supabase tables (Row Level Security, kept for reference)

| Table | Policy | Notes |
|-------|--------|-------|
| `projects` | `anon` SELECT where `status = 'published'` | Former copy of `content/`, no longer read by the app |
| `project_assets` | `anon` SELECT only if the parent project is `published` | Assets of unpublished projects are protected |
| `uptime_pings` | Explicit deny (`false`) for `anon` and `authenticated` | No longer written: `/api/cron/ping` and `/status` use the Redis history |
| `incidents` | Explicit deny for `anon` and `authenticated` | No longer used: the incident dashboard is stored in Redis (`lib/incidents.ts`) |
| `incident_checklist_items` | Explicit deny for `anon` and `authenticated` | No longer used (see above) |
| `admins` | SELECT of one's own row (`auth.uid() = user_id`) | Legacy, used by `is_admin()`; no Supabase Auth login on the site |
| `testimonial_submissions` | `anon` INSERT denied, no other policy | **No longer written** — testimonials are e-mailed through Formhook; the table is empty and kept pending removal |

No table has an `anon` INSERT, UPDATE or DELETE policy; migration `20261030170000_reassert_no_anon_policies.sql` drops the legacy ones if they reappear. The `messages`, `testimonials`, `about_pages`, `goals_2026` and `certifications` tables mentioned in older migrations no longer exist in production.

The site no longer contains any Supabase client: the `service_role` key (which bypasses RLS) must not be configured on Vercel. If Supabase comes back, that key stays **strictly server-side** — never in any `NEXT_PUBLIC_*` variable — behind a module marked `import 'server-only'`.

---

### API Routes — Authentication & Access Control

| Route | Protection mechanism |
|-------|---------------------|
| `GET /admin/*` | HTTP Basic Auth + rate-limit (middleware), re-checked in the admin layout and in every admin page (`lib/security/adminAuth.ts` — 404 when unauthenticated, independent of the middleware matcher) |
| `POST /api/cache/invalidate` | `x-cache-secret` header compared to `CACHE_INVALIDATE_SECRET`; body validated with zod (`locale` ∈ supported locales, `slug` kebab-case, no unknown keys, ≤ 1 KiB) |
| `POST /api/revalidate` | `x-revalidate-secret` header compared to `REVALIDATE_SECRET` |
| `GET /api/cron/ping` | `Authorization: Bearer {CRON_SECRET}` (Vercel injects automatically) |
| `POST /api/testimonial-submit` | Signed invitation link (HMAC of `TESTIMONIAL_SUBMIT_TOKEN`, 14 days max), **single use** (claimed atomically in Redis with `SET NX` before the e-mail is sent, so two concurrent submissions cannot both pass; reuse → 410; released if Formhook fails), plus a session key bound to that invitation, valid 2 to 4 hours (2-hour slots, current and previous accepted; `lib/security/testimonialInvite.ts`). Errors are shown to the author in the page language |
| `POST /api/errors` | Public (client reports) — same-origin `Origin` required, rate-limited 10 req / 60 s / IP; strict payload validation; no PII stored |
| `GET /api/palette-index/[locale]` | Public, static JSON generated at build time from public content only (titles, links, tags); unknown locales return 404 |
| `GET /api/health` | Public — CORS restricted to `NEXT_PUBLIC_SITE_URL` (no wildcard `*`) |

---

### Environment Variables

- All secrets (`UPSTASH_REDIS_REST_TOKEN`, `ADMIN_PASSWORD`, `TESTIMONIAL_SUBMIT_TOKEN`, etc.) are server-only — no `NEXT_PUBLIC_` prefix
- Only genuinely public values use `NEXT_PUBLIC_*` (site URL, contact email, booking page URL)
- `.env.local` is excluded from version control via `.gitignore` (pattern: `.env*`)
- See `.env.example` for the full list of expected variables

---

### CI / CD

- GitHub Actions (`ci.yml`): gitleaks secret scan, then `npm ci` (lockfile-enforced installs) → depcheck → `npm audit` → lint → typecheck → test → build; Playwright E2E (with axe accessibility checks) and Lighthouse CI run after the build
- `npm audit --audit-level=high --omit=dev --omit=optional` runs on every CI build — fails on HIGH/CRITICAL CVEs in production dependencies
- All third-party GitHub Actions pinned to **immutable commit SHAs** (not mutable tags) — supply chain attack mitigation
- CI tools are pinned: Lighthouse CI is an exact-version devDependency locked in `package-lock.json`; depcheck runs through `npx` at an exact version; the gitleaks binary is checked against its SHA-256. `persist-credentials: false` on every checkout
- Secrets are also scanned before each commit: the `.husky/pre-commit` hook refuses the commit when gitleaks is missing (deliberate one-off bypass: `SKIP_GITLEAKS=1`)
- CI jobs run with `permissions: contents: read` (principle of least privilege — default GITHUB_TOKEN write access revoked)
- Secrets injected via GitHub Secrets — never hardcoded in workflow files
- Dependabot enabled for npm and GitHub Actions dependency updates (security updates + alerts)
- CodeQL code scanning enabled — runs on every push and PR to `main` and weekly (Mondays 04:30 UTC)
- OpenSSF Scorecard and a daily drift check (production runs the `main` HEAD, monitoring data under 48 h old)
- Secret scanning enabled — GitHub alerts on any accidentally committed credentials

---

## Secret Rotation Procedure

All secrets below should be rotated **immediately** if compromised, and periodically (every 6–12 months for credentials, every 90 days for tokens if policy requires it).

### Rotation checklist per secret

| Secret | Where generated | Where to update |
|--------|----------------|-----------------|
| `ADMIN_PASSWORD` | Random strong password (min. 24 chars) | Vercel env vars → redeploy |
| `ADMIN_USERNAME` | Arbitrary string (avoid obvious names) | Vercel env vars → redeploy |
| `CRON_SECRET` | `openssl rand -base64 32` | Vercel env vars + Vercel Cron config → redeploy |
| `REVALIDATE_SECRET` | `openssl rand -base64 32` | Vercel env vars → redeploy |
| `CACHE_INVALIDATE_SECRET` | `openssl rand -base64 32` | Vercel env vars → redeploy |
| `TESTIMONIAL_SUBMIT_TOKEN` | `openssl rand -base64 32` | Vercel env vars → redeploy |
| `TESTIMONIAL_INVITE_ADMIN_TOKEN` | `openssl rand -base64 32` | Vercel env vars → redeploy |
| `IP_HASH_SALT` | `openssl rand -hex 32` | Vercel env vars → redeploy (invalidates existing hashes) |
| `UPSTASH_REDIS_REST_TOKEN` | Upstash Console → Database → REST API | Vercel env vars → redeploy |

### Step-by-step procedure

1. **Generate** a new secret value (use the command shown in the table, or a password manager)
2. **Update** the secret in Vercel → Project Settings → Environment Variables (Production + Preview)
3. **Trigger a redeploy** on Vercel (or push a commit) — the new value takes effect immediately after deployment
4. **Revoke** the old secret from its source (Upstash Console, Formhook) if applicable
5. **Verify** the deployment is healthy via `/api/health` and `/status`

> **Note on `IP_HASH_SALT` rotation**: changing this salt invalidates all existing rate-limit keys in Upstash Redis (keys are HMAC-pseudonymised with this salt before storage). This has no functional impact beyond briefly resetting in-flight rate-limit counters.

### Signs of compromise to watch for

- Unusual spike in Vercel function invocations (> 100k/month on Hobby plan)
- CSP violations reported to `/api/csp-report` from unexpected `document-uri`
- `/api/health` returning degraded status for Redis (possible token invalidation)
- GitHub Secret Scanning alert (auto-sent by GitHub if a secret is pushed)

---

## Reporting a Vulnerability

1. Send an email to the security contact above describing the vulnerability
2. Include steps to reproduce, affected URL/component, and potential impact
3. Allow up to **72 hours** for an initial response
4. We will coordinate a fix and disclosure timeline with you

We appreciate responsible disclosure and will credit researchers who report valid vulnerabilities (unless anonymity is preferred).
