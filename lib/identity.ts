// lib/identity.ts
// ---------------
// Canonical job title, one per view, in the three languages: the single
// source for the hero H1, the availability badge, the blog author card, the
// <title>, the JSON-LD jobTitle, the share image and the CV headlines.
//
// Code imports it directly. messages/*.json and the static CVs in public/cv/
// cannot import code: __tests__/identity.test.ts fails when one of them
// drifts from these values.

export type IdentityLocale = "fr" | "en" | "es";
export type IdentityTrack = "salesforce" | "itops";

export const HEADLINE: Record<IdentityTrack, Record<IdentityLocale, string>> = {
  // Default view (Salesforce track) and the Salesforce and hybrid CVs.
  salesforce: {
    fr: "Développeuse Salesforce & Infrastructure",
    en: "Salesforce & Infrastructure Developer",
    es: "Desarrolladora Salesforce e Infraestructura",
  },
  // IT Ops view (?track=itops) and the IT Ops CVs.
  itops: {
    fr: "Administratrice Systèmes & Réseaux · orientée DevOps",
    en: "Systems & Network Administrator · DevOps-oriented",
    es: "Administradora de Sistemas y Redes · orientada a DevOps",
  },
};

/**
 * Short form, for tight spaces: the navbar tagline (default view) and the
 * home <title> when the full headline would exceed TITLE_MAX.
 */
export const HEADLINE_SHORT: Record<IdentityTrack, Record<IdentityLocale, string>> = {
  salesforce: {
    fr: "Salesforce & Infrastructure",
    en: "Salesforce & Infrastructure",
    es: "Salesforce e Infraestructura",
  },
  itops: {
    fr: "Admin Systèmes & Réseaux · DevOps",
    en: "Systems & Network Admin · DevOps",
    es: "Admin. Sistemas y Redes · DevOps",
  },
};

const toLocale = (locale: string): IdentityLocale =>
  locale === "fr" || locale === "es" ? locale : "en";

/**
 * Home page <title>: "name — headline", or "name — short form" when that
 * would exceed TITLE_MAX characters (same rule as pageTitle() in lib/seo.ts).
 */
export function homeTitle(name: string, maxLength: number, locale: string, track: IdentityTrack): string {
  const full = `${name} — ${HEADLINE[track][toLocale(locale)]}`;
  return [...full].length <= maxLength ? full : `${name} — ${HEADLINE_SHORT[track][toLocale(locale)]}`;
}

/** Canonical title for a locale and a view, English as fallback. */
export function headline(locale: string, track: IdentityTrack = "salesforce"): string {
  return HEADLINE[track][toLocale(locale)];
}
