import {getRequestConfig} from "next-intl/server";
import {routing} from "./routing";
import {messagesForDate} from "../lib/i18n/availableNowOverrides";
import {messagesForExamDates} from "../lib/i18n/examTakenOverrides";

/**
 * next-intl plugin will look for this file by default:
 * - /i18n/request.ts (project root or src/)
 *
 * It provides request-specific configuration (locale + messages).
 */
export default getRequestConfig(async ({requestLocale}) => {
  // In locale-based routing, next-intl provides requestLocale.
  const locale = await requestLocale;

  const safeLocale = routing.locales.includes(locale as any)
    ? (locale as typeof routing.locales[number])
    : routing.defaultLocale;

  const messages = (await import(`../messages/${safeLocale}.json`)).default;

  return {
    locale: safeLocale,
    // Dated wordings follow the calendar (lib/availability.ts): the notice
    // period becomes past tense on 1 December, "available from 7 December"
    // becomes "available immediately" on 7 December, and the booked exams
    // become "taken, results pending" the day after the last one
    // (content/certifications.ts, lib/i18n/examTakenOverrides.ts).
    messages: messagesForExamDates(safeLocale, messagesForDate(safeLocale, messages))
  };
});
