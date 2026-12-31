"use client";

// components/navbar/DesktopNav.tsx
// --------------------------------
// Main nav of the header, from xl: one entry per item of lib/navigation.ts,
// with the "Projects" menu, the sliding pill and the horizontal scroll helpers
// for narrow desktops.

import { useTranslations } from "next-intl";
import Link from "next/link";
import { useEffect, useMemo, useRef, useState } from "react";

import NavbarPill from "@/components/NavbarPill";
import { scrollToSection } from "@/lib/anchorScroll";
import { isSectionLink, navHref } from "@/lib/navigation";
import HybridLabel from "./HybridLabel";
import ProjectsMenu, { type FeaturedProjectForNav } from "./ProjectsMenu";
import type { NavViewProps } from "./types";

export default function DesktopNav({
  sections,
  activeId,
  isHome,
  locale,
  track,
  featuredProjects,
  securityClusterCount,
}: NavViewProps & {
  featuredProjects: FeaturedProjectForNav[];
  securityClusterCount: number;
}) {
  const t = useTranslations();

  // The Projects menu follows the active track, capped at 6 entries.
  const trackProjects = useMemo(
    () => featuredProjects.filter((p) => p.track === track).slice(0, 6),
    [featuredProjects, track]
  );

  // #desktop-nav scrolls horizontally with a hidden scrollbar, so overflowing
  // items would be invisible. Chevrons (plus a fade) appear on the side that
  // has hidden content, and the mouse wheel scrolls horizontally on hover.
  const navRef = useRef<HTMLDivElement | null>(null);
  const [overflow, setOverflow] = useState({ left: false, right: false });

  const updateOverflow = () => {
    const el = navRef.current;
    if (!el) return;
    setOverflow({
      left: el.scrollLeft > 4,
      right: el.scrollLeft + el.clientWidth < el.scrollWidth - 4,
    });
  };

  useEffect(() => {
    const el = navRef.current;
    if (!el) return;

    updateOverflow();

    // The first measurement is taken before the other header controls mount
    // and claim their width, and ResizeObserver alone misses it. Re-measure
    // once fonts load and after two short delays.
    document.fonts?.ready?.then(updateOverflow);
    const t1 = setTimeout(updateOverflow, 150);
    const t2 = setTimeout(updateOverflow, 600);

    const onWheel = (e: WheelEvent) => {
      // Only hijack the wheel when there is something to scroll horizontally.
      if (el.scrollWidth <= el.clientWidth) return;
      e.preventDefault();
      el.scrollLeft += e.deltaY;
    };

    const ro = new ResizeObserver(updateOverflow);
    ro.observe(el);
    el.addEventListener("wheel", onWheel, { passive: false });
    el.addEventListener("scroll", updateOverflow, { passive: true });
    window.addEventListener("resize", updateOverflow);

    return () => {
      ro.disconnect();
      clearTimeout(t1);
      clearTimeout(t2);
      el.removeEventListener("wheel", onWheel);
      el.removeEventListener("scroll", updateOverflow);
      window.removeEventListener("resize", updateOverflow);
    };
  }, [locale, securityClusterCount, trackProjects]);

  const scrollBy = (delta: number) => {
    // Instant scroll: smooth scrolling never completes in some automated
    // browsers, leaving the button inert.
    navRef.current?.scrollBy({ left: delta });
  };

  // Compact padding and font size up to 1850px: French and Spanish labels are
  // longer and would overflow. 1850px is where everything fits once the
  // brand tagline and the ⌘K button reappear.
  const linkClass = (id: string) =>
    `relative z-10 rounded-full px-1 min-[1850px]:px-3 py-2 text-[13px] min-[1850px]:text-sm leading-none transition-colors soft-ring ${
      activeId === id
        ? track === "salesforce"
          ? "text-salesforce-700 dark:text-salesforce-200"
          : "text-itops-700 dark:text-itops-200"
        : "text-slate-600 hover:text-slate-900 dark:text-white/70 dark:hover:text-white"
    }`;

  return (
    <div className="hidden xl:flex relative flex-1 min-w-0 items-center justify-center">
      {/* Left fade + chevron, shown only when items are hidden on the left.
          The fade makes the hidden content noticeable; it sits under the
          chevron (z-10 vs z-20). */}
      {overflow.left && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute left-0 z-10 h-11 w-12 bg-linear-to-r from-white/95 dark:from-[#070B1A]/95 to-transparent"
        />
      )}
      {overflow.left && (
        <button
          type="button"
          onClick={() => scrollBy(-140)}
          aria-label={t("a11y.scrollNavLeft")}
          className="absolute left-0 z-20 grid h-8 w-8 place-items-center rounded-full border border-black/10 dark:border-white/10 bg-white dark:bg-[#0D1426] shadow-md hover:bg-black/5 dark:hover:bg-white/10 soft-ring"
        >
          <svg aria-hidden="true" width="10" height="10" viewBox="0 0 10 10" fill="none"
            stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
            <path d="M6.5 1.5 3.5 5l3 3.5" />
          </svg>
        </button>
      )}
      <div
        id="desktop-nav"
        ref={navRef}
        className="relative flex h-11 max-w-full min-w-0 items-center gap-0 overflow-x-auto rounded-full px-1
                   [-ms-overflow-style:none] scrollbar-none [&::-webkit-scrollbar]:hidden"
      >
        <NavbarPill track={track} activeId={activeId} containerId="desktop-nav" />
        {sections.map((s) => {
          const className = `${linkClass(s.id)} whitespace-nowrap inline-flex items-center gap-1`;

          // Projects: a menu, on every page
          if (s.id === "projects") {
            return (
              <ProjectsMenu
                key={s.id}
                label={s.label}
                locale={locale}
                track={track}
                projects={trackProjects}
                securityClusterCount={securityClusterCount}
                linkClassName={className}
              />
            );
          }

          const linkProps = {
            className,
            "data-section": s.id,
            href: navHref(s.id, locale, isHome),
            "aria-current": activeId === s.id ? ("page" as const) : undefined,
          };

          // Links to separate pages
          if (!isSectionLink(s.id, isHome)) {
            return (
              <Link key={s.id} {...linkProps}>
                {s.id === "hybrid" ? <HybridLabel label={s.label} /> : s.label}
              </Link>
            );
          }

          // Section links: on the home page, scroll in place (and move focus).
          return (
            <a
              key={s.id}
              {...linkProps}
              onClick={(e) => {
                if (!isHome) return;
                e.preventDefault();
                scrollToSection(s.id);
              }}
            >
              {s.label}
            </a>
          );
        })}
      </div>
      {/* Right fade + chevron, same as on the left. */}
      {overflow.right && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute right-0 z-10 h-11 w-12 bg-linear-to-l from-white/95 dark:from-[#070B1A]/95 to-transparent"
        />
      )}
      {overflow.right && (
        <button
          type="button"
          onClick={() => scrollBy(140)}
          aria-label={t("a11y.scrollNavRight")}
          className="absolute right-0 z-20 grid h-8 w-8 place-items-center rounded-full border border-black/10 dark:border-white/10 bg-white dark:bg-[#0D1426] shadow-md hover:bg-black/5 dark:hover:bg-white/10 soft-ring"
        >
          <svg aria-hidden="true" width="10" height="10" viewBox="0 0 10 10" fill="none"
            stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
            <path d="M3.5 1.5 6.5 5l-3 3.5" />
          </svg>
        </button>
      )}
    </div>
  );
}
