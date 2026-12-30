# Archives SQL, pour référence seulement · Archived SQL, reference only

**[Français](#français) · [English](#english)**

## Français

Les pages de projets viennent de `content/` (`content/projects.ts`,
`content/projectDetails.ts`), et non plus de la table `public.projects`. Ces
fichiers ont rempli ou corrigé cette table à d'anciennes étapes ; ils ont tous
été appliqués et ne sont gardés que pour l'historique. Ne les relancez pas :
ils écraseraient la copie du contenu dans Supabase.

- `one-off/` : corrections ponctuelles (études de cas, galeries, ordre, anciens slugs).
- `seeds/` : premières lignes des anciennes tables.

Le site n'utilise plus Supabase depuis octobre 2026. Tout le dossier
`supabase/` n'est gardé que pour un éventuel retour à une base SQL.

## English

The project pages are served from `content/` (`content/projects.ts`,
`content/projectDetails.ts`), no longer from the `public.projects` table.
These files filled or patched that table at earlier stages; they have all been
applied and are kept for history only. Do not re-run them: they would
overwrite the current copy of the content in Supabase.

- `one-off/` — one-off fixes (case studies, galleries, sort order, old slugs).
- `seeds/` — initial project rows of the former tables.

The site no longer uses Supabase (retired in October 2026). The whole
`supabase/` folder, `supabase/migrations/` and
`supabase/maintenance/retention.sql` included, is kept only for a possible
return to a SQL database.
