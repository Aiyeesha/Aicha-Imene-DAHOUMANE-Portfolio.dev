// lib/galleryAlt.ts
// -----------------
// Galleries in content/projectDetails.ts often carry generic alt texts
// ("Cover", "Screenshot 3"), in English for every language. They are replaced
// at render time by a localised description naming the project; a
// hand-written alt text in the content always wins.

const GENERIC_ALT = /^(cover|screenshot\s*\d*)$/i;

export function isGenericAlt(alt: string | null | undefined): boolean {
  return !alt || GENERIC_ALT.test(alt.trim());
}

/** A hand-written alt text: English, plus optional FR / ES translations. */
export type LocalizedAltSource = { alt: string; altFr?: string; altEs?: string };

/**
 * True when the image has a hand-written description in the three languages:
 * it is then also displayed as a caption under the image.
 */
export function hasCaption(img: LocalizedAltSource): boolean {
  return !isGenericAlt(img.alt) && Boolean(img.altFr && img.altEs);
}

/**
 * The alt text to render in `locale`, with the language it is written in.
 * A translation wins; without one, the English text is kept and marked
 * lang="en", so a screen reader reads it with the right voice instead of
 * reading English words with a French or Spanish one.
 */
export function localizedAlt(img: LocalizedAltSource, locale: string): { alt: string; lang?: "en" } {
  if (locale === "fr" && img.altFr) return { alt: img.altFr };
  if (locale === "es" && img.altEs) return { alt: img.altEs };
  return locale === "en" ? { alt: img.alt } : { alt: img.alt, lang: "en" };
}
