/**
 * @jest-environment node
 */
// __tests__/contact-route.test.ts
// /api/contact: body shape validation (no 500 on a non-string field) and the
// Formhook call timeout.

jest.mock("@/lib/ratelimit", () => ({
  contactRatelimit: {},
  safeLimit: (...args: unknown[]) => safeLimit(...args),
}));
const safeLimit = jest.fn(async (..._args: unknown[]) => ({ success: true, reset: Date.now() + 1000 }));
const recordContactFailure = jest.fn(async (_reason: string) => {});
const recordContactSuccess = jest.fn(async () => {});
jest.mock("@/lib/contactDelivery", () => ({
  recordContactFailure: (reason: string) => recordContactFailure(reason),
  recordContactSuccess: () => recordContactSuccess(),
}));
// after() needs a Next.js request scope: run the callback at once.
jest.mock("next/server", () => ({ ...jest.requireActual("next/server"), after: (fn: () => unknown) => void fn() }));
jest.mock("@/lib/logger", () => ({ log: { info: jest.fn(), error: jest.fn() } }));

const valid = {
  name: "Ada Lovelace",
  email: "ada@example.com",
  topic: "general",
  message: "Bonjour, je souhaite échanger sur un poste.",
  acceptedPolicy: true,
  company: "",
  locale: "fr",
};

const post = (body: unknown) =>
  new Request("http://localhost/api/contact", {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify(body),
  });

describe("POST /api/contact — forme du corps", () => {
  let POST: (req: Request) => Promise<Response>;
  beforeAll(async () => {
    ({ POST } = await import("@/app/api/contact/route"));
  });

  it("accepte le corps envoyé par le formulaire", async () => {
    expect((await POST(post(valid))).status).toBe(200);
  });

  it("refuse (413) un corps trop volumineux avant toute validation", async () => {
    const res = await POST(post({ ...valid, message: "x".repeat(40 * 1024) }));
    expect(res.status).toBe(413);
    await expect(res.json()).resolves.toMatchObject({ error: "payload_too_large" });
  });

  it.each([
    ["un nom numérique", { ...valid, name: 42 }],
    ["un message objet", { ...valid, message: { x: 1 } }],
    ["une clé inconnue", { ...valid, role: "admin" }],
    ["un sujet trop long", { ...valid, subject: "x".repeat(201) }],
  ])("répond 400 invalid_payload pour %s (et non 500)", async (_label, body) => {
    const res = await POST(post(body));
    expect(res.status).toBe(400);
    expect((await res.json()).error).toBe("invalid_payload");
  });
});

describe("POST /api/contact — délai Formhook", () => {
  const originalFetch = globalThis.fetch;
  afterEach(() => {
    globalThis.fetch = originalFetch;
    delete process.env.FORMHOOK_ENDPOINT;
    jest.resetModules();
  });

  it("répond 503 en production si Formhook n'est pas configuré (pas de faux succès)", async () => {
    delete process.env.FORMHOOK_ENDPOINT;
    const env = process.env as Record<string, string | undefined>;
    const previous = env.NODE_ENV;
    env.NODE_ENV = "production";
    try {
      jest.resetModules();
      const { POST } = await import("@/app/api/contact/route");
      const fetchMock = jest.fn();
      globalThis.fetch = fetchMock as unknown as typeof fetch;

      // Same-origin request, as sent by the site's own form.
      const req = new Request("http://localhost/api/contact", {
        method: "POST",
        headers: { "content-type": "application/json", origin: "http://localhost", host: "localhost" },
        body: JSON.stringify(valid),
      });
      const res = await POST(req);
      expect(res.status).toBe(503);
      expect(await res.json()).toEqual({ ok: false, error: "upstream_failed" });
      expect(fetchMock).not.toHaveBeenCalled();
    } finally {
      env.NODE_ENV = previous;
    }
  });

  it("répond 502 si Formhook ne répond pas à temps", async () => {
    process.env.FORMHOOK_ENDPOINT = "https://formhook.example/submit";
    jest.resetModules();
    const { POST } = await import("@/app/api/contact/route");
    const fetchMock = jest.fn((_url: string, init?: RequestInit) =>
      Promise.reject(Object.assign(new Error("timeout"), { name: init?.signal ? "TimeoutError" : "Error" })),
    );
    globalThis.fetch = fetchMock as unknown as typeof fetch;

    const res = await POST(post(valid));
    expect(res.status).toBe(502);
    // The timeout signal is passed to fetch.
    expect(fetchMock.mock.calls[0][1]?.signal).toBeInstanceOf(AbortSignal);
    expect(recordContactFailure).toHaveBeenCalledWith("unreachable");
  });

  it("signale un envoi refusé par Formhook, puis l'efface au message suivant", async () => {
    process.env.FORMHOOK_ENDPOINT = "https://formhook.example/submit";
    jest.resetModules();
    const { POST } = await import("@/app/api/contact/route");
    globalThis.fetch = jest.fn().mockResolvedValue(new Response(null, { status: 404 })) as unknown as typeof fetch;
    expect((await POST(post(valid))).status).toBe(502);
    expect(recordContactFailure).toHaveBeenLastCalledWith("HTTP 404");

    recordContactSuccess.mockClear();
    globalThis.fetch = jest.fn().mockResolvedValue(new Response(null, { status: 200 })) as unknown as typeof fetch;
    expect((await POST(post(valid))).status).toBe(200);
    expect(recordContactSuccess).toHaveBeenCalledTimes(1);
  });

  it("laisse passer le message quand Redis est en panne", async () => {
    jest.resetModules();
    const { POST } = await import("@/app/api/contact/route");
    await POST(post(valid));
    expect(safeLimit.mock.lastCall?.[2]).toEqual({ failOpen: true });
  });
});
