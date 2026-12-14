// lib/contentChecks.ts
// --------------------
// Consistency checks on the project content in content/ (the source of truth
// since the projects left Supabase). Used by the health checks (lib/health.ts,
// shown on /status) and by the /admin dashboard.
//
//   - featuredWithoutContent: a published, featured project must have a case
//     study in every locale (structured sections or an MDX file);
//   - securityProjectCount: at least one published project must keep
//     isSecurity, the flag behind the "Security" cluster links;
//   - projectTranslationGaps: FR/ES title or subtitle missing, or identical
//     to the English one (never translated).

import { createHash } from "node:crypto";
import { allPublished, type ProjectLocale } from "@/lib/data/projectsSource";
import { projects as CARD_PROJECTS } from "@/content/projects";
import { projectDetails } from "@/content/projectDetails";
import { hasProjectMdx } from "@/lib/data/projectMdx";

const LOCALES: ProjectLocale[] = ["en", "fr", "es"];

export type ContentGap = { slug: string; locale: ProjectLocale };

export function featuredWithoutContent(hasMdx: (slug: string) => boolean = hasProjectMdx): ContentGap[] {
  const gaps: ContentGap[] = [];
  for (const locale of LOCALES) {
    for (const p of allPublished(locale)) {
      if (p.featured && (p.sections?.length ?? 0) === 0 && !hasMdx(p.slug)) {
        gaps.push({ slug: p.slug, locale });
      }
    }
  }
  return gaps;
}

export function securityProjectCount(): number {
  return allPublished("en").filter((p) => p.is_security).length;
}

export type TranslationGap = {
  slug: string;
  locale: "fr" | "es";
  field: "title" | "heroSubtitle";
  reason: "missing" | "matches_en";
};

const norm = (s: string | null | undefined) => (s ?? "").trim().toLowerCase();

/** A list of product names ("Datto RMM · Splashtop") reads the same in every language. */
export const isLanguageNeutral = (s: string | null | undefined) => (s ?? "").includes(" · ");

export function projectTranslationGaps(): TranslationGap[] {
  const details = new Map(projectDetails.map((d) => [d.slug, d.locales]));
  const gaps: TranslationGap[] = [];
  for (const card of CARD_PROJECTS) {
    if ((card.status ?? "published") !== "published") continue;
    const locales = details.get(card.slug);
    const en = locales?.en;
    for (const locale of ["fr", "es"] as const) {
      const block = locales?.[locale];
      for (const field of ["title", "heroSubtitle"] as const) {
        const value = block?.[field];
        const source = en?.[field] ?? (field === "title" ? card.title : card.excerpt);
        if (!norm(value)) gaps.push({ slug: card.slug, locale, field, reason: "missing" });
        else if (norm(source) && norm(value) === norm(source) && !isLanguageNeutral(value)) gaps.push({ slug: card.slug, locale, field, reason: "matches_en" });
      }
    }
  }
  return gaps;
}

// ── Publication rules (also run by npm run content:safety) ──────────────────

/**
 * The author's own side projects that must never appear on the site: never
 * published nor given a live URL, whoever edits content/projects.ts. The rule
 * has no end date.
 *
 * The repository is public, so the slugs are stored as SHA-256 hashes, never
 * in clear. To add one: node -e "console.log(require('crypto').createHash('sha256').update('<slug>').digest('hex'))"
 */
export const SAAS_EMBARGO_SLUG_HASHES = [
  "3b7d8b6cd1ddfd38572391a4ccf9574ef9abb6f2485a3eaea0c13ce87e8de60a",
  "d8afd5ce529d219dc65a9ea5120e03437009fdde45ad70b9890341c4ad163692",
] as const;

export function isEmbargoedSlug(slug: string): boolean {
  const hash = createHash("sha256").update(slug).digest("hex");
  return (SAAS_EMBARGO_SLUG_HASHES as readonly string[]).includes(hash);
}

export type EmbargoViolation = { slug: string; status: string; liveUrl: string | null };

export function saasEmbargoViolations(): EmbargoViolation[] {
  return CARD_PROJECTS
    .filter((p) => isEmbargoedSlug(p.slug))
    .filter((p) => (p.status ?? "published") === "published" || Boolean(p.liveUrl))
    .map((p) => ({ slug: p.slug, status: p.status ?? "published", liveUrl: p.liveUrl ?? null }));
}

export type ParityGap = { slug: string; missing: ProjectLocale[] };

/** Published projects without a content block (title) in each of en/fr/es. */
export function localeParityGaps(): ParityGap[] {
  const details = new Map(projectDetails.map((d) => [d.slug, d.locales]));
  const gaps: ParityGap[] = [];
  for (const card of CARD_PROJECTS) {
    if ((card.status ?? "published") !== "published") continue;
    const locales = details.get(card.slug);
    const missing = LOCALES.filter((l) => !norm(locales?.[l]?.title));
    if (missing.length > 0) gaps.push({ slug: card.slug, missing });
  }
  return gaps;
}
