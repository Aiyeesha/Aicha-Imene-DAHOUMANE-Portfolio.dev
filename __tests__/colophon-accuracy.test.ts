// __tests__/colophon-accuracy.test.ts
// The colophon describes the architecture in prose; this test keeps the
// figures it gives true: "about sixty" client components, and no claim of
// static generation (SSG) for pages, which are all rendered per request
// (CSP nonce, proxy.ts).

import fs from "node:fs";
import path from "node:path";

function files(dir: string): string[] {
  return fs.readdirSync(dir, { withFileTypes: true }).flatMap((e) => {
    const full = path.join(dir, e.name);
    return e.isDirectory() ? files(full) : /\.tsx?$/.test(e.name) ? [full] : [];
  });
}

const colophon = fs.readFileSync(path.join(process.cwd(), "app/[locale]/colophon/colophon-content.tsx"), "utf8");

describe("colophon", () => {
  it("« une soixantaine » de composants `use client` reste exact (45 à 75)", () => {
    const count = ["app", "components"]
      .flatMap((root) => files(path.join(process.cwd(), root)))
      .filter((f) => /^\s*["']use client["']/m.test(fs.readFileSync(f, "utf8"))).length;
    expect(colophon).toContain("une soixantaine");
    expect(count).toBeGreaterThanOrEqual(45);
    expect(count).toBeLessThanOrEqual(75);
  });

  it("n'annonce pas de génération statique (SSG) des pages", () => {
    expect(colophon).not.toMatch(/\bSSG\b/);
  });
});
