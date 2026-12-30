// __tests__/projects-page.test.tsx
// /projects lists every published project directly.

jest.mock("@/app/[locale]/providers", () => ({
  useTrack: () => ({ track: "itops", setTrack: jest.fn() }),
}));
let mockTab = "";
jest.mock("next/navigation", () => ({
  usePathname: () => "/fr/projects",
  useSearchParams: () => new URLSearchParams(mockTab),
}));

import { render } from "@testing-library/react";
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

describe("Page Projets : tous les projets", () => {
  it("affiche directement tous les projets du parcours", () => {
    mockTab = "tab=itops";
    const { container } = setup();
    expect(container.querySelector("details")).toBeNull();
    expect(cards(container)).toBe(published.filter((p) => p.track === "itops").length);
  });

  it("l'onglet Sécurité affiche tous ses projets", () => {
    mockTab = "tab=security";
    const { container } = setup();
    expect(cards(container)).toBe(published.filter((p) => p.is_security).length);
  });
});
