"use client";

// components/navbar/ProjectsMenu.tsx
// ----------------------------------
// "Projects" entry of the desktop nav: a button that opens a menu with the
// featured projects of the active track, the security projects, the
// Salesforce security page and the full list (WAI-ARIA menu button pattern: ↓/↑ open and move, Home/End, Escape,
// Tab).
//
// Two components: the button, always mounted, and the panel, mounted only
// while the menu is open, so its position and focus start afresh each time.

import { useTranslations } from "next-intl";
import Link from "next/link";
import { useCallback, useEffect, useLayoutEffect, useRef, useState, type RefObject } from "react";
import { createPortal } from "react-dom";

export type FeaturedProjectForNav = { slug: string; title: string; track: string | null };

/** Entry that receives focus when the menu opens: the last one with ↑. */
type OpenAt = "first" | "last";

type PanelProps = {
  label: string;
  locale: string;
  track: "salesforce" | "itops";
  projects: FeaturedProjectForNav[];
  securityClusterCount: number;
  openAt: OpenAt;
  /** Wrapper of the button: a click inside it is not an outside click. */
  wrapperRef: RefObject<HTMLDivElement | null>;
  triggerRef: RefObject<HTMLButtonElement | null>;
  onClose: () => void;
};

const MENU_WIDTH = 384; // w-96
const MARGIN = 8;

function ProjectsMenuPanel({
  label,
  locale,
  track,
  projects,
  securityClusterCount,
  openAt,
  wrapperRef,
  triggerRef,
  onClose,
}: PanelProps) {
  const t = useTranslations();
  const menuRef = useRef<HTMLDivElement | null>(null);
  const [position, setPosition] = useState<{ top: number; left: number } | null>(null);

  const focusItem = (target: OpenAt | "next" | "prev") => {
    const items = Array.from(menuRef.current?.querySelectorAll<HTMLElement>('[role="menuitem"]') ?? []);
    if (items.length === 0) return;
    const current = items.indexOf(document.activeElement as HTMLElement);
    const index =
      target === "first" ? 0
      : target === "last" ? items.length - 1
      : target === "next" ? (current + 1) % items.length
      : (current - 1 + items.length) % items.length;
    // preventScroll: any scroll closes the menu (see below).
    items[index].focus({ preventScroll: true });
  };

  // The menu is portalled to document.body: #desktop-nav has overflow-x: auto,
  // which forces overflow-y to clip too, so an absolutely positioned menu
  // inside it would be invisible. It is placed with `fixed` from the button's
  // bounding rect.
  useLayoutEffect(() => {
    const trigger = triggerRef.current;
    if (!trigger) return;
    const rect = trigger.getBoundingClientRect();
    const left = Math.min(
      Math.max(rect.left + rect.width / 2 - MENU_WIDTH / 2, MARGIN),
      window.innerWidth - MENU_WIDTH - MARGIN
    );
    setPosition({ top: rect.bottom + MARGIN, left });
  }, [triggerRef]);

  // Move focus into the menu as soon as it is in the page. A layout effect on
  // purpose: with useEffect the menu was visible for a moment while focus was
  // still on the button, and a Tab pressed then sent focus to <body>.
  useLayoutEffect(() => {
    if (position) focusItem(openAt);
  }, [position, openAt]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      onClose();
      triggerRef.current?.focus();
    };
    const onClickOutside = (e: MouseEvent) => {
      const target = e.target as Node;
      if (!wrapperRef.current?.contains(target) && !menuRef.current?.contains(target)) onClose();
    };

    document.addEventListener("keydown", onKeyDown);
    document.addEventListener("mousedown", onClickOutside);
    // A scroll or resize would detach the fixed menu from its button; closing
    // it is simpler than tracking the position.
    window.addEventListener("scroll", onClose, { capture: true, passive: true });
    window.addEventListener("resize", onClose);
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.removeEventListener("mousedown", onClickOutside);
      window.removeEventListener("scroll", onClose, { capture: true });
      window.removeEventListener("resize", onClose);
    };
  }, [onClose, triggerRef, wrapperRef]);

  const onMenuKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    switch (e.key) {
      case "ArrowDown": e.preventDefault(); focusItem("next"); break;
      case "ArrowUp":   e.preventDefault(); focusItem("prev"); break;
      case "Home":      e.preventDefault(); focusItem("first"); break;
      case "End":       e.preventDefault(); focusItem("last"); break;
      case "Tab":
        // The menu lives at the end of the document: close it and return
        // focus to the button so tabbing continues from the nav.
        e.preventDefault();
        onClose();
        triggerRef.current?.focus();
        break;
    }
  };

  if (!position) return null;

  return createPortal(
    <div
      ref={menuRef}
      id="projects-menu"
      role="menu"
      aria-label={label}
      onKeyDown={onMenuKeyDown}
      style={{ top: position.top, left: position.left }}
      className="fixed w-96 rounded-2xl border border-black/10 dark:border-white/10 bg-white dark:bg-[#0D1426] shadow-xl py-2 z-60"
    >
      {projects.length > 0 && (
        <>
          {projects.map((p) => (
            <Link
              key={p.slug}
              href={`/${locale}/projects/${p.slug}`}
              role="menuitem"
              tabIndex={-1}
              className="flex items-center justify-between px-4 py-2.5 text-sm text-slate-700 dark:text-white/80 hover:bg-black/5 dark:hover:bg-white/10 transition-colors"
              onClick={onClose}
            >
              {/* Long titles wrap instead of being cut */}
              <span className="leading-snug">{p.title}</span>
            </Link>
          ))}
          <div className="my-1 border-t border-black/10 dark:border-white/10" />
        </>
      )}
      <Link
        href={`/${locale}/projects?tab=security`}
        role="menuitem"
        tabIndex={-1}
        className="flex items-center gap-1.5 px-4 py-2.5 text-sm font-medium text-amber-700 dark:text-amber-300 hover:bg-black/5 dark:hover:bg-white/10 transition-colors"
        onClick={onClose}
      >
        {t("nav.securityClusterLink", { count: securityClusterCount })}
      </Link>
      <Link
        href={`/${locale}/salesforce-security`}
        role="menuitem"
        tabIndex={-1}
        className="flex items-center gap-1.5 px-4 py-2.5 text-sm font-medium text-amber-700 dark:text-amber-300 hover:bg-black/5 dark:hover:bg-white/10 transition-colors"
        onClick={onClose}
      >
        {t("commandPalette.sfSecurity")}
      </Link>
      <div className="my-1 border-t border-black/10 dark:border-white/10" />
      <Link
        href={`/${locale}/projects`}
        role="menuitem"
        tabIndex={-1}
        className={`flex items-center gap-1.5 px-4 py-2.5 text-sm font-medium hover:bg-black/5 dark:hover:bg-white/10 transition-colors ${
          track === "salesforce" ? "text-salesforce-700 dark:text-salesforce-300" : "text-itops-700 dark:text-itops-300"
        }`}
        onClick={onClose}
      >
        {t("nav.seeAllProjects")}
        <svg aria-hidden="true" width="9" height="9" viewBox="0 0 9 9" fill="none"
          stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"
          className="opacity-60">
          <path d="M1.5 7.5 L7.5 1.5 M3 1.5 H7.5 V6" />
        </svg>
      </Link>
    </div>,
    document.body
  );
}

