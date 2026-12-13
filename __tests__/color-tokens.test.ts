/**
 * @jest-environment node
 */
// __tests__/color-tokens.test.ts
// The two track accents are colour tokens (app/globals.css: salesforce,
// itops): components never name the raw hue behind them, so the accent of a
// track changes in one place.

import { readdirSync, readFileSync, statSync } from "node:fs";
import { join } from "node:path";

const ROOTS = ["app", "components", "content", "lib", "i18n"];
const EXT = /\.(tsx?|mdx)$/;
const RAW_ACCENT = /(?<=[a-z0-9])-(cyan|violet)-\d{2,3}\b/g;

function files(dir: string): string[] {
  return readdirSync(dir).flatMap((name) => {
    const p = join(dir, name);
    if (statSync(p).isDirectory()) return name === "unpublished" ? [] : files(p);
    return EXT.test(name) ? [p] : [];
  });
}

describe("colour tokens", () => {
  it("no component uses the raw cyan or violet hue of a track accent", () => {
    const hits = ROOTS.flatMap((root) => files(join(process.cwd(), root)))
      .flatMap((f) => (readFileSync(f, "utf8").match(RAW_ACCENT) ?? []).map((m) => `${f}: ${m}`));
    expect(hits).toEqual([]);
  });

  it("globals.css defines the tokens", () => {
    const css = readFileSync(join(process.cwd(), "app", "globals.css"), "utf8");
    for (const token of ["salesforce", "salesforce-deep", "itops", "itops-deep", "success", "warning", "danger", "info"]) {
      expect(css).toContain(`--color-${token}-500:`);
    }
  });
});
