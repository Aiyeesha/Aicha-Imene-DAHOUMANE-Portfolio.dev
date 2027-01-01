// __tests__/cv-consistency.test.ts
// The CVs in public/cv/*.html (sources of the PDFs, see
// scripts/content/generate-cv-pdf.mjs) are hand-written HTML: nothing ties
// them to the site. This test fails when a fact a recruiter can compare
// drifts between the two: no contract sought in the CVs, end of the work-study
// contract, and how the workstation deployment is described.
//
// After changing a CV's HTML, regenerate the PDFs with `npm run content:cv`.

import fs from "node:fs";
import path from "node:path";
import { PDFDocument } from "pdf-lib";
import fr from "@/messages/fr.json";
import en from "@/messages/en.json";
import es from "@/messages/es.json";
import { LINKEDIN_PROFILE_URL } from "@/lib/social";
import { HEADLINE } from "@/lib/identity";
import { isAvailableNow } from "@/lib/availability";
import { trailheadProfile } from "@/content/certifications";

const CV_DIR = path.join(process.cwd(), "public", "cv");
const MESSAGES = { fr, en, es } as const;
type Locale = keyof typeof MESSAGES;

// Work-study (LD Digitales) end date, as written in each CV layout. Must
// match content/experience.tsx ("Oct. 2023 — Sept. 2025"). The ATS CVs
// give the whole LD Digitales period instead (work-study, then CDI).
const WORK_STUDY_PERIOD: Record<Locale, { classic: string; ats: string }> = {
  fr: { classic: "Oct. 2023 — Sept. 2025", ats: "Octobre 2023 à décembre 2026 · alternance, puis CDI" },
  en: { classic: "Oct 2023 — Sep 2025", ats: "October 2023 to December 2026 · work-study, then a permanent contract" },
  es: { classic: "Oct. 2023 — Sept. 2025", ats: "Octubre de 2023 a diciembre de 2026 · formación dual y después contrato indefinido" },
};

// Contract sought: no CV states one, so the same file suits permanent,
// fixed-term and temporary roles (the site lists them in
// availModal.contractValues).
const CONTRACT_SOUGHT: Record<Locale, RegExp> = {
  fr: /Recherche un CDI/,
  en: /Seeking a permanent role/,
  es: /Busco un contrato indefinido/,
};

/** CV files of a locale, split by layout (classic one-pager / ATS). */
function cvFiles(locale: Locale) {
  const all = fs.readdirSync(CV_DIR).filter((f) => f.includes(`-CV-${locale}-`) && f.endsWith(".html"));
  return {
    classic: all.filter((f) => !f.endsWith("-ats.html")),
    ats: all.filter((f) => f.endsWith("-ats.html")),
  };
}

const read = (file: string) => fs.readFileSync(path.join(CV_DIR, file), "utf-8");

