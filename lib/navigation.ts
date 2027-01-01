// lib/navigation.ts
// -----------------
// Single source for the site's main navigation. The desktop nav, the mobile
// drawer and the command palette's Sections/Pages groups list the same
// entries, in this order, with the same labels (messages: nav.<id>), so a
// visitor who switches between them finds the same words for the same pages.
//
// - Primary entries (PRIMARY_NAV_IDS): desktop nav and mobile drawer, in this
//   order. "testimonials" shows only when testimonials are published.
// - Primary call to action (PRIMARY_CTA_ID): the "Hire me" button, the same on
//   desktop (header) and mobile (top of the drawer's buttons).
// - Secondary pages (/uses, /colophon…) are left out of the menus on purpose:
//   they are in the footer and the command palette. /salesforce-security is
//   also in the desktop "Projects" menu (components/navbar/ProjectsMenu.tsx).
//
// Kept honest by __tests__/navigation-consistency.test.ts.

export const PRIMARY_NAV_IDS = [
  "about",
  "hybrid",
  "skills",
  "experience",
  "certifications",
  "testimonials",
  "projects",
  "blog",
  "contact",
] as const;

export type PrimaryNavId = (typeof PRIMARY_NAV_IDS)[number];

/** Entries that are sections of the home page (scrolled to in place there). */
export const HOME_SECTION_IDS = ["skills", "experience", "testimonials", "projects", "blog", "contact"] as const;

/** Entries that are pages of their own. */
export const PAGE_NAV_IDS = ["about", "hybrid", "certifications"] as const;

export const PRIMARY_CTA_ID = "workWithMe" as const;

/** Path of a page entry or of the CTA, without the locale prefix. */
export const NAV_PAGE_PATHS: Record<(typeof PAGE_NAV_IDS)[number] | typeof PRIMARY_CTA_ID, string> = {
  about: "/about",
  hybrid: "/hybride",
  certifications: "/certifications",
  workWithMe: "/work-with-me",
};

/** The primary entries to show, given whether testimonials are published. */
export function primaryNavIds(showTestimonials: boolean): PrimaryNavId[] {
  return PRIMARY_NAV_IDS.filter((id) => id !== "testimonials" || showTestimonials);
}

/** Any entry the header links to: the primary entries and the call to action. */
export type NavId = PrimaryNavId | typeof PRIMARY_CTA_ID;

// First path segment after the locale → entry marked as current there.
const ROUTE_NAV_IDS: Record<string, NavId> = {
  blog: "blog",
  projects: "projects",
  about: "about",
  hybride: "hybrid",
  certifications: "certifications",
  "work-with-me": "workWithMe",
};

/**
 * Entry of an inner page, sub-pages included. null on pages without a nav
 * entry (status, colophon, legal…), so no item gets a wrong
 * aria-current="page".
 */
export function routeNavId(pathname: string): NavId | null {
  const segment = pathname.split("/")[2] ?? "";
  return Object.hasOwn(ROUTE_NAV_IDS, segment) ? ROUTE_NAV_IDS[segment] : null;
}

/** Target of an entry: its page, or its section of the home page. */
export function navHref(id: NavId, locale: string, isHome: boolean): string {
  if (id === "about" || id === "hybrid" || id === "certifications" || id === PRIMARY_CTA_ID) {
    return `/${locale}${NAV_PAGE_PATHS[id]}`;
  }
  if (isHome) return `#${id}`;
  if (id === "blog" || id === "projects") return `/${locale}/${id}`;
  return `/${locale}#${id}`;
}

/**
 * True when the entry scrolls to a section of the home page, false when it
 * opens a page. The blog and the projects are sections on the home page and
 * pages everywhere else.
 */
export function isSectionLink(id: NavId, isHome: boolean): boolean {
  if (id === "blog" || id === "projects") return isHome;
  return (HOME_SECTION_IDS as readonly string[]).includes(id);
}
