/**
 * @jest-environment node
 */
// __tests__/galleryAlt.test.ts
// Alt texts of the project galleries (lib/galleryAlt.ts).

import { hasCaption, isGenericAlt, localizedAlt } from "@/lib/galleryAlt";
import { projectDetails } from "@/content/projectDetails";

describe("lib/galleryAlt", () => {
  it("reconnaît les alt génériques", () => {
    expect(isGenericAlt("Cover")).toBe(true);
    expect(isGenericAlt("Screenshot 3")).toBe(true);
    expect(isGenericAlt("")).toBe(true);
    expect(isGenericAlt("Public status page")).toBe(false);
  });

  const img = { alt: "Status page", altFr: "Page de statut", altEs: "Página de estado" };

  it("rend la traduction de la langue de la page", () => {
    expect(localizedAlt(img, "fr")).toEqual({ alt: "Page de statut" });
    expect(localizedAlt(img, "es")).toEqual({ alt: "Página de estado" });
    expect(localizedAlt(img, "en")).toEqual({ alt: "Status page" });
  });

  it("garde l'anglais, marqué lang=en, sans traduction", () => {
    expect(localizedAlt({ alt: "Status page" }, "fr")).toEqual({ alt: "Status page", lang: "en" });
    expect(localizedAlt({ alt: "Status page" }, "es")).toEqual({ alt: "Status page", lang: "en" });
  });

  it("n'affiche une légende que si elle existe dans les trois langues", () => {
    expect(hasCaption(img)).toBe(true);
    expect(hasCaption({ alt: "Status page" })).toBe(false);
    expect(hasCaption({ alt: "Cover", altFr: "Couverture", altEs: "Portada" })).toBe(false);
  });

  // Galleries reduced to a validated selection: every image has its caption.
  it.each([
    "fasha-apex-backend-optimization",
    "wirebright-visualforce-to-lightning",
    "tours-for-life-salesforce-solution",
    "legarant-axg-salesforce-deployment",
    "ltp-apex-backend-prototype",
    "workstation-mass-deployment",
    "it-ops-virtualization-lab",
    "it-ops-network-security",
    "homelab-cowrie-honeypot",
    "homelab-network-sniffing",
  ])("légende les 5 ou 6 captures de %s", (slug) => {
    const gallery = projectDetails.find((d) => d.slug === slug)?.gallery ?? [];
    expect(gallery.length).toBeGreaterThanOrEqual(5);
    expect(gallery.length).toBeLessThanOrEqual(6);
    expect(gallery.every(hasCaption)).toBe(true);
  });

  it("traduit en FR et ES chaque capture de l'étude de cas DevOps", () => {
    const gallery = projectDetails.find((d) => d.slug === "portfolio-devops-operations")?.gallery ?? [];
    const described = gallery.filter((g) => !isGenericAlt(g.alt));
    expect(described.length).toBeGreaterThan(0);
    for (const g of described) {
      expect(g.altFr).toBeTruthy();
      expect(g.altEs).toBeTruthy();
    }
  });
});
