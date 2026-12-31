"use client";

// components/Navbar.tsx
// ---------------------
// Site header: brand, main nav and controls. It works out which entry is
// current and hands it to the two views of the same entries:
//   - navbar/DesktopNav.tsx (from xl), with navbar/ProjectsMenu.tsx;
//   - navbar/MobileDrawer.tsx (below xl).
// Entries, order, labels and targets come from lib/navigation.ts, shared with
// the command palette.

import { useTranslations } from "next-intl";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useCallback, useEffect, useRef, useState } from "react";

import LocaleSwitcher from "./LocaleSwitcher";
import ScrollProgress from "./ScrollProgress";
import ThemeToggle from "./ThemeToggle";
import TrackToggle from "./TrackToggle";
import CommandPaletteTrigger from "./navbar/CommandPaletteTrigger";
import DesktopNav from "./navbar/DesktopNav";
import MobileDrawer, { MENU_ID } from "./navbar/MobileDrawer";
import type { FeaturedProjectForNav } from "./navbar/ProjectsMenu";
import type { NavViewProps } from "./navbar/types";
import useActiveSection from "./useActiveSection";
import useHashSync from "./useHashSync";
import { useTrack } from "@/app/[locale]/providers";
import { showTestimonials } from "@/content/testimonials";
import { routing, type AppLocale } from "@/i18n/routing";
import { scrollToAnchorWhenStable } from "@/lib/anchorScroll";
import { AVATAR_URL } from "@/lib/avatar";
import { HOME_SECTION_IDS, PRIMARY_CTA_ID, navHref, primaryNavIds, routeNavId } from "@/lib/navigation";

const BRAND_INITIALS = (process.env.NEXT_PUBLIC_BRAND_INITIALS || "A").toUpperCase();

