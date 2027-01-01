// __tests__/target-roles.test.ts
// Target roles (January 2027): Salesforce, systems & networks / DevOps and some
// cybersecurity, on an equal footing. DevOps is the orientation of the systems
// & network role, not a separate "engineer" title the profile cannot back yet.
// Fails if such a title comes back in the messages or the hire-me page.

import fs from "node:fs";
import path from "node:path";
import fr from "@/messages/fr.json";
import en from "@/messages/en.json";
import es from "@/messages/es.json";

const ENGINEER_TITLE = /ing[ée]nieure? devops|devops engineer|ingeniera devops/i;

const ROLES = {
  fr: "Administratrice systèmes & réseaux orientée DevOps",
  en: "DevOps-oriented Systems & Network Administrator",
  es: "Administradora de sistemas y redes orientada a DevOps",
} as const;

const MAIN = {
  fr: "Administratrice, développeuse ou consultante Salesforce",
  en: "Salesforce Administrator, Developer or Consultant",
  es: "Administradora, desarrolladora o consultora Salesforce",
} as const;

// Cybersecurity is listed with its real level.
const SECURITY = {
  fr: "Cybersécurité (niveau débutant)",
  en: "Cybersecurity (beginner level)",
  es: "Ciberseguridad (nivel principiante)",
} as const;

const RANKING = /en complément|d'abord un poste|recherche principale|also open to|role first|main search|ante todo|búsqueda principal/i;

describe("target roles", () => {
  it.each([["fr", fr], ["en", en], ["es", es]] as const)("%s: every area is listed and none is ranked as secondary", (locale, m) => {
    for (const value of [
      m.profile.rolesValue,
      m.profile.rolesValueSalesforce,
      m.profile.rolesValueItops,
      m.availModal.rolesValuesSalesforce,
      m.availModal.rolesValuesItops,
    ]) {
      expect(value).toContain(MAIN[locale]);
      expect(value).toContain(SECURITY[locale]);
    }
    for (const value of [m.faq.items[2].a, m.workWithMePage.domainsOpen, m.profile.rolesValue]) {
      expect(value).not.toMatch(RANKING);
    }
  });

  it.each([["fr", fr], ["en", en], ["es", es]] as const)("%s: no DevOps engineer title, DevOps-oriented role listed", (locale, m) => {
    expect(JSON.stringify(m)).not.toMatch(ENGINEER_TITLE);
    for (const value of [
      m.profile.rolesValue,
      m.profile.rolesValueSalesforce,
      m.profile.rolesValueItops,
      m.availModal.rolesValuesSalesforce,
      m.availModal.rolesValuesItops,
      m.faq.items[2].a,
    ]) {
      expect(value.toLowerCase()).toContain(ROLES[locale].toLowerCase());
    }
  });

  it("the hire-me page lists the same roles", () => {
    const page = fs.readFileSync(path.join(process.cwd(), "app/[locale]/work-with-me/work-with-me-content.tsx"), "utf8");
    expect(page).not.toMatch(ENGINEER_TITLE);
    for (const locale of ["fr", "en", "es"] as const) {
      const line = page.split("\n").find((l) => l.includes(`["${MAIN[locale]}", `));
      expect(line).toContain(ROLES[locale]);
      expect(line).toContain(SECURITY[locale]);
    }
    expect(page).not.toMatch(RANKING);
  });
});
