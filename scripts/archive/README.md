# Scripts archivés, ne pas lancer · Archived scripts, do not run

**[Français](#français) · [English](#english)**

## Français

Ces scripts datent d'anciennes étapes du projet. Ils sont gardés pour référence
(historique, articles, études de cas) et ne sont plus reliés à aucune commande
npm. Leurs commentaires d'en-tête indiquent encore leurs anciens chemins.

| Script | Raison de l'archivage |
|---|---|
| `apply-supabase-sql.ts` (ancien `npm run db:migrate`) | Rejoue les anciennes migrations `001` à `008` d'après une liste figée. **Dangereux aujourd'hui** : `003` et `004` recréeraient des règles `anon` supprimées depuis. |
| `sync-project-assets.mjs` | Déplacement unique des images de Supabase Storage vers `public/projects/`, déjà fait. |
| `upload-to-supabase-storage.mjs` (ancien `npm run images:upload`) | Envoyait les images vers Supabase Storage, que le site n'utilise plus : Vercel les sert depuis `public/`. |
| `upload-project-screenshots.mjs` | Même chose : envoi vers Supabase Storage. |
| `test-supabase-public.ts` | Test ponctuel de connexion avec la clé publique, remplacé par `/api/health` et `/status`. |

## English

These scripts belong to former stages of the project. They are kept for
reference (history, articles, case studies) and are no longer wired to any
npm command. Their header comments still show their former paths.

| Script | Why it is archived |
|---|---|
| `apply-supabase-sql.ts` (was `npm run db:migrate`) | Replays the legacy migrations `001`–`008` from a hard-coded list. **Dangerous today**: `003` and `004` would recreate the `anon` policies removed since. Migrations are applied with the Supabase CLI (`supabase db push`). |
| `sync-project-assets.mjs` | One-shot move of the images from Supabase Storage to `public/projects/`, already done. |
| `upload-to-supabase-storage.mjs` (was `npm run images:upload`) | Uploaded images to Supabase Storage, which the site no longer uses (images are served by Vercel from `public/`). |
| `upload-project-screenshots.mjs` | Same: upload to Supabase Storage. |
| `test-supabase-public.ts` | Ad-hoc connectivity check of the public key; `/api/health` and `/status` cover it. |
