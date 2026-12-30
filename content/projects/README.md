# Études de cas (MDX) · Project case studies (MDX)

**[Français](#français) · [English](#english)**

## Français

Les études de cas détaillées sont ici, dans un dossier par projet :

```
content/projects/<slug>/
  en.mdx
  fr.mdx
  es.mdx
```

Chaque fichier commence par un en-tête YAML (`title`, `heroSubtitle`), suivi de
l'étude de cas en Markdown/MDX. Quand un projet a un fichier MDX, sa page
(`app/[locale]/projects/[slug]/page.tsx`) l'affiche **à la place** des
`sections[]` de `content/projectDetails.ts`.

Les projets sans dossier MDX continuent d'utiliser `sections[]` : les deux
formats coexistent.

Les images d'un fichier MDX utilisent un chemin local :
`/projects/<slug>/<fichier>` (enregistrées dans `public/projects/<slug>/`).

Détection : `lib/data/projectMdx.ts`. Le rendu suit celui du blog
(`app/[locale]/blog/[slug]/page.tsx`) : un `import()` dynamique du module
`.mdx` compilé.

## English

Deep-dive case studies live here, one folder per project slug:

```
content/projects/<slug>/
  en.mdx
  fr.mdx
  es.mdx
```

Each file has YAML frontmatter (`title`, `heroSubtitle`) followed by the case
study body in Markdown/MDX. When a project has an MDX file, the detail page
(`app/[locale]/projects/[slug]/page.tsx`) renders it **instead of** the
structured `sections[]` in `content/projectDetails.ts`.

Projects without an MDX folder keep using `sections[]` — both paths coexist.

Images referenced from an MDX file use repo-local paths:
`/projects/<slug>/<file>` (committed under `public/projects/<slug>/`).

Detection logic: `lib/data/projectMdx.ts`. Rendering mirrors the blog
(`app/[locale]/blog/[slug]/page.tsx`) — a dynamic `import()` of the compiled
`.mdx` module.
