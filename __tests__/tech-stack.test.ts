// __tests__/tech-stack.test.ts
// Tech stack (content/tech-stack.ts): each technology states how it was used
// (a verifiable fact, no self-rated level), and every proof link points to a
// page that exists and is published.

import { getTechStack, USAGE_LABELS, PROOF_LABEL } from "@/content/tech-stack";
import { PUBLISHED_PROJECT_SLUGS } from "@/lib/data/publishedSlugs";

const TECH_STACK = [...new Set([...getTechStack("salesforce"), ...getTechStack("itops")])];

describe("stack technique : usage et preuves", () => {
  it("chaque technologie a un usage connu et traduit", () => {
    for (const tech of TECH_STACK) {
      expect({ name: tech.name, ok: tech.usage in USAGE_LABELS }).toEqual({ name: tech.name, ok: true });
    }
    for (const labels of [...Object.values(USAGE_LABELS), PROOF_LABEL]) {
      expect(Object.keys(labels).sort()).toEqual(["en", "es", "fr"]);
    }
  });

  it("aucune échelle de niveau auto-déclarée ne revient", () => {
    for (const tech of TECH_STACK) expect("level" in tech).toBe(false);
  });

  it("aucune durée d'expérience par outil : le contexte suffit", () => {
    for (const tech of TECH_STACK) expect("years" in tech).toBe(false);
  });

  it("chaque preuve mène à un projet publié ou au colophon", () => {
    const published = new Set<string>(PUBLISHED_PROJECT_SLUGS);
    for (const tech of TECH_STACK.filter((t) => t.proof)) {
      const proof = tech.proof as string;
      const ok = proof === "/colophon" || (proof.startsWith("/projects/") && published.has(proof.slice("/projects/".length)));
      expect({ name: tech.name, proof, ok }).toEqual({ name: tech.name, proof, ok: true });
    }
  });

  it("les compétences issues des stages et des labs sont présentées comme telles", () => {
    // Two one-month internships (MIDRANGE Group), training and personal labs: never "at work".
    for (const id of ["windows-server", "active-directory", "datto-rmm", "acronis", "pfsense", "proxmox", "ansible", "jenkins"]) {
      expect(TECH_STACK.find((t) => t.id === id)?.usage).toBe("training");
    }
  });
});
