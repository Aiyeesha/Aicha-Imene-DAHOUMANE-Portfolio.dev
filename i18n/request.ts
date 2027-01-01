import {getRequestConfig} from "next-intl/server";
import {routing} from "./routing";
import {messagesForExams} from "../lib/i18n/examTakenOverrides";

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
    // The booked exams become "taken, result pending" once confirmed by hand
    // (content/certifications.ts, lib/i18n/examTakenOverrides.ts).
    messages: messagesForExams(safeLocale, messages)
  };
});
