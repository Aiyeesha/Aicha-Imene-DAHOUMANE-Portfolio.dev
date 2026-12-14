/**
 * @jest-environment node
 */
// __tests__/galleryAlt.test.ts
// Alt texts of the project galleries (lib/galleryAlt.ts).

import { isGenericAlt, localizedAlt } from "@/lib/galleryAlt";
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
