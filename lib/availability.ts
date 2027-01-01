// lib/availability.ts
// Availability labels shown across the site. The same wording is written in
// messages/*.json, which cannot import code (checked by
// __tests__/availability.test.ts). If the availability changes, update both,
// and the CVs (public/cv).

export const AVAILABILITY = {
  fr: { from: "immédiatement", badge: "Immédiate", summary: "Disponible immédiatement" },
  en: { from: "immediately",   badge: "Now",       summary: "Available immediately" },
  es: { from: "de inmediato",  badge: "Ya",        summary: "Disponible de inmediato" },
} as const;

export type AvailabilityLocale = keyof typeof AVAILABILITY;

export type AvailabilityLabels = { from: string; badge: string; summary: string };

/** Labels for a locale, falling back to English. */
export function availability(locale: string): AvailabilityLabels {
  return AVAILABILITY[(locale in AVAILABILITY ? locale : "en") as AvailabilityLocale];
}
