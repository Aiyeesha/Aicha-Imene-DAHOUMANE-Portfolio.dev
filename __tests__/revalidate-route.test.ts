/**
 * @jest-environment node
 */
// __tests__/revalidate-route.test.ts
// /api/revalidate: access control (rate limit, secret), parameter validation
// and the exact list of paths invalidated.

import { NextRequest } from "next/server";

const revalidatePath = jest.fn();
const safeLimit = jest.fn();
jest.mock("next/cache", () => ({ revalidatePath: (p: string) => revalidatePath(p) }));
jest.mock("@/lib/ratelimit", () => ({
  revalidateRatelimit: {},
  safeLimit: (...args: unknown[]) => safeLimit(...args),
}));
// next-intl ships ESM only: the route just needs the locale list.
jest.mock("@/i18n/routing", () => ({ routing: { locales: ["en", "fr", "es"] } }));

import { POST } from "@/app/api/revalidate/route";

const SECRET = "test-revalidate-secret";

function call({ query = "", body, secret = SECRET }: { query?: string; body?: string; secret?: string | null } = {}) {
  return POST(
    new NextRequest(`http://localhost/api/revalidate${query}`, {
      method: "POST",
      headers: secret === null ? {} : { "x-revalidate-secret": secret },
      body,
    }),
  );
}

const paths = () => revalidatePath.mock.calls.map(([p]) => p);

describe("POST /api/revalidate", () => {
  const previous = process.env.REVALIDATE_SECRET;

  beforeEach(() => {
    process.env.REVALIDATE_SECRET = SECRET;
    revalidatePath.mockClear();
    safeLimit.mockReset().mockResolvedValue({ success: true });
    jest.spyOn(console, "info").mockImplementation(() => {});
    jest.spyOn(console, "error").mockImplementation(() => {});
  });
  afterEach(() => jest.restoreAllMocks());
  afterAll(() => {
    if (previous === undefined) delete process.env.REVALIDATE_SECRET;
    else process.env.REVALIDATE_SECRET = previous;
  });

  describe("access control", () => {
    it("answers 429 over the rate limit, even with the right secret", async () => {
      safeLimit.mockResolvedValue({ success: false });
      expect((await call()).status).toBe(429);
      expect(paths()).toEqual([]);
    });

    it("answers 503 when no secret is configured, even with an empty one", async () => {
      delete process.env.REVALIDATE_SECRET;
      expect((await call({ secret: "" })).status).toBe(503);
      expect(paths()).toEqual([]);
    });

    it.each([
      ["missing", null],
      ["wrong", "nope"],
      ["truncated", SECRET.slice(0, -1)],
    ])("answers 401 for a %s secret", async (_label, secret) => {
      expect((await call({ secret })).status).toBe(401);
      expect(paths()).toEqual([]);
    });
  });

  describe("parameters", () => {
    it.each([
      ["unknown type", "?type=users"],
      ["path traversal", "?type=blog&slug=../admin"],
      ["line break", "?type=blog&slug=a%0Ab"],
    ])("answers 400 and invalidates nothing: %s", async (_label, query) => {
      expect((await call({ query })).status).toBe(400);
      expect(paths()).toEqual([]);
    });

    it("answers 400 for a non-string slug in the body", async () => {
      expect((await call({ body: JSON.stringify({ slug: 42 }) })).status).toBe(400);
      expect(paths()).toEqual([]);
    });

    it.each([
      ["no body", undefined],
      ["a non-JSON body", "not json"],
      ["a null body", "null"],
    ])("invalidates everything with %s", async (_label, body) => {
      expect((await call({ body })).status).toBe(200);
      expect(paths().sort()).toEqual(
        ["en", "fr", "es"].flatMap((l) => [`/${l}`, `/${l}/projects`, `/${l}/blog`]).sort(),
      );
    });
  });

  describe("invalidated paths", () => {
    it("targets one locale and one project", async () => {
      const res = await call({ body: JSON.stringify({ type: "projects", locale: "fr", slug: "cve-watchlist" }) });
      const expected = ["/fr", "/fr/projects", "/fr/projects/cve-watchlist"];
      expect(paths()).toEqual(expected);
      expect((await res.json()).revalidated).toEqual(expected);
    });

    it("query string wins over the body", async () => {
      await call({ query: "?type=blog&locale=es", body: JSON.stringify({ type: "projects", locale: "fr" }) });
      expect(paths()).toEqual(["/es/blog"]);
    });

    it("falls back to every locale when the requested one is unknown", async () => {
      await call({ query: "?type=blog&locale=de" });
      expect(paths()).toEqual(["/en/blog", "/fr/blog", "/es/blog"]);
    });
  });
});
