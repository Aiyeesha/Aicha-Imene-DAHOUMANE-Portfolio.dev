/**
 * @jest-environment node
 */
// __tests__/content-checks.test.ts
// Consistency checks on content/ that replaced the Supabase queries of the
// health checks and of /admin (lib/contentChecks.ts).

import {
  SAAS_EMBARGO_SLUG_HASHES,
  featuredWithoutContent,
  isEmbargoedSlug,
  isLanguageNeutral,
  localeParityGaps,
  saasEmbargoViolations,
  projectTranslationGaps,
  securityProjectCount,
} from "@/lib/contentChecks";
import { allPublished } from "@/lib/data/projectsSource";

describe("lib/contentChecks", () => {
  it("ne signale aucun projet mis en avant sans étude de cas (contenu actuel)", () => {
    expect(featuredWithoutContent()).toEqual([]);
  });

  it("signale un projet mis en avant sans sections quand son MDX est introuvable", () => {
    const featuredWithMdxOnly = allPublished("en").filter((p) => p.featured && (p.sections?.length ?? 0) === 0);
    // Without any MDX file on disk, these projects would be reported in every locale.
    const gaps = featuredWithoutContent(() => false);
    for (const p of featuredWithMdxOnly) {
      expect(gaps).toContainEqual({ slug: p.slug, locale: "en" });
    }
  });

  it("garde au moins un projet du cluster Sécurité", () => {
    expect(securityProjectCount()).toBeGreaterThan(0);
  });

  it("respecte l'embargo des SaaS, sans date de fin", () => {
    expect(saasEmbargoViolations()).toEqual([]);
    expect(SAAS_EMBARGO_SLUG_HASHES.length).toBeGreaterThan(0);
  });

  it("stocke les slugs sous embargo en empreintes SHA-256, jamais en clair", () => {
    for (const h of SAAS_EMBARGO_SLUG_HASHES) expect(h).toMatch(/^[0-9a-f]{64}$/);
    expect(isEmbargoedSlug("flow-orchestration")).toBe(false);
  });

  it("publie chaque projet dans les trois langues", () => {
    expect(localeParityGaps()).toEqual([]);
  });

  it("ne signale pas une liste d'outils identique dans toutes les langues", () => {
    expect(isLanguageNeutral("Datto RMM · Splashtop · MalwareBytes")).toBe(true);
    expect(isLanguageNeutral("Supervision of a client fleet")).toBe(false);
    expect(projectTranslationGaps().filter((g) => g.slug === "it-ops-rmm-supervision")).toEqual([]);
  });

  it("décrit chaque écart de traduction par slug, langue, champ et cause", () => {
    for (const gap of projectTranslationGaps()) {
      expect(["fr", "es"]).toContain(gap.locale);
      expect(["title", "heroSubtitle"]).toContain(gap.field);
      expect(["missing", "matches_en"]).toContain(gap.reason);
    }
  });
});
