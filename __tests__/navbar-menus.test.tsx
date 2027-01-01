// __tests__/navbar-menus.test.tsx
// Keyboard and focus behaviour of the header's two menus: the "Projects" menu
// (components/navbar/ProjectsMenu.tsx) and the mobile drawer
// (components/navbar/MobileDrawer.tsx).

let mockPathname = "/en/about";
jest.mock("@/app/[locale]/providers", () => ({
  useTrack: () => ({ track: "itops", setTrack: jest.fn() }),
}));
jest.mock("next/navigation", () => ({
  usePathname: () => mockPathname,
  useRouter: () => ({ push: jest.fn(), replace: jest.fn(), prefetch: jest.fn() }),
}));
const mockScrollToSection = jest.fn();
jest.mock("@/lib/anchorScroll", () => ({
  scrollToSection: (id: string) => mockScrollToSection(id),
  scrollToAnchorWhenStable: () => () => {},
}));

import { fireEvent, render, screen, waitFor, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import Navbar from "@/components/Navbar";

beforeAll(() => {
  class NoopObserver {
    observe() {}
    unobserve() {}
    disconnect() {}
    takeRecords() { return []; }
  }
  Object.assign(window, { IntersectionObserver: NoopObserver, ResizeObserver: NoopObserver });
});

beforeEach(() => {
  mockPathname = "/en/about";
  mockScrollToSection.mockClear();
});

// 8 IT Ops projects (the menu keeps 6) and one of the other track.
const featured = [
  ...Array.from({ length: 8 }, (_, i) => ({ slug: `ops-${i}`, title: `Ops ${i}`, track: "itops" })),
  { slug: "sf-0", title: "Salesforce 0", track: "salesforce" },
];

describe("Menu Projets", () => {
  const setup = () => {
    render(<Navbar featuredProjects={featured} securityClusterCount={3} />);
    const trigger = document.querySelector<HTMLButtonElement>('#desktop-nav button[data-section="projects"]')!;
    trigger.focus();
    return { trigger, user: userEvent.setup() };
  };
  const items = () => within(screen.getByRole("menu")).getAllByRole("menuitem");

  it("liste 6 projets au plus, du parcours actif, puis la sécurité et la liste complète", async () => {
    const { user } = setup();
    await user.keyboard("{ArrowDown}");
    expect(items().map((el) => el.getAttribute("href"))).toEqual([
      ...Array.from({ length: 6 }, (_, i) => `/en/projects/ops-${i}`),
      "/en/projects?tab=security",
      "/en/salesforce-security",
      "/en/projects",
    ]);
  });

  it("Échap et Tab ferment le menu et rendent le focus au bouton", async () => {
    const { user, trigger } = setup();
    for (const key of ["{Escape}", "{Tab}"]) {
      await user.keyboard("{ArrowDown}");
      expect(items()[0]).toHaveFocus();
      await user.keyboard(key);
      expect(screen.queryByRole("menu")).toBeNull();
      expect(trigger).toHaveFocus();
      expect(trigger).toHaveAttribute("aria-expanded", "false");
    }
  });

  it("↑ ouvre toujours sur la dernière entrée, y compris à la réouverture", async () => {
    const { user } = setup();
    for (let i = 0; i < 2; i++) {
      await user.keyboard("{ArrowUp}");
      expect(items().at(-1)).toHaveFocus();
      await user.keyboard("{Escape}");
    }
  });

  it("un clic à l'extérieur ou un défilement ferme le menu", async () => {
    const { user, trigger } = setup();
    await user.click(trigger);
    expect(screen.getByRole("menu")).toBeInTheDocument();
    await user.click(document.body);
    expect(screen.queryByRole("menu")).toBeNull();

    await user.click(trigger);
    fireEvent.scroll(window);
    expect(screen.queryByRole("menu")).toBeNull();
  });
});

describe("Tiroir mobile", () => {
  const setup = async () => {
    render(<Navbar featuredProjects={featured} securityClusterCount={3} />);
    const user = userEvent.setup();
    const button = document.querySelector<HTMLButtonElement>('header button[aria-controls="mobile-menu"]')!;
    const drawer = document.getElementById("mobile-menu")!;
    const wrapper = drawer.parentElement!;
    expect(wrapper).toHaveAttribute("inert");
    await user.click(button);
    expect(wrapper).not.toHaveAttribute("inert");
    // Focus moves into the drawer: first control, the close button.
    const close = within(drawer).getByRole("button", { name: "a11y.closeMenu" });
    await waitFor(() => expect(close).toHaveFocus());
    return { user, button, drawer, wrapper, close };
  };

  it("bloque le défilement, puis Échap ferme et rend le focus au bouton du menu", async () => {
    const { user, button, wrapper } = await setup();
    expect(document.body.style.overflow).toBe("hidden");
    await user.keyboard("{Escape}");
    expect(wrapper).toHaveAttribute("inert");
    expect(document.body.style.overflow).toBe("");
    expect(button).toHaveFocus();
  });

  it("Tab reste dans le tiroir, dans les deux sens", async () => {
    const { user, drawer, close } = await setup();
    await user.tab({ shift: true });
    expect(drawer).toContainElement(document.activeElement as HTMLElement);
    expect(close).not.toHaveFocus();
    await user.tab();
    expect(close).toHaveFocus();
  });

  it("sur l'accueil, une section se rejoint sans rendre le focus au bouton du menu", async () => {
    mockPathname = "/en";
    const { user, button, drawer, wrapper } = await setup();
    await user.click(within(drawer).getByRole("link", { name: "nav.contact" }));
    expect(mockScrollToSection).toHaveBeenCalledWith("contact");
    expect(wrapper).toHaveAttribute("inert");
    expect(button).not.toHaveFocus();
  });
});
