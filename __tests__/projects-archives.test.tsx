// __tests__/projects-archives.test.tsx
// /projects: highlighted projects first, the others folded under "Archives";
// a search or the Security tab lists every matching project directly.

jest.mock("@/app/[locale]/providers", () => ({
  useTrack: () => ({ track: "itops", setTrack: jest.fn() }),
}));
let mockTab = "";
jest.mock("next/navigation", () => ({
  usePathname: () => "/fr/projects",
  useSearchParams: () => new URLSearchParams(mockTab),
}));

import { fireEvent, render, screen } from "@testing-library/react";
import ProjectsSection from "@/components/ProjectsSection";
import { toProjectCards } from "@/lib/data/projectCards";
import { allPublished } from "@/lib/data/projectsSource";

beforeAll(() => {
  class NoopObserver {
    observe() {}
    unobserve() {}
    disconnect() {}
    takeRecords() { return []; }
  }
  Object.assign(window, {
    IntersectionObserver: NoopObserver,
    matchMedia: () => ({ matches: false, addEventListener() {}, removeEventListener() {} }),
  });
});

const published = allPublished("fr");
const setup = () =>
  render(<ProjectsSection projects={toProjectCards(published)} locale="fr" includeFeatured />);
const cards = (root: ParentNode) => root.querySelectorAll("h2").length;

describe("Page Projets : sélection et archives", () => {
  beforeEach(() => { mockTab = ""; });

  it("met en avant 8 projets, 4 par parcours", () => {
    const featured = published.filter((p) => p.featured);
    expect(featured).toHaveLength(8);
    expect(featured.filter((p) => p.track === "salesforce")).toHaveLength(4);
  });

  it("range les autres projets du parcours dans les archives, sans en perdre", () => {
    const { container } = setup();
    const archives = container.querySelector("details")!;
    const itops = published.filter((p) => p.track === "itops");
    expect(archives).not.toHaveAttribute("open");
    expect(cards(archives)).toBe(itops.length - 4);
    expect(cards(container)).toBe(itops.length);
  });

  it("la recherche porte aussi sur les projets archivés", () => {
    const { container } = setup();
    fireEvent.change(screen.getByRole("searchbox"), { target: { value: "pfsense" } });
    expect(container.querySelector("details")).toBeNull();
    expect(cards(container)).toBeGreaterThan(0);
  });

  it("l'onglet Sécurité affiche tous ses projets, sans archives", () => {
    mockTab = "tab=security";
    const { container } = setup();
    expect(container.querySelector("details")).toBeNull();
    expect(cards(container)).toBe(published.filter((p) => p.is_security).length);
  });
});
