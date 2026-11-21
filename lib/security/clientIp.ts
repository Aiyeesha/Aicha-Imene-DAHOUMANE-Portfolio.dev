// lib/security/clientIp.ts
// ------------------------
// Client IP for rate limiting and logs: the single place that reads it.
//
// x-real-ip is set by Vercel's edge and cannot be spoofed by the client.
// x-forwarded-for is attacker-controlled (any value can be prepended), so it
// is only a last-resort fallback (local dev, other hosts).

type HeaderSource = { get(name: string): string | null };

/**
 * Client IP from a request (anything with `headers`) or directly from a
 * headers object (next/headers, NextRequest.headers). "unknown" when absent.
 */
export function getClientIp(source: HeaderSource | { headers: HeaderSource }): string {
  const h = "headers" in source ? source.headers : source;
  return (
    h.get("x-real-ip") ||
    h.get("x-forwarded-for")?.split(",")[0]?.trim() ||
    "unknown"
  );
}