export default function Navbar({
  featuredProjects = [],
  securityClusterCount = 0,
}: {
  featuredProjects?: FeaturedProjectForNav[];
  securityClusterCount?: number;
}) {
  const t = useTranslations();
  const { track } = useTrack();

  const pathname = usePathname();
  const locale = (pathname.split("/")[1] || routing.defaultLocale) as AppLocale;
  const [avatarSrc, setAvatarSrc] = useState<string | null>(AVATAR_URL);

  const isHome = pathname === `/${locale}` || pathname === `/${locale}/`;
  const spyActiveId = useActiveSection(
    isHome ? HOME_SECTION_IDS.filter((id) => id !== "testimonials" || showTestimonials) : []
  );

  // Home only: keep the URL hash in sync with the visible section.
  useHashSync(isHome ? spyActiveId : "");

  // Scroll to the hash target after a cross-page navigation (e.g. /about →
  // /#contact) or a direct visit. See lib/anchorScroll.ts.
  useEffect(() => {
    const hash = window.location.hash.slice(1);
    if (!hash) return;
    return scrollToAnchorWhenStable(decodeURIComponent(hash));
  }, [pathname]);

  const [mobileOpen, setMobileOpen] = useState(false);
  const closeMobile = useCallback(() => setMobileOpen(false), [setMobileOpen]);
  const menuButtonRef = useRef<HTMLButtonElement | null>(null);

  const navProps: NavViewProps = {
    sections: primaryNavIds(showTestimonials).map((id) => ({ id, label: t(`nav.${id}`) })),
    activeId: (isHome ? spyActiveId : routeNavId(pathname)) ?? "",
    isHome,
    locale,
    track,
  };
  const ctaHref = navHref(PRIMARY_CTA_ID, locale, isHome);

  return (
    <>
      <ScrollProgress track={track} />

      <header
        className="fixed inset-x-0 top-0 z-50 h-(--nav-h) border-b border-black/10 bg-white/70 backdrop-blur-sm dark:border-white/10 dark:bg-[#070B1A]/70"
      >
        {/*
          Brand on the left, nav in the middle (flex-1, min-w-0), controls on
          the right. The header is wider than <main> so large screens give the
          nav more room.
        */}
        <div className="mx-auto flex h-full max-w-[1780px] items-center gap-3 px-4 lg:px-4 min-[1850px]:px-6">
          <Link
            href={`/${locale}`}
            className={`flex shrink-0 items-center gap-3 rounded-2xl border px-2.5 py-1.5 -mx-2.5 -my-1.5 transition-colors soft-ring ${
              track === "salesforce"
                ? "border-salesforce-500/20 hover:bg-salesforce-500/5 dark:hover:bg-salesforce-400/5"
                : "border-itops-500/20 hover:bg-itops-500/5 dark:hover:bg-itops-400/5"
            }`}
            aria-label={t("nav.home")}
          >
            <div className={`relative grid h-10 w-10 shrink-0 place-items-center overflow-hidden rounded-full font-semibold ${track === "salesforce" ? "bg-salesforce-500/15 text-salesforce-700 dark:text-salesforce-200" : "bg-itops-500/15 text-itops-700 dark:text-itops-200"}`}>
              {avatarSrc ? (
                <Image
                  src={avatarSrc}
                  alt=""
                  aria-hidden="true"
                  fill
                  sizes="40px"
                  className="object-cover object-top"
                  onError={() => setAvatarSrc(null)}
                />
              ) : (
                BRAND_INITIALS
              )}
            </div>
            {/* Brand text: hidden from xl to 1850px to leave room for the nav. */}
            <div className="hidden sm:block xl:max-[1850px]:hidden leading-tight">
              <div className="text-sm font-semibold">Aïcha Imène DAHOUMANE</div>
              <div className="text-xs text-muted-2">{t("nav.tagline")}</div>
            </div>
          </Link>

          {/* From xl; the hamburger menu takes over below. */}
          <DesktopNav
            {...navProps}
            featuredProjects={featuredProjects}
            securityClusterCount={securityClusterCount}
          />

          {/* ml-auto: below xl the nav is hidden, and this group (controls,
              hamburger) would otherwise sit against the logo; the menu button
              belongs on the right, where the thumb expects it. */}
          <div className="ml-auto flex shrink-0 items-center gap-2 min-[1850px]:gap-3">
            {/*
              Desktop / tablet controls. On very small screens they move into the
              mobile drawer. Tighter gap up to 1850px to leave room for the nav.
            */}
            <div className="hidden sm:flex items-center gap-2 min-[1850px]:gap-3">
              <TrackToggle />
              <ThemeToggle />
              <LocaleSwitcher current={locale} />
              <CommandPaletteTrigger />
            </div>

            {/* Primary call to action for recruiters, from xl (where the full
                nav shows). "Me recruter" was only reachable from the mobile
                menu and the footer on desktop. Track colour, like the mobile
                drawer's main button; aria-current on its own page. */}
            <Link
              href={ctaHref}
              aria-current={pathname === ctaHref ? "page" : undefined}
              className={`hidden xl:inline-flex shrink-0 items-center whitespace-nowrap rounded-full px-4 py-2 text-sm font-medium text-black hover:opacity-90 soft-ring ${
                track === "salesforce" ? "bg-salesforce-500" : "bg-itops-500"
              }`}
            >
              {t(`nav.${PRIMARY_CTA_ID}`)}
            </Link>

            {/* Hamburger button, below xl */}
            <button
              type="button"
              className="inline-flex xl:hidden rounded-full border border-black/10 bg-black/5 px-4 py-2 text-sm hover:bg-black/10 dark:border-white/10 dark:bg-white/5 dark:hover:bg-white/10 soft-ring"
              ref={menuButtonRef}
              onClick={() => setMobileOpen((v) => !v)}
              aria-label={mobileOpen ? t("a11y.closeMenu") : t("a11y.openMenu")}
              aria-expanded={mobileOpen ? "true" : "false"}
              aria-controls={MENU_ID}
            >
              ☰
            </button>
          </div>
        </div>
      </header>

      <MobileDrawer {...navProps} open={mobileOpen} onClose={closeMobile} menuButtonRef={menuButtonRef} />
    </>
  );
}
