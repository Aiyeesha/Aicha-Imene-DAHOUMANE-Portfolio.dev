// lib/i18n/examTakenOverrides.ts
// Rewrites of messages/*.json applied once every booked Salesforce exam is
// over (SCHEDULED_EXAMS in content/certifications.ts), the same way the
// availability date rewrites its messages (lib/i18n/availableNowOverrides.ts).
// Pages are rendered per request, so the switch needs no redeploy.
//
// messages/*.json keep the "scheduled (late December 2026 and January 2027)" wording; from the
// day after the last exam, these rules turn it into "taken (…),
// results pending". The exam cards themselves already switch through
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
      from: "sont programmés (fin décembre 2026 et janvier 2027), suivis de",
      to: "ont été passés (fin décembre 2026 et janvier 2027, résultats à venir) et seront suivis de",
    },
    {
      key: "faq.items.3.a",
      from: "Pas encore, mais les examens Salesforce Platform Foundations et Platform Administrator sont programmés (fin décembre 2026 et janvier 2027), puis",
      to: "Pas encore : j'ai passé les examens Salesforce Platform Foundations et Platform Administrator (fin décembre 2026 et janvier 2027) et j'attends les résultats ; suivront",
    },
    { key: "certificationsPage.metaDescription", from: "programmés (décembre 2026 et janvier 2027).", to: "passés (résultats à venir)." },
    { key: "certificationsPage.sectionUpcomingSub", value: "Deux examens passés (fin décembre 2026 et janvier 2027, résultats à venir), puis la suite en 2027" },
    { key: "certificationsPage.inProgressSub", value: "— examens passés fin décembre 2026 et en janvier 2027, résultats à venir ; puis la suite en 2027" },
    { key: "certificationsPage.activelyPreparing", value: "Résultat à venir" },
  ],
  en: [
    {
      key: "profile.p4_salesforce",
      from: "exams are scheduled (late December 2026 and January 2027), followed by",
      to: "exams were taken (late December 2026 and January 2027, results pending), to be followed by",
    },
    {
      key: "faq.items.3.a",
      from: "Not yet, but the Salesforce Platform Foundations and Platform Administrator exams are scheduled (late December 2026 and January 2027), then",
      to: "Not yet: I took the Salesforce Platform Foundations and Platform Administrator exams (late December 2026 and January 2027) and am waiting for the results; next come",
    },
    { key: "certificationsPage.metaDescription", from: "exams scheduled (December 2026 and January 2027).", to: "exams taken (results pending)." },
    { key: "certificationsPage.sectionUpcomingSub", value: "Two exams taken (late December 2026 and January 2027, results pending), more later in 2027" },
    { key: "certificationsPage.inProgressSub", value: "— exams taken in late December 2026 and January 2027, results pending; more later in 2027" },
    { key: "certificationsPage.activelyPreparing", value: "Result pending" },
  ],
  es: [
    {
      key: "profile.p4_salesforce",
      from: "están programados (finales de diciembre de 2026 y enero de 2027), seguidos de",
      to: "ya se realizaron (finales de diciembre de 2026 y enero de 2027, resultados pendientes) y les seguirán",
    },
    {
      key: "faq.items.3.a",
      from: "Todavía no, pero los exámenes Salesforce Platform Foundations y Platform Administrator están programados (finales de diciembre de 2026 y enero de 2027), después",
      to: "Todavía no: realicé los exámenes Salesforce Platform Foundations y Platform Administrator (finales de diciembre de 2026 y enero de 2027) y espero los resultados; después vendrán",
    },
    { key: "certificationsPage.metaDescription", from: "programados (diciembre de 2026 y enero de 2027).", to: "realizados (resultados pendientes)." },
    { key: "certificationsPage.sectionUpcomingSub", value: "Dos exámenes realizados (finales de diciembre de 2026 y enero de 2027, resultados pendientes); los siguientes, más adelante en 2027" },
    { key: "certificationsPage.inProgressSub", value: "— exámenes realizados a finales de diciembre de 2026 y en enero de 2027, resultados pendientes; los siguientes, más adelante en 2027" },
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
