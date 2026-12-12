# Contributing

Thank you for your interest in this portfolio project.
This is a personal site — contributions are limited to bug reports, accessibility improvements, and invited collaborators.

---

## Table of Contents

- [Local setup](#local-setup)
- [Environment variables](#environment-variables)
- [Development workflow](#development-workflow)
- [Scripts](#scripts)
- [Code conventions](#code-conventions)
- [Commit messages](#commit-messages)
- [Pull request process](#pull-request-process)
- [Security](#security)

---

## Local setup

**Requirements:** Node.js 24+, npm 10+, [gitleaks](https://github.com/gitleaks/gitleaks#installing) 8.19 or later (`brew install gitleaks`, `winget install gitleaks`). The pre-commit hook refuses a commit when gitleaks is missing; `SKIP_GITLEAKS=1 git commit …` bypasses it deliberately for one commit.

```bash
# 1. Clone the repository
git clone https://github.com/Aiyeesha/Aicha-Imene-DAHOUMANE-Portfolio.dev.git
cd Aicha-Imene-DAHOUMANE-Portfolio.dev

# 2. Install dependencies
npm install

# 3. Set up environment variables
cp .env.example .env.local
# Edit .env.local with your own values (see section below)

# 4. Start the dev server
npm run dev
```

Open [http://localhost:3000/en](http://localhost:3000/en).

> **Note:** The site uses Next.js App Router with next-intl.
> The default locale is `en`; `/fr` and `/es` are fully translated (same keys in the three message files).

---

## Environment variables

Copy `.env.example` to `.env.local` and fill in the required values.

| Variable | Required | Description |
|----------|----------|-------------|
| `NEXT_PUBLIC_SITE_URL` | Yes | Production URL (no trailing slash) |
| `NEXT_PUBLIC_CONTACT_EMAIL` | Yes | Contact email displayed on site |
| `UPSTASH_REDIS_REST_URL` | Recommended | Upstash Redis URL (rate-limiting) |
| `UPSTASH_REDIS_REST_TOKEN` | Recommended | Upstash Redis token — server-only |
| `NEXT_PUBLIC_LINKEDIN_URL` | No | LinkedIn profile URL |
| `NEXT_PUBLIC_BOOKING_URL` | No | Proton Calendar booking page URL |
| `NEXT_PUBLIC_CV_PDF_URL` | No | CV PDF URL (fallback: `/cv/Aicha-Imene-DAHOUMANE-CV-{locale}-{track}.pdf`) |
| `FORMHOOK_ENDPOINT` | No | Formhook contact form endpoint |
| `FORMHOOK_AUTH_TOKEN` | No | Formhook X-Auth-Token for server-to-server requests |
| `ADMIN_USERNAME` | No | Username for `/admin` Basic Auth |
| `ADMIN_PASSWORD` | No | Password for `/admin` Basic Auth — server-only |
| `CRON_SECRET` | No | Bearer token for `/api/cron/ping` |
| `TESTIMONIAL_SUBMIT_TOKEN` | No | Token for the testimonial submission form |
| `TESTIMONIAL_INVITE_ADMIN_TOKEN` | No | Bearer token for `POST /api/admin/testimonial-invite` (32+ chars) — server-only |
| `CACHE_INVALIDATE_SECRET` | No | Secret header for `/api/cache/invalidate` |
| `IP_HASH_SALT` | No | HMAC key that pseudonymises rate-limit identifiers (required in production) |

The full list, with production requirements, is in the [README](README.md#environment-variables) and `.env.example`.

The site needs no database: projects, blog, about and certifications are read from `content/`; the uptime history and the incident dashboard live in Upstash Redis (without Redis in development they are simply empty).
Rate-limiting is disabled if Upstash is not configured (all limiters degrade to a no-op).

> **Security:** Never commit `.env.local` to version control. It is excluded by `.gitignore` (pattern `.env*`).
> All secrets must remain server-only — do not add `NEXT_PUBLIC_` to any sensitive variable.

---

## Development workflow

```
main
 └── feature/your-feature   ← work here
      └── PR → main
```

1. Create a branch from `main`: `git checkout -b fix/accessibility-nav`
2. Make your changes (see [Code conventions](#code-conventions))
3. Run checks locally before pushing (see [Scripts](#scripts))
4. Open a pull request against `main`

> **Before touching any API route or middleware**, re-read the rate-limiting strategy in `lib/ratelimit.ts`
> and confirm the route is covered (or intentionally public).

---

## Scripts

All commands run from the repository root.

| Command | Description |
|---------|-------------|
| `npm run dev` | Start dev server on `localhost:3000` |
| `npm run build` | Production build (validates everything) |
| `npm run lint` | ESLint |
| `npm run typecheck` | TypeScript type check (no emit) |
| `npm test` | Run Jest test suite |
| `npm run test:watch` | Tests in watch mode |
| `npm run test:ci` | Tests in CI mode (no interactive output) |
| `npm run test:e2e` | Playwright end-to-end tests |

Content and asset commands (`content:*`, `assets:*`) are described in [`scripts/README.md`](scripts/README.md). The site no longer uses Supabase; its former SQL history and scripts are archived in `docs/archive/supabase/` and `scripts/archive/db/`.

**Before opening a PR, always run:**

```bash
npm run typecheck && npm run lint && npm test && npm run build
```

The CI pipeline runs these four checks in this order (after a gitleaks scan, depcheck and `npm audit`), then Playwright E2E (`npm run test:e2e`, with axe accessibility checks) and Lighthouse CI on the built site. CodeQL runs on every PR to `main`.

---

## Code conventions

### TypeScript
- Strict mode enabled (`tsconfig.json`)
- Prefer explicit types over `any` — use `unknown` when the type is truly unknown
- No `// @ts-ignore` without a comment explaining why

### React / Next.js
- **Server Components by default** — add `"use client"` only when needed (event handlers, hooks, browser APIs)
- Use `next/image` for all images with correct `sizes` attributes
- Use `next/font` for all fonts (already configured: Space Grotesk + Inter)
- No direct `fetch` in Client Components — use Server Components or API routes

### Styling
- Tailwind CSS 4 utility classes — no custom CSS unless unavoidable; theme tokens live in `@theme` in `app/globals.css` (there is no `tailwind.config.ts`)
- Dark mode via `dark:` prefix (`@custom-variant dark` in `app/globals.css`, `html.dark` set by next-themes)
- Responsive design: mobile-first (`sm:`, `md:`, `lg:` breakpoints)

### i18n
- All user-facing strings must be in `messages/en.json`, `messages/fr.json` and `messages/es.json` (same keys in all three)
- Never hardcode English text directly in components — use `useTranslations()`
- EN is the source language; FR and ES are translated from EN
- Data that is already translated in code (lists, steps, project content) goes through `pick({ en, fr, es }, locale)` (`lib/i18n/pick.ts`), whose type requires the three languages at compile time; never `locale === "fr" ? "…" : …` ternaries for text (`__tests__/i18n-no-inline-text.test.ts` fails on them). Open Graph and `Intl` locales come from `lib/i18n/ogLocale.ts`
- The job title lives in `lib/identity.ts` (one per view). `messages/*.json` and the CVs repeat it: `__tests__/identity.test.ts` and `__tests__/cv-consistency.test.ts` fail if they drift
- French typography: narrow no-break space (U+202F) before `: ; ? !`; meta descriptions stay within 160 characters (`__tests__/seo.test.ts`)

### Accessibility
- Every interactive element must be keyboard-navigable
- Use `aria-label` on icon buttons, `aria-live` on dynamic content
- Respect `prefers-reduced-motion` for all animations: `motion-reduce:` variants for CSS, and `useRevealOnScroll` / `prefersReducedMotion()` (components/useRevealOnScroll.ts) for scroll-triggered entries, which skip the animation entirely. Keep the rendered markup identical on server and client (hide with classes rather than conditional elements) to avoid hydration mismatches
- Minimum contrast ratio: 4.5:1 (WCAG AA)

### Testing
- New components should have a corresponding test in `__tests__/`
- Mock `next-intl` and `@/app/[locale]/providers` in component tests (see existing tests for pattern)
- Pure functions (no React): test directly without mocks
- User journeys (navigation, palette, forms, keyboard access) belong in `e2e/` (Playwright)
- Aim to test behavior, not implementation details

---

## Commit messages

Follow the [Conventional Commits](https://www.conventionalcommits.org/) format:

```
<type>(<scope>): <short description>

[optional body]
```

**Types:**

| Type | When to use |
|------|-------------|
| `feat` | New feature |
| `fix` | Bug fix |
| `docs` | Documentation only |
| `style` | Formatting, no logic change |
| `refactor` | Refactoring, no feature/fix |
| `test` | Adding or fixing tests |
| `chore` | Build, deps, config |
| `a11y` | Accessibility improvement |
| `perf` | Performance improvement |

**Examples:**

```
feat(blog): add syntax highlighting with rehype-pretty-code
fix(contact): show rate-limit countdown instead of static error
a11y(navbar): add skip-to-content link
test(accordion): add open/close interaction tests
```

Keep the subject line under 72 characters.
Use the imperative mood: "add" not "added", "fix" not "fixed".

---

## Pull request process

1. **Title**: follow the commit message format above
2. **Description**: explain *what* changed and *why* (not *how*)
3. **Checklist** before requesting review:
   - [ ] `npm run typecheck` passes
   - [ ] `npm run lint` passes
   - [ ] `npm test` passes (all tests green)
   - [ ] `npm run build` succeeds
   - [ ] Tested on mobile (375px) and desktop (1440px)
   - [ ] Tested in dark mode and light mode
   - [ ] Tested with both tracks (Salesforce and IT Ops)
   - [ ] New strings added to `messages/en.json`, `messages/fr.json` and `messages/es.json`
   - [ ] `CHANGELOG.md` updated under `[Unreleased]`
   - [ ] No secrets introduced in `NEXT_PUBLIC_*` variables or committed files
   - [ ] New API routes have rate-limiting, input validation, and appropriate auth

PRs that break the CI pipeline will not be merged.

---

## Security

Found a vulnerability? Please **do not** open a public GitHub issue.

Report it privately following the instructions in [SECURITY.md](SECURITY.md)
or via the contact in [/.well-known/security.txt](/.well-known/security.txt).
