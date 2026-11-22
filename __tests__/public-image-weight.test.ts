// __tests__/public-image-weight.test.ts
// Images served from public/ stay light: above 1 MB, run
// `npm run assets:optimize` (WebP, quality 82, max 1920 px) and copy the
// result back before committing.

import fs from "node:fs";
import path from "node:path";

const MAX_BYTES = 1024 * 1024;
const IMAGE = /\.(png|jpe?g|webp|avif|gif)$/i;

function images(dir: string): string[] {
  return fs.readdirSync(dir, { withFileTypes: true }).flatMap((e) => {
    const full = path.join(dir, e.name);
    return e.isDirectory() ? images(full) : IMAGE.test(e.name) ? [full] : [];
  });
}

describe("poids des images de public/", () => {
  it("aucune image ne dépasse 1 Mo", () => {
    const heavy = images(path.join(process.cwd(), "public"))
      .map((f) => ({ file: path.relative(process.cwd(), f), kb: Math.round(fs.statSync(f).size / 1024) }))
      .filter(({ kb }) => kb * 1024 > MAX_BYTES);
    expect(heavy).toEqual([]);
  });
});
