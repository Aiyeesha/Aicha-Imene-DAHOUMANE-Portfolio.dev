// __tests__/exam-taken-overrides.test.ts
// Once the booked exam is confirmed as taken, lib/i18n/examTakenOverrides.ts rewrites
// the "scheduled for January 2027" wordings of messages/*.json into
// "taken, results pending". These tests keep the rules in step with the
// messages and check that the calendar alone never triggers the switch.

import { SCHEDULED_EXAMS, areScheduledExamsTaken } from "@/content/certifications";
import { messagesForDate } from "@/lib/i18n/availableNowOverrides";
import { EXAMS_TAKEN_OVERRIDES, examsTakenMessages, messagesForExams } from "@/lib/i18n/examTakenOverrides";
import type { AvailabilityLocale } from "@/lib/availability";
import fr from "@/messages/fr.json";
import en from "@/messages/en.json";
import es from "@/messages/es.json";

const MESSAGES: Record<AvailabilityLocale, unknown> = { fr, en, es };

// Wordings that only make sense before the exams.
const PLANNED: Record<AvailabilityLocale, RegExp> = {
  fr: /programmée?s? (\(|en janvier 2027)|Un examen programmé|— janvier 2027|Préparation active/,
  en: /scheduled for January 2027|— January 2027|Actively preparing/i,
  es: /programados? para enero de 2027|— enero de 2027|Preparación activa/,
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

// Long after the exam date (2027-01-13).
const AFTER = new Date("2027-01-31T12:00:00Z");

describe("exam switch", () => {
  afterEach(() => jest.useRealTimers());

  it("needs a manual confirmation: the date alone changes nothing", () => {
    jest.useFakeTimers({ now: AFTER });
    const taken = Object.values(SCHEDULED_EXAMS).every((e) => e.taken);
    expect(areScheduledExamsTaken()).toBe(taken);
    if (!taken) expect(messagesForExams("fr", fr)).toBe(fr);
  });
});

describe("exam-taken message overrides", () => {
  for (const locale of Object.keys(MESSAGES) as AvailabilityLocale[]) {
    it(`apply cleanly to messages/${locale}.json`, () => {
      expect(() => examsTakenMessages(locale, MESSAGES[locale])).not.toThrow();
    });

    it(`leave messages/${locale}.json unchanged until the exam is confirmed`, () => {
      expect(messagesForExams(locale, MESSAGES[locale], false)).toBe(MESSAGES[locale]);
    });

    it(`leave no "planned" exam wording in messages/${locale}.json afterwards`, () => {
      // Same order as i18n/request.ts: availability rewrites, then exams.
      const rewritten = messagesForExams(locale, messagesForDate(locale, MESSAGES[locale], AFTER), true);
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
