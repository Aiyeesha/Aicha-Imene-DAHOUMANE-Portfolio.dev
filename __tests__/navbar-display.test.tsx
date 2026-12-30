// __tests__/navbar-display.test.tsx
// Navbar display rules: the palette button is never hidden, and the accent
// follows the active track.

let mockTrack: "salesforce" | "itops" = "itops";
jest.mock("@/app/[locale]/providers", () => ({
  useTrack: () => ({ track: mockTrack, setTrack: jest.fn() }),
}));
jest.mock("next/navigation", () => ({
  usePathname: () => "/en/about",
  useRouter: () => ({ push: jest.fn(), replace: jest.fn(), prefetch: jest.fn() }),
}));

import { render, screen } from "@testing-library/react";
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

describe("Navbar : affichage", () => {
  it("le bouton de la palette n'est masqué à aucune largeur", () => {
    render(<Navbar featuredProjects={[]} securityClusterCount={0} />);
    const button = screen.getAllByRole("button", { name: /commandPalette\.open|^open/ })[0];
    expect(button.className).not.toMatch(/(^|[\s:])hidden(\s|$)/);
  });

  it.each(["salesforce", "itops"] as const)("l'entrée active suit la couleur du parcours %s", (track) => {
    mockTrack = track;
    render(<Navbar featuredProjects={[]} securityClusterCount={0} />);
    const active = document.querySelector('#desktop-nav [data-section="about"]');
    expect(active).toHaveClass(`text-${track}-700`);
  });
});
