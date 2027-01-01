// __tests__/scheduled-exams.test.ts
// Booked Salesforce exams: label once the exam is confirmed, and a reminder
// (warning) one week after an exam so the result gets recorded (FAQ,
// About page, content/certifications.ts) instead of lingering as "booked".

import { SCHEDULED_EXAMS, examTargetLabel } from "@/content/certifications";

import { certifications, upcomingCertifications } from "@/content/certifications";

const admin = SCHEDULED_EXAMS.platformAdministrator;

describe("Platform Foundations (earned December 2026)", () => {
  it("is listed as earned, no longer as upcoming", () => {
    expect(certifications.some((c) => c.id === "sf-platform-foundations")).toBe(true);
    expect(upcomingCertifications.join()).not.toMatch(/Foundations/);
    expect(Object.keys(SCHEDULED_EXAMS)).toEqual(["platformAdministrator"]);
  });
});

describe("Platform Administrator (January 2027)", () => {
  // The label follows the `taken` flag, never the date: the exam may be postponed.
  it("is planned until confirmed", () => {
    const planned = { ...admin, taken: false };
    expect(examTargetLabel(planned, "fr")).toBe("Examen prévu en janvier 2027");
    expect(examTargetLabel(planned, "en")).toBe("Exam planned for January 2027");
    expect(examTargetLabel(planned, "es")).toBe("Examen previsto para enero de 2027");
  });
  it("reads naturally once taken", () => {
    const taken = { ...admin, taken: true };
    expect(examTargetLabel(taken, "fr")).toBe("Examen passé en janvier 2027 — résultat à venir");
    expect(examTargetLabel(taken, "en")).toBe("Exam taken in January 2027 — result pending");
    expect(examTargetLabel(taken, "es")).toBe("Examen realizado en enero de 2027 — resultado pendiente");
  });
});

describe("no exact exam date is published", () => {
  it("labels never show the day of the exam", () => {
    for (const e of Object.values(SCHEDULED_EXAMS)) {
      for (const label of [e.fr, e.en, e.es]) expect(label).not.toMatch(/\b\d{1,2} |\b\d{1,2},/);
    }
  });
});

describe("reminder: record exam results", () => {
  it.each(Object.entries(SCHEDULED_EXAMS))("%s has a valid date", (key, e) => {
    const deadline = new Date(`${e.iso}T00:00:00+01:00`);
    expect(Number.isNaN(deadline.getTime())).toBe(false);
    deadline.setUTCDate(deadline.getUTCDate() + 8);
    // A warning, not a failure: a late result must not block security updates.
    if (Date.now() >= deadline.getTime()) {
      const text = `${key}: the exam month ended over a week ago. Move it to \`certifications\` (or reschedule it) and update the FAQ and About page.`;
      console.warn(text);
      // Shown as an annotation on the pull request in GitHub Actions.
      if (process.env.GITHUB_ACTIONS) process.stdout.write(`::warning title=Exam result to record::${text}\n`);
    }
  });
});
