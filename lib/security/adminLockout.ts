// lib/security/adminLockout.ts
// ----------------------------
// Admin brute-force counter (5 failures / 15 min / IP, lib/ratelimit.ts),
// shared by every place that checks admin credentials:
//   - proxy.ts, for /admin pages (HTTP Basic auth);
//   - requireAdminAuth(), for server actions, which can be POSTed to any
//     path with a Next-Action header and therefore bypass the /admin proxy;
//   - /api/admin/testimonial-invite (Bearer token).
//
// Only failures consume a token, so normal admin use never locks itself out.
// Both helpers fail closed: a Redis error, or an Upstash timeout (which
// answers success: true with reason "timeout"), counts against the caller.

import { adminRatelimit, pseudonymizeKey } from "@/lib/ratelimit";

/** Whether an IP has used up its failure quota (read without consuming). */
export async function isAdminLockedOut(ip: string): Promise<boolean> {
  try {
    const { remaining } = await adminRatelimit.getRemaining(await pseudonymizeKey(ip));
    return remaining <= 0;
  } catch (err) {
    console.error("[admin] rate-limit error → fail-closed", err);
    return true;
  }
}

/**
 * Records a failed authentication for an IP. Returns false once the quota is
 * exceeded (the caller then answers 429 instead of 401).
 */
export async function recordAdminAuthFailure(ip: string): Promise<boolean> {
  try {
    const { success, reason } = await adminRatelimit.limit(await pseudonymizeKey(ip));
    return success && reason !== "timeout";
  } catch (err) {
    console.error("[admin] rate-limit error → fail-closed", err);
    return false;
  }
}
