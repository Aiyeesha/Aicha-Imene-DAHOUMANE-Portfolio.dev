// e2e/print-and-cv.spec.ts
// ------------------------
// Printing (or "Save as PDF") without scrolling first: blocks waiting for
// their scroll animation are at opacity 0 on screen and must still be printed
// (@media print in app/globals.css). Tooltips are meant to stay hidden.
//
// Also checks that the CV button is on the first screen of a phone.

import { test, expect } from "@playwright/test";

for (const path of ["/fr", "/fr/about", "/fr/work-with-me"]) {
  test(`Impression ${path} : aucun texte invisible`, async ({ page }) => {
    await page.goto(path);
    await page.waitForTimeout(800); // hydration: the reveal states are set
    await page.emulateMedia({ media: "print" });

    const invisible = () =>
      page.evaluate(() => {
        const found: string[] = [];
        const walker = document.createTreeWalker(document.querySelector("main")!, NodeFilter.SHOW_TEXT);
        while (walker.nextNode()) {
          const text = walker.currentNode.textContent!.trim();
          const el = walker.currentNode.parentElement!;
          if (!text || el.getClientRects().length === 0 || el.closest("script, style, [role=tooltip]")) continue;
          let opacity = 1;
          for (let n: Element | null = el; n; n = n.parentElement) opacity *= Number(getComputedStyle(n).opacity);
          if (opacity < 0.05) found.push(text.slice(0, 60));
        }
        return found;
      });
    await expect.poll(invisible).toEqual([]);
  });
}

test("Accueil mobile : le CV du profil est visible sans défiler", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 664 });
  await page.goto("/fr?track=itops");
  const cv = page.locator("#hero a[href='/cv/Aicha-Imene-DAHOUMANE-CV-fr-itops.pdf']:visible");
  await expect(cv).toHaveCount(1);
  await expect(cv).toBeInViewport({ ratio: 1 });
});
