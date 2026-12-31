"use client";

// components/navbar/MobileDrawer.tsx
// ----------------------------------
// Drawer opened by the hamburger button, below xl. Always in the DOM, shown
// and hidden with CSS transitions (no animation library). When closed it is
// inert and aria-hidden. Same entries as the desktop nav (lib/navigation.ts).

import { useTranslations } from "next-intl";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, type RefObject } from "react";

import LocaleSwitcher from "@/components/LocaleSwitcher";
import ThemeToggle from "@/components/ThemeToggle";
import TrackToggle from "@/components/TrackToggle";
import { scrollToSection } from "@/lib/anchorScroll";
import { BOOKING_URL } from "@/lib/booking";
import { openCommandPalette } from "@/lib/commandPaletteEvents";
import { PRIMARY_CTA_ID, isSectionLink, navHref } from "@/lib/navigation";
import { GITHUB_URL } from "@/lib/social";
import HybridLabel from "./HybridLabel";
import type { NavViewProps } from "./types";

/** id of the drawer, referenced by the hamburger button's aria-controls. */
export const MENU_ID = "mobile-menu";

export default function MobileDrawer({
  open,
  onClose,
  menuButtonRef,
  sections,
  activeId,
  isHome,
  locale,
  track,
}: NavViewProps & {
  open: boolean;
  /** Must keep the same reference between renders (effect dependency). */
  onClose: () => void;
  /** Hamburger button, which gets focus back on close. */
  menuButtonRef: RefObject<HTMLButtonElement | null>;
}) {
  const t = useTranslations();
  const pathname = usePathname();
  const ctaHref = navHref(PRIMARY_CTA_ID, locale, isHome);
  const menuRef = useRef<HTMLDivElement | null>(null);

  // Escape closes it, Tab is trapped inside, page scroll is locked.
  useEffect(() => {
    if (!open) return;

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        onClose();
        return;
      }

      if (e.key !== "Tab") return;

      const container = menuRef.current;
      if (!container) return;

      const focusables = Array.from(
        container.querySelectorAll<HTMLElement>(
          'a[href], button:not([disabled]), textarea, input, select, [tabindex]:not([tabindex="-1"])'
        )
      ).filter((el) => !el.hasAttribute("disabled"));

      if (focusables.length === 0) return;

      const first = focusables[0];
      const last = focusables[focusables.length - 1];
      const active = document.activeElement as HTMLElement | null;

      if (e.shiftKey) {
        if (active === first || !container.contains(active)) {
          e.preventDefault();
          last.focus();
        }
      } else {
        if (active === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };

    document.addEventListener("keydown", onKeyDown);
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = prev;
    };
  }, [open, onClose]);

  // Set once the menu has been opened, so focus is not pulled to the menu
  // button on first render (which would bypass the skip link).
  const wasOpenRef = useRef(false);
  // Set when a section link closes the menu: focus goes to that section
  // instead of back to the menu button.
  const skipFocusRestoreRef = useRef(false);
  useEffect(() => {
    if (open) {
      wasOpenRef.current = true;
      // Focus the first focusable element inside the menu.
      setTimeout(() => {
        const container = menuRef.current;
        const first = container?.querySelector<HTMLElement>('a[href], button:not([disabled])');
        first?.focus();
      }, 0);
    } else if (wasOpenRef.current) {
      // Return focus to the menu button on close.
      wasOpenRef.current = false;
      if (skipFocusRestoreRef.current) skipFocusRestoreRef.current = false;
      else menuButtonRef.current?.focus();
    }
  }, [open, menuButtonRef]);

  const linkClass = (id: string) =>
    `block w-full rounded-xl px-4 py-3 text-left text-sm transition-colors soft-ring ${
      activeId === id
        ? track === "salesforce"
          ? "bg-salesforce-500/10 text-salesforce-700 dark:text-salesforce-200"
          : "bg-itops-500/10 text-itops-700 dark:text-itops-200"
        : "text-slate-700 hover:bg-black/5 dark:text-white/80 dark:hover:bg-white/10"
    }`;

  return (
    <div
      className={`fixed inset-0 z-80 xl:hidden transition-opacity duration-200 ease-out ${
        open ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"
      }`}
      aria-hidden={!open}
      inert={!open ? true : undefined}
    >
        <button
          className="absolute inset-0 bg-black/40"
          tabIndex={-1}
          aria-hidden="true"
          onClick={onClose}
        />
        <div
          className={`absolute right-0 top-0 h-full w-[85%] max-w-sm border-l border-black/10 bg-white shadow-xl dark:border-white/10 dark:bg-[#070B1A] transition-transform duration-300 ease-out flex flex-col overflow-hidden ${
            open ? "translate-x-0" : "translate-x-full"
          }`}
          id={MENU_ID}
          role="dialog"
          aria-modal="true"
          aria-label={t("nav.menu")}
          ref={menuRef}>
          {/* Drawer header, always visible */}
          <div className="flex shrink-0 items-center justify-between px-5 pt-5 pb-0">
            <div className="text-sm font-semibold">{t("nav.menu")}</div>
            <button
              type="button"
              className="rounded-full border border-black/10 bg-black/5 px-3 py-2 text-sm hover:bg-black/10 dark:border-white/10 dark:bg-white/5 dark:hover:bg-white/10 soft-ring"
              onClick={onClose}
              aria-label={t("a11y.closeMenu")}
            >
              ✕
            </button>
          </div>

          {/* Scrollable area: controls, links and CTAs */}
          <div className="flex-1 overflow-y-auto px-5 pb-5 pt-5">

          {/* Controls on mobile (track / theme / language) */}
          <div className="rounded-2xl border border-black/10 bg-black/5 p-3 dark:border-white/10 dark:bg-white/5">
            <div className="flex flex-wrap items-center gap-2">
              <TrackToggle />
              <ThemeToggle />
              <LocaleSwitcher current={locale} />
            </div>
            {/* Command palette entry for touch devices */}
            <button
              type="button"
              onClick={() => { onClose(); openCommandPalette(); }}
              className="mt-2 w-full rounded-xl px-3 py-2 text-left text-sm text-slate-700 hover:bg-black/5 dark:text-white/80 dark:hover:bg-white/10 soft-ring"
            >
              {t("commandPalette.title")}
            </button>
          </div>

          <div className="mt-4 space-y-2">
            {/* Same entries as the desktop nav (lib/navigation.ts). */}
            {sections.map((s) => {
              const cls = `${linkClass(s.id)} flex items-center justify-between`;

              // Links to separate pages
              if (!isSectionLink(s.id, isHome)) {
                return (
                  <Link key={s.id} href={navHref(s.id, locale, isHome)} data-section={s.id}
                    className={cls} onClick={onClose}
                    aria-current={activeId === s.id ? "page" : undefined}>
                    {s.id === "hybrid" ? <HybridLabel label={s.label} /> : s.label}
                  </Link>
                );
              }

              // Section links: close the drawer and scroll in place on the home page
              return (
                <a key={s.id} data-section={s.id} className={cls}
                  href={navHref(s.id, locale, isHome)}
                  onClick={(e) => {
                    if (isHome) {
                      e.preventDefault();
                      // Focus goes to the section, not back to the menu button.
                      skipFocusRestoreRef.current = true;
                      scrollToSection(s.id);
                    }
                    onClose();
                  }}
                  aria-current={activeId === s.id ? "page" : undefined}>
                  {s.label}
                </a>
              );
            })}
          </div>

          <div className="mt-6 border-t border-black/10 pt-5 dark:border-white/10">
            <div className="grid gap-2">
              {/* Primary call to action, the same as the desktop header's. */}
              <Link
                href={ctaHref}
                aria-current={pathname === ctaHref ? "page" : undefined}
                className={`inline-flex w-full justify-center rounded-xl px-5 py-3 text-sm font-medium text-black hover:opacity-90 soft-ring ${track === "salesforce" ? "bg-salesforce-500" : "bg-itops-500"}`}
                onClick={onClose}
              >
                {t(`nav.${PRIMARY_CTA_ID}`)}
              </Link>

              {/* Booking link (lib/booking.ts), hidden when not configured */}
              {BOOKING_URL && (
                <a
                  href={BOOKING_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${t("contact.bookCall")} (${t("contact.opensInNewTab")})`}
                  className="inline-flex w-full justify-center rounded-xl border border-black/10 dark:border-white/10 bg-black/5 dark:bg-white/5 px-5 py-3 text-sm hover:bg-black/10 dark:hover:bg-white/10 soft-ring"
                  onClick={onClose}
                >
                  {t("contact.bookCall")}
                </a>
              )}
              {GITHUB_URL && (
                <a
                  href={GITHUB_URL}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex w-full justify-center rounded-xl border border-black/10 dark:border-white/10 bg-black/5 dark:bg-white/5 px-5 py-3 text-sm hover:bg-black/10 dark:hover:bg-white/10 soft-ring"
                  onClick={onClose}
                  aria-label="GitHub"
                >
                  GitHub
                </a>
              )}
            </div>
          </div>
          </div>{/* end scrollable area */}
        </div>
    </div>
  );
}
