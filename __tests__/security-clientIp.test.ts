// __tests__/security-clientIp.test.ts
// Unit tests: lib/security/clientIp.ts.

import { getClientIp } from "@/lib/security/clientIp";

const h = (init: Record<string, string>) => new Headers(init);

describe("getClientIp", () => {
  it("préfère x-real-ip (posé par Vercel) à x-forwarded-for", () => {
    expect(getClientIp(h({ "x-real-ip": "1.2.3.4", "x-forwarded-for": "9.9.9.9" }))).toBe("1.2.3.4");
  });

  it("prend la première adresse de x-forwarded-for en dernier recours", () => {
    expect(getClientIp(h({ "x-forwarded-for": " 5.6.7.8 , 10.0.0.1" }))).toBe("5.6.7.8");
  });

  it("ignore un x-real-ip vide", () => {
    expect(getClientIp(h({ "x-real-ip": "", "x-forwarded-for": "5.6.7.8" }))).toBe("5.6.7.8");
  });

  it("répond « unknown » sans en-tête", () => {
    expect(getClientIp(h({}))).toBe("unknown");
  });

  it("accepte une requête (objet avec headers) comme un objet Headers", () => {
    expect(getClientIp({ headers: h({ "x-real-ip": "1.2.3.4" }) })).toBe("1.2.3.4");
  });
});
