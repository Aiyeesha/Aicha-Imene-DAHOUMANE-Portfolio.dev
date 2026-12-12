// __tests__/reveal-on-scroll.test.tsx
// useRevealOnScroll replaces Framer Motion for the timelines and the counter:
// content must stay visible without JavaScript or with reduced motion, and
// only below-the-fold elements are hidden, then revealed on entry.

import { act, render, screen } from "@testing-library/react";
import { useRef } from "react";
import { useRevealOnScroll } from "@/components/useRevealOnScroll";
import AnimatedCounter from "@/components/AnimatedCounter";

jest.mock("next-intl", () => ({ useLocale: () => "fr" }));

type IOCallback = (entries: Array<{ isIntersecting: boolean }>) => void;
let ioCallback: IOCallback | null = null;

class FakeIntersectionObserver {
  constructor(cb: IOCallback) { ioCallback = cb; }
  observe() {}
  disconnect() {}
}

function Probe() {
  const ref = useRef<HTMLDivElement>(null);
  const state = useRevealOnScroll(ref);
  return <div ref={ref} data-testid="probe" data-reveal={state} />;
}

function mockLayout({ top, reduced }: { top: number; reduced: boolean }) {
  window.matchMedia = jest.fn().mockReturnValue({ matches: reduced }) as unknown as typeof window.matchMedia;
  jest.spyOn(HTMLElement.prototype, "getBoundingClientRect").mockReturnValue({ top } as DOMRect);
}

describe("useRevealOnScroll", () => {
  beforeEach(() => {
    ioCallback = null;
    (window as unknown as { IntersectionObserver: unknown }).IntersectionObserver = FakeIntersectionObserver;
    Object.defineProperty(window, "innerHeight", { value: 800, configurable: true });
  });
  afterEach(() => jest.restoreAllMocks());

  it("garde un élément sous la ligne de flottaison masqué, puis le révèle à l'entrée", () => {
    mockLayout({ top: 2000, reduced: false });
    render(<Probe />);
    expect(screen.getByTestId("probe").dataset.reveal).toBe("hidden");
    act(() => ioCallback?.([{ isIntersecting: true }]));
    expect(screen.getByTestId("probe").dataset.reveal).toBe("shown");
  });

  it("n'anime pas un élément déjà visible au chargement", () => {
    mockLayout({ top: 100, reduced: false });
    render(<Probe />);
    expect(screen.getByTestId("probe").dataset.reveal).toBe("static");
  });

  it("n'anime rien avec prefers-reduced-motion", () => {
    mockLayout({ top: 2000, reduced: true });
    render(<Probe />);
    expect(screen.getByTestId("probe").dataset.reveal).toBe("static");
    expect(ioCallback).toBeNull();
  });
});

describe("AnimatedCounter", () => {
  beforeEach(() => {
    (window as unknown as { IntersectionObserver: unknown }).IntersectionObserver = FakeIntersectionObserver;
  });
  afterEach(() => jest.restoreAllMocks());

  it("affiche directement la valeur finale quand l'animation est désactivée", () => {
    mockLayout({ top: 2000, reduced: true });
    render(<AnimatedCounter value={57375} suffix="+" />);
    const el = screen.getByRole("img");
    expect(el).toHaveAttribute("aria-label", (57375).toLocaleString("fr-FR") + "+");
    expect(el.textContent).toBe((57375).toLocaleString("fr-FR") + "+");
  });

  it("part de 0 sous la ligne de flottaison", () => {
    Object.defineProperty(window, "innerHeight", { value: 800, configurable: true });
    mockLayout({ top: 2000, reduced: false });
    render(<AnimatedCounter value={42} />);
    expect(screen.getByRole("img").textContent).toBe("0");
    // The accessible name keeps the final value throughout.
    expect(screen.getByRole("img")).toHaveAttribute("aria-label", "42");
  });
});
