// lib/security/testimonialInvite.ts
// ---------------------------------
// Testimonial invitations: link verification, session key bound to the
// invitation, single use.
//   - at most 14 days (admin route);
//   - session key = HMAC(secret, invitation + 2-hour slot), so it is
//     specific to one link; the current and previous slots are accepted, so
//     a form stays valid for 2 to 4 hours after the page is loaded;
//   - a used (or revoked) invitation is marked in Redis until it expires:
//     `SET portfolio:testimonial:used:<invite> 1` revokes one link by hand;
//     changing TESTIMONIAL_SUBMIT_TOKEN revokes them all.

import "server-only";
import { createHmac, randomBytes, timingSafeEqual } from "crypto";
import { redis } from "@/lib/redis";
import { getSiteUrl } from "@/lib/siteUrl";

const HMAC_HEX_LENGTH = 64; // SHA-256 = 32 bytes = 64 hex characters
// 2 hours: a slow author (long message, interruption) must not hit a 403.
const SESSION_BUCKET_MS = 2 * 60 * 60 * 1000;
export const MAX_INVITE_DAYS = 14;

const hmac = (secret: string, data: string) => createHmac("sha256", secret).update(data).digest();

function safeHexEqual(a: Buffer, hex: string): boolean {
  if (hex.length !== HMAC_HEX_LENGTH || !/^[0-9a-f]+$/.test(hex)) return false;
  return timingSafeEqual(a, Buffer.from(hex, "hex"));
}

// An invitation is "<random id>.<signature>": the id makes two links created in
// the same second different, so using one does not use up the other. Links sent
// before that change have no id and stay valid until they expire (14 days).
const NONCE = /^[0-9a-f]{16}$/;
const signedData = (expUnix: number, nonce: string) => `testimonial-invite:${expUnix}${nonce && `:${nonce}`}`;

/** Valid invitation link (correct signature, not expired). */
export function isInviteValid(secret: string, invite: string, expUnix: number, nowMs = Date.now()): boolean {
  if (!secret || !Number.isFinite(expUnix) || expUnix <= Math.floor(nowMs / 1000)) return false;
  const dot = invite.indexOf(".");
  const nonce = dot === -1 ? "" : invite.slice(0, dot);
  if (dot !== -1 && !NONCE.test(nonce)) return false;
  return safeHexEqual(hmac(secret, signedData(expUnix, nonce)), invite.slice(dot + 1));
}

export function signInvite(secret: string, expUnix: number, nonce = randomBytes(8).toString("hex")): string {
  const signature = hmac(secret, signedData(expUnix, nonce)).toString("hex");
  return nonce ? `${nonce}.${signature}` : signature;
}

export type InviteLocale = "en" | "fr" | "es";

export type InviteLink = {
  url: string;
  expiresAt: string;
  locale: InviteLocale;
  daysValid: number;
};

/**
 * Signed invitation link valid `days` days (1 to MAX_INVITE_DAYS). Shared by
 * POST /api/admin/testimonial-invite and the /admin generator button.
 */
export function createInviteLink(secret: string, locale: InviteLocale, days: number, nowMs = Date.now()): InviteLink {
  const daysValid = Math.min(MAX_INVITE_DAYS, Math.max(1, Math.floor(days)));
  const expUnix = Math.floor(nowMs / 1000) + daysValid * 86_400;
  const invite = signInvite(secret, expUnix);
  return {
    url: `${getSiteUrl()}/${locale}/testimonial-submit?invite=${invite}&exp=${expUnix}`,
    expiresAt: new Date(expUnix * 1000).toISOString(),
    locale,
    daysValid,
  };
}

/** Session key specific to an invitation, for the current 2-hour slot. */
export function sessionKeyFor(secret: string, invite: string, nowMs = Date.now()): string {
  const bucket = Math.floor(nowMs / SESSION_BUCKET_MS);
  return hmac(secret, `testimonial-session:${invite}:${bucket}`).toString("hex");
}

/** Accepts the current and previous slot (request straddling a boundary). */
export function isSessionKeyValid(secret: string, invite: string, sessionKey: string, nowMs = Date.now()): boolean {
  const bucket = Math.floor(nowMs / SESSION_BUCKET_MS);
  // Both comparisons always run (no short circuit).
  const results = [bucket, bucket - 1].map((b) =>
    safeHexEqual(hmac(secret, `testimonial-session:${invite}:${b}`), sessionKey),
  );
  return results.some(Boolean);
}

export const usedInviteKey = (invite: string) => `portfolio:testimonial:used:${invite}`;

// ── Single use (Redis) ──────────────────────────────────────────────────────
// Without Redis, single use cannot be guaranteed: fail closed in production
// (link refused), permissive in development.
const failClosed = () => process.env.NODE_ENV === "production";

export async function isInviteUsed(invite: string): Promise<boolean> {
  if (!redis) return failClosed();
  try {
    return (await redis.exists(usedInviteKey(invite))) === 1;
  } catch {
    return failClosed();
  }
}

/**
 * Atomically claims the invitation (SET NX): of two concurrent submissions
 * with the same link, only one gets true. The claim lasts until the link
 * expires, so it also marks the invitation as used.
 */
export async function claimInvite(invite: string, expUnix: number, nowMs = Date.now()): Promise<boolean> {
  if (!redis) return !failClosed();
  const ttl = Math.max(60, expUnix - Math.floor(nowMs / 1000));
  try {
    return (await redis.set(usedInviteKey(invite), "1", { nx: true, ex: ttl })) === "OK";
  } catch {
    return !failClosed();
  }
}

/** Gives the invitation back after a failed insert, so the author can retry. */
export async function releaseInvite(invite: string): Promise<void> {
  if (!redis) return;
  await redis.del(usedInviteKey(invite));
}
