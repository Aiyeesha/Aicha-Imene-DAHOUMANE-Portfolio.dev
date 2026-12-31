// __tests__/nav-links.test.ts
// Targets of the header entries and entry marked as current (lib/navigation.ts).

import { isSectionLink, navHref, routeNavId } from "@/lib/navigation";

describe("routeNavId : entrée courante selon la page", () => {
  it.each([
    ["/fr/blog", "blog"],
    ["/fr/blog/soql-performance-optimization", "blog"],
    ["/en/projects/home-lab", "projects"],
    ["/es/hybride", "hybrid"],
    ["/fr/work-with-me", "workWithMe"],
  ])("%s → %s", (pathname, id) => expect(routeNavId(pathname)).toBe(id));

  it.each(["/fr", "/fr/", "/fr/status", "/fr/legal", "/fr/blogging", "/fr/constructor"])(
    "%s → aucune entrée",
    (pathname) => expect(routeNavId(pathname)).toBeNull()
  );
});

describe("navHref et isSectionLink : page ou section de l'accueil", () => {
  it("le blog et les projets sont des sections sur l'accueil, des pages ailleurs", () => {
    for (const id of ["blog", "projects"] as const) {
      expect(navHref(id, "fr", true)).toBe(`#${id}`);
      expect(isSectionLink(id, true)).toBe(true);
      expect(navHref(id, "fr", false)).toBe(`/fr/${id}`);
      expect(isSectionLink(id, false)).toBe(false);
    }
  });

  it("les autres sections renvoient vers l'accueil depuis une page intérieure", () => {
    expect(navHref("contact", "es", true)).toBe("#contact");
    expect(navHref("contact", "es", false)).toBe("/es#contact");
    expect(isSectionLink("contact", false)).toBe(true);
  });

  it("les pages gardent la même adresse partout", () => {
    for (const isHome of [true, false]) {
      expect(navHref("hybrid", "en", isHome)).toBe("/en/hybride");
      expect(navHref("workWithMe", "en", isHome)).toBe("/en/work-with-me");
      expect(isSectionLink("hybrid", isHome)).toBe(false);
    }
  });
});
