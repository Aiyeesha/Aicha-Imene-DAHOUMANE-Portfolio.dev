// lib/i18n/examTakenOverrides.ts
// Rewrites of messages/*.json applied once every booked Salesforce exam is
// over (SCHEDULED_EXAMS in content/certifications.ts), the same way the
// availability date rewrites its messages (lib/i18n/availableNowOverrides.ts).
// Pages are rendered per request, so the switch needs no redeploy.
//
// messages/*.json keep the "scheduled for January 2027" wording; from the
// day after the last exam, these rules turn it into "taken in January 2027,
// result pending". The exam cards themselves already switch through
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
      from: "l'examen Platform Administrator est programmé en janvier 2027, suivi de",
      to: "l'examen Platform Administrator a été passé en janvier 2027 (résultat à venir) et sera suivi de",
    },
    {
      key: "faq.items.3.a",
      from: "L'examen Platform Administrator est programmé en janvier 2027, puis",
      to: "L'examen Platform Administrator a été passé en janvier 2027 (résultat à venir) ; suivront",
    },
    {
      key: "certificationsPage.metaDescription",
      from: "programmé en janvier 2027.",
      to: "passé en janvier 2027 (résultat à venir).",
    },
    { key: "certificationsPage.sectionUpcomingSub", value: "Un examen passé en janvier 2027 (résultat à venir), puis la suite en 2027" },
    { key: "certificationsPage.inProgressSub", value: "— examen passé en janvier 2027, résultat à venir ; puis la suite en 2027" },
    { key: "certificationsPage.activelyPreparing", value: "Résultat à venir" },
  ],
  en: [
    {
      key: "profile.p4_salesforce",
      from: "the Platform Administrator exam is scheduled for January 2027, followed by",
      to: "the Platform Administrator exam was taken in January 2027 (result pending), to be followed by",
    },
    {
      key: "faq.items.3.a",
      from: "The Platform Administrator exam is scheduled for January 2027, then",
      to: "The Platform Administrator exam was taken in January 2027 (result pending); next come",
    },
    {
      key: "certificationsPage.metaDescription",
      from: "exam scheduled for January 2027.",
      to: "exam taken in January 2027 (result pending).",
    },
    { key: "certificationsPage.sectionUpcomingSub", value: "One exam taken in January 2027 (result pending), more later in 2027" },
    { key: "certificationsPage.inProgressSub", value: "— exam taken in January 2027, result pending; more later in 2027" },
    { key: "certificationsPage.activelyPreparing", value: "Result pending" },
  ],
  es: [
    {
      key: "profile.p4_salesforce",
      from: "el examen Platform Administrator está programado para enero de 2027, seguido de",
      to: "el examen Platform Administrator se realizó en enero de 2027 (resultado pendiente) y le seguirán",
    },
    {
      key: "faq.items.3.a",
      from: "El examen Platform Administrator está programado para enero de 2027, después",
      to: "El examen Platform Administrator se realizó en enero de 2027 (resultado pendiente); después vendrán",
    },
    {
      key: "certificationsPage.metaDescription",
      from: "programado para enero de 2027.",
      to: "realizado en enero de 2027 (resultado pendiente).",
    },
    { key: "certificationsPage.sectionUpcomingSub", value: "Un examen realizado en enero de 2027 (resultado pendiente); los siguientes, más adelante en 2027" },
    { key: "certificationsPage.inProgressSub", value: "— examen realizado en enero de 2027, resultado pendiente; los siguientes, más adelante en 2027" },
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
