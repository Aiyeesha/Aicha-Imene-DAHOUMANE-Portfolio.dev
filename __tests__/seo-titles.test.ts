/**
 * @jest-environment node
 */
// __tests__/seo-titles.test.ts
// No blog post or project <title> goes over TITLE_MAX (lib/seo.ts), once the
// short titles of content/seoTitles.ts are applied; and every short title
// still points at a published post or project.

import { readAllPosts } from "@/content/blog/fs";
import { allPublished } from "@/lib/data/projectsSource";
import { BLOG_SEO_TITLES, PROJECT_SEO_TITLES, seoTitle } from "@/content/seoTitles";
import { TITLE_MAX, pageTitle } from "@/lib/seo";

const LOCALES = ["en", "fr", "es"] as const;
const len = (s: string) => [...s].length;

describe("<title> length", () => {
  for (const locale of LOCALES) {
    it(`${locale}: blog posts stay within ${TITLE_MAX} characters`, () => {
      const tooLong = readAllPosts(locale)
        .map((p) => ({ slug: p.slug, title: seoTitle("blog", p.slug, locale) ?? p.title }))
        .filter((p) => len(p.title) > TITLE_MAX)
        .map((p) => `${p.slug} (${len(p.title)}): ${p.title}`);
      expect(tooLong).toEqual([]);
    });

    it(`${locale}: projects stay within ${TITLE_MAX} characters`, () => {
      const tooLong = allPublished(locale)
        .map((p) => ({ slug: p.slug, title: pageTitle(seoTitle("project", p.slug, locale) ?? p.title) }))
        .filter((p) => len(p.title) > TITLE_MAX)
        .map((p) => `${p.slug} (${len(p.title)}): ${p.title}`);
      expect(tooLong).toEqual([]);
    });
  }

  it("short titles only target published posts and projects", () => {
    const posts = new Set(readAllPosts("en").map((p) => p.slug));
    const projects = new Set(allPublished("en").map((p) => p.slug));
    expect(Object.keys(BLOG_SEO_TITLES).filter((s) => !posts.has(s))).toEqual([]);
    expect(Object.keys(PROJECT_SEO_TITLES).filter((s) => !projects.has(s))).toEqual([]);
  });
});
