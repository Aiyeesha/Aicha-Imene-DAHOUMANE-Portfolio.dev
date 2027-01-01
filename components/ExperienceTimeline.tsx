// components/ExperienceTimeline.tsx
// ---------------------------------
// Vertical timeline of the home page "Experience" section. With `moreLabel`,
// phones show the first achievements of each role and a native <details> for
// the others; from the sm breakpoint up everything is expanded.
//
//   <ol>  newest first, in the order of content/experience.tsx
//   <li>  one experience, with a dot (::before)
//   <h3>  "Role · Company", the company in the accent colour
//   <p>   "Contract · Period · Location", muted
//   <ul>  optional note (muted italics), then achievements
//
// Server component, no client JavaScript. Tailwind classes only (the nonce
// CSP forbids style attributes). Cyan accent with AA contrast in both themes.
// The "·" separators are decorative: hidden from screen readers and replaced
// by a spoken comma.

import type { ExperienceItem } from "@/content/experience";

function Separator() {
  return (
    <>
      <span aria-hidden="true"> · </span>
      <span className="sr-only">, </span>
    </>
  );
}

// Achievements always visible on phones.
const MOBILE_HIGHLIGHTS = 2;

export default function ExperienceTimeline({ items, moreLabel }: { items: ExperienceItem[]; moreLabel?: string }) {
  return (
    <ol className="m-0 list-none border-l-2 border-black/10 p-0 dark:border-white/15">
      {items.map((item) => {
        // A single hidden line would cost as much room as the button.
        const rest = moreLabel && item.highlights.length > MOBILE_HIGHLIGHTS + 1 ? item.highlights.slice(MOBILE_HIGHLIGHTS) : [];
        return (
        <li
          key={item.id}
          className="relative pb-8 pl-6 last:pb-0 before:absolute before:left-[-7px] before:top-[0.45rem] before:h-3 before:w-3 before:rounded-full before:bg-salesforce-600 before:content-[''] dark:before:bg-salesforce-400"
        >
          <h3 className="text-lg font-semibold leading-snug">
            {item.role}
            <Separator />
            <span className="text-salesforce-700 dark:text-salesforce-300">{item.company}</span>
          </h3>

          <p className="mt-1 text-[0.95rem] text-muted-2">
            {item.contract}
            <Separator />
            {item.period}
            <Separator />
            {item.location}
          </p>

          <ul className="mt-3 list-disc space-y-2 pl-5 text-sm leading-relaxed text-muted">
            {item.note ? (
              <li className="italic text-sm text-slate-600 dark:text-slate-400">{item.note}</li>
            ) : null}
            {item.highlights.map((highlight, i) => (
              <li key={highlight} className={rest.length > 0 && i >= MOBILE_HIGHLIGHTS ? "max-sm:hidden" : undefined}>{highlight}</li>
            ))}
          </ul>

          {rest.length > 0 ? (
            <details className="mt-2 text-sm sm:hidden">
              <summary className="tap-target cursor-pointer font-medium text-salesforce-700 dark:text-salesforce-300">
                {moreLabel} ({rest.length})
                <span className="sr-only"> — {item.role}, {item.company}</span>
              </summary>
              <ul className="mt-2 list-disc space-y-2 pl-5 leading-relaxed text-muted">
                {rest.map((highlight) => (
                  <li key={highlight}>{highlight}</li>
                ))}
              </ul>
            </details>
          ) : null}
        </li>
        );
      })}
    </ol>
  );
}
