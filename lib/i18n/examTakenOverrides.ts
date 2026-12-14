// lib/i18n/examTakenOverrides.ts
// Rewrites of messages/*.json applied once every booked Salesforce exam is
// over (SCHEDULED_EXAMS in content/certifications.ts), the same way the
// availability date rewrites its messages (lib/i18n/availableNowOverrides.ts).
// Pages are rendered per request, so the switch needs no redeploy.
//
// messages/*.json keep the "planned for late December 2026" wording; from the
// day after the last exam, these rules turn it into "taken in late December
// 2026, results pending". The exam cards themselves already switch through
// examTargetLabel(), and the badges through areScheduledExamsPast().
//
// Once a result is known, record it (content/certifications.ts, FAQ, About
// page) and remove the matching rules: __tests__/scheduled-exams.test.ts fails
// one week after an exam as a reminder.
// __tests__/exam-taken-overrides.test.ts fails if a path or a fragment no
// longer exists, or if a "planned" wording survives the rewrite.

import { areScheduledExamsPast } from "@/content/certifications";
import { applyOverrides, type OverrideRule } from "@/lib/i18n/availableNowOverrides";
import type { AvailabilityLocale } from "@/lib/availability";

export const EXAMS_TAKEN_OVERRIDES: Record<AvailabilityLocale, OverrideRule[]> = {
  fr: [
    {
      key: "profile.p4_salesforce",
      from: "sont prévus fin décembre 2026, suivis de",
      to: "ont été passés fin décembre 2026 (résultats à venir) et seront suivis de",
    },
    {
      key: "faq.items.3.a",
      from: "Pas encore, mais les examens Salesforce Platform Foundations et Platform Administrator sont prévus fin décembre 2026, puis",
      to: "Pas encore : j'ai passé les examens Salesforce Platform Foundations et Platform Administrator fin décembre 2026 et j'attends les résultats ; suivront",
    },
    { key: "certificationsPage.metaDescription", from: "prévus fin décembre 2026.", to: "passés fin décembre 2026 (résultats à venir)." },
    { key: "certificationsPage.sectionUpcomingSub", value: "Deux examens passés fin décembre 2026 (résultats à venir), puis 2027" },
    { key: "certificationsPage.inProgressSub", value: "— examens passés fin décembre 2026, résultats à venir ; puis 2027" },
    { key: "certificationsPage.activelyPreparing", value: "Résultat à venir" },
  ],
  en: [
    {
      key: "profile.p4_salesforce",
      from: "exams are planned for late December 2026, followed by",
      to: "exams were taken in late December 2026 (results pending), to be followed by",
    },
    {
      key: "faq.items.3.a",
      from: "Not yet, but the Salesforce Platform Foundations and Platform Administrator exams are planned for late December 2026, then",
      to: "Not yet: I took the Salesforce Platform Foundations and Platform Administrator exams in late December 2026 and am waiting for the results; next come",
    },
    { key: "certificationsPage.metaDescription", from: "exams planned for late December 2026.", to: "exams taken in late December 2026 (results pending)." },
    { key: "certificationsPage.sectionUpcomingSub", value: "Two exams taken in late December 2026 (results pending), then 2027" },
    { key: "certificationsPage.inProgressSub", value: "— exams taken in late December 2026, results pending; then 2027" },
    { key: "certificationsPage.activelyPreparing", value: "Result pending" },
  ],
  es: [
    {
      key: "profile.p4_salesforce",
      from: "están previstos para finales de diciembre de 2026, seguidos de",
      to: "se realizaron a finales de diciembre de 2026 (resultados pendientes) y les seguirán",
    },
    {
      key: "faq.items.3.a",
      from: "Todavía no, pero los exámenes Salesforce Platform Foundations y Platform Administrator están previstos para finales de diciembre de 2026, después",
      to: "Todavía no: realicé los exámenes Salesforce Platform Foundations y Platform Administrator a finales de diciembre de 2026 y espero los resultados; después vendrán",
    },
    { key: "certificationsPage.metaDescription", from: "Administrator a finales de diciembre de 2026.", to: "Administrator realizados a finales de diciembre de 2026 (resultados pendientes)." },
    { key: "certificationsPage.sectionUpcomingSub", value: "Dos exámenes realizados a finales de diciembre de 2026 (resultados pendientes), después 2027" },
    { key: "certificationsPage.inProgressSub", value: "— exámenes realizados a finales de diciembre de 2026, resultados pendientes; después 2027" },
    { key: "certificationsPage.activelyPreparing", value: "Resultado pendiente" },
  ],
};

/** Messages for a locale once the booked exams are over. */
export function examsTakenMessages<T>(locale: string, messages: T): T {
  const rules = EXAMS_TAKEN_OVERRIDES[(locale in EXAMS_TAKEN_OVERRIDES ? locale : "en") as AvailabilityLocale];
  return applyOverrides(messages, rules);
}

/** Applies the exam rewrites when every booked exam is over at `now`. */
export function messagesForExamDates<T>(locale: string, messages: T, now: Date = new Date()): T {
  return areScheduledExamsPast(now) ? examsTakenMessages(locale, messages) : messages;
}
