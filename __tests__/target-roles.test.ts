// __tests__/target-roles.test.ts
// Target roles (January 2027): Salesforce (administrator, developer or
// consultant) is the main search, IT Ops comes second. DevOps is the orientation of the systems &
// network role, not a separate "engineer" title the profile cannot back yet.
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

describe("target roles", () => {
  it.each([["fr", fr], ["en", en], ["es", es]] as const)("%s: Salesforce roles come first", (locale, m) => {
    for (const value of [m.profile.rolesValue, m.profile.rolesValueSalesforce, m.availModal.rolesValuesSalesforce]) {
      expect(value.startsWith(MAIN[locale])).toBe(true);
    }
    for (const value of [m.profile.rolesValueItops, m.availModal.rolesValuesItops]) {
      expect(value).toContain(MAIN[locale]);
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

  it("the hire-me page lists the same roles, Salesforce first", () => {
    const page = fs.readFileSync(path.join(process.cwd(), "app/[locale]/work-with-me/work-with-me-content.tsx"), "utf8");
    expect(page).not.toMatch(ENGINEER_TITLE);
    for (const locale of ["fr", "en", "es"] as const) {
      const line = page.split("\n").find((l) => l.includes(`["${MAIN[locale]}", `));
      expect(line?.toLowerCase()).toContain(ROLES[locale].toLowerCase());
    }
  });
});
