/**
 * @jest-environment node
 */
// __tests__/public-documents.test.ts
// -----------------------------------
// Scanned diplomas and certificates under public/ are served to everyone.
// Each one must be checked by eye before publication: no date or place of
// birth, signature, personal e-mail address, candidate number or certificate
// identifier (masked with grey bars, rebuilt from images with no text layer).
//
// This test lists every reviewed document with its SHA-256. Adding or
// replacing a PDF (outside the generated CVs in public/cv/) fails the test
// until the new file has been reviewed and its hash recorded below.

import crypto from "node:crypto";
import fs from "node:fs";
import path from "node:path";

const REVIEWED: Record<string, string> = {
  // GRETA titles: birth details, identifiers and signatures masked.
  "public/certifications/tai-greta-diploma.pdf": "c2808c31229355a6be5d8d20c86a08011220b4cd097e1534048d18ace399fd97",
  "public/certifications/tssr-greta-diploma.pdf": "f284c08b230615f1f496a65db85e8bb7f271cf7691e3b78036dfa8b39717aa6e",
  // OpenClassrooms RNCP 6: birth line, both signatures, the "Signature du
  // titulaire" label and the certificate id masked.
  "public/certifications/openclassrooms-dcl-diploma.pdf": "8b847a1ccd06eff13d9c015df6e7c2cad5861f3a611485b4e4ed9af6a66e9931",
  // Linguaskill: birth date, username, reference and candidate number masked.
  "public/certifications/Certification_LINGUASKILL.pdf": "735579fc6e6234899a82e7eda86a6feea9c77a810102a6083fb085d95d7dd4f1",
  // Inside LVMH: certificate id masked; rebuilt as an image-only PDF.
  "public/certifications/inside-lvmh-certificate.pdf": "b3d44a2ae9a7d15ee41c4db5ea6d8b9b83722ca29bba49277c670a51eae03d5c",
  // Salesforce Platform Foundations: credential id masked; image-only PDF.
  "public/certifications/sf-platform-foundations-certificate.pdf": "290c42b0407c447d6d011b9c7e4acfd9ee5827f473bed1aeda86f414f95c8168",
};

function listPdfs(dir: string, out: string[] = []): string[] {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const abs = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      if (path.relative(process.cwd(), abs) === path.join("public", "cv")) continue; // generated CVs
      listPdfs(abs, out);
    } else if (entry.name.toLowerCase().endsWith(".pdf")) {
      out.push(path.relative(process.cwd(), abs).split(path.sep).join("/"));
    }
  }
  return out;
}

describe("Documents publics relus (données personnelles masquées)", () => {
  it("chaque PDF public est relu et inchangé depuis sa relecture", () => {
    const found = listPdfs(path.join(process.cwd(), "public")).sort();
    expect(found).toEqual(Object.keys(REVIEWED).sort());
    for (const file of found) {
      const hash = crypto.createHash("sha256").update(fs.readFileSync(file)).digest("hex");
      expect({ file, hash }).toEqual({ file, hash: REVIEWED[file] });
    }
  });
});
