// lib/ratelimit.ts
// -----------------
// Centralised rate limiters on Upstash Redis (sliding window).
// Without the Upstash variables (local dev, CI) a no-op limiter is returned.
//
// Environment:
//   UPSTASH_REDIS_REST_URL / UPSTASH_REDIS_REST_TOKEN
//   CONTACT_RATE_LIMIT_MAX_REQUESTS   — contact max requests (default 5)
//   CONTACT_RATE_LIMIT_WINDOW_SECONDS — contact window in seconds (default 600)

import { Redis } from "@upstash/redis";
import { Ratelimit } from "@upstash/ratelimit";
import { normalizeIpInKey } from "@/lib/security/ipBucket";

// ── Upstash configuration ─────────────────────────────────────────────
const url   = process.env.UPSTASH_REDIS_REST_URL;
const token = process.env.UPSTASH_REDIS_REST_TOKEN;

// ── No-op limiter when Redis is not available ─────────────────────────
// Local dev and CI: success=true (no friction without Redis). Production:
// success=false (fail closed), so an Upstash outage never silently disables
// flood protection.
// `failOpen` exempts public read-only and telemetry routes, for which failing
// closed would switch the feature off for every visitor (blog search,
// blog/latest and health, CSP and error reports), as safeLimit() does.
const isProd = process.env.NODE_ENV === "production";
function createNoOpRatelimit(maxReq: number, windowMs: number, { failOpen = false } = {}) {
  const closed = isProd && !failOpen;
  return {
    limit: async () => ({
      success: !closed, // fail closed in production, permissive in dev/CI
      limit: maxReq,
      remaining: closed ? 0 : maxReq,
      reset: Date.now() + windowMs
    }),
    // Read without consuming (used by /admin, see proxy.ts).
    getRemaining: async () => ({
      remaining: closed ? 0 : maxReq,
      reset: Date.now() + windowMs
    })
  } as unknown as Ratelimit;
}

// ── Real Redis sliding-window limiter ─────────────────────────────────
function createRatelimit(redis: Redis, maxReq: number, windowSec: number, prefix: string) {
  return new Ratelimit({
    redis,
    limiter: Ratelimit.slidingWindow(maxReq, `${windowSec} s`),
    prefix,
    // If Redis does not answer within 500ms, the request goes through
    // (fail open on network slowness) with reason "timeout". The admin
    // counter treats that reason as a refusal (lib/security/adminLockout.ts).
    timeout: 500,
  });
}

// Shared Redis instance (created once when configured)
const redis = url && token ? new Redis({ url, token }) : null;

if (!redis) {
  console.warn("[ratelimit] Upstash env vars missing — rate limiting disabled.");
}

// ── /api/contact ───────────────────────────────────────────────────────
// 5 requests / 10 minutes / IP (configurable through env vars)
const contactMax = Number(process.env.CONTACT_RATE_LIMIT_MAX_REQUESTS || "5");
const contactWindowSec = Number(process.env.CONTACT_RATE_LIMIT_WINDOW_SECONDS || "600");

export const contactRatelimit = redis
  ? createRatelimit(redis, contactMax, contactWindowSec, "portfolio:rl:contact")
  : createNoOpRatelimit(contactMax, contactWindowSec * 1000);

// ── /api/blog/latest ──────────────────────────────────────────────────
// 30 requests / 60s / IP: a read-only route with no spam risk
export const blogRatelimit = redis
  ? createRatelimit(redis, 30, 60, "portfolio:rl:blog")
  : createNoOpRatelimit(30, 60_000, { failOpen: true });

// ── /api/search ────────────────────────────────────────────────────────
// 30 requests / 60s / IP: public full-text search, cheap per call but each
// uncached query runs a fuzzy + prefix MiniSearch over every post, so an
// unthrottled loop could keep a function busy. Same budget as /api/blog/latest.
// Without Redis it fails open: a read-only public route, where failing closed
// would disable search for everyone (and does in CI, which runs `next start`).
export const searchRatelimit = redis
  ? createRatelimit(redis, 30, 60, "portfolio:rl:search")
  : createNoOpRatelimit(30, 60_000, { failOpen: true });

// ── /api/testimonial-submit ───────────────────────────────────────────
// 3 submissions / 24h / IP: testimonials are rare and deliberate
export const testimonialRatelimit = redis
  ? createRatelimit(redis, 3, 86_400, "portfolio:rl:testimonial")
  : createNoOpRatelimit(3, 86_400_000);

// ── /api/cache/invalidate ─────────────────────────────────────────────
// 10 requests / 60s: admin-only route, protected against flush loops
export const cacheInvalidateRatelimit = redis
  ? createRatelimit(redis, 10, 60, "portfolio:rl:cache-invalidate")
  : createNoOpRatelimit(10, 60_000);

// ── /admin (HTTP Basic auth brute force) ──────────────────────────────
// 5 failed attempts / 15 minutes / IP, about 20 per hour: distributed
// brute force becomes costly.
export const adminRatelimit = redis
  ? createRatelimit(redis, 5, 900, "portfolio:rl:admin")
  : createNoOpRatelimit(5, 900_000);

