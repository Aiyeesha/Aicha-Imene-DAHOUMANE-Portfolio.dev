// app/api/testimonial-submit/route.ts
// ------------------------------------
// POST: emails a testimonial to the site owner through Formhook, like the
// contact form (app/api/contact/route.ts). Nothing is stored server side:
// moderation happens when reading the email, and a published testimonial is
// added to content/testimonials.ts by hand.
//
//   0. Origin guard (same rule as the contact form)
//   1. Signed invitation, not expired, not used, with a session key bound to
//      it (lib/security/testimonialInvite.ts)
//   2. Rate limit: 3 submissions / 24h per IP (Upstash Redis)
//   3. Honeypot ("website" must be empty), then a strict zod schema (known
//      keys only, right types)
//   4. Required fields (full_name, role, relation_type, message, locale) and
//      maximum lengths
//   5. Atomic single-use claim of the invitation (Redis SET NX)
//   6. Delivery to Formhook (same endpoint and token as the contact form);
//      on failure the invitation is released so the author can retry
//
// Uses TESTIMONIAL_SUBMIT_TOKEN, FORMHOOK_ENDPOINT and FORMHOOK_AUTH_TOKEN
// (server-only, never NEXT_PUBLIC_).

import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { log } from "@/lib/logger";
import { isAllowedOrigin, singleLine } from "@/lib/contactValidation";
import { testimonialRatelimit, safeLimit } from "@/lib/ratelimit";
import { headers } from "next/headers";
import { getClientIp } from "@/lib/security/clientIp";
import { readJsonBody } from "@/lib/security/readJsonBody";
import {
  claimInvite,
  isInviteUsed,
  isInviteValid,
  isSessionKeyValid,
  releaseInvite,
} from "@/lib/security/testimonialInvite";

// Formhook call timeout, so a slow upstream cannot keep the function open
// until the platform timeout (same value as the contact form).
const FORMHOOK_TIMEOUT_MS = 5000;

// ── Body shape ────────────────────────────────────────────────────────────────
// Exactly the fields sent by TestimonialSubmitForm, all optional strings with
// generous ceilings: .strict() rejects unknown keys and wrong types up front
// (400 instead of a silent coercion), the precise rules (required fields,
// lengths, https photo URL) follow below with their own messages.
const TestimonialBodySchema = z
  .object({
    invite:                z.string().max(512).optional(),
    exp:                   z.number().optional(),
    sessionKey:            z.string().max(256).optional(),
    full_name:             z.string().max(500).optional(),
    role:                  z.string().max(500).optional(),
    company:               z.string().max(500).optional(),
    relation_type:         z.string().max(50).optional(),
    collaboration_context: z.string().max(2000).optional(),
    message:               z.string().max(10_000).optional(),
    photo_url:             z.string().max(2000).optional(),
    locale:                z.string().max(10).optional(),
    website:               z.string().max(500).optional(), // honeypot
  })
  .strict();

// ── Allowed relation_type values ──────────────────────────────────────────────
const VALID_RELATIONS = new Set([
  "colleague", "trainer", "jury", "classmate", "client", "other"
]);

