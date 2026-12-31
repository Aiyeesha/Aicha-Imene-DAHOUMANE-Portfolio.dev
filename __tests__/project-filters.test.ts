// __tests__/project-filters.test.ts
// Theme filters of the Projects page (lib/projectFilters.ts): short lists,
// translated labels, and no published project left without a filter.

import { projects } from "@/content/projects";
import { PROJECT_FILTERS, filtersFor, matchesFilter } from "@/lib/projectFilters";
import { tCategory } from "@/i18n/projectTaxonomy";

const published = projects.filter((p) => p.status === "published");
const track = (name: string) => published.filter((p) => p.track === name);

describe("filtres de la page Projets", () => {
  it("chaque projet publié correspond à au moins un filtre", () => {
    const names = Object.keys(PROJECT_FILTERS);
    expect(published.filter((p) => !names.some((f) => matchesFilter(p, f))).map((p) => p.slug)).toEqual([]);
  });

  it("8 filtres au plus par parcours", () => {
    expect(filtersFor(track("itops"))).toHaveLength(7);
    expect(filtersFor(track("salesforce")).length).toBeLessThanOrEqual(8);
  });

  it("masque un filtre qui retient tous les projets de l'onglet", () => {
    expect(filtersFor(published.filter((p) => p.isSecurity))).not.toContain("Security");
  });

  it("les libellés sont traduits en français et en espagnol", () => {
    for (const f of Object.keys(PROJECT_FILTERS).filter((x) => x !== "Backup")) {
      expect([f, tCategory(f, "en")]).toEqual([f, f]);
      expect([f, tCategory(f, "fr") !== f]).toEqual([f, true]);
      expect([f, tCategory(f, "es") !== f]).toEqual([f, true]);
    }
  });
});
