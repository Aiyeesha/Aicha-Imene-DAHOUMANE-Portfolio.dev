// __tests__/i18n-no-inline-text.test.ts
// Interface text lives in messages/*.json, where the parity tests check that
// every key exists in FR, EN and ES. A `locale === "fr" ? "…" : …` ternary in
// the code escapes those tests: a missing or forgotten language would go
// unnoticed. This test fails as soon as one reappears in app/, components/
// or lib/.
//
// Allowed: ternaries that only map a locale to a code ("fr", "fr-FR"...) or
// to a URL. Data translated in place goes through pick() (lib/i18n/pick.ts),
// whose Localized<T> type requires the three languages at compile time.

import fs from "node:fs";
import path from "node:path";

const ROOTS = ["app", "components", "lib"];
const LOCALE_CODES = new Set(["fr", "es", "en", "fr-FR", "es-ES", "en-US"]);
// `<identifier> === "fr" ? "<literal>"` (also across line breaks)
const TERNARY = /\b\w*(?:locale|lang|Locale)\s*===\s*"(?:fr|es|en)"\s*\?\s*(["'`])((?:(?!\1)[\s\S])*)\1/g;

function sourceFiles(dir: string): string[] {
  return fs.readdirSync(dir, { withFileTypes: true }).flatMap((entry) => {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) return sourceFiles(full);
    return /\.(ts|tsx)$/.test(entry.name) ? [full] : [];
  });
}

describe("i18n : pas de texte d'interface en ternaire dans le code", () => {
  it("aucun `locale === \"fr\" ? \"texte\"` dans app/, components/ et lib/", () => {
    const offenders: string[] = [];
    for (const file of ROOTS.flatMap((root) => sourceFiles(path.join(process.cwd(), root)))) {
      const source = fs.readFileSync(file, "utf8");
      for (const match of source.matchAll(TERNARY)) {
        const literal = match[2];
        if (LOCALE_CODES.has(literal) || literal.includes("${siteUrl}") || literal.startsWith("?locale=")) continue;
        const line = source.slice(0, match.index).split("\n").length;
        offenders.push(`${path.relative(process.cwd(), file)}:${line} « ${literal.slice(0, 40)} »`);
      }
    }
    expect(offenders).toEqual([]);
  });
});
