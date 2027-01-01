import { after, NextResponse } from "next/server";
import { z } from "zod";
import { contactRatelimit, safeLimit } from "@/lib/ratelimit";
import { log } from "@/lib/logger";
import { recordContactFailure, recordContactSuccess } from "@/lib/contactDelivery";
import { validate, isAllowedOrigin, singleLine } from "@/lib/contactValidation";
import { getClientIp } from "@/lib/security/clientIp";
import { readJsonBody } from "@/lib/security/readJsonBody";

// Body shape: types and maximum lengths are checked here (a non-string field
// used to cause a 500 on .trim()); business rules (email, links, minimum
// length) stay in lib/contactValidation.ts. Limits are deliberately above
// validate()'s so it can return its precise error codes (name_too_long,
// message_too_long…). .strict() rejects unknown keys.
const payloadSchema = z
  .object({
    name: z.string().max(500).optional(),
    email: z.string().max(500).optional(),
    topic: z.string().max(50).optional(),
    subject: z.string().max(200).optional(),
    message: z.string().max(5000).optional(),
    // Ignored, accepted only because older clients still send it: the legal
    // basis of the contact form is legitimate interest (privacy policy,
    // art. 6.1.f GDPR), so no consent is collected or checked.
    acceptedPolicy: z.boolean().optional(),
    // Honeypot: should remain empty
    company: z.string().max(500).optional(),
    // Optional locale hint from the client ("fr" | "en" | "es")
    locale: z.string().max(10).optional(),
  })
  .strict();

// Largest accepted body: the schema limits (5000-character message, a few
// short fields) take at most ~25 KB in UTF-8, so 32 KB leaves room without
// letting a client make the function buffer megabytes.
const MAX_BODY_BYTES = 32 * 1024;

// Formhook call timeout, so a slow upstream cannot keep the function open
// until the platform timeout.
const FORMHOOK_TIMEOUT_MS = 5000;

const FORMHOOK_ENDPOINT = process.env.FORMHOOK_ENDPOINT || "";
// Server-to-server submissions are rejected by Formhook unless this header is
// present — Origin-based allow-listing only covers browser <form> submissions.
const FORMHOOK_AUTH_TOKEN = process.env.FORMHOOK_AUTH_TOKEN || "";

/**
 * Contact API
 * -----------
 * - Validates input
 * - Honeypot field ("company") anti-spam
 * - Rate limit (Upstash Redis, multi-instance safe)
 * - Forwards to Formhook (email delivery) — no server-side persistence:
 *   messages are received by email via Formhook, nothing is stored at rest.
 */
export async function POST(req: Request) {
  // Origin guard: in production, require an Origin header matching the
  // configured site origin or the host serving this route (see
  // isAllowedOrigin). Browsers always send Origin on cross-site POSTs; scripts
  // often omit it. Vercel previews are exempt (ephemeral URLs).
  const isPreview = process.env.VERCEL_ENV === "preview";
  if (!isPreview && process.env.NODE_ENV === "production" && !isAllowedOrigin(req)) {
    return NextResponse.json({ ok: false, error: "forbidden_origin" }, { status: 403 });
  }

  // Parse body early so the honeypot can fire before the rate limiter.
  // Honeypot-triggered requests shouldn't consume rate limit tokens: they're bots,
  // and the silent-200 lure should work even when Redis is unavailable.
  // Size capped before parsing and validation (lib/security/readJsonBody.ts).
  const read = await readJsonBody(req, MAX_BODY_BYTES);
  if (!read.ok) {
    const status = read.error === "payload_too_large" ? 413 : 400;
    return NextResponse.json({ ok: false, error: read.error }, { status });
  }
  if (!read.data) return NextResponse.json({ ok: false, error: "invalid_json" }, { status: 400 });
  const parsed = payloadSchema.safeParse(read.data);
  if (!parsed.success) return NextResponse.json({ ok: false, error: "invalid_payload" }, { status: 400 });
  const body = parsed.data;

  // Single-line fields: control characters (CR/LF…) replaced by spaces, so
  // nothing can turn into an extra e-mail header downstream (Formhook).
  const name = singleLine(body.name || "");
  const email = (body.email || "").trim();
  const topic = singleLine(body.topic || "general");
  const subject = singleLine(body.subject || "");
  const message = (body.message || "").trim();
  const company = (body.company || "").trim(); // honeypot
  const clientLocale = (body.locale || "").trim() || null;

  // Bot check — before rate limiter so bots don't consume tokens
  if (company) return NextResponse.json({ ok: true }, { status: 200 });

  // --- Upstash Rate Limit ---
  const ip = getClientIp(req);
  const identifier = `contact:ip:${ip}`;

  // failOpen: a Redis outage must never block a first message (lib/ratelimit.ts).
  const rl = await safeLimit(contactRatelimit, identifier, { failOpen: true });

  if (!rl.success) {
    // rl.reset is typically a timestamp (ms). Compute retry-after defensively.
    const now = Date.now();
    const resetMs = typeof rl.reset === "number" ? rl.reset : now + 10_000;
    const retryAfterSeconds = Math.max(1, Math.ceil((resetMs - now) / 1000));

    return NextResponse.json(
      { ok: false, error: "rate_limited", retryAfterSeconds },
      { status: 429, headers: { "Retry-After": String(retryAfterSeconds) } }
    );
  }
  // --- End Rate Limit ---

  const v = validate({ name, email, message, topic });
  if (v) return NextResponse.json({ ok: false, error: v }, { status: 400 });

  // Forward to Formhook if configured
  if (FORMHOOK_ENDPOINT) {
    let resp: Response;
    try {
      resp = await fetch(FORMHOOK_ENDPOINT, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
          ...(FORMHOOK_AUTH_TOKEN ? { "X-Auth-Token": FORMHOOK_AUTH_TOKEN } : {}),
        },
        body: JSON.stringify({ name, email, topic, subject, message, source: "Aicha-Imene-DAHOUMANE-Portfolio.dev" }),
        signal: AbortSignal.timeout(FORMHOOK_TIMEOUT_MS),
      });
    } catch (err) {
      // Timeout or network error: same response as an upstream failure.
      log.error("contact/formhook-unreachable", { error: err instanceof Error ? err.name : "unknown" });
      after(() => recordContactFailure("unreachable"));
      return NextResponse.json({ ok: false, error: "upstream_failed" }, { status: 502 });
    }

    if (!resp.ok) {
      // Status only: Formhook's error body can echo the submitted fields
      // (name, e-mail, message), which must not end up in the logs.
      log.error("contact/formhook-failed", { status: resp.status });
      const { status } = resp;
      after(() => recordContactFailure(`HTTP ${status}`));
      return NextResponse.json({ ok: false, error: "upstream_failed" }, { status: 502 });
    }

    log.info("contact/sent-via-formhook", { topic, locale: clientLocale });
    after(() => recordContactSuccess());
    return NextResponse.json({ ok: true }, { status: 200 });
  }

  // No Formhook endpoint in production: refuse rather than answer "sent" for
  // a message that would go nowhere (same rule as /api/testimonial-submit).
  // The visitor sees the "use another channel" error (upstream_failed).
  if (process.env.NODE_ENV === "production") {
    log.error("contact/formhook-not-configured", {});
    after(() => recordContactFailure("not configured"));
    return NextResponse.json({ ok: false, error: "upstream_failed" }, { status: 503 });
  }

  // Dev fallback: log the topic only, no personal data
  log.info("contact/received", { topic, locale: clientLocale });
  return NextResponse.json({ ok: true }, { status: 200 });
}