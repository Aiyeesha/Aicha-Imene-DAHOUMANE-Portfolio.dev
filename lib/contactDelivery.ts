// lib/contactDelivery.ts
// ----------------------
// Outcome of the last real contact message, kept in Redis.
//
// Formhook answers 405 to a HEAD or GET on any address, even a form that does
// not exist, so the daily check (lib/health.ts) cannot tell whether messages
// are delivered. The real answer comes from the messages themselves: a failure
// is recorded here and alerted, and the next delivered message clears it.
// Only a fixed word or an HTTP status is stored, never the message.

import { redis } from "@/lib/redis";
import { reportContactFailure } from "@/lib/monitoring/serverErrorAlert";

const KEY = "portfolio:contact:last-failure";
const TTL_SECONDS = 7 * 24 * 60 * 60;

/** Never throws: runs after the response, and must not hide the first error. */
export async function recordContactFailure(reason: string): Promise<void> {
  await reportContactFailure(reason);
  try {
    await redis?.set(KEY, reason, { ex: TTL_SECONDS });
  } catch {
    // Redis down: the alert above has already been sent.
  }
}

export async function recordContactSuccess(): Promise<void> {
  try {
    await redis?.del(KEY);
  } catch {
    // The marker expires by itself.
  }
}

/** Reason of the last failure since the last delivered message, or null. */
export async function lastContactFailure(): Promise<string | null> {
  try {
    const reason = await redis?.get<string | number>(KEY);
    return reason == null ? null : String(reason);
  } catch {
    return null;
  }
}