export async function POST(req: NextRequest) {
  // ── 0. Origin guard, as in app/api/contact/route.ts: in production the
  // request must come from the site itself. Vercel previews are exempt
  // (ephemeral URLs). The signed invitation remains the main protection.
  const isPreview = process.env.VERCEL_ENV === "preview";
  if (!isPreview && process.env.NODE_ENV === "production" && !isAllowedOrigin(req)) {
    return NextResponse.json({ error: "forbidden_origin" }, { status: 403 });
  }

  // ── 2. Parse the JSON body ──────────────────────────────────────────────────
  // Size capped before parsing (2000-character message, short fields).
  const read = await readJsonBody(req, 32 * 1024);
  if (!read.ok && read.error === "payload_too_large") {
    return NextResponse.json({ error: "Payload too large." }, { status: 413 });
  }
  if (!read.ok || !read.data || typeof read.data !== "object") {
    return NextResponse.json({ error: "Invalid JSON body." }, { status: 400 });
  }
  let body = read.data as Record<string, unknown>;

  // ── 3. Honeypot ("website" must be missing or empty) ────────────────────────
  if (body && typeof body === "object" && (body as Record<string, unknown>).website) {
    // Bot: answer 200 so it is not tipped off
    return NextResponse.json({ ok: true });
  }

  // ── 3b. Shape: known keys only, right types ─────────────────────────────────
  const parsed = TestimonialBodySchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ error: "invalid_payload" }, { status: 400 });
  }
  body = parsed.data;

  // ── 4. Invitation and session key ───────────────────────────────────────────
  // The signed invitation must be valid, unexpired and unused; the session key
  // is an HMAC of the invitation and a 2-hour slot, issued by the server
  // page. The raw token is never exposed.
  const secret     = process.env.TESTIMONIAL_SUBMIT_TOKEN ?? "";
  const invite     = typeof body.invite === "string" ? body.invite.trim() : "";
  const expUnix    = typeof body.exp === "number" ? body.exp : NaN;
  const sessionKey = typeof body.sessionKey === "string" ? body.sessionKey.trim() : "";

  if (!isInviteValid(secret, invite, expUnix) || !isSessionKeyValid(secret, invite, sessionKey)) {
    return NextResponse.json(
      { error: "Invalid or missing access token." },
      { status: 403 }
    );
  }
  if (await isInviteUsed(invite)) {
    return NextResponse.json(
      { error: "This invitation has already been used." },
      { status: 410 }
    );
  }

  // ── 5. Required fields ──────────────────────────────────────────────────────
  // Single-line fields: control characters removed (full_name is also used in
  // the e-mail subject sent through Formhook).
  const full_name             = typeof body.full_name === "string" ? singleLine(body.full_name) : "";
  const role                  = typeof body.role === "string" ? singleLine(body.role) : "";
  const company               = typeof body.company === "string" ? singleLine(body.company) : null;
  const relation_type         = typeof body.relation_type === "string" ? singleLine(body.relation_type) : "";
  const collaboration_context = typeof body.collaboration_context === "string"
    ? body.collaboration_context.trim() || null
    : null;
  const message               = typeof body.message === "string" ? body.message.trim() : "";
  const photo_url             = typeof body.photo_url === "string" ? body.photo_url.trim() || null : null;
  const locale                = body.locale === "fr" ? "fr" : body.locale === "es" ? "es" : "en";

  if (!full_name)                         return NextResponse.json({ error: "Name is required." }, { status: 400 });
  if (!role)                              return NextResponse.json({ error: "Role is required." }, { status: 400 });
  if (!VALID_RELATIONS.has(relation_type)) return NextResponse.json({ error: "Invalid relation type." }, { status: 400 });
  if (message.length < 20)               return NextResponse.json({ error: "Message too short (20 chars min)." }, { status: 400 });
  if (message.length > 2000)             return NextResponse.json({ error: "Message too long (2000 chars max)." }, { status: 400 });
  // Maximum lengths
  if (full_name.length > 100 || role.length > 100 || (company?.length ?? 0) > 100) {
    return NextResponse.json({ error: "Field too long (100 chars max)." }, { status: 400 });
  }
  if ((collaboration_context?.length ?? 0) > 500 || (photo_url?.length ?? 0) > 500) {
    return NextResponse.json({ error: "Field too long (500 chars max)." }, { status: 400 });
  }

  // photo_url must be a valid https URL or null: blocks javascript: URLs and
  // mixed content.
  if (photo_url) {
    try {
      const parsed = new URL(photo_url);
      if (parsed.protocol !== "https:") {
        return NextResponse.json({ error: "Invalid photo URL protocol." }, { status: 400 });
      }
    } catch {
      return NextResponse.json({ error: "Invalid photo URL format." }, { status: 400 });
    }
  }

  // ── 5b. Per-IP rate limit ───────────────────────────────────────────────────
  // Counted only once the request is complete and valid: an invited author
  // who fixes a typo (empty name, message too short) does not lose a try.
  // Requests without a valid signed invitation were already refused above.
  const headersList = await headers();
  const ip = getClientIp(headersList);

  const { success: rateLimitOk } = await safeLimit(testimonialRatelimit, ip);
  if (!rateLimitOk) {
    return NextResponse.json(
      { error: "Too many submissions. Please try again later." },
      { status: 429 }
    );
  }

  // ── 6. Single use: atomic claim before delivery ──────────────────────────────
  // The isInviteUsed() check above only gives an early, friendly answer; two
  // concurrent requests can both pass it. SET NX lets exactly one through.
  if (!(await claimInvite(invite, expUnix))) {
    return NextResponse.json(
      { error: "This invitation has already been used." },
      { status: 410 }
    );
  }

  // ── 7. Delivery by email (Formhook) ─────────────────────────────────────────
  // Read at request time so tests and redeploys pick up the current values.
  const endpoint = process.env.FORMHOOK_ENDPOINT || "";
  const authToken = process.env.FORMHOOK_AUTH_TOKEN || "";

  // Gives the link back so the author can retry, then answers with `status`.
  const fail = async (status: number, error: string) => {
    await releaseInvite(invite).catch((e) =>
      log.error("testimonial/release-failed", { error: String(e) }),
    );
    return NextResponse.json({ error }, { status });
  };

  if (!endpoint) {
    // Never accept a testimonial that would go nowhere.
    log.error("testimonial/formhook-not-configured", {});
    return fail(503, "Testimonial delivery is not configured.");
  }

  let resp: Response;
  try {
    resp = await fetch(endpoint, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
        ...(authToken ? { "X-Auth-Token": authToken } : {}),
      },
      body: JSON.stringify({
        name: full_name,
        topic: "testimonial",
        subject: `Nouveau témoignage — ${full_name}, ${role}`,
        role,
        company: company || "",
        relation_type,
        collaboration_context: collaboration_context || "",
        message,
        photo_url: photo_url || "",
        locale,
        source: "Aicha-Imene-DAHOUMANE-Portfolio.dev",
      }),
      signal: AbortSignal.timeout(FORMHOOK_TIMEOUT_MS),
    });
  } catch (err) {
    log.error("testimonial/formhook-unreachable", { error: err instanceof Error ? err.name : "unknown" });
    return fail(502, "Delivery failed. Please try again.");
  }

  if (!resp.ok) {
    log.error("testimonial/formhook-failed", { status: resp.status });
    return fail(502, "Delivery failed. Please try again.");
  }

  // No personal data in the log.
  log.info("testimonial/sent-via-formhook", { relation_type, locale });
  return NextResponse.json({ ok: true }, { status: 201 });
}
