"use client";

// useRevealOnScroll.ts
// --------------------
// Scroll-triggered entry state for CSS transitions, with no animation library
// (same mechanism as Reveal.tsx):
//   - "static": server render and first paint. Content is fully visible, so it
//     never depends on JavaScript (crawlers, no-JS, slow hydration).
//   - "hidden": set after mount only for an element below the fold, when
//     motion is allowed. CSS hides it (e.g. group-data-[reveal=hidden]:opacity-0).
//   - "shown": the element entered the viewport; CSS transitions it in.
// With prefers-reduced-motion, or for an element already in view at mount,
// the state stays "static" (no flash, no animation).

import { type RefObject, useEffect, useState } from "react";

export type RevealState = "static" | "hidden" | "shown";

export function prefersReducedMotion(): boolean {
  return typeof window !== "undefined" &&
    typeof window.matchMedia === "function" &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

export function useRevealOnScroll(
  ref: RefObject<Element | null>,
  rootMargin = "-8% 0px",
): RevealState {
  const [state, setState] = useState<RevealState>("static");

  useEffect(() => {
    const el = ref.current;
    if (!el || prefersReducedMotion() || typeof IntersectionObserver === "undefined") return;
    // Already in (or near) the viewport: keep it visible, no entry animation.
    if (el.getBoundingClientRect().top < window.innerHeight * 1.05) return;

    // Below the fold: hide, then reveal on entry (one-off sync with the DOM
    // after mount).
    setState("hidden");
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setState("shown");
          observer.disconnect();
        }
      },
      { rootMargin },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [ref, rootMargin]);

  return state;
}
