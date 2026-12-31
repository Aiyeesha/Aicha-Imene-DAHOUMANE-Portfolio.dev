// __tests__/availability-overrides.test.ts
// From AVAILABLE_FROM on, lib/i18n/availableNowOverrides.ts rewrites the dated
// "available from December" wordings. These tests keep the rules in step with
// messages/*.json and check the switch date itself.

import {
  AVAILABILITY,
  AVAILABLE_FROM,
  CONTRACT_END,
  availability,
  isAvailableNow,
  isContractEnded,
  type AvailabilityLocale,
} from "@/lib/availability";
import { AVAILABLE_NOW_OVERRIDES, applyOverrides, availableNowMessages, messagesForDate } from "@/lib/i18n/availableNowOverrides";
import fr from "@/messages/fr.json";
import en from "@/messages/en.json";
import es from "@/messages/es.json";

const MESSAGES: Record<AvailabilityLocale, unknown> = { fr, en, es };

// Wordings that only make sense before the start date.
const UPCOMING: Record<AvailabilityLocale, RegExp> = {
  fr: /à partir du 7 décembre 2026|préavis jusqu'en décembre 2026|je quitte/i,
  en: /from 7 December 2026|my notice until December 2026|I leave my/i,
  es: /a partir del 7 de diciembre de 2026|preaviso hasta diciembre de 2026|dejo mi puesto/i,
};

// Notice-period wordings, false once the contract has ended (December 2026).
const NOTICE: Record<AvailabilityLocale, RegExp> = {
  fr: /préavis|je quitte/i,
  en: /notice period|working my notice|I leave my/i,
  es: /preaviso|dejo mi puesto/i,
};

function strings(node: unknown, path = ""): Array<[string, string]> {
  if (typeof node === "string") return [[path, node]];
  if (Array.isArray(node)) return node.flatMap((v, i) => strings(v, `${path}.${i}`));
  if (node && typeof node === "object") {
    return Object.entries(node).flatMap(([k, v]) => strings(v, path ? `${path}.${k}` : k));
  }
  return [];
}

describe("availability switch date", () => {
  it("is December 7, 2026 at midnight in Paris", () => {
    expect(AVAILABLE_FROM.toISOString()).toBe("2026-12-06T23:00:00.000Z");
  });

  it("switches exactly at AVAILABLE_FROM", () => {
    expect(isAvailableNow(new Date("2026-12-06T22:59:59.999Z"))).toBe(false);
    expect(isAvailableNow(new Date("2026-12-06T23:00:00.000Z"))).toBe(true);
  });

  it("ends the contract on January 1, 2027 at midnight in Paris (after December 2026)", () => {
    expect(CONTRACT_END.toISOString()).toBe("2026-12-31T23:00:00.000Z");
    expect(isContractEnded(new Date("2026-12-31T22:59:59.999Z"))).toBe(false);
    expect(isContractEnded(new Date("2026-12-31T23:00:00.000Z"))).toBe(true);
  });

  it("returns the upcoming labels before, the immediate ones after", () => {
    expect(availability("fr", new Date("2026-11-13T12:00:00Z")).from).toBe(AVAILABILITY.fr.from);
    expect(availability("fr", new Date("2026-12-03T12:00:00Z")).from).toBe(AVAILABILITY.fr.from);
    expect(availability("fr", new Date("2026-12-08T12:00:00Z")).from).toBe("immédiatement");
    expect(availability("xx", new Date("2026-12-08T12:00:00Z")).from).toBe("immediately");
  });
});

describe("available-now message overrides", () => {
  for (const locale of Object.keys(MESSAGES) as AvailabilityLocale[]) {
    it(`apply cleanly to messages/${locale}.json`, () => {
      expect(() => availableNowMessages(locale, MESSAGES[locale])).not.toThrow();
    });

    it(`once the contract has ended, messages/${locale}.json drop the notice and give the end month`, () => {
      const rewritten = messagesForDate(locale, MESSAGES[locale], CONTRACT_END);
      const texts = strings(rewritten).map(([, text]) => text);
      expect(texts.filter((text) => NOTICE[locale].test(text))).toEqual([]);
      expect(texts.some((text) => /décembre 2026|December 2026|diciembre de 2026/.test(text))).toBe(true);
      expect(texts.filter((text) => /30 novembre|November 30|30 de noviembre/.test(text))).toEqual([]);
    });

    it(`leave no upcoming wording in messages/${locale}.json`, () => {
      const rewritten = messagesForDate(locale, MESSAGES[locale], CONTRACT_END);
      const stale = strings(rewritten).filter(([, text]) => UPCOMING[locale].test(text));
      expect(stale).toEqual([]);
    });

    it(`do not mutate messages/${locale}.json`, () => {
      const before = JSON.stringify(MESSAGES[locale]);
      availableNowMessages(locale, MESSAGES[locale]);
      expect(JSON.stringify(MESSAGES[locale])).toBe(before);
    });
  }

  it("covers the same keys in every locale", () => {
    const keys = (l: AvailabilityLocale) => AVAILABLE_NOW_OVERRIDES[l].map((r) => r.key).sort();
    expect(keys("en")).toEqual(keys("fr"));
    expect(keys("es")).toEqual(keys("fr"));
  });

  it("throws on a missing path or fragment", () => {
    expect(() => applyOverrides({ a: "x" }, [{ key: "b", value: "y" }])).toThrow(/no message at b/);
    expect(() => applyOverrides({ a: "x" }, [{ key: "a", from: "z", to: "y" }])).toThrow(/not found in a/);
  });
});
