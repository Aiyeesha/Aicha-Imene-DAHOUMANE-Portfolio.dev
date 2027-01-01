// e2e/not-found.spec.ts
// ---------------------
// 404 pages must be complete server-rendered HTML (readable without
// JavaScript, in the URL's language), not Next.js's empty error shell
// (<html id="__next_error__">), which a page's own notFound() produces in
// Next.js 16. Covers unknown URLs (app/not-found.tsx), the testimonial page
// opened without an invitation, and unknown project or article slugs (both
// rewritten by proxy.ts to that 404).

import { test, expect } from "@playwright/test";

const TITLES = {
  fr: "Page introuvable",
  en: "Page not found",
  es: "Página no encontrada",
} as const;

test.describe("Pages 404 — HTML complet côté serveur", () => {
  for (const [locale, title] of Object.entries(TITLES)) {
    for (const path of [
      `/${locale}/page-inexistante`,
      `/${locale}/testimonial-submit`,
      `/${locale}/projects/projet-inexistant`,
      `/${locale}/blog/article-inexistant`,
    ]) {
      test(`${path} : 404 localisée, lisible sans JavaScript`, async ({ request }) => {
        const res = await request.get(path);
        expect(res.status()).toBe(404);

        const html = await res.text();
        expect(html, "pas d'enveloppe d'erreur vide").not.toContain('id="__next_error__"');
        expect(html).toContain(`lang="${locale}"`);
        expect(html).toContain(`<title>${title}`);
        // A main landmark (axe: landmark-one-main, region).
        expect(html).toMatch(/<main[\s>]/);
        // The rewritten 404 keeps the per-request CSP.
        expect(res.headers()["content-security-policy"]).toContain("nonce-");
      });
    }
  }

  test("un vrai projet et un vrai article restent servis (200)", async ({ request }) => {
    expect((await request.get("/fr/projects/legarant-axg-salesforce-deployment")).status()).toBe(200);
    expect((await request.get("/fr/blog/windows-autopilot-deployment")).status()).toBe(200);
    expect((await request.get("/fr/blog/tags")).status()).toBe(200);
  });

  test("un lien d'invitation forgé reste refusé (404)", async ({ request }) => {
    const res = await request.get("/fr/testimonial-submit?invite=forged&exp=9999999999");
    expect(res.status()).toBe(404);
  });
});

test("un projet archivé renvoie vers la page Projets", async ({ request }) => {
  for (const slug of ["hemebiotech-java-debug", "parkit-java-testing", "pochlib-ui", "it-ops-rmm-supervision", "it-ops-incident-management", "security-monitoring-dashboard", "incident-response-tracker", "log-anomaly-detector", "risque360"]) {
    const res = await request.get(`/es/projects/${slug}`, { maxRedirects: 0 });
    expect([slug, res.status(), res.headers()["location"]]).toEqual([slug, 307, "/es/projects"]);
  }
});

test.describe("404 — thème clair et sombre", () => {
  const background = (page: import("@playwright/test").Page) =>
    page.locator("main").evaluate((el) => getComputedStyle(el).backgroundColor);

  test("suit le thème du système, puis le choix du visiteur", async ({ browser }) => {
    const context = await browser.newContext({ colorScheme: "dark" });
    const page = await context.newPage();
    await page.goto("/fr/page-inexistante");
    expect(await background(page)).toBe("rgb(7, 11, 26)");

    await page.evaluate(() => localStorage.setItem("theme", "light"));
    await page.reload();
    expect(await background(page)).toBe("rgb(255, 255, 255)");
    await context.close();
  });
});

test("aucun cookie de langue n'est déposé (politique de confidentialité)", async ({ request }) => {
  const res = await request.get("/", { maxRedirects: 0, headers: { "accept-language": "fr" } });
  expect(res.status()).toBe(307);
  expect(res.headers()["location"]).toMatch(/\/fr$/);
  expect(res.headers()["set-cookie"] ?? "").not.toContain("NEXT_LOCALE");
});

test("colophon : aucun texte coupé sur téléphone", async ({ page }) => {
  await page.setViewportSize({ width: 375, height: 812 });
  for (const locale of ["fr", "en", "es"]) {
    await page.goto(`/${locale}/colophon`);
    const clipped = await page
      .locator("main .overflow-hidden")
      .evaluateAll((els) => els.filter((el) => el.scrollWidth > el.clientWidth + 1).length);
    expect([locale, clipped]).toEqual([locale, 0]);
  }
});
