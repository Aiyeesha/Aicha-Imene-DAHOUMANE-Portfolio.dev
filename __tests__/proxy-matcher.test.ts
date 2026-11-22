/**
 * @jest-environment node
 */
// __tests__/proxy-matcher.test.ts
// The proxy (CSP nonce, i18n routing, /admin protection) must run on every
// page and skip API routes and static assets. The exclusions are prefixes
// with their trailing slash: "api" without it would also skip a future page
// such as /api-docs, which would then be served without CSP.

jest.mock("next-intl/middleware", () => () => () => null);

import { config } from "@/proxy";

const pageMatcher = new RegExp(`^${config.matcher[0]}$`);
const runs = (path: string) => pageMatcher.test(path);

describe("proxy matcher", () => {
  it.each(["/", "/fr", "/fr/about", "/api-docs", "/apiary", "/en/blog/api-integration-patterns", "/_nextgen"])(
    "s'applique à la page %s",
    (path) => expect(runs(path)).toBe(true),
  );

  it.each(["/api/contact", "/api/health", "/_next/static/chunk.js", "/cv/cv.pdf", "/feed/apex", "/robots.txt", "/avatar.webp"])(
    "ignore %s",
    (path) => expect(runs(path)).toBe(false),
  );
});
