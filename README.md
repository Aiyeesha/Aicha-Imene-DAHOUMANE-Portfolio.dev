# Aïcha Imène DAHOUMANE — Portfolio

[![CI](https://github.com/Aiyeesha/Aicha-Imene-DAHOUMANE-Portfolio.dev/actions/workflows/ci.yml/badge.svg)](https://github.com/Aiyeesha/Aicha-Imene-DAHOUMANE-Portfolio.dev/actions/workflows/ci.yml)
[![OpenSSF Scorecard](https://api.securityscorecards.dev/projects/github.com/Aiyeesha/Aicha-Imene-DAHOUMANE-Portfolio.dev/badge)](https://scorecard.dev/viewer/?uri=github.com/Aiyeesha/Aicha-Imene-DAHOUMANE-Portfolio.dev)
[![Vercel](https://img.shields.io/badge/vercel-deployed-black?logo=vercel&logoColor=white)](https://aicha-imene-dahoumane-portfolio.vercel.app/en)
[![Live](https://img.shields.io/badge/live-aicha--imene--dahoumane--portfolio.vercel.app-22d3ee?style=flat)](https://aicha-imene-dahoumane-portfolio.vercel.app/en)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](LICENSE)

Professional portfolio of a **Salesforce Developer & Administrator** targeting Salesforce, systems & network administration, and DevOps roles.
Features a **track toggle** (Salesforce ↔ IT Ops) that dynamically adapts the hero, skills and projects sections, and the services listed on `/work-with-me`.

**Live → [aicha-imene-dahoumane-portfolio.vercel.app/en](https://aicha-imene-dahoumane-portfolio.vercel.app/en)**

---

## Screenshots

| Hero — Salesforce | Hero — IT Ops |
|---|---|
| ![Hero Salesforce](docs/screenshots/hero-salesforce.png) | ![Hero IT Ops](docs/screenshots/hero-itops.png) |

| Blog listing | Blog article |
|---|---|
| ![Blog](docs/screenshots/blog.png) | ![Blog article](docs/screenshots/blog-article.png) |

| About — career timeline | Hybrid profile — Salesforce × IT Ops |
|---|---|
| ![About](docs/screenshots/about.png) | ![Hybrid profile](docs/screenshots/hybride.png) |

| Status — health checks & sparklines |
|---|
| ![Status](docs/screenshots/status.png) |

Screenshots are generated with `node docs/take-screenshots.js` (Playwright, 1280 × 800, dark theme). Set `SCREENSHOT_BASE_URL` to capture a local build and `SCREENSHOT_ONLY` to refresh a subset.

---

## Stack

| Layer | Technology |
|-------|-----------|
| Framework | Next.js 16 (App Router) + React 19 + TypeScript 5 |
| Styling | Tailwind CSS 4 (CSS-first `@theme` in `app/globals.css`) + next-themes (dark mode) |
| Fonts | Space Grotesk + Inter, self-hosted variable WOFF2 (`app/fonts/`, SIL OFL 1.1) via `next/font/local` |
| Animations | CSS transitions + IntersectionObserver (scroll-triggered reveals, counters, reduced-motion aware), no animation library |
| i18n | next-intl (EN default / FR / ES) |
| Content | Files in the repository (`content/`, MDX) — projects, blog, about, certifications; among public pages only `/status` reads the database (server-side) |
| Backend | No database: Upstash Redis holds the uptime history, the incident dashboard and the single-use invitations. Supabase was retired in October 2026; its scripts and SQL history are archived in `scripts/archive/db/` and `docs/archive/supabase/` (no npm command runs them) |
| Search | Command palette (cmdk) over a static per-locale index; blog full-text search (MiniSearch) |
| Cache / Rate-limit | Upstash Redis (stale-while-revalidate + rate-limiting) |
| Blog | MDX (`@next/mdx`) + gray-matter + rehype/remark + article series |
| Forms | API Routes → Formhook (e-mail delivery, no storage at rest) for contact and testimonials + honeypot + rate-limit |
| Booking | Plain link to a Proton Calendar booking page (no third-party script) |
| Analytics | None — no audience measurement or visitor tracking; performance is checked in CI with Lighthouse CI |
| Monitoring | Vercel Cron (daily at 08:00 UTC) → `/api/cron/ping` → 30-day uptime history in Upstash Redis (`lib/uptime.ts`) |
| Deployment | Vercel (Hobby) |

---

## Architecture

```
Browser
  │
  ├─ Next.js 16 (App Router — SSR + ISR)
  │     ├─ Server Components → content/ (projects, blog MDX, about, certifications)
  │     │                    → Upstash Redis (cache, rate-limit)
  │     ├─ Client Components → CSS reveals, next-intl, track toggle, ⌘K palette
  │     └─ API Routes
  │           ├─ /api/contact               → Formhook (e-mail, nothing stored)
  │           ├─ /api/testimonial-submit    → Formhook (e-mail, nothing stored)
  │           ├─ /api/palette-index/[locale] → static JSON index (built at build time)
  │           ├─ /api/search                → blog full-text search (MiniSearch)
  │           ├─ /api/health                → Redis + Formhook + content checks
  │           ├─ /api/cron/ping             → Vercel Cron (daily 08:00 UTC) → Redis uptime history
  │           └─ /api/errors                → client JS error reports (GlobalErrorHandler)
  │
  ├─ Upstash Redis
  │     Rate-limit: portfolio:rl:{contact,blog,testimonial,admin,errors,
  │                 revalidate,cache-invalidate,csp-report,csp-alert}
  │                 (identifiers HMAC-pseudonymised with IP_HASH_SALT)
  │     Cache:      portfolio:uptime:* · project:* · projects_with_assets:*
  │     Uptime:     portfolio:uptime:history (sorted set, one batch per day, 30 days)
  │     Incidents:  portfolio:incidents (index) + portfolio:incident:<uuid> (JSON)
  │     Invites:    single-use testimonial invitations (SET NX)
  │
  └─ Vercel
        CDN (static assets, ISR pages)
        Cron jobs (vercel.json)
```

---

## Features

- **Dual-track hero** — Salesforce and IT Ops profiles share the same avatar; text, tags, and accent colors adapt per track
- **Availability modal** — pulsing "open to work" badge in the hero; click opens a modal detailing contract types, work modes, target roles, and location (FR/EN/ES)
- **Dedicated pages** — `/about`, `/hybride` (hybrid Salesforce × IT Ops profile), `/work-with-me`, `/contact`, `/certifications`, `/blog`, `/projects`, `/status`, `/colophon`, `/uses` (`/resources` redirects there)
- **Career timeline** — visual timeline (2022 → present) on the About page
- **Blog** — 14 MDX articles in each of EN / FR / ES, syntax highlighting, copy button, table of contents, reading time, article series, track-filtered homepage preview
- **Article series** — curated reading paths across related articles
- **Certifications page** — completed certifications, in-progress items with target dates, and the roadmap
- **Testimonial form** — signed, single-use invitation links (14 days max) generated from `/admin`; submissions are e-mailed through Formhook, nothing is stored
- **Contact form** — rate-limited, honeypot, topic selector; delivered by e-mail through Formhook
- **Booking** — "Book a call" links (hero, contact section, `/work-with-me`, mobile menu) open the Proton Calendar booking page in a new tab
- **Status page** — real health checks (Redis, Formhook, content integrity), uptime % over 30 days, latency sparklines (7 days); localized service names
- **Admin dashboard** — `/admin` (HTTP Basic Auth) — project and translation checks, certifications, testimonial invitation generator, incident dashboard (`/admin/incidents`)
- **Command palette** — `⌘K` / `Ctrl+K` — navigate sections and pages, search projects, blog posts and certifications by title or technology (word-based matching), switch track/theme/language, download CV, open LinkedIn — fully translated; the search index is loaded on first open only
- **Animations** — CSS transitions driven by IntersectionObserver (`Reveal`, `useRevealOnScroll`): directional reveals, timelines, `AnimatedCounter` (requestAnimationFrame); content stays visible without JavaScript
- **Open Graph** — dynamic OG images per blog article, project page, `/about`, `/certifications`, `/hybride` and `/uses` (`next/og`)
- **Security headers** — CSP, HSTS, X-Frame-Options, Referrer-Policy, Permissions-Policy, COOP, CORP; `X-Powered-By` suppressed
- **RSS feeds** — `/feed.xml` (EN), `/feed-fr.xml` (FR), `/feed-es.xml` (ES)
- **PWA** — Web App Manifest (installable), service worker with offline fallback (`/admin` and the testimonial form are never cached)
- **Localized 404** — unknown URLs under `/fr`, `/en`, `/es` render the 404 in the URL's language, server-side (`app/not-found.tsx`, locale from the next-intl proxy)
- **Accessibility** — skip link, keyboard nav, focus rings, ARIA landmarks, WCAG 2.2 AA
- **SEO** — JSON-LD (WebSite + Person, BlogPosting, FAQPage, BreadcrumbList), sitemap of indexable pages only, robots.txt, hreflang EN / FR / ES + x-default
- **No analytics** — no audience measurement, no visitor tracking, no third-party script

---

## Getting started

### Prerequisites

- Node.js 24+
- npm (or pnpm / bun)
- [gitleaks](https://github.com/gitleaks/gitleaks#installing) 8.19 or later (`brew install gitleaks`, `winget install gitleaks`): the pre-commit hook refuses a commit without it (`SKIP_GITLEAKS=1` bypasses it deliberately for one commit)

### Install & run

```bash
git clone https://github.com/Aiyeesha/Aicha-Imene-DAHOUMANE-Portfolio.dev.git
cd Aicha-Imene-DAHOUMANE-Portfolio.dev
npm install
cp .env.example .env.local   # then fill in the required values
npm run dev
```

Open [http://localhost:3000/en](http://localhost:3000/en)

### Build

```bash
npm run build
npm start
```

---

## Environment variables

Copy `.env.example` to `.env.local` and fill in the values.
All `NEXT_PUBLIC_*` variables are exposed to the browser. Never put secrets in them.

| Variable | Required | Description |
|----------|----------|-------------|
| `NEXT_PUBLIC_SITE_URL` | ✅ | Canonical site URL (no trailing slash) |
| `UPSTASH_REDIS_REST_URL` | ✅ | Upstash Redis REST endpoint |
| `UPSTASH_REDIS_REST_TOKEN` | ✅ | Upstash Redis REST token (server-only) |
| `FORMHOOK_ENDPOINT` | Recommended | Formhook form endpoint URL |
| `FORMHOOK_AUTH_TOKEN` | Recommended | Formhook X-Auth-Token — required for server-to-server submissions, Origin allow-listing alone rejects them |
| `NEXT_PUBLIC_CONTACT_EMAIL` | Recommended | Displayed contact email |
| `NEXT_PUBLIC_LINKEDIN_URL` | Recommended | LinkedIn profile URL |
| `NEXT_PUBLIC_BOOKING_URL` | Optional | Proton Calendar booking page link (HTTPS) — overrides the default link in `lib/booking.ts` |
| `NEXT_PUBLIC_CV_PDF_URL` | Optional | CV PDF URL (fallback: `/cv/Aicha-Imene-DAHOUMANE-CV-{locale}-{track}.pdf`) |
| `NEXT_PUBLIC_AVATAR_URL` | Optional | Avatar image URL (fallback: `/avatar.webp`) |
| `NEXT_PUBLIC_SAME_AS` | Optional | Comma-separated social profile URLs (JSON-LD sameAs) |
| `CACHE_INVALIDATE_SECRET` | Required in production | Secret for `/api/cache/invalidate` endpoint |
| `CONTACT_RATE_LIMIT_WINDOW_SECONDS` | Optional | Rate-limit window in seconds (default: 600) |
| `CONTACT_RATE_LIMIT_MAX_REQUESTS` | Optional | Max requests per window (default: 5) |
| `TESTIMONIAL_SUBMIT_TOKEN` | Required in production | HMAC key for the testimonial invitation links (generate with `openssl rand -base64 32`) |
| `TESTIMONIAL_INVITE_ADMIN_TOKEN` | Optional | Bearer token for `POST /api/admin/testimonial-invite`, 32+ characters, distinct from `ADMIN_PASSWORD` (generate with `openssl rand -base64 32`); without it the route answers 503 |
| `CRON_SECRET` | Required in production | Bearer token (32+ characters) Vercel sends to `/api/cron/ping`; without it every call is refused — set in Vercel Dashboard (generate with `openssl rand -base64 32`) |
| `ADMIN_USERNAME` | Required in production | Username for `/admin` HTTP Basic Auth |
| `ADMIN_PASSWORD` | Required in production | Password for `/admin` HTTP Basic Auth, **16 characters minimum** (validated by `lib/env.ts`; production refuses to start below that) — generate with `openssl rand -base64 32` |
| `REVALIDATE_SECRET` | Required in production | Shared secret for `/api/revalidate` (header `x-revalidate-secret`, manual call or webhook) |
| `IP_HASH_SALT` | Required in production | HMAC key that pseudonymises IP-based rate-limit identifiers before they reach Redis (generate with `openssl rand -hex 32`) |
| `HEALTHCHECK_URL` | Optional | Dead-man's switch URL pinged after each successful `/api/cron/ping` run |
| `ALERT_WEBHOOK_URL` | Optional | Discord/Slack/ntfy webhook alerted when global status != operational |
| `CSP_ALERT_WEBHOOK_URL` | Optional | Discord/Slack/ntfy webhook alerted on CSP violation reports (rate-limited) |
| `NEXT_PUBLIC_SITE_NAME` / `NEXT_PUBLIC_OG_NAME` / `NEXT_PUBLIC_OG_HEADLINE` | Optional | Site name, person name and headline used in metadata and OG images |
| `NEXT_PUBLIC_BRAND_INITIALS` | Optional | Navbar logo initials (default: `A`) |
| `NEXT_PUBLIC_SITE_LASTMOD` | Optional | Pins sitemap `lastModified` (YYYY-MM-DD); defaults to build date |
| `NEXT_PUBLIC_SHOW_TESTIMONIALS` | Optional | `true` to display the testimonials section; it only appears once `content/testimonials.ts` holds at least one real entry |

---

## Project structure

```
.
├── instrumentation.ts          # Next.js server startup hook — runs lib/env.ts validation
├── app/
│   ├── [locale]/               # Locale-scoped pages (App Router)
│   │   ├── page.tsx            # One-page landing (home)
│   │   ├── about/              # About page + opengraph-image.tsx
│   │   ├── hybride/            # Hybrid Salesforce × IT Ops profile + opengraph-image.tsx
│   │   ├── work-with-me/       # Recruiter page (services, contract types, FAQ, booking link)
│   │   ├── contact/            # Contact page
│   │   ├── certifications/     # Certifications & Diplomas + opengraph-image.tsx
│   │   ├── blog/               # Blog index + [slug] post pages + tags/
│   │   ├── projects/           # Projects [slug] detail pages + opengraph-image.tsx
│   │   ├── status/             # Public status page (health checks, uptime, sparklines)
│   │   ├── security/           # Security acknowledgments (linked from security.txt)
│   │   ├── colophon/           # Full stack documentation
│   │   ├── uses/               # Setup, tools & references (33 entries) + opengraph-image.tsx; /resources redirects here
│   │   ├── legal/              # Legal notice
│   │   ├── privacy/            # Privacy policy
│   │   ├── accessibility/      # Accessibility statement
│   │   ├── testimonial-submit/ # Token-gated testimonial form
│   │   ├── error.tsx           # Locale error boundary (500 — useParams locale)
│   │   ├── not-found.tsx       # Locale 404 (useParams — no hydration flash)
│   │   └── layout.tsx          # Locale layout (Navbar, Footer, ScrollToTop)
│   ├── admin/                  # Admin dashboard + incidents/ (HTTP Basic Auth)
│   ├── api/                    # API routes
│   │   ├── contact/            # Contact form → Formhook (nothing stored)
│   │   ├── cache/invalidate/   # Manual Redis cache invalidation
│   │   ├── cron/ping/          # Vercel Cron (daily 08:00 UTC) → Redis uptime history
│   │   ├── errors/             # Client JS error reports (GlobalErrorHandler → sendBeacon)
│   │   ├── health/             # Redis + Formhook + content checks
│   │   ├── csp-report/         # CSP violation reports (query strings stripped before logging)
│   │   ├── blog/latest/        # Latest posts API (locale whitelist)
│   │   ├── search/             # Blog full-text search (MiniSearch, query capped at 64 chars)
│   │   ├── palette-index/      # ⌘K palette index per locale (static, generateStaticParams)
│   │   ├── revalidate/         # ISR revalidation (manual call or webhook)
│   │   ├── admin/              # Admin-only APIs (testimonial invitations)
│   │   └── testimonial-submit/ # Invitation-gated testimonial submission → Formhook
│   ├── error.tsx               # Root error boundary (500)
│   ├── feed.xml/ feed-fr.xml/ feed-es.xml/  # RSS feeds (EN / FR / ES)
│   ├── fonts/                  # Self-hosted variable fonts + OFL licences
│   ├── globals.css             # Tailwind 4 entry point (@theme, @source, dark variant)
│   ├── sw.js/                  # Service worker route (cache version = commit hash)
│   ├── not-found.tsx           # Root 404 fallback (outside locale routes)
│   ├── layout.tsx              # Root HTML layout (JSON-LD, fonts, GlobalErrorHandler)
│   ├── opengraph-image.tsx     # Default OG image (1200×630)
│   ├── twitter-image.tsx       # Twitter card image
│   ├── sitemap.ts              # Dynamic sitemap
│   ├── robots.ts               # robots.txt
│   └── manifest.ts             # PWA manifest
├── components/                 # Reusable React components (Server + Client)
├── content/
│   ├── blog/
│   │   ├── posts/{en,fr,es}/   # 14 MDX articles × 3 locales
│   │   ├── registry.ts         # Article metadata registry
│   │   ├── series.ts           # Article series definitions
│   │   └── toc.ts              # Table of contents utilities
│   ├── about.ts                # Static about content (FR / EN / ES)
│   ├── projects.ts             # Project cards (source of truth)
│   ├── projectDetails.ts       # Detail-page types; assembles project-details/<slug>.ts (one file per project)
│   ├── projects/               # Optional MDX case studies per project slug
│   ├── certifications.ts       # Certifications data and booked exam dates
│   ├── experience.tsx          # Work experience accordion data
│   ├── testimonials.ts         # Testimonials (feature-flagged)
│   ├── tech-stack.ts           # About-page tech grid: usage (at work / in projects / internships & training) + proof links
│   └── skills.ts / services.ts
├── lib/
│   ├── data/                   # Content accessors (static content from content/, read in memory)
│   ├── search/                 # ⌘K palette index and word-based filter
│   ├── security/               # adminAuth, adminLockout (shared admin failure counter), clientIp, testimonialInvite (HMAC links), cspReport, timingSafeEqual, jsonLdSafe, slug
│   ├── i18n/                   # pick() for translated data, ogLocale/intlLocale, availability overrides
│   ├── identity.ts             # Canonical job title per view (hero, badge, <title>, JSON-LD, OG image, CVs)
│   ├── availability.ts         # Contract end (30 November) and start date with automatic switch on 7 December 2026
│   ├── env.ts                  # Zod env validation (called from instrumentation.ts)
│   ├── social.ts               # LinkedIn / GitHub URL sanitization (single source)
│   ├── booking.ts              # Proton Calendar booking link (default + env override)
│   └── ratelimit.ts / redis.ts / cache.ts  # ratelimit.ts also pseudonymises keys (HMAC)
├── messages/
│   ├── en.json                 # English translations (~650 keys)
│   ├── fr.json                 # French translations (same keys)
│   └── es.json                 # Spanish translations (same keys)
├── docs/archive/               # Archives: CHANGELOG 2.0.0 detail, PR descriptions, former Supabase SQL history
├── scripts/                    # Utility scripts by theme, see scripts/README.md
└── public/
    ├── .well-known/
    │   └── security.txt        # RFC 9116 security contact
    ├── companies/              # Trusted-by company logos (webp)
    ├── projects/               # Project screenshots and source files
    └── cv/                     # CV PDFs (per locale/track)
```

---

## Deployment (Vercel)

1. Import the repository in [Vercel](https://vercel.com) (the app lives at the repository root)
2. Configure all required environment variables (Production and Preview). Preview deployments share the production Upstash database unless Preview-scoped variables point to another one: incidents created from `/admin` on a preview land in production data, and rate-limit counters are shared
3. Region: `fra1` (see `vercel.json`); daily cron at 08:00 UTC
4. Deploy — Vercel handles build, CDN, and HTTPS automatically. `NEXT_PUBLIC_*` values are inlined at build time: redeploy after changing one.

> **No database required.** The site runs on Vercel + Upstash Redis + Formhook. If the content ever moves back to SQL, note that `docs/archive/supabase/migrations/` records the former schema history but does not create every table it relied on (`admins`, for instance, predates the migrations): start from a schema dump rather than replaying the migrations on an empty database.

---

## Scripts

```bash
npm run dev          # Development server
npm run build        # Production build
npm run start        # Start production server
npm run lint         # ESLint
npm run typecheck    # TypeScript check (tsc --noEmit)
npm test             # Jest unit tests
npm run test:e2e     # Playwright end-to-end tests (incl. axe accessibility checks)
```

Content and asset commands (`content:*`, `assets:*`) are listed in [`scripts/README.md`](scripts/README.md).

---

## Security

| Layer | Measure |
|-------|---------|
| HTTP headers | Per-request nonce CSP with `'strict-dynamic'`, no third-party script/style/frame origins, `frame-src 'none'`; Trusted Types in report-only; HSTS (2 yr + preload), X-Frame-Options, Referrer-Policy, Permissions-Policy, COOP, CORP — `X-Powered-By` suppressed |
| Data at rest | No database: Redis holds only the uptime history, the incident dashboard, single-use invitation markers and pseudonymised rate-limit counters; contact messages and testimonials are e-mailed, never stored |
| Rate-limiting | Upstash Redis sliding window on `/api/contact`, `/api/blog/latest`, `/api/testimonial-submit`, `/api/cache/invalidate`, `/api/revalidate`, `/api/health`, `/api/errors`, `/api/csp-report` and `/admin`; identifiers HMAC-pseudonymised (no IP in clear in Redis). Behaviour during a Redis outage is documented in SECURITY.md |
| Admin panel | HTTP Basic Auth + brute-force counter (5 failures / 15 min / IP, fail closed) shared by the proxy, every admin server action and the invitation route (`lib/security/adminLockout.ts`); never cached by the service worker |
| Contact & testimonial forms | Honeypot, server-side input validation, e-mail delivery via Formhook with no storage at rest; contact checks the Origin, testimonials need a signed single-use invitation |
| Privacy | No analytics or tracking; no third-party script; CSP reports logged without query strings |
| Env validation | `instrumentation.ts` → `lib/env.ts` validates all env vars via Zod at server startup — catches missing secrets, invalid URLs, tokens with whitespace |
| Credential comparison | `lib/security/timingSafeEqual.ts` — HMAC-SHA256 timing-safe comparison (Web Crypto API, Edge Runtime compatible) |
| Crawlers | `robots.txt` disallows `/cv/` and `/admin/` |
| Secrets in Git | gitleaks in CI and in a mandatory pre-commit hook (`.husky/pre-commit`) |

See [`SECURITY.md`](SECURITY.md) for the full security policy and vulnerability disclosure process.
Security contact: [`/.well-known/security.txt`](public/.well-known/security.txt)

---

## License

MIT — see [LICENSE](LICENSE).
Content (texts, CV, photos) © Aïcha Imène DAHOUMANE — all rights reserved.
