// lib/security/readJsonBody.ts
// ----------------------------
// Reads a JSON request body with a size cap, BEFORE any validation, so a
// public route never buffers an arbitrarily large payload.
//
// Two checks: the declared Content-Length (cheap refusal), then the bytes
// actually read from the stream (Content-Length may be absent with chunked
// transfer, or wrong). Reading stops as soon as the cap is exceeded.

export type JsonBodyResult =
  | { ok: true; data: unknown }
  | { ok: false; error: "payload_too_large" | "invalid_json" };

export async function readJsonBody(req: Request, maxBytes: number): Promise<JsonBodyResult> {
  const declared = Number(req.headers.get("content-length") ?? "0");
  if (Number.isFinite(declared) && declared > maxBytes) return { ok: false, error: "payload_too_large" };
  if (!req.body) return { ok: false, error: "invalid_json" };

  const reader = req.body.getReader();
  const chunks: Uint8Array[] = [];
  let total = 0;
  for (;;) {
    const { done, value } = await reader.read();
    if (done) break;
    total += value.byteLength;
    if (total > maxBytes) {
      await reader.cancel().catch(() => {});
      return { ok: false, error: "payload_too_large" };
    }
    chunks.push(value);
  }

  const bytes = new Uint8Array(total);
  let offset = 0;
  for (const chunk of chunks) {
    bytes.set(chunk, offset);
    offset += chunk.byteLength;
  }
  try {
    return { ok: true, data: JSON.parse(new TextDecoder().decode(bytes)) };
  } catch {
    return { ok: false, error: "invalid_json" };
  }
}
