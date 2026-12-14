// lib/i18n/clientMessages.ts
// --------------------------
// The message namespaces that Client Components read with useTranslations().
// app/[locale]/layout.tsx passes only these to NextIntlClientProvider: every
// namespace given to the provider is serialized into the HTML of every page
// and parsed again by the browser, so sending the whole catalog (~65 KB per
// locale) made each page heavier for strings that only Server Components use
// (privacy, legal, hybrid, sfSecurity, statusPage, og…).
//
// Kept in sync by __tests__/i18n-client-namespaces.test.ts: a Client Component
// that starts reading a namespace missing from this list fails that test.
// Server Components (getTranslations, or useTranslations in a component with no
// "use client" and no client importer) still read the full catalog on the
// server, so they need no entry here.

export const CLIENT_NAMESPACES = [
  "a11y",
  "about",
  "availModal",
  "blogIndex",
  "blogPost",
  "blogToc",
  "commandPalette",
  "contact",
  "cta",
  "faq",
  "footer",
  "hero",
  "mdx",
  "metadata",
  "metrics",
  "nav",
  "profile",
  "projects",
  "recruiter",
  "sections",
  "services",
  "testimonials",
  "tracks",
  "trustedBy",
  "workWithMePage",
] as const;

/** The subset of `messages` that Client Components need. */
export function pickClientMessages<T extends object>(messages: T): Partial<T> {
  const source = messages as Record<string, unknown>;
  const picked: Record<string, unknown> = {};
  for (const ns of CLIENT_NAMESPACES) {
    if (ns in source) picked[ns] = source[ns];
  }
  return picked as Partial<T>;
}
