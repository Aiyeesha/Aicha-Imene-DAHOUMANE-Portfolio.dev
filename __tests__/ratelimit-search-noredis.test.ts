/**
 * @jest-environment node
 */
// __tests__/ratelimit-search-noredis.test.ts
// Without Upstash (CI runs `next start`, NODE_ENV=production), the no-op
// limiters fail closed, which suits admin and testimonial routes. The blog
// search is a public read route: failing closed would switch search off
// entirely, so its no-op limiter lets requests through; same for blog/latest,
// health and the CSP and error reports (otherwise /api/health answers 429).

describe("searchRatelimit sans Redis, en production", () => {
  const original = { ...process.env };
  afterEach(() => { process.env = original; jest.resetModules(); });

  async function load() {
    process.env = { ...original, NODE_ENV: "production" } as NodeJS.ProcessEnv;
    delete process.env.UPSTASH_REDIS_REST_URL;
    delete process.env.UPSTASH_REDIS_REST_TOKEN;
    jest.spyOn(console, "warn").mockImplementation(() => {});
    return import("@/lib/ratelimit");
  }

  it("laisse passer les recherches (route publique en lecture seule)", async () => {
    const { searchRatelimit, safeLimit } = await load();
    expect((await safeLimit(searchRatelimit, "search:ip:203.0.113.7")).success).toBe(true);
  });

  it("laisse passer les routes en lecture seule et de télémétrie (blog/latest, health, CSP, erreurs)", async () => {
    const { blogRatelimit, cspReportRatelimit, errorRatelimit, safeLimit } = await load();
    for (const limiter of [blogRatelimit, cspReportRatelimit, errorRatelimit]) {
      expect((await safeLimit(limiter, "health:ip:203.0.113.7")).success).toBe(true);
    }
  });

  it("laisse passer le formulaire de contact, mais pas les témoignages", async () => {
    const { contactRatelimit, testimonialRatelimit, safeLimit } = await load();
    expect((await safeLimit(testimonialRatelimit, "testimonial:ip:203.0.113.7")).success).toBe(false);
    expect((await safeLimit(contactRatelimit, "contact:ip:203.0.113.7", { failOpen: true })).success).toBe(true);
  });
});
