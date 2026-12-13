"use client";

// VisualTimeline.tsx
// ------------------
// Animated vertical timeline for the "Journey" section of the About page
// (paragraphs from content/about.ts). Steps slide and fade in on scroll, the
// connecting line "draws" downwards; static with reduced motion. Semantic
// ol > li with an aria-label.
//
// Animation: CSS transitions driven by useRevealOnScroll (no animation
// library). The server renders every step visible; only steps below the fold
// are hidden after mount, then revealed on entry. Static with reduced motion
// (the hook skips it, and motion-reduce:transition-none as a safety net).

import { useRef } from "react";
import { useRevealOnScroll } from "@/components/useRevealOnScroll";

// Shared transition classes; the hidden state is set on the <li>
// (data-reveal="hidden") and read through group-data-[reveal=hidden]/vt:…
const T = "transition ease-out motion-reduce:transition-none";

// ── Single step ──────────────────────────────────────────────────────────
function TimelineStep({
  text,
  index,
  isLast,
}: {
  text: string;
  index: number;
  isLast: boolean;
}) {
  const ref = useRef<HTMLLIElement>(null);
  const reveal = useRevealOnScroll(ref);

  return (
    <li ref={ref} data-reveal={reveal} className="group/vt flex gap-4 md:gap-6">

      {/* ── Left column: circle + line ──────────────────────────────── */}
      <div className="flex flex-col items-center shrink-0">

        {/* Numbered circle */}
        <div
          className={`${T} duration-350 group-data-[reveal=hidden]/vt:opacity-0 group-data-[reveal=hidden]/vt:scale-[0.6]
            relative flex h-10 w-10 shrink-0 items-center justify-center
            rounded-full
            bg-linear-to-br from-salesforce-400/20 to-salesforce-deep-500/20
            border border-salesforce-500/40 dark:border-salesforce-400/30
            text-sm font-bold font-display
            text-salesforce-700 dark:text-salesforce-300
            shadow-xs shadow-salesforce-500/10
            z-10
          `}
          aria-hidden="true"
        >
          {index + 1}

          {/* Subtle pulse on the last ("current") step */}
          {isLast && (
            <span className="absolute inset-0 rounded-full animate-ping bg-salesforce-400/20 motion-reduce:hidden" />
          )}
        </div>

        {/* Connecting line */}
        {!isLast && (
          <div
            className={`origin-top transition-transform ease-out motion-reduce:transition-none duration-500 delay-150 group-data-[reveal=hidden]/vt:scale-y-0
              mt-1 w-px flex-1 min-h-10
              bg-linear-to-b from-salesforce-500/40 to-salesforce-500/10
              dark:from-salesforce-400/30 dark:to-salesforce-400/5
            `}
            aria-hidden="true"
          />
        )}
      </div>

      {/* ── Right column: content card ───────────────────────────────── */}
      <div
        className={[
          `${T} duration-450 group-data-[reveal=hidden]/vt:opacity-0 group-data-[reveal=hidden]/vt:translate-x-4 group-data-[reveal=hidden]/vt:translate-y-2`,
          "flex-1 rounded-2xl border p-4 md:p-5",
          // Alternating subtle background
          index % 2 === 0
            ? "bg-black/2 dark:bg-white/2"
            : "bg-salesforce-500/3 dark:bg-salesforce-400/3",
          // Light border
          "border-black/8 dark:border-white/8",
          // Gap before the next step
          isLast ? "mb-0" : "mb-6",
        ].join(" ")}
      >
        {/* Step text */}
        <p className="text-sm leading-relaxed text-muted">
          {text}
        </p>
      </div>

    </li>
  );
}

// ── Main component ────────────────────────────────────────────────────────
export default function VisualTimeline({
  steps,
  ariaLabel,
}: {
  steps: string[];
  ariaLabel?: string;
}) {
  if (!steps.length) return null;

  return (
      <ol
        className="mt-6 space-y-0 list-none"
        aria-label={ariaLabel}
      >
        {steps.map((text, i) => (
          <TimelineStep
            key={i}
            text={text}
            index={i}
            isLast={i === steps.length - 1}
          />
        ))}
      </ol>
  );
}
