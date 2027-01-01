# Aïcha Imène DAHOUMANE — Portfolio

[![CI](https://github.com/Aiyeesha/Aicha-Imene-DAHOUMANE-Portfolio.dev/actions/workflows/ci.yml/badge.svg)](https://github.com/Aiyeesha/Aicha-Imene-DAHOUMANE-Portfolio.dev/actions/workflows/ci.yml)
[![OpenSSF Scorecard](https://api.securityscorecards.dev/projects/github.com/Aiyeesha/Aicha-Imene-DAHOUMANE-Portfolio.dev/badge)](https://scorecard.dev/viewer/?uri=github.com/Aiyeesha/Aicha-Imene-DAHOUMANE-Portfolio.dev)
[![Vercel](https://img.shields.io/badge/vercel-deployed-black?logo=vercel&logoColor=white)](https://aicha-imene-dahoumane-portfolio.vercel.app/en)
[![Live](https://img.shields.io/badge/live-aicha--imene--dahoumane--portfolio.vercel.app-22d3ee?style=flat)](https://aicha-imene-dahoumane-portfolio.vercel.app/en)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](LICENSE)

## En bref · At a glance

**FR** — Portfolio de Aïcha Imène DAHOUMANE, développeuse Salesforce et administratrice systèmes et réseaux. Le site est exploité comme un service en production : tests, sécurité, supervision et pages accessibles, en trois langues.

**EN** — Portfolio of Aïcha Imène DAHOUMANE, Salesforce developer and systems & network administrator. The site is run like a production service: tests, security, monitoring and accessible pages, in three languages.

| | Français | English |
|---|---|---|
| **Site** | [Accueil](https://aicha-imene-dahoumane-portfolio.vercel.app/fr) · [Projets](https://aicha-imene-dahoumane-portfolio.vercel.app/fr/projects) | [Home](https://aicha-imene-dahoumane-portfolio.vercel.app/en) · [Projects](https://aicha-imene-dahoumane-portfolio.vercel.app/en/projects) |
| **Salesforce × Heroku** | [Étude de cas Legarant-AXG](https://aicha-imene-dahoumane-portfolio.vercel.app/fr/projects/legarant-axg-salesforce-deployment) · [code](https://github.com/Aiyeesha/legarant-axg) | [Legarant-AXG case study](https://aicha-imene-dahoumane-portfolio.vercel.app/en/projects/legarant-axg-salesforce-deployment) · [code](https://github.com/Aiyeesha/legarant-axg) |
| **Technique** | Next.js 16, React 19, TypeScript, Tailwind CSS 4, MDX | Next.js 16, React 19, TypeScript, Tailwind CSS 4, MDX |
| **Qualité** | Tests unitaires, E2E et d'accessibilité, Lighthouse, CodeQL et recherche de secrets à chaque pull request | Unit, E2E and accessibility tests, Lighthouse, CodeQL and secret scanning on every pull request |
| **Exploitation** | [Page de statut](https://aicha-imene-dahoumane-portfolio.vercel.app/fr/status), contrôle quotidien, [procédure d'incident](docs/RUNBOOK.md) | [Status page](https://aicha-imene-dahoumane-portfolio.vercel.app/en/status), daily check, [incident runbook](docs/RUNBOOK.md) |
| **Vie privée** | Ni mesure d'audience, ni script tiers | No analytics, no third-party script |

**Aller plus loin · Read more :** [Français](#français) · [English](#english) · [Architecture](#architecture)

---

## Français

Portfolio professionnel d'une **développeuse et administratrice Salesforce** qui vise des postes Salesforce, d'administration systèmes et réseaux, et DevOps.
Un **sélecteur de parcours** (Salesforce ↔ IT Ops) adapte l'accueil, les compétences, les projets et les services de `/work-with-me`.

**Site en ligne → [aicha-imene-dahoumane-portfolio.vercel.app/fr](https://aicha-imene-dahoumane-portfolio.vercel.app/fr)**

### Captures d'écran

| Accueil — Salesforce | Accueil — IT Ops |
|---|---|
| ![Accueil — Salesforce](docs/screenshots/hero-salesforce.png) | ![Accueil — IT Ops](docs/screenshots/hero-itops.png) |

| À propos — parcours | Profil hybride — Salesforce × IT Ops |
|---|---|
| ![À propos — parcours](docs/screenshots/about.png) | ![Profil hybride — Salesforce × IT Ops](docs/screenshots/hybride.png) |

| Blog | Article de blog |
|---|---|
| ![Blog](docs/screenshots/blog.png) | ![Article de blog](docs/screenshots/blog-article.png) |

Pour les refaire : `node docs/take-screenshots.js` (Playwright, 1280 × 800, thème sombre). `SCREENSHOT_BASE_URL` vise un build local, `SCREENSHOT_ONLY` limite la liste.

### Technologies

| Domaine | Outils |
|---------|--------|
| Framework | Next.js 16 (App Router) + React 19 + TypeScript 6 |
| Styles | Tailwind CSS 4 (`@theme` dans `app/globals.css`) + next-themes (mode sombre) |
| Polices | Space Grotesk et Inter, hébergées avec le site (`app/fonts/`, SIL OFL 1.1) |
| Animations | Transitions CSS + IntersectionObserver, sans bibliothèque ; respecte la réduction des animations |
| Langues | next-intl (anglais par défaut, français, espagnol) |
| Contenu | Fichiers du dépôt (`content/`, MDX) : projets, blog, À propos, certifications ; parmi les pages publiques, seule `/status` lit Redis, côté serveur |
| Données | Pas de base de données : Upstash Redis conserve l'historique des contrôles, le tableau des incidents et les invitations à usage unique. Supabase a été abandonné en octobre 2026 ; ses scripts et son historique SQL sont archivés dans `scripts/archive/db/` et `docs/archive/supabase/` |
| Recherche | Palette de commandes (cmdk) sur un index statique par langue ; recherche plein texte du blog (MiniSearch) |
| Cache et limitation | Upstash Redis |
| Blog | MDX (`@next/mdx`) + gray-matter + rehype/remark, séries d'articles |
| Formulaires | Routes API → Formhook (envoi par e-mail, rien n'est stocké) + champ piège + limitation de fréquence |
| Réservation | Simple lien vers Proton Calendar, sans script tiers |
| Mesure d'audience | Aucune ; les performances sont contrôlées en CI avec Lighthouse CI |
| Supervision | Vercel Cron (chaque jour à 8 h UTC) → `/api/cron/ping` → 30 jours d'historique dans Redis (`lib/uptime.ts`) |
| Hébergement | Vercel (Hobby) |

### Fonctionnalités

- **Deux parcours** : textes, étiquettes et couleurs changent entre Salesforce et IT Ops
- **Projets à la une** : huit projets sur l'accueil, quatre par parcours, chacun avec un résultat chiffré ; `/projects` les affiche tous
- **Disponibilité** : un badge ouvre le détail des contrats, modes de travail, postes visés et lieu
- **Pages dédiées** : `/about`, `/hybride`, `/work-with-me`, `/certifications`, `/blog`, `/projects`, `/status`, `/colophon`, `/uses`, `/salesforce-security` (`/resources` renvoie vers `/uses`, `/contact` vers le formulaire de l'accueil)
- **Blog** : 13 articles MDX en trois langues, coloration du code, bouton de copie, sommaire, temps de lecture et séries
- **Certifications** : acquises, en préparation et feuille de route
- **Témoignages** : invitations signées à usage unique (14 jours au plus), créées depuis `/admin` ; envoi par e-mail, sans stockage
- **Contact** : formulaire de l'accueil, limité en fréquence, avec champ piège et choix du sujet
- **Page de statut** : un contrôle automatique par jour (Redis, Formhook, intégrité du contenu), contrôles réussis sur 30 jours et latence sur 7 jours ; les services sans contrôle dédié sont listés à part
- **Administration** : `/admin` (HTTP Basic Auth), avec contrôle des contenus, invitations et tableau des incidents (`/admin/incidents`)
- **Palette de commandes** : `⌘K` / `Ctrl+K` pour naviguer, chercher, changer de parcours, de thème ou de langue et télécharger le CV
- **Accessibilité** : lien d'évitement, clavier, focus visible, repères ARIA, objectif WCAG 2.2 AA
- **Référencement** : JSON-LD, sitemap, robots.txt, hreflang, images de partage générées et flux RSS (`/feed.xml`, `/feed-fr.xml`, `/feed-es.xml`)
- **PWA** : installable, avec page hors ligne ; `/admin` et le formulaire de témoignage ne sont jamais mis en cache
- **Page 404** dans la langue de l'adresse, rendue côté serveur
- **Vie privée** : ni mesure d'audience, ni suivi, ni script tiers

### Installation

**Prérequis :** Node.js 24, npm et [gitleaks](https://github.com/gitleaks/gitleaks#installing) 8.19 ou plus récent (`brew install gitleaks` ou `winget install gitleaks`). Sans gitleaks, le contrôle avant commit refuse le commit ; `SKIP_GITLEAKS=1` le contourne volontairement, pour un seul commit.

```bash
git clone https://github.com/Aiyeesha/Aicha-Imene-DAHOUMANE-Portfolio.dev.git
cd Aicha-Imene-DAHOUMANE-Portfolio.dev
npm install
cp .env.example .env.local
npm run dev
```

Complétez `.env.local` (voir ci-dessous), puis ouvrez [http://localhost:3000/fr](http://localhost:3000/fr).

### Variables d'environnement

Copiez `.env.example` vers `.env.local` et renseignez les valeurs. Toutes les variables `NEXT_PUBLIC_*` sont visibles dans le navigateur : n'y mettez jamais de secret.

| Variable | Obligatoire | Description |
|----------|-------------|-------------|
| `NEXT_PUBLIC_SITE_URL` | ✅ | URL canonique du site (sans barre oblique finale) |
| `UPSTASH_REDIS_REST_URL` | ✅ | Adresse REST d'Upstash Redis |
| `UPSTASH_REDIS_REST_TOKEN` | ✅ | Jeton REST d'Upstash Redis (serveur uniquement) |
| `FORMHOOK_ENDPOINT` | Recommandée | Adresse du formulaire Formhook |
| `FORMHOOK_AUTH_TOKEN` | Recommandée | Jeton X-Auth-Token de Formhook, nécessaire aux envois de serveur à serveur : autoriser l'origine ne suffit pas |
| `NEXT_PUBLIC_CONTACT_EMAIL` | Recommandée | Adresse e-mail de contact affichée |
| `NEXT_PUBLIC_LINKEDIN_URL` | Recommandée | Adresse du profil LinkedIn |
| `NEXT_PUBLIC_BOOKING_URL` | Facultative | Lien de réservation Proton Calendar (HTTPS) ; remplace celui de `lib/booking.ts` |
| `NEXT_PUBLIC_CV_PDF_URL` | Facultative | Adresse du CV en PDF (par défaut : `/cv/Aicha-Imene-DAHOUMANE-CV-{locale}-{track}.pdf`) |
| `NEXT_PUBLIC_AVATAR_URL` | Facultative | Adresse de l'avatar (par défaut : `/avatar.webp`) |
| `NEXT_PUBLIC_SAME_AS` | Facultative | Adresses des profils sociaux, séparées par des virgules (JSON-LD sameAs) |
| `CONTACT_RATE_LIMIT_WINDOW_SECONDS` | Facultative | Fenêtre de limitation, en secondes (par défaut : 600) |
| `CONTACT_RATE_LIMIT_MAX_REQUESTS` | Facultative | Nombre maximal de requêtes par fenêtre (par défaut : 5) |
| `TESTIMONIAL_SUBMIT_TOKEN` | Obligatoire en production | Clé HMAC des invitations à témoigner (à générer avec `openssl rand -base64 32`) |
| `TESTIMONIAL_INVITE_ADMIN_TOKEN` | Facultative | Jeton Bearer de `POST /api/admin/testimonial-invite`, 32 caractères ou plus, différent de `ADMIN_PASSWORD` ; sans lui, la route répond 503 |
| `CRON_SECRET` | Obligatoire en production | Jeton Bearer (32 caractères ou plus) envoyé par Vercel à `/api/cron/ping` ; sans lui, chaque appel est refusé (à définir dans Vercel) |
| `ADMIN_USERNAME` | Obligatoire en production | Identifiant de `/admin` (HTTP Basic Auth) |
| `ADMIN_PASSWORD` | Obligatoire en production | Mot de passe de `/admin`, **16 caractères minimum** (vérifié par `lib/env.ts` ; en dessous, la production refuse de démarrer) |
| `REVALIDATE_SECRET` | Obligatoire en production | Secret partagé de `/api/revalidate` (en-tête `x-revalidate-secret`) |
| `IP_HASH_SALT` | Obligatoire en production | Clé HMAC qui pseudonymise les adresses IP avant leur envoi à Redis (à générer avec `openssl rand -hex 32`) |
| `HEALTHCHECK_URL` | Facultative | Adresse appelée après chaque contrôle quotidien réussi : son silence déclenche une alerte externe |
| `ALERT_WEBHOOK_URL` | Facultative | Webhook Discord, Slack ou ntfy alerté quand l'état global n'est pas opérationnel |
| `CSP_ALERT_WEBHOOK_URL` | Facultative | Webhook Discord, Slack ou ntfy alerté des violations de la CSP (fréquence limitée) |
| `NEXT_PUBLIC_SITE_NAME` / `NEXT_PUBLIC_OG_NAME` / `NEXT_PUBLIC_OG_HEADLINE` | Facultative | Nom du site, nom de la personne et titre des métadonnées et des images de partage |
| `NEXT_PUBLIC_BRAND_INITIALS` | Facultative | Initiales du logo (par défaut : `A`) |
| `NEXT_PUBLIC_SITE_LASTMOD` | Facultative | Fixe la date `lastModified` du sitemap (AAAA-MM-JJ) ; par défaut, la date du build |
| `NEXT_PUBLIC_SHOW_TESTIMONIALS` | Facultative | `true` pour afficher les témoignages, à condition que `content/testimonials.ts` en contienne au moins un |

### Commandes

```bash
npm run dev          # Serveur de développement
npm run build        # Build de production
npm run start        # Serveur de production
npm run lint         # ESLint
npm run typecheck    # Vérification TypeScript
npm test             # Tests unitaires Jest
npm run test:e2e     # Tests de navigation Playwright, accessibilité (axe) comprise
```

Les commandes de contenu et d'images (`content:*`, `assets:*`) sont décrites dans [`scripts/README.md`](scripts/README.md).

### Déploiement (Vercel)

1. Importez le dépôt dans [Vercel](https://vercel.com) : l'application est à la racine.
2. Renseignez les variables obligatoires (Production et Preview). Sans variables propres à Preview, les aperçus partagent la base Upstash de production : un incident créé depuis l'`/admin` d'un aperçu arrive dans les données de production, et les compteurs de limitation sont communs.
3. Région : `fra1` (`vercel.json`) ; contrôle quotidien à 8 h UTC.
4. Déployez. Les valeurs `NEXT_PUBLIC_*` sont figées au build : redéployez après chaque modification.

> **Aucune base de données n'est nécessaire.** `docs/archive/supabase/migrations/` garde l'historique de l'ancien schéma, mais ne crée pas toutes les tables dont il dépendait : pour revenir à SQL, partez d'un export du schéma.

### Sécurité

| Domaine | Mesure |
|---------|--------|
| En-têtes HTTP | CSP avec nonce par requête et `'strict-dynamic'`, aucune origine tierce, `frame-src 'none'` ; Trusted Types en mode rapport ; HSTS (2 ans), X-Frame-Options, Referrer-Policy, Permissions-Policy, COOP, CORP ; `X-Powered-By` retiré |
| Données stockées | Redis ne contient que l'historique des contrôles, les incidents, les marqueurs d'invitation et des compteurs pseudonymisés ; messages et témoignages sont envoyés par e-mail, jamais stockés |
| Limitation de fréquence | Sur `/api/contact`, `/api/blog/latest`, `/api/search`, `/api/testimonial-submit`, `/api/revalidate`, `/api/health`, `/api/errors`, `/api/csp-report` et `/admin` ; aucune IP en clair dans Redis. Le comportement en cas de panne de Redis est décrit dans SECURITY.md |
| Administration | HTTP Basic Auth et blocage après 5 échecs en 15 minutes par IP, partagé par le proxy, les actions serveur et la route d'invitation |
| Formulaires | Champ piège et validation côté serveur ; le contact vérifie l'origine, le témoignage exige une invitation signée à usage unique |
| Variables d'environnement | Validées au démarrage avec Zod (`instrumentation.ts` → `lib/env.ts`) |
| Comparaison des secrets | En temps constant, HMAC-SHA256 (`lib/security/timingSafeEqual.ts`) |
| Robots | `robots.txt` exclut `/api/` ; `/cv/` porte l'en-tête `X-Robots-Tag: noindex` et `/admin` exige une authentification |
| Secrets dans Git | gitleaks en CI et avant chaque commit (`.husky/pre-commit`) |

Politique complète et signalement d'une faille : [`SECURITY.md`](SECURITY.md) et [`/.well-known/security.txt`](public/.well-known/security.txt).

### Licence

Code sous licence MIT, voir [LICENSE](LICENSE).
Contenus (textes, CV, photos) © Aïcha Imène DAHOUMANE, tous droits réservés.

---

## English

Professional portfolio of a **Salesforce Developer & Administrator** targeting Salesforce, systems & network administration, and DevOps roles.
A **track toggle** (Salesforce ↔ IT Ops) adapts the hero, skills and projects sections, and the services listed on `/work-with-me`.

**Live → [aicha-imene-dahoumane-portfolio.vercel.app/en](https://aicha-imene-dahoumane-portfolio.vercel.app/en)**

### Screenshots

| Hero — Salesforce | Hero — IT Ops |
|---|---|
| ![Hero — Salesforce](docs/screenshots/hero-salesforce.png) | ![Hero — IT Ops](docs/screenshots/hero-itops.png) |

| About — career timeline | Hybrid profile — Salesforce × IT Ops |
|---|---|
| ![About — career timeline](docs/screenshots/about.png) | ![Hybrid profile — Salesforce × IT Ops](docs/screenshots/hybride.png) |

| Blog listing | Blog article |
|---|---|
| ![Blog listing](docs/screenshots/blog.png) | ![Blog article](docs/screenshots/blog-article.png) |

Generated with `node docs/take-screenshots.js` (Playwright, 1280 × 800, dark theme). Set `SCREENSHOT_BASE_URL` to capture a local build and `SCREENSHOT_ONLY` to refresh a subset.

### Stack

| Layer | Technology |
|-------|-----------|
| Framework | Next.js 16 (App Router) + React 19 + TypeScript 6 |
| Styling | Tailwind CSS 4 (CSS-first `@theme` in `app/globals.css`) + next-themes (dark mode) |
| Fonts | Space Grotesk + Inter, self-hosted variable WOFF2 (`app/fonts/`, SIL OFL 1.1) via `next/font/local` |
| Animations | CSS transitions + IntersectionObserver (scroll-triggered reveals, counters, reduced-motion aware), no animation library |
| i18n | next-intl (EN default / FR / ES) |
| Content | Files in the repository (`content/`, MDX) — projects, blog, about, certifications; among public pages, only `/status` reads Redis (server-side) |
| Backend | No database: Upstash Redis holds the uptime history, the incident dashboard and the single-use invitations. Supabase was retired in October 2026; its scripts and SQL history are archived in `scripts/archive/db/` and `docs/archive/supabase/` (no npm command runs them) |
| Search | Command palette (cmdk) over a static per-locale index; blog full-text search (MiniSearch) |
| Cache / Rate-limit | Upstash Redis (time-limited cache + rate-limiting) |
| Blog | MDX (`@next/mdx`) + gray-matter + rehype/remark + article series |
| Forms | API Routes → Formhook (e-mail delivery, no storage at rest) for contact and testimonials + honeypot + rate-limit |
| Booking | Plain link to a Proton Calendar booking page (no third-party script) |
| Analytics | None — no audience measurement or visitor tracking; performance is checked in CI with Lighthouse CI |
| Monitoring | Vercel Cron (daily at 08:00 UTC) → `/api/cron/ping` → 30-day check history in Upstash Redis (`lib/uptime.ts`) |
| Deployment | Vercel (Hobby) |

### Features

- **Dual-track hero** — Salesforce and IT Ops profiles share the same avatar; text, tags, and accent colors adapt per track
- **Featured projects** — eight projects on the home page, four per track, each with a quantified result; `/projects` lists them all
- **Availability modal** — pulsing "open to work" badge in the hero; click opens a modal detailing contract types, work modes, target roles, and location (FR/EN/ES)
- **Dedicated pages** — `/about`, `/hybride` (hybrid Salesforce × IT Ops profile), `/work-with-me`, `/certifications`, `/blog`, `/projects`, `/status`, `/colophon`, `/uses`, `/salesforce-security` (`/resources` redirects to `/uses`, `/contact` to the home page form)
- **Career timeline** — visual timeline (2022 → present) on the About page
- **Blog** — 13 MDX articles in each of EN / FR / ES, syntax highlighting, copy button, table of contents, reading time, article series, track-filtered homepage preview
- **Article series** — curated reading paths across related articles
- **Certifications page** — completed certifications, in-progress items with target dates, and the roadmap
- **Testimonial form** — signed, single-use invitation links (14 days max) generated from `/admin`; submissions are e-mailed through Formhook, nothing is stored
- **Contact form** — on the home page, rate-limited, honeypot, topic selector; delivered by e-mail through Formhook
- **Booking** — "Book a call" links (hero, contact section, `/work-with-me`, mobile menu) open the Proton Calendar booking page in a new tab
- **Status page** — one automatic check a day (Redis, Formhook, content integrity), checks passed over 30 days, latency sparklines (7 days); services without a dedicated check are listed apart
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

### Getting started

**Prerequisites:** Node.js 24, npm and [gitleaks](https://github.com/gitleaks/gitleaks#installing) 8.19 or later (`brew install gitleaks`, `winget install gitleaks`). The pre-commit hook refuses a commit without gitleaks; `SKIP_GITLEAKS=1` bypasses it deliberately for one commit.

```bash
git clone https://github.com/Aiyeesha/Aicha-Imene-DAHOUMANE-Portfolio.dev.git
cd Aicha-Imene-DAHOUMANE-Portfolio.dev
npm install
cp .env.example .env.local
npm run dev
```

Fill in `.env.local` (see below), then open [http://localhost:3000/en](http://localhost:3000/en).

### Environment variables

Copy `.env.example` to `.env.local` and fill in the values. All `NEXT_PUBLIC_*` variables are exposed to the browser: never put secrets in them.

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

### Scripts

```bash
npm run dev          # Development server
npm run build        # Production build
npm run start        # Production server
npm run lint         # ESLint
npm run typecheck    # TypeScript check
npm test             # Jest unit tests
npm run test:e2e     # Playwright end-to-end tests, incl. axe accessibility checks
```

Content and asset commands (`content:*`, `assets:*`) are listed in [`scripts/README.md`](scripts/README.md).

### Deployment (Vercel)

1. Import the repository in [Vercel](https://vercel.com) (the app lives at the repository root)
2. Configure all required environment variables (Production and Preview). Preview deployments share the production Upstash database unless Preview-scoped variables point to another one: incidents created from `/admin` on a preview land in production data, and rate-limit counters are shared
3. Region: `fra1` (see `vercel.json`); daily cron at 08:00 UTC
4. Deploy — Vercel handles build, CDN, and HTTPS automatically. `NEXT_PUBLIC_*` values are inlined at build time: redeploy after changing one.

> **No database required.** The site runs on Vercel + Upstash Redis + Formhook. If the content ever moves back to SQL, note that `docs/archive/supabase/migrations/` records the former schema history but does not create every table it relied on (`admins`, for instance, predates the migrations): start from a schema dump rather than replaying the migrations on an empty database.

### Security

| Layer | Measure |
|-------|---------|
| HTTP headers | Per-request nonce CSP with `'strict-dynamic'`, no third-party script/style/frame origins, `frame-src 'none'`; Trusted Types in report-only; HSTS (2 yr), X-Frame-Options, Referrer-Policy, Permissions-Policy, COOP, CORP — `X-Powered-By` suppressed |
| Data at rest | No database: Redis holds only the uptime history, the incident dashboard, single-use invitation markers and pseudonymised rate-limit counters; contact messages and testimonials are e-mailed, never stored |
| Rate-limiting | Upstash Redis sliding window on `/api/contact`, `/api/blog/latest`, `/api/search`, `/api/testimonial-submit`, `/api/revalidate`, `/api/health`, `/api/errors`, `/api/csp-report` and `/admin`; identifiers HMAC-pseudonymised (no IP in clear in Redis). Behaviour during a Redis outage is documented in SECURITY.md |
| Admin panel | HTTP Basic Auth + brute-force counter (5 failures / 15 min / IP, fail closed) shared by the proxy, every admin server action and the invitation route (`lib/security/adminLockout.ts`); never cached by the service worker |
| Contact & testimonial forms | Honeypot, server-side input validation, e-mail delivery via Formhook with no storage at rest; contact checks the Origin, testimonials need a signed single-use invitation |
| Privacy | No analytics or tracking; no third-party script; CSP reports logged without query strings |
| Env validation | `instrumentation.ts` → `lib/env.ts` validates all env vars via Zod at server startup — catches missing secrets, invalid URLs, tokens with whitespace |
| Credential comparison | `lib/security/timingSafeEqual.ts` — HMAC-SHA256 timing-safe comparison (Web Crypto API, Edge Runtime compatible) |
| Crawlers | `robots.txt` disallows `/api/`; `/cv/` is served with `X-Robots-Tag: noindex` and `/admin` requires authentication |
| Secrets in Git | gitleaks in CI and in a mandatory pre-commit hook (`.husky/pre-commit`) |

See [`SECURITY.md`](SECURITY.md) for the full security policy and vulnerability disclosure process.
Security contact: [`/.well-known/security.txt`](public/.well-known/security.txt)

### License

MIT — see [LICENSE](LICENSE).
Content (texts, CV, photos) © Aïcha Imène DAHOUMANE — all rights reserved.

---

## Architecture

Les deux schémas ci-dessous sont communs aux deux langues ; leurs commentaires sont en anglais, comme dans le code.
The two diagrams below are shared by both languages.

### Vue d'ensemble · Overview

```
Browser
  │
  ├─ Next.js 16 (App Router — SSR on every request, no ISR: CSP nonce)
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
  │     Rate-limit: portfolio:rl:{contact,blog,search,testimonial,admin,errors,
  │                 revalidate,csp-report,csp-alert,
  │                 server-error-alert}
  │                 (identifiers HMAC-pseudonymised with IP_HASH_SALT)
  │     Cache:      portfolio:uptime:* (/status views, 1 to 5 min)
  │     Uptime:     portfolio:uptime:history (sorted set, one batch per day, 30 days)
  │     Incidents:  portfolio:incidents (index) + portfolio:incident:<uuid> (JSON)
  │     Invites:    single-use testimonial invitations (SET NX)
  │
  └─ Vercel
        CDN (static assets, RSS feeds)
        Cron jobs (vercel.json)
```

### Arborescence · Project structure

```
.
├── instrumentation.ts          # Next.js server startup hook — runs lib/env.ts validation
├── app/
│   ├── [locale]/               # Locale-scoped pages (App Router)
│   │   ├── page.tsx            # One-page landing (home)
│   │   ├── about/              # About page + opengraph-image.tsx
│   │   ├── hybride/            # Hybrid Salesforce × IT Ops profile + opengraph-image.tsx
│   │   ├── work-with-me/       # Recruiter page (services, contract types, FAQ, booking link)
│   │   ├── certifications/     # Certifications & Diplomas + opengraph-image.tsx
│   │   ├── blog/               # Blog index + [slug] post pages + tags/
│   │   ├── projects/           # Projects [slug] detail pages + opengraph-image.tsx
│   │   ├── status/             # Public status page (daily checks, 30-day history, sparklines)
│   │   ├── salesforce-security/ # Salesforce security page (sharing, FLS, Apex) + opengraph-image.tsx
│   │   ├── security/           # Security acknowledgments (linked from security.txt)
│   │   ├── colophon/           # Full stack documentation
│   │   ├── uses/               # Setup, tools & references + opengraph-image.tsx; /resources redirects here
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
│   │   ├── cron/ping/          # Vercel Cron (daily 08:00 UTC) → Redis uptime history
│   │   ├── errors/             # Client JS error reports (GlobalErrorHandler → sendBeacon)
│   │   ├── health/             # Redis + Formhook + content checks
│   │   ├── csp-report/         # CSP violation reports (query strings stripped before logging)
│   │   ├── blog/latest/        # Latest posts API (locale whitelist)
│   │   ├── search/             # Blog full-text search (MiniSearch, query capped at 64 chars)
│   │   ├── palette-index/      # ⌘K palette index per locale (static, generateStaticParams)
│   │   ├── revalidate/         # revalidatePath (manual call or webhook)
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
├── components/                 # Reusable React components (Server + Client); navbar/ holds the header menus
├── content/
│   ├── blog/
│   │   ├── posts/{en,fr,es}/   # 13 MDX articles × 3 locales
│   │   ├── registry.ts         # Article metadata registry
│   │   ├── series.ts           # Article series definitions
│   │   └── toc.ts              # Table of contents utilities
│   ├── about.ts                # Static about content (FR / EN / ES)
│   ├── projects.ts             # Project cards (source of truth)
│   ├── projectDetails.ts       # Detail-page types; assembles project-details/<slug>.ts (one file per project)
│   ├── projects/               # Optional MDX case studies per project slug
│   ├── certifications.ts       # Certifications and booked exams (`taken` confirmed by hand)
│   ├── homeFeatured.ts         # The 8 projects of the home page (4 per track)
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
│   ├── availability.ts         # Contract end and start date, switched automatically by the date
│   ├── env.ts                  # Zod env validation (called from instrumentation.ts)
│   ├── social.ts               # LinkedIn / GitHub URL sanitization (single source)
│   ├── booking.ts              # Proton Calendar booking link (default + env override)
│   └── ratelimit.ts / redis.ts / cache.ts  # ratelimit.ts also pseudonymises keys (HMAC)
├── messages/
│   ├── en.json                 # English translations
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
