"use client";

import { useEffect, useMemo, useRef, useState } from "react";

type Rect = { left: number; width: number };

/**
 * NavbarPill
 * ----------
 * Animated "pill" indicator behind the active nav link.
 * It measures the active <a> element and positions an absolutely positioned div.
 */
export default function NavbarPill({
  activeId,
  containerId,
  track
}: {
  activeId: string;
  containerId: string;
  /** Active track: sets the accent colour. */
  track: "salesforce" | "itops";
}) {
  const [rect, setRect] = useState<Rect | null>(null);
  const rafRef = useRef<number>(0);

  const selector = useMemo(() => `a[data-section="${activeId}"]`, [activeId]);

  const measure = () => {
    const container = document.getElementById(containerId);
    if (!container) { setRect(null); return; }

    const link = container.querySelector(selector) as HTMLAnchorElement | null;
    if (!link) { setRect(null); return; }

    const c = container.getBoundingClientRect();
    const r = link.getBoundingClientRect();
    const left = r.left - c.left;
    const width = r.width;

    setRect({ left, width });
  };

  useEffect(() => {
    const onResize = () => {
      cancelAnimationFrame(rafRef.current);
      rafRef.current = requestAnimationFrame(measure);
    };

    // First measurement on the next frame, like the resize/scroll ones.
    onResize();
    window.addEventListener("resize", onResize);
    window.addEventListener("scroll", onResize, { passive: true });

    return () => {
      window.removeEventListener("resize", onResize);
      window.removeEventListener("scroll", onResize);
      cancelAnimationFrame(rafRef.current);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [selector]);

  if (!rect) return null;

  return (
    <div
      className={`nav-pill ${track === "itops" ? "nav-pill-itops" : ""} pointer-events-none absolute top-1/2 -translate-y-1/2 h-9 transition-all duration-300 ease-out`}
      style={{
        // Exactly the link's box: any wider and it covers the neighbours.
        left: `${Math.max(rect.left, 0)}px`,
        width: `${rect.width}px`
      }}
      aria-hidden="true"
    />
  );
}