describe("CV / site consistency", () => {
  for (const locale of Object.keys(MESSAGES) as Locale[]) {
    const { classic, ats } = cvFiles(locale);
    // Site wording of the contract types, e.g. "CDI"
    const siteContracts = MESSAGES[locale].availModal.contractValues;

    it(`${locale}: 3 classic and 3 ATS CVs are checked`, () => {
      expect(classic).toHaveLength(3);
      expect(ats).toHaveLength(3);
    });

    it(`${locale}: no CV states a contract sought`, () => {
      for (const f of [...classic, ...ats]) {
        expect({ f, stated: CONTRACT_SOUGHT[locale].test(read(f)) }).toEqual({ f, stated: false });
      }
      // ...nor lists the site's broader set of contract types
      // (dotted in the classic layout, comma-separated on the ATS one).
      const lists = [siteContracts, siteContracts.split(" · ").join(", ")];
      for (const f of [...classic, ...ats]) {
        expect({ f, stale: lists.some((l) => l.includes(" · ") || l.includes(", ") ? read(f).includes(l) : false) })
          .toEqual({ f, stale: false });
      }
    });

    it(`${locale}: work-study period ends in September 2025`, () => {
      for (const f of classic) {
        expect({ f, ok: read(f).includes(WORK_STUDY_PERIOD[locale].classic) }).toEqual({ f, ok: true });
      }
      for (const f of ats) {
        expect({ f, ok: read(f).includes(WORK_STUDY_PERIOD[locale].ats) }).toEqual({ f, ok: true });
      }
    });
  }

  it("every CV links to the canonical LinkedIn profile (accented handle)", () => {
    // The unaccented handle "aicha-imene-dahoumane" is another profile: a
    // recruiter clicking it from a CV would land on "profile not found".
    for (const f of fs.readdirSync(CV_DIR).filter((x) => x.endsWith(".html"))) {
      const html = read(f);
      expect({ f, ok: html.includes(`href="${LINKEDIN_PROFILE_URL}"`) }).toEqual({ f, ok: true });
      expect({ f, stale: /linkedin\.com\/in\/aicha-imene-dahoumane/.test(html) }).toEqual({ f, stale: false });
    }
  });

  it("IT Ops CVs open the site on the IT Ops view, in the CV's language", () => {
    // Without ?track=itops (handled by proxy.ts) the recruiter would land on
    // the default Salesforce view. The labs entry links to the Projects page.
    const site = "https://aicha-imene-dahoumane-portfolio.vercel.app";
    for (const locale of Object.keys(MESSAGES) as Locale[]) {
      const { classic, ats } = cvFiles(locale);
      const itops = [...classic, ...ats].filter((f) => f.includes("-itops"));
      expect(itops).toHaveLength(2);
      for (const f of itops) {
        expect([f, read(f).match(new RegExp(`href="${site}[^"]*"`, "g"))]).toEqual([f, [
          `href="${site}/${locale}?track=itops"`,
          `href="${site}/${locale}/projects?track=itops"`,
        ]]);
      }
    }
  });

  it("Trailhead links use the final salesforce.com URL, not the retired trailblazer.me", () => {
    // trailblazer.me/id/… answers with a 302 redirect: link the final URL.
    for (const f of fs.readdirSync(CV_DIR).filter((x) => x.endsWith(".html"))) {
      expect({ f, stale: read(f).includes("trailblazer.me") }).toEqual({ f, stale: false });
    }
  });

  it("Salesforce and hybrid CVs link Legarant-AXG to its public repository", () => {
    const files = fs.readdirSync(CV_DIR).filter((f) => /-(salesforce|hybrid)(-ats)?\.html$/.test(f));
    expect(files).toHaveLength(12);
    for (const f of files) {
      expect({ f, linked: read(f).includes('href="https://github.com/Aiyeesha/legarant-axg"') }).toEqual({ f, linked: true });
    }
  });

  // Linguaskill assessed listening and reading, not speaking.
  it("French CVs present the C1 as listening comprehension, not speaking", () => {
    for (const file of fs.readdirSync(CV_DIR).filter((f) => /-fr-.*\.html$/.test(f))) {
      const html = fs.readFileSync(path.join(CV_DIR, file), "utf8");
      expect(html).not.toMatch(/C1 à l['’]oral/);
      expect(html).toMatch(/compréhension\s+orale/);
    }
  });

  // One extra line is enough to push a CV onto a second page.
  it("every CV PDF fits on one page", async () => {
    const pdfs = fs.readdirSync(CV_DIR).filter((f) => f.endsWith(".pdf"));
    expect(pdfs).toHaveLength(18);
    for (const file of pdfs) {
      // base64: pdf-lib rejects a Node Buffer under jsdom (another realm's Uint8Array)
      const doc = await PDFDocument.load(fs.readFileSync(path.join(CV_DIR, file), "base64"));
      expect({ file, pages: doc.getPageCount() }).toEqual({ file, pages: 1 });
    }
  });

  it("no CV describes Windows Autopilot as image-based (Sysprep/WDS/PXE)", () => {
    // Autopilot provisions from the cloud without an image; Sysprep, WDS and
    // PXE belong to the 64 re-imaged machines and must not be attributed to it.
    // Tool lists ("Windows Autopilot, Sysprep, Datto RMM") stay allowed: only
    // the imaging chain written as Autopilot's method is rejected.
    const wrong = /Autopilot(<\/strong>)?,? \(?Sysprep, WDS/;
    for (const f of fs.readdirSync(CV_DIR).filter((x) => x.endsWith(".html"))) {
      const prose = read(f).replace(/<div class="line">.*?<\/div>/g, ""); // skills lists
      expect({ f, wrong: wrong.test(prose) }).toEqual({ f, wrong: false });
    }
  });
});

// Headline, availability and sectors (audit of November 2026).
// The CVs are static: their availability must match lib/availability.ts, and
// they carry the canonical title of their view.

/** CV text without tags and entities, whitespace collapsed. */
const text = (html: string) =>
  html
    .replace(/<[^>]+>/g, " ")
    .replace(/&nbsp;/g, " ")
    .replace(/&amp;/g, "&")
    .replace(/\s+/g, " ");

/** Headline element of a CV (classic: .cv-title, ATS: .title), as text. */
const headlineOf = (html: string) => {
  const m = html.match(/class="(?:cv-)?title">([^<]*)</);
  return m ? text(m[1]).replace(/ — /g, " · ").trim() : "";
};

// Availability wording: only true from the date of lib/availability.ts on.
const IMMEDIATE: Record<Locale, string> = {
  fr: "Disponible immédiatement",
  en: "Available immediately",
  es: "Disponible de inmediato",
};
// The Salesforce ATS CVs target Salesforce roles only: a title of their own.
const ATS_SALESFORCE_TITLE: Record<Locale, string> = {
  fr: "Développeuse Salesforce · Apex, Flows, intégrations, sécurité, CI/CD",
  en: "Salesforce Developer · Apex, Flows, integrations, security, CI/CD",
  es: "Desarrolladora Salesforce · Apex, Flows, integraciones, seguridad, CI/CD",
};
const UPCOMING_ONLY: Record<Locale, RegExp> = {
  fr: /dès décembre 2026/,
  en: /from December 2026/,
  es: /desde diciembre de 2026/,
};

describe("CV headline, availability and sectors", () => {
  for (const locale of Object.keys(MESSAGES) as Locale[]) {
    const { classic, ats } = cvFiles(locale);
    const files = [...classic, ...ats];

    it(`${locale}: each CV opens with the canonical title of its view`, () => {
      for (const f of files) {
        if (f.endsWith("-salesforce-ats.html")) {
          expect([f, headlineOf(read(f))]).toEqual([f, ATS_SALESFORCE_TITLE[locale]]);
          continue;
        }
        const track = f.includes("-itops") ? "itops" : "salesforce";
        expect([f, headlineOf(read(f)).startsWith(HEADLINE[track][locale])]).toEqual([f, true]);
      }
    });

    it(`${locale}: CVs say "available immediately", like the site`, () => {
      for (const f of files) {
        const t = text(read(f));
        expect([f, t.includes(IMMEDIATE[locale])]).toEqual([f, true]);
        // If the date moves back to the future, the CVs must change too.
        expect([f, isAvailableNow()]).toEqual([f, true]);
        expect([f, /7 (décembre|December|de diciembre)/.test(t)]).toEqual([f, false]);
        expect([f, UPCOMING_ONLY[locale].test(t)]).toEqual([f, false]);
      }
    });

    it(`${locale}: sector case studies are labelled as training projects`, () => {
      // Luxury and insurance come from training scenarios, not from a job:
      // wherever they are cited, the wording must say so.
      const label = { fr: "projets de formation", en: "training projects", es: "proyectos de formación" }[locale];
      const sectors = { fr: /luxe|assurance/i, en: /luxury|insurance/i, es: /lujo|seguros/i }[locale];
      expect(MESSAGES[locale].availModal.sectorValues).toContain(label);
      for (const f of files.filter((name) => name.includes("-hybrid"))) {
        if (sectors.test(text(read(f)))) expect([f, read(f).includes(label)]).toEqual([f, true]);
      }
    });

    it(`${locale}: no CV lists target sectors the site does not claim`, () => {
      for (const f of files) {
        expect([f, /industrie, énergie|industry, energy|industria, energía/.test(read(f))]).toEqual([f, false]);
      }
    });
  }
});

// Trailhead figures are copied into the CVs by hand: they must match the
// single source (content/certifications.ts), whatever the number format
// ("59 775", "59,775", "59.775").
describe("CV Trailhead figures", () => {
  const files = fs.readdirSync(CV_DIR).filter((f) => f.endsWith(".html"));
  const withTrailhead = files.filter((f) => /Trailhead Expeditioner/.test(read(f)));

  it("at least the Salesforce and hybrid CVs cite Trailhead", () => {
    expect(withTrailhead.length).toBeGreaterThanOrEqual(12);
  });

  it.each(withTrailhead)("%s: badges, points and trails match trailheadProfile", (f) => {
    const line = text(read(f)).match(/Trailhead Expeditioner[^.]*?\d[\s\S]{0,120}/)?.[0] ?? "";
    const digits = line.replace(/(\d)[\s.,\u202f\u00a0](\d{3})/g, "$1$2");
    expect(digits).toContain(`${trailheadProfile.badges} `);
    // The ATS CVs give the badges only.
    if (f.endsWith("-ats.html")) return;
    expect(digits).toContain(String(trailheadProfile.points));
    expect(digits).toContain(`${trailheadProfile.trails} `);
  });
});

// Audit of December 2026: pfSense/Squid were practised in personal labs and
// the knowledge base was written at LD Digitales, not at MIDRANGE Group.
describe("CV attributions and links", () => {
  const files = fs.readdirSync(CV_DIR).filter((f) => f.endsWith(".html"));

  it.each(files)("%s: MIDRANGE entry claims neither pfSense/Squid nor the knowledge base", (f) => {
    const from = read(f).split(/<div class="exp-item">/).slice(1).find((x) => /MIDRANGE Group/.test(x)) ?? "";
    const entry = from.split('<div class="section">')[0];
    expect(entry).toContain("264");
    expect(entry).not.toMatch(/pfSense|Squid|base de connaissances|knowledge base|base de conocimiento/i);
  });

  it.each(files)("%s: does not cite the unavailable risque360 repository", (f) => {
    expect(read(f)).not.toContain("risque360");
  });
});
