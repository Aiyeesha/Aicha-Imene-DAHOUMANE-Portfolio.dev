// __tests__/projects-page.test.tsx
// /projects lists every published project directly; tabs, theme filters and
// search narrow the list.

jest.mock("@/app/[locale]/providers", () => ({
  useTrack: () => ({ track: "itops", setTrack: jest.fn() }),
}));
let mockTab = "";
jest.mock("next/navigation", () => ({
  usePathname: () => "/fr/projects",
  useSearchParams: () => new URLSearchParams(mockTab),
}));

import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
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
  it("met en avant les projets choisis et replie les autres", () => {
    mockTab = "tab=itops";
    const { container } = setup();
    const itops = published.filter((p) => p.track === "itops");
    const others = container.querySelector("details")!;
    expect(others.open).toBe(false);
    expect(cards(others)).toBe(itops.filter((p) => !p.featured && !p.is_bridge).length);
    expect(cards(container)).toBe(published.filter((p) => p.track === "itops").length);
  });

  it("l'onglet Sécurité affiche tous ses projets", () => {
    mockTab = "tab=security";
    const { container } = setup();
    expect(cards(container)).toBe(published.filter((p) => p.is_security).length);
  });

  it("un filtre par thème réduit la liste ; « Tous » la rétablit", async () => {
    mockTab = "tab=itops";
    const user = userEvent.setup();
    const { container } = setup();
    const total = cards(container);
    const filters = screen.getAllByRole("button", { pressed: false });
    await user.click(filters[0]);
    expect(filters[0]).toHaveAttribute("aria-pressed", "true");
    expect(cards(container)).toBeGreaterThan(0);
    expect(cards(container)).toBeLessThan(total);

    await user.click(screen.getAllByRole("button", { pressed: false })[0]);
    expect(cards(container)).toBe(total);
  });

  it("une recherche sans résultat propose de réinitialiser", async () => {
    mockTab = "tab=itops";
    const user = userEvent.setup();
    const { container } = setup();
    const total = cards(container);
    await user.type(screen.getByRole("searchbox"), "zzzz-introuvable");
    expect(cards(container)).toBe(0);
    await user.click(screen.getByRole("button", { name: "resetFilters" }));
    expect(cards(container)).toBe(total);
    expect(screen.getByRole("searchbox")).toHaveValue("");
  });

  it("les flèches passent d'un onglet à l'autre et remettent les filtres à zéro", async () => {
    mockTab = "tab=bridge";
    const user = userEvent.setup();
    const { container } = setup();
    await user.type(screen.getByRole("searchbox"), "zzzz-introuvable");
    screen.getByRole("tab", { selected: true }).focus();
    await user.keyboard("{ArrowRight}");
    expect(screen.getByRole("tab", { selected: true })).toHaveFocus();
    expect(screen.getByRole("tab", { selected: true })).toHaveTextContent("tabSecurity");
    expect(cards(container)).toBe(published.filter((p) => p.is_security).length);
  });
});
