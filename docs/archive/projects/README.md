# Projets archivés · Archived projects

## Français

Images des projets de formation retirés de la galerie : Heme Biotech, Parkit et Poch'Lib. Leurs textes restent dans `content/projects.ts` (statut `draft`), `content/projectHighlights.ts` et `content/project-details/`.

Pour republier un projet :

1. Remettez son dossier d'images dans `public/projects/`, puis lancez `npm run assets:manifest`.
2. Passez son statut à `published` dans `content/projects.ts`.
3. Ajoutez son identifiant dans `lib/data/publishedSlugs.ts`.
4. Retirez sa redirection dans `next.config.mjs`.
5. Donnez-lui une catégorie couverte par `lib/projectFilters.ts`.

## English

Images of the training projects removed from the gallery: Heme Biotech, Parkit and Poch'Lib. Their texts remain in `content/projects.ts` (status `draft`), `content/projectHighlights.ts` and `content/project-details/`.

To publish a project again:

1. Move its image folder back to `public/projects/`, then run `npm run assets:manifest`.
2. Set its status to `published` in `content/projects.ts`.
3. Add its slug to `lib/data/publishedSlugs.ts`.
4. Remove its redirect from `next.config.mjs`.
5. Give it a category covered by `lib/projectFilters.ts`.
