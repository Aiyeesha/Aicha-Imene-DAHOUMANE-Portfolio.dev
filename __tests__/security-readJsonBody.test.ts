/**
 * @jest-environment node
 */
// __tests__/security-readJsonBody.test.ts
// Body size cap applied before any validation (lib/security/readJsonBody.ts).

import { readJsonBody } from "@/lib/security/readJsonBody";

const post = (body: BodyInit, headers: Record<string, string> = {}) =>
  new Request("http://localhost/api/x", { method: "POST", body, headers, duplex: "half" } as RequestInit);

describe("readJsonBody", () => {
  it("lit un JSON sous la limite", async () => {
    await expect(readJsonBody(post(JSON.stringify({ a: 1 })), 1024)).resolves.toEqual({ ok: true, data: { a: 1 } });
  });

  it("refuse d'après Content-Length, sans lire le corps", async () => {
    const res = await readJsonBody(post("{}", { "content-length": "999999" }), 1024);
    expect(res).toEqual({ ok: false, error: "payload_too_large" });
  });

  it("refuse un corps trop gros même sans Content-Length fiable (flux)", async () => {
    const big = new ReadableStream<Uint8Array>({
      start(controller) {
        for (let i = 0; i < 10; i++) controller.enqueue(new Uint8Array(512).fill(32));
        controller.close();
      },
    });
    await expect(readJsonBody(post(big), 1024)).resolves.toEqual({ ok: false, error: "payload_too_large" });
  });

  it("signale un JSON invalide", async () => {
    await expect(readJsonBody(post("{nope"), 1024)).resolves.toEqual({ ok: false, error: "invalid_json" });
  });
});
