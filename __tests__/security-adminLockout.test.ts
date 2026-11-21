/**
 * @jest-environment node
 */
// __tests__/security-adminLockout.test.ts
// Unit tests: lib/security/adminLockout.ts (shared admin failure counter).
// Every Redis problem must count against the caller (fail closed).

const limiter = { limit: jest.fn(), getRemaining: jest.fn() };
jest.mock("@/lib/ratelimit", () => ({
  adminRatelimit: {
    limit: (...a: unknown[]) => limiter.limit(...a),
    getRemaining: (...a: unknown[]) => limiter.getRemaining(...a),
  },
  pseudonymizeKey: async (ip: string) => `h:${ip}`,
}));

import { isAdminLockedOut, recordAdminAuthFailure } from "@/lib/security/adminLockout";

describe("adminLockout", () => {
  let err: jest.SpyInstance;
  beforeEach(() => {
    limiter.limit.mockReset();
    limiter.getRemaining.mockReset();
    err = jest.spyOn(console, "error").mockImplementation(() => {});
  });
  afterEach(() => err.mockRestore());

  describe("recordAdminAuthFailure", () => {
    it("consomme un jeton sur la clé pseudonymisée et reste sous le quota", async () => {
      limiter.limit.mockResolvedValue({ success: true });
      await expect(recordAdminAuthFailure("1.2.3.4")).resolves.toBe(true);
      expect(limiter.limit).toHaveBeenCalledWith("h:1.2.3.4");
    });

    it("signale le dépassement du quota", async () => {
      limiter.limit.mockResolvedValue({ success: false });
      await expect(recordAdminAuthFailure("1.2.3.4")).resolves.toBe(false);
    });

    it("traite un délai dépassé (success: true, reason « timeout ») comme un refus", async () => {
      limiter.limit.mockResolvedValue({ success: true, reason: "timeout" });
      await expect(recordAdminAuthFailure("1.2.3.4")).resolves.toBe(false);
    });

    it("refuse si Redis lève une erreur", async () => {
      limiter.limit.mockRejectedValue(new Error("redis down"));
      await expect(recordAdminAuthFailure("1.2.3.4")).resolves.toBe(false);
    });
  });

  describe("isAdminLockedOut", () => {
    it.each([
      [5, false],
      [1, false],
      [0, true],
    ])("remaining = %i → bloqué : %s", async (remaining, locked) => {
      limiter.getRemaining.mockResolvedValue({ remaining, reset: 0 });
      await expect(isAdminLockedOut("1.2.3.4")).resolves.toBe(locked);
    });

    it("bloque si Redis lève une erreur", async () => {
      limiter.getRemaining.mockRejectedValue(new Error("redis down"));
      await expect(isAdminLockedOut("1.2.3.4")).resolves.toBe(true);
    });
  });
});