export default function ProjectsMenu({
  label,
  locale,
  track,
  projects,
  securityClusterCount,
  linkClassName,
}: Pick<PanelProps, "label" | "locale" | "track" | "projects" | "securityClusterCount"> & {
  /** Same look as the other entries of the nav. */
  linkClassName: string;
}) {
  // null when closed.
  const [openAt, setOpenAt] = useState<OpenAt | null>(null);
  const open = openAt !== null;
  const wrapperRef = useRef<HTMLDivElement | null>(null);
  const triggerRef = useRef<HTMLButtonElement | null>(null);
  // Stable reference: the panel's listeners depend on it.
  const close = useCallback(() => setOpenAt(null), []);

  // Enter and Space go through the native click.
  const onTriggerKeyDown = (e: React.KeyboardEvent<HTMLButtonElement>) => {
    if (e.key !== "ArrowDown" && e.key !== "ArrowUp") return;
    e.preventDefault();
    setOpenAt(e.key === "ArrowUp" ? "last" : "first");
  };

  return (
    <div className="relative" ref={wrapperRef}>
      <button
        ref={triggerRef}
        type="button"
        data-section="projects"
        aria-expanded={open}
        aria-haspopup="menu"
        aria-controls={open ? "projects-menu" : undefined}
        onClick={() => setOpenAt((v) => (v ? null : "first"))}
        onKeyDown={onTriggerKeyDown}
        className={linkClassName}
      >
        {label}
        <svg aria-hidden="true" width="10" height="10" viewBox="0 0 10 10" fill="none"
          stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"
          className={`transition-transform duration-200 ${open ? "rotate-180" : ""}`}>
          <path d="M2 3.5 L5 6.5 L8 3.5" />
        </svg>
      </button>
      {openAt && (
        <ProjectsMenuPanel
          label={label}
          locale={locale}
          track={track}
          projects={projects}
          securityClusterCount={securityClusterCount}
          openAt={openAt}
          wrapperRef={wrapperRef}
          triggerRef={triggerRef}
          onClose={close}
        />
      )}
    </div>
  );
}
