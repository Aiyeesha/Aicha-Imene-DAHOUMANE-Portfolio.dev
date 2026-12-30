# Scripts

**[Français](#français) · [English](#english)**

## Français

Scripts utilitaires, classés par thème. Lancez chaque commande depuis la racine du dépôt.
Les scripts lisent `.env.local` (ou `.env`).

### `content/` : contenu du site

| Commande | Script | Rôle |
|---|---|---|
| `npm run content:safety` | `check-publish-safety.ts` | Vérifie `content/` : présence des projets publiés en français, anglais et espagnol, et embargo SaaS (règles dans `lib/contentChecks.ts`, testées aussi à chaque PR). Lancé chaque jour par `.github/workflows/content-publish-safety.yml`, sans secret. |
| `npm run content:cv` | `generate-cv-pdf.mjs` | Génère les 18 CV en PDF de `public/cv/` à partir de leurs sources HTML (Puppeteer). Le HTML est écrit à la main : modifiez-le d'abord (titre dans `lib/identity.ts`), puis régénérez ; `__tests__/cv-consistency.test.ts` compare le HTML au site. Sans navigateur téléchargé, indiquez un Chrome ou Chromium local dans `PUPPETEER_EXECUTABLE_PATH`. |

### `assets/` : images et manifestes générés

| Commande | Script | Rôle |
|---|---|---|
| `npm run assets:manifest` | `generate-project-assets.mjs` | Régénère `content/project-assets.json` (projets avec logo et couverture). À relancer après un ajout ou un retrait. |
| `npm run assets:optimize` | `optimize-images.mjs` | Convertit les images de `public/projects/` en WebP dans `public/projects-optimized/` (ignoré par Git) ; recopiez celles à garder. |

### `privacy/` : masquage avant publication

| Commande | Script | Rôle |
|---|---|---|
| `npm run assets:redact` | `redact-screenshots.mjs` | Repère (OCR) et floute les IP, e-mails, domaines, numéros de téléphone et identifiants Salesforce des captures. `-- --dry-run` donne un aperçu, `-- --folder <slug>` se limite à un projet. |
| — | `redact-certifications.py` | Couvre les données personnelles des diplômes de rectangles opaques : `python3 scripts/privacy/redact-certifications.py <originaux> public/certifications`. |

### Anciens outils Supabase : archivés

Le site n'utilise plus de base de données : les contenus sont dans `content/`, l'historique des contrôles et les incidents dans Upstash Redis. Les anciens scripts sont archivés dans `scripts/archive/db/` et l'historique SQL dans `docs/archive/supabase/`, pour référence seulement : aucune commande npm ne les lance, `@supabase/supabase-js` n'est plus installé, et l'archive est exclue du typage et du lint. Pour en réutiliser un, réinstallez le client et lancez-le avec `npx tsx`.

### `tooling/` : build et installation

| Commande | Script | Rôle |
|---|---|---|
| `postinstall` (automatique) | `fix-nested-sharp.mjs` | Retire la copie vulnérable de `sharp` imposée par Next.js. |

### `archive/` : plus utilisés

Gardés pour référence, voir [`archive/README.md`](archive/README.md). Ne pas les lancer.

## English

Utility scripts, grouped by theme. Run every command from the repository root.
Scripts read `.env.local` (or `.env`).

### `content/` — site content

| Command | Script | Purpose |
|---|---|---|
| `npm run content:safety` | `check-publish-safety.ts` | Checks `content/`: FR/EN/ES parity of published projects and the SaaS embargo (rules in `lib/contentChecks.ts`, also tested on every PR). Run daily by `.github/workflows/content-publish-safety.yml`, no secret needed. |
| `npm run content:cv` | `generate-cv-pdf.mjs` | Builds the 18 CV PDFs of `public/cv/` from their HTML sources (Puppeteer). The HTML is hand-written: edit it first (headline from `lib/identity.ts`), then regenerate; `__tests__/cv-consistency.test.ts` checks the HTML against the site. Without a downloaded browser, set `PUPPETEER_EXECUTABLE_PATH` to a local Chrome/Chromium. |

### `assets/` — images and generated manifests

| Command | Script | Purpose |
|---|---|---|
| `npm run assets:manifest` | `generate-project-assets.mjs` | Regenerates `content/project-assets.json` (projects with a logo and a cover). Re-run after adding or removing one. |
| `npm run assets:optimize` | `optimize-images.mjs` | Converts `public/projects/` images to WebP into `public/projects-optimized/` (git-ignored); copy back what you keep. |

### `privacy/` — redaction before publishing

| Command | Script | Purpose |
|---|---|---|
| `npm run assets:redact` | `redact-screenshots.mjs` | OCR + blur of IPs, emails, domains, phone numbers and Salesforce ids in project screenshots. `-- --dry-run` previews, `-- --folder <slug>` limits to one project. |
| — | `redact-certifications.py` | Covers personal data on diploma scans with opaque rectangles: `python3 scripts/privacy/redact-certifications.py <originals> public/certifications`. |

### Former Supabase tooling — archived

The site no longer uses a database: projects, the About page and certifications live in `content/`, the uptime history and incidents in Upstash Redis. The scripts that maintained the former Supabase copy are archived in `scripts/archive/db/` and the SQL history in `docs/archive/supabase/`. They are kept for reference only: no npm command runs them, `@supabase/supabase-js` is no longer installed, and the archive is excluded from the typecheck and the lint. To revive one, reinstall the client and run it with `npx tsx`.

### `tooling/` — build and install

| Command | Script | Purpose |
|---|---|---|
| `postinstall` (automatic) | `fix-nested-sharp.mjs` | Removes the vulnerable nested copy of `sharp` pinned by Next.js. |

### `archive/` — no longer used

Kept for reference only, see [`archive/README.md`](archive/README.md). Do not run them.
