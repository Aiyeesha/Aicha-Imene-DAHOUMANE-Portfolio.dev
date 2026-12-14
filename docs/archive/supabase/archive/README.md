# Archived SQL — reference only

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
