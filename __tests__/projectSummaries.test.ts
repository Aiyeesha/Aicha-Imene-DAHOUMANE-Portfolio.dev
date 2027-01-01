// __tests__/projectSummaries.test.ts
// Summaries stay short, complete in the three languages, and tied to a
// published project.
import { getProjectSummary, summarySlugs, METHODS_USED_AT_WORK, WORK_PROJECT_SLUG } from "@/content/projectSummaries";
import { projects } from "@/content/projects";

describe("projectSummaries", () => {
  it.each(summarySlugs)("%s: published project, short sentences in fr/en/es", (slug) => {
    expect(projects.find((p) => p.slug === slug)?.status).toBe("published");
    for (const locale of ["fr", "en", "es"]) {
      for (const text of Object.values(getProjectSummary(slug, locale)!)) {
        expect(text.length).toBeGreaterThan(20);
        expect(text.length).toBeLessThanOrEqual(130);
      }
    }
  });

  it("the work project and the projects that link to it are published and have a summary", () => {
    for (const slug of [WORK_PROJECT_SLUG, ...METHODS_USED_AT_WORK]) {
      expect(projects.find((p) => p.slug === slug)?.status).toBe("published");
      expect(getProjectSummary(slug, "fr")).not.toBeNull();
    }
  });

  it("returns null for a project without a summary", () => {
    expect(getProjectSummary("unknown", "fr")).toBeNull();
  });
});
