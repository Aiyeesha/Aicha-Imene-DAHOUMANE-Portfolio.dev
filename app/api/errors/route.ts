// app/api/errors/route.ts
// -----------------------
// Receives client JS errors from GlobalErrorHandler (sendBeacon) and logs
// them (Vercel runtime logs). Rate limited (10 requests / 60s / IP), strict
// payload validation, nothing stored, no personal data logged (no IP or
// user agent; stack truncated on the client).
// Responses: 202 Accepted, 429 rate limited, 400 invalid payload.

import { type NextRequest, NextResponse } from "next/server";
import { errorRatelimit, safeLimit } from "@/lib/ratelimit";
import { log } from "@/lib/logger";
import { isAllowedOrigin } from "@/lib/contactValidation";
import { getClientIp } from "@/lib/security/clientIp";
import { readJsonBody } from "@/lib/security/readJsonBody";

// ── Client payload type ───────────────────────────────────────────────────────
type ErrorReport = {
  type: "uncaught" | "unhandledrejection";
  message: string;
  stack?: string;
  url?: string;
  line?: number;
  col?: number;
};

// ── Validation ────────────────────────────────────────────────────────────────
// Same limits as the client (components/GlobalErrorHandler.tsx): a payload
// sent without that client cannot push oversized entries into the logs.
const MAX_MSG   = 200;
const MAX_STACK = 1_500;
const MAX_URL   = 300;

function isValidReport(body: unknown): body is ErrorReport {
  if (!body || typeof body !== "object") return false;
  const b = body as Record<string, unknown>;
  return (
    (b.type === "uncaught" || b.type === "unhandledrejection") &&
    typeof b.message === "string" &&
    b.message.length > 0 &&
    b.message.length <= MAX_MSG &&
    // Optional fields must have the right type when present
    (b.stack === undefined || (typeof b.stack === "string" && b.stack.length <= MAX_STACK)) &&
    (b.url   === undefined || (typeof b.url   === "string" && b.url.length   <= MAX_URL)) &&
    (b.line  === undefined || Number.isFinite(b.line)) &&
    (b.col   === undefined || Number.isFinite(b.col))
  );
}

// ── Handler ───────────────────────────────────────────────────────────────────
export async function POST(req: NextRequest): Promise<NextResponse> {
  // ── Same-origin only ─────────────────────────────────────────────────────
  // Reports come from GlobalErrorHandler (sendBeacon / fetch keepalive), which
  // always sends this site's Origin. A script without it cannot flood the
  // logs with fake "client-error" entries.
  if (!isAllowedOrigin(req)) return new NextResponse(null, { status: 403 });

  // ── Rate-limit ───────────────────────────────────────────────────────────
  const ip = getClientIp(req);

  const { success: rateLimitOk } = await safeLimit(errorRatelimit, ip, { failOpen: true }); // telemetry
  if (!rateLimitOk) return new NextResponse(null, { status: 429 });

  // ── Parse ─────────────────────────────────────────────────────────────────
  // Size capped before parsing: a client error report is a few KB at most.
  const read = await readJsonBody(req, 16 * 1024);
  if (!read.ok) return new NextResponse(null, { status: read.error === "payload_too_large" ? 413 : 400 });
  const body = read.data;

  if (!isValidReport(body)) {
    return new NextResponse(null, { status: 400 });
  }

  // Structured log → Vercel runtime logs (filter: msg = "client-error")
  log.error("client-error", {
    type:    body.type,
    message: body.message,
    url:     body.url,
    line:    body.line,
    col:     body.col,
    stack:   body.stack,
  });

  // 202 Accepted: sendBeacon ignores the response
  return new NextResponse(null, { status: 202 });
}
