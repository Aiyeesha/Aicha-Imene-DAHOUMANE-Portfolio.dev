// __tests__/navigation-consistency.test.tsx
// The desktop nav, the mobile drawer and the command palette must offer the
// same main entries, in the same order, with the same labels (single source:
// lib/navigation.ts). They used to drift apart: "Expertises" on desktop only,
// "Setup & Outils" on mobile only, the hybrid page under two different names,
// "Hire me" on desktop but "Contact me" as the drawer's main button.
//
// next-intl is mocked in jest.setup.ts: t("nav.about") renders "nav.about",
// so the rendered text is the message key and labels compare exactly.

jest.mock("@/app/[locale]/providers", () => ({
  useTrack: () => ({ track: "salesforce", setTrack: jest.fn() }),
}));

let mockPathname = "/en/about";
jest.mock("next/navigation", () => ({
  usePathname: () => mockPathname,
  useRouter: () => ({ push: jest.fn(), replace: jest.fn(), prefetch: jest.fn() }),
}));

import fs from "node:fs";
import path from "node:path";
import { render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import Navbar from "@/components/Navbar";
import { PRIMARY_CTA_ID, primaryNavIds } from "@/lib/navigation";
import { showTestimonials } from "@/content/testimonials";

beforeAll(() => {
  // jsdom has no IntersectionObserver / ResizeObserver / scrollTo.
  class NoopObserver {
    observe() {}
    unobserve() {}
    disconnect() {}
    takeRecords() { return []; }
  }
  Object.assign(window, { IntersectionObserver: NoopObserver, ResizeObserver: NoopObserver });
  window.scrollTo = jest.fn() as unknown as typeof window.scrollTo;
});

const expected = primaryNavIds(showTestimonials).map((id) => `nav.${id}`);

function labels(container: HTMLElement): string[] {
  return Array.from(container.querySelectorAll<HTMLElement>("[data-section], #projects-menu-button, button[aria-haspopup]"))
    .map((el) => (el.textContent ?? "").replace(/[▾▴⌄]/g, "").trim())
    .filter((text) => text.startsWith("nav."));
}

describe("Navigation : desktop, mobile et palette alignés", () => {
  beforeEach(() => {
    mockPathname = "/en/about";
  });

  it("le menu desktop affiche les entrées de lib/navigation.ts, dans l'ordre", () => {
    render(<Navbar featuredProjects={[]} securityClusterCount={0} />);
    const desktop = document.getElementById("desktop-nav")!;
    expect(labels(desktop)).toEqual(expected);
  });

  it("le tiroir mobile affiche exactement les mêmes entrées, dans le même ordre", async () => {
    render(<Navbar featuredProjects={[]} securityClusterCount={0} />);
    await userEvent.click(screen.getByRole("button", { name: "a11y.openMenu" }));
    const drawer = document.getElementById("mobile-menu")!;
    expect(labels(drawer)).toEqual(expected);
  });

  it("le bouton principal est le même sur desktop et mobile", async () => {
    render(<Navbar featuredProjects={[]} securityClusterCount={0} />);
    const ctaLabel = `nav.${PRIMARY_CTA_ID}`;
    const desktopCta = screen
      .getAllByRole("link", { name: ctaLabel })
      .filter((a) => !document.getElementById("mobile-menu")?.contains(a));
    expect(desktopCta).toHaveLength(1);
    await userEvent.click(screen.getByRole("button", { name: "a11y.openMenu" }));
    const drawer = document.getElementById("mobile-menu")!;
    const mobileCta = within(drawer).getByRole("link", { name: ctaLabel });
    expect(mobileCta.getAttribute("href")).toBe(desktopCta[0].getAttribute("href"));
    expect(within(drawer).queryByRole("link", { name: "cta.workWithMe" })).toBeNull();
  });

  it("la palette nomme chaque entrée principale avec le même libellé (nav.<id>)", () => {
    const source = fs.readFileSync(path.join(process.cwd(), "components/CommandPalette.tsx"), "utf8");
    for (const id of primaryNavIds(true)) {
      expect(source).toMatch(new RegExp(`\\b${id}:\\s*tNav\\("${id}"\\)`));
    }
    // Labels of their own for the same pages are gone.
    expect(source).not.toMatch(/t\("hybride"\)/);
    expect(source).not.toMatch(/work-with-me#services/);
  });
});
