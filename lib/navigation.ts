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
// - Secondary pages (/uses, /salesforce-security, /colophon…) are left out of
//   the menus on purpose: they are in the footer and the command palette.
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
