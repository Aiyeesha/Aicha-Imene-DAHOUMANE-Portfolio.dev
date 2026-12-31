// lib/projectFilters.ts
// ---------------------
// Theme filters of the Projects page. The categories in content/projects.ts
// are fine-grained (33 of them, many used once): each filter groups several,
// so a tab shows a handful of buttons. A project can match several filters.
//
// Labels (FR/EN/ES) are in CATEGORY_LABELS, i18n/projectTaxonomy.ts.
// __tests__/project-filters.test.ts checks that every published project has
// at least one filter.

type Categorised = { categories?: string[] | null };

/** Filter name → categories it covers, in display order. */
export const PROJECT_FILTERS: Record<string, readonly string[]> = {
  "Security": ["Security", "Incident Response", "Detection Engineering", "Vulnerability Management", "Risk Management"],
  "Network": ["Network"],
  "Monitoring": ["Monitoring", "Operations"],
  "Workstations & support": ["Endpoint", "IT Support"],
  "DevOps & deployment": ["DevOps", "Deployment"],
  "Systems & virtualization": ["Systems", "Virtualization"],
  "Backup": ["Backup"],
  "Apex back-end": ["Back-end", "Performance"],
  "Solution design": ["Architecture", "Solution"],
  "Migration & maintenance": ["Migration", "Maintenance"],
  "Luxury & Fashion": ["Luxury & Fashion"],
};

export function matchesFilter(project: Categorised, filter: string): boolean {
  return (project.categories ?? []).some((c) => PROJECT_FILTERS[filter]?.includes(c));
}

/**
 * Filters worth showing for a list of projects: those matching at least one
 * project but not all of them (a "Security" filter is useless in the
 * Security tab).
 */
export function filtersFor(projects: readonly Categorised[]): string[] {
  return Object.keys(PROJECT_FILTERS).filter((f) => {
    const count = projects.filter((p) => matchesFilter(p, f)).length;
    return count > 0 && count < projects.length;
  });
}
