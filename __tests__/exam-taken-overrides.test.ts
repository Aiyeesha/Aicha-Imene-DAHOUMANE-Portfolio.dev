// __tests__/exam-taken-overrides.test.ts
// The day after the last booked exam, lib/i18n/examTakenOverrides.ts rewrites
// the "scheduled (late December 2026 and January 2027)" wordings of messages/*.json into
// "taken, results pending" (same mechanism as the availability date). These
// tests keep the rules in step with the messages and check the switch date.

import { SCHEDULED_EXAMS, areScheduledExamsPast } from "@/content/certifications";
import { messagesForDate } from "@/lib/i18n/availableNowOverrides";
import { EXAMS_TAKEN_OVERRIDES, examsTakenMessages, messagesForExamDates } from "@/lib/i18n/examTakenOverrides";
import type { AvailabilityLocale } from "@/lib/availability";
import fr from "@/messages/fr.json";
import en from "@/messages/en.json";
import es from "@/messages/es.json";

const MESSAGES: Record<AvailabilityLocale, unknown> = { fr, en, es };

// Wordings that only make sense before the exams.
const PLANNED: Record<AvailabilityLocale, RegExp> = {
  fr: /programmés \(|prévus fin décembre 2026|Préparation active/,
  en: /exams (are )?scheduled \((late )?December|planned for late December 2026|Actively preparing/i,
  es: /programados \((finales de )?diciembre|previstos para finales de diciembre de 2026|Preparación activa/,
};

// "Taken / results pending" wording, expected after the switch.
const TAKEN: Record<AvailabilityLocale, RegExp> = {
  fr: /résultats? à venir|j'attends les résultats/,
  en: /results? pending|waiting for the results/i,
  es: /resultados? pendientes?|espero los resultados/i,
};

function strings(node: unknown, path = ""): Array<[string, string]> {
  if (typeof node === "string") return [[path, node]];
  if (Array.isArray(node)) return node.flatMap((v, i) => strings(v, `${path}.${i}`));
  if (node && typeof node === "object") {
    return Object.entries(node).flatMap(([k, v]) => strings(v, path ? `${path}.${k}` : k));
  }
  return [];
}

const BEFORE = new Date("2026-12-20T12:00:00Z");
// Platform Administrator is the last exam (2027-01-13): switch at
// 2027-01-14 00:00 Paris time.
const ON_LAST_EXAM_DAY = new Date("2027-01-13T22:59:59Z");
const AFTER = new Date("2027-01-13T23:00:00Z");

describe("exam switch date", () => {
  it("waits until every booked exam is over", () => {
    expect(areScheduledExamsPast(BEFORE)).toBe(false);
    // Foundations (December 29) is over, Administrator (January 13) is not.
    expect(areScheduledExamsPast(new Date("2026-12-31T12:00:00Z"))).toBe(false);
    expect(areScheduledExamsPast(ON_LAST_EXAM_DAY)).toBe(false);
    expect(areScheduledExamsPast(AFTER)).toBe(true);
  });

  it("follows the dates of SCHEDULED_EXAMS", () => {
    const last = Object.values(SCHEDULED_EXAMS).map((e) => e.iso).sort().at(-1);
    expect(last).toBe("2027-01-13");
  });
});

describe("exam-taken message overrides", () => {
  for (const locale of Object.keys(MESSAGES) as AvailabilityLocale[]) {
    it(`apply cleanly to messages/${locale}.json`, () => {
      expect(() => examsTakenMessages(locale, MESSAGES[locale])).not.toThrow();
    });

    it(`leave messages/${locale}.json unchanged before the last exam`, () => {
      expect(messagesForExamDates(locale, MESSAGES[locale], BEFORE)).toBe(MESSAGES[locale]);
      expect(messagesForExamDates(locale, MESSAGES[locale], ON_LAST_EXAM_DAY)).toBe(MESSAGES[locale]);
    });

    it(`leave no "planned" exam wording in messages/${locale}.json afterwards`, () => {
      // Same order as i18n/request.ts: availability rewrites, then exams.
      const rewritten = messagesForExamDates(locale, messagesForDate(locale, MESSAGES[locale], AFTER), AFTER);
      const leftovers = strings(rewritten).filter(([, text]) => PLANNED[locale].test(text));
      expect(leftovers).toEqual([]);
    });

    it(`say "results pending" in every rewritten message of messages/${locale}.json`, () => {
      const rewritten = examsTakenMessages(locale, MESSAGES[locale]);
      const byKey = new Map(strings(rewritten));
      for (const rule of EXAMS_TAKEN_OVERRIDES[locale]) {
        if (rule.key.endsWith("activelyPreparing")) continue; // badge: "Result pending"
        expect(byKey.get(rule.key)).toMatch(TAKEN[locale]);
      }
    });
  }
});
