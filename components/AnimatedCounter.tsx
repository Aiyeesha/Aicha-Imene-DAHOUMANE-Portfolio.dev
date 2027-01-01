"use client";

// AnimatedCounter.tsx
// -------------------
// Counter that animates from 0 to its value when it enters the viewport
// (requestAnimationFrame + ease-out, no animation library). With reduced
// motion, or when already in view at load, the final value is shown.
//
//   <AnimatedCounter value={57375} />        → "57 375" (locale formatting)
//   <AnimatedCounter value={30} suffix="%" /> → "30%"

import { useEffect, useRef, useState } from "react";
import { useLocale } from "next-intl";
import { useRevealOnScroll } from "@/components/useRevealOnScroll";

type Props = {
  /** Target value */
  value: number;
  /** Prefix shown before the number (e.g. "~") */
  prefix?: string;
  /** Suffix shown after the number (e.g. "%", "+") */
  suffix?: string;
  className?: string;
};

const DURATION_MS = 1200;
const easeOutCubic = (t: number) => 1 - Math.pow(1 - t, 3);

export default function AnimatedCounter({ value, prefix = "", suffix = "", className = "" }: Props) {
  const ref = useRef<HTMLSpanElement>(null);
  const locale = useLocale();
  const intlLocale = locale === "fr" ? "fr-FR" : locale === "es" ? "es-ES" : "en-US";

  // "static" (SSR, reduced motion, already in view) → final value;
  // "hidden" → 0 until visible; "shown" → animates 0 → value.
  const reveal = useRevealOnScroll(ref, "-10% 0px");
  const [progress, setProgress] = useState(1);

  useEffect(() => {
    if (reveal === "hidden") {
      // eslint-disable-next-line react-hooks/set-state-in-effect -- reset before the entry animation
      setProgress(0);
      return;
    }
    if (reveal !== "shown") return;
    let frame = 0;
    const start = performance.now();
    const tick = (now: number) => {
      const t = Math.min(1, (now - start) / DURATION_MS);
      setProgress(easeOutCubic(t));
      if (t < 1) frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [reveal]);

  const shown = Math.round(value * progress);

  // Screen readers get the final value through aria-label instead of "0" or
  // every intermediate number. role="img" is needed: aria-label is not
  // allowed on a generic <span> (ARIA 1.2).
  const ariaLabel = `${prefix}${value.toLocaleString(intlLocale)}${suffix}`;

  return (
    <span ref={ref} className={className} role="img" aria-label={ariaLabel}>
      {/* Intermediate values are hidden from screen readers */}
      <span aria-hidden="true">{prefix}{shown.toLocaleString(intlLocale)}{suffix}</span>
    </span>
  );
}