// ── /api/csp-report ───────────────────────────────────────────────────
// 20 reports / 60s / IP. Redis-backed, unlike an in-memory counter reset on
// every serverless cold start, so the endpoint cannot be flooded to exhaust
// function invocations.
export const cspReportRatelimit = redis
  ? createRatelimit(redis, 20, 60, "portfolio:rl:csp-report")
  : createNoOpRatelimit(20, 60_000, { failOpen: true });

// ── /api/errors (client error reporting) ──────────────────────────────
// 10 reports / 60s / IP: room for a client in a crash loop, with the
// client-side dedup (GlobalErrorHandler) already reducing noise.
export const errorRatelimit = redis
  ? createRatelimit(redis, 10, 60, "portfolio:rl:errors")
  : createNoOpRatelimit(10, 60_000, { failOpen: true });

// ── /api/revalidate ───────────────────────────────────────────────────
// 10 requests / 60s / IP: guards against flooding if REVALIDATE_SECRET leaks,
// while leaving room for legitimate Supabase webhooks.
export const revalidateRatelimit = redis
  ? createRatelimit(redis, 10, 60, "portfolio:rl:revalidate")
  : createNoOpRatelimit(10, 60_000);

// ── Limiters for critical CSP alerts ──────────────────────────────────
// Keyed by fingerprint (directive + blocked origin), not per IP: 1 alert per
// fingerprint per 10 minutes, so a flood of forged reports with one
// fingerprint cannot use up the budget of a real violation (another
// fingerprint). The global cap bounds webhook traffic when an attacker
// varies the fingerprint.
export const cspAlertRatelimit = redis
  ? createRatelimit(redis, 1, 600, "portfolio:rl:csp-alert")
  : createNoOpRatelimit(1, 600_000);

export const cspAlertGlobalRatelimit = redis
  ? createRatelimit(redis, 30, 600, "portfolio:rl:csp-alert-global")
  : createNoOpRatelimit(30, 600_000);

// Server-error alerts (lib/monitoring/serverErrorAlert.ts): one alert per
// fingerprint per 10 minutes, at most 20 per 10 minutes overall.
export const serverErrorAlertRatelimit = redis
  ? createRatelimit(redis, 1, 600, "portfolio:rl:server-error-alert")
  : createNoOpRatelimit(1, 600_000, { failOpen: true });

export const serverErrorAlertGlobalRatelimit = redis
  ? createRatelimit(redis, 20, 600, "portfolio:rl:server-error-alert-global")
  : createNoOpRatelimit(20, 600_000, { failOpen: true });

// ── Identifier pseudonymisation ───────────────────────────────────────
// Limiter identifiers contain the visitor's IP ("contact:ip:1.2.3.4"). They
// are replaced by a truncated HMAC-SHA-256 keyed with IP_HASH_SALT before
// reaching Upstash: no clear IP in Redis, and an unsalted hash would be
// brute-forceable over the IPv4 space. Without IP_HASH_SALT (local dev, CI)
// the identifier stays readable. Web Crypto (crypto.subtle) works in the
// Node runtime and in proxy.ts.
let hmacKey: Promise<CryptoKey> | null = null;
let hmacSalt = "";

export async function pseudonymizeKey(key: string): Promise<string> {
  key = normalizeIpInKey(key);
  const salt = process.env.IP_HASH_SALT ?? "";
  if (!salt) return key;
  if (!hmacKey || hmacSalt !== salt) {
    hmacSalt = salt;
    hmacKey = crypto.subtle.importKey(
      "raw",
      new TextEncoder().encode(salt),
      { name: "HMAC", hash: "SHA-256" },
      false,
      ["sign"]
    );
  }
  const sig = await crypto.subtle.sign("HMAC", await hmacKey, new TextEncoder().encode(key));
  // 16 bytes (128 bits) is plenty to avoid collisions between visitors.
  return Array.from(new Uint8Array(sig).slice(0, 16), (b) => b.toString(16).padStart(2, "0")).join("");
}

// ── Redis errors: same policy as the no-op limiter ────────────────────
// When Redis is configured but failing (quota, refused connection, expired
// token), `.limit()` may throw. The answer follows the rule above for a
// missing Redis: in production the request is refused (fail closed), so an
// outage never silently disables flood protection on write routes (contact,
// testimonials, revalidation, cache invalidation). Read-only and telemetry
// routes opt in with `failOpen: true` (search, blog/latest, health,
// csp-report, errors): blocking them would hide the outage or break reading
// without protecting anything. Outside production, requests go through. Note: the 500 ms `timeout` of createRatelimit() is separate and
// lets a slow (not failing) Redis through.
export async function safeLimit(
  limiter: { limit: (key: string) => Promise<{ success: boolean; reset?: number }> },
  key: string,
  { failOpen = false }: { failOpen?: boolean } = {}
): Promise<{ success: boolean; reset: number }> {
  try {
    const result = await limiter.limit(await pseudonymizeKey(key));
    return { success: result.success, reset: result.reset ?? Date.now() + 10_000 };
  } catch (err) {
    const closed = isProd && !failOpen;
    // Only the error class: the key is pseudonymised and must not be logged.
    console.error(
      `[ratelimit] Redis error → ${closed ? "fail-closed" : "fail-open"}:`,
      err instanceof Error ? err.name : "unknown error"
    );
    return { success: !closed, reset: Date.now() + 10_000 };
  }
}
