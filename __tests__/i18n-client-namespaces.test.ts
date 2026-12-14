// __tests__/i18n-client-namespaces.test.ts
// app/[locale]/layout.tsx gives NextIntlClientProvider only the namespaces in
// CLIENT_NAMESPACES (lib/i18n/clientMessages.ts). A Client Component reading
// any other namespace would show the raw key (or throw) in the browser after
// hydration, while server rendering still looks right. This test finds the
// namespaces the client code reads and fails when one is missing from the list.
//
// Client code = files with "use client", plus the files they import (a
// component without the directive runs in the browser when a client file
// imports it, e.g. BookingLink). Namespaces are found from:
//   - useTranslations("ns") / useTranslations("ns.sub")
//   - with useTranslations() (root): every string or template literal shaped
//     "ns.key" whose first segment is a top-level key of messages/en.json
//     (covers t("nav.home"), t(`contact.start.${x}`) and keys kept in
//     constants such as labelKey: "metrics.apex").

import fs from "node:fs";
import path from "node:path";
import en from "../messages/en.json";
import { CLIENT_NAMESPACES, pickClientMessages } from "@/lib/i18n/clientMessages";

const ROOT = process.cwd();
const SOURCE_ROOTS = ["app", "components", "lib", "content"];
const TOP_LEVEL = new Set(Object.keys(en));

function sourceFiles(dir: string): string[] {
  if (!fs.existsSync(dir)) return [];
  return fs.readdirSync(dir, { withFileTypes: true }).flatMap((entry) => {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) return sourceFiles(full);
    return /\.(ts|tsx)$/.test(entry.name) ? [full] : [];
  });
}

/** Resolves "@/x", "./x" and "../x" imports to an existing .ts/.tsx file. */
function resolveImport(from: string, spec: string): string | null {
  let base: string;
  if (spec.startsWith("@/")) base = path.join(ROOT, spec.slice(2));
  else if (spec.startsWith(".")) base = path.resolve(path.dirname(from), spec);
  else return null;
  for (const candidate of [base, `${base}.tsx`, `${base}.ts`, path.join(base, "index.tsx"), path.join(base, "index.ts")]) {
    if (fs.existsSync(candidate) && fs.statSync(candidate).isFile()) return candidate;
  }
  return null;
}

function clientFiles(): string[] {
  const all = SOURCE_ROOTS.flatMap((r) => sourceFiles(path.join(ROOT, r)));
  const queue = all.filter((f) => /^\s*["']use client["']/m.test(fs.readFileSync(f, "utf8")));
  const seen = new Set(queue);
  while (queue.length) {
    const file = queue.pop()!;
    const source = fs.readFileSync(file, "utf8");
    for (const m of source.matchAll(/(?:import|from)\s*\(?\s*["']([^"']+)["']/g)) {
      const resolved = resolveImport(file, m[1]);
      if (resolved && !seen.has(resolved)) {
        seen.add(resolved);
        queue.push(resolved);
      }
    }
  }
  return [...seen];
}

function namespacesRead(source: string): Set<string> {
  const found = new Set<string>();
  if (!/\buseTranslations\s*\(/.test(source)) return found;
  for (const m of source.matchAll(/useTranslations\(\s*["'`]([^"'`]+)["'`]\s*\)/g)) {
    found.add(m[1].split(".")[0]);
  }
  if (/useTranslations\(\s*\)/.test(source)) {
    for (const m of source.matchAll(/["'`]([A-Za-z][A-Za-z0-9]*)\.[A-Za-z$]/g)) {
      if (TOP_LEVEL.has(m[1])) found.add(m[1]);
    }
  }
  return found;
}

describe("i18n : namespaces transmis au client", () => {
  it("chaque namespace lu par un composant client figure dans CLIENT_NAMESPACES", () => {
    const allowed = new Set<string>(CLIENT_NAMESPACES);
    const missing: string[] = [];
    for (const file of clientFiles()) {
      for (const ns of namespacesRead(fs.readFileSync(file, "utf8"))) {
        if (!allowed.has(ns)) missing.push(`${path.relative(ROOT, file)} → ${ns}`);
      }
    }
    expect(missing).toEqual([]);
  });

  it("chaque entrée de CLIENT_NAMESPACES existe dans les messages", () => {
    for (const ns of CLIENT_NAMESPACES) expect(TOP_LEVEL.has(ns)).toBe(true);
  });

  it("pickClientMessages ne garde que ces namespaces", () => {
    const picked = pickClientMessages(en);
    expect(Object.keys(picked).sort()).toEqual([...CLIENT_NAMESPACES].sort());
    expect(picked.nav).toBe(en.nav);
    expect(JSON.stringify(picked).length).toBeLessThan(JSON.stringify(en).length);
  });
});
