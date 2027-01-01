/**
 * @jest-environment node
 */
// __tests__/health-checks.test.ts
// --------------------------------
// lib/health.ts:
//   - a production deployment without FORMHOOK_ENDPOINT reports the contact
//     form as an outage (the form would answer 503), not as operational;
//   - elsewhere (local, previews) a missing endpoint is not a degradation;
//   - runHealthChecksCached() reuses a report for 60 seconds.

const lastContactFailure = jest.fn(async (): Promise<string | null> => null);
jest.mock("@/lib/contactDelivery", () => ({ lastContactFailure: () => lastContactFailure() }));

import { resetHealthCache, runHealthChecks, runHealthChecksCached } from "@/lib/health";

const ENV = { ...process.env };

beforeEach(() => {
  process.env = { ...ENV };
  delete process.env.FORMHOOK_ENDPOINT;
  delete process.env.UPSTASH_REDIS_REST_URL;
  delete process.env.UPSTASH_REDIS_REST_TOKEN;
  resetHealthCache();
});

afterAll(() => {
  process.env = ENV;
});

const contact = async () =>
  (await runHealthChecks()).services.find((s) => s.name === "Contact form");

describe("contact form check", () => {
  it("is an outage in production when Formhook is not configured", async () => {
    process.env.VERCEL_ENV = "production";
    expect((await contact())?.status).toBe("outage");
  });

  it("is not a degradation outside production", async () => {
    process.env.VERCEL_ENV = "preview";
    expect((await contact())?.status).toBe("operational");
  });

  describe("with a configured endpoint", () => {
    const originalFetch = globalThis.fetch;
    const answer = (status: number) => {
      process.env.FORMHOOK_ENDPOINT = "https://formhook.example/f/abc";
      globalThis.fetch = jest.fn().mockResolvedValue({ status, ok: status < 400 }) as unknown as typeof fetch;
    };
    afterEach(() => { globalThis.fetch = originalFetch; });

    it.each([405, 400, 200])("is operational on HTTP %i (Formhook refuses HEAD with 405)", async (status) => {
      answer(status);
      expect((await contact())?.status).toBe("operational");
    });

    it.each([401, 403, 404, 410, 500])("is degraded on HTTP %i", async (status) => {
      answer(status);
      expect(await contact()).toMatchObject({ status: "degraded", message: `HTTP ${status}` });
    });

    it("is degraded while the last real message was not delivered", async () => {
      answer(405);
      lastContactFailure.mockResolvedValueOnce("HTTP 404");
      expect(await contact()).toMatchObject({ status: "degraded", message: "Last message not delivered (HTTP 404)" });
    });
  });
});

describe("runHealthChecksCached", () => {
  it("reuses the same report for 60 seconds, then runs the checks again", async () => {
    const t0 = 1_000_000;
    const first = runHealthChecksCached(t0);
    expect(runHealthChecksCached(t0 + 59_000)).toBe(first);
    const later = runHealthChecksCached(t0 + 60_000);
    expect(later).not.toBe(first);
    await Promise.all([first, later]);
  });
});
