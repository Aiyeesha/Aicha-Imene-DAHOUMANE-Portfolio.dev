// __tests__/availability.test.ts
// messages/*.json cannot import lib/availability.ts: this test keeps their
// wording in step with it, and keeps past dates and the notice period out.

import { AVAILABILITY, availability, type AvailabilityLocale } from "@/lib/availability";
import { applyOverrides } from "@/lib/i18n/applyOverrides";
import fr from "@/messages/fr.json";
import en from "@/messages/en.json";
import es from "@/messages/es.json";

const MESSAGES = { fr, en, es };

// Wordings of the notice period, over since December 2026.
const PAST = /7 décembre 2026|7 December 2026|7 de diciembre de 2026|préavis|je quitte|notice period|working my notice|I leave my|preaviso|dejo mi puesto/i;

function strings(node: unknown): string[] {
  if (typeof node === "string") return [node];
  return node && typeof node === "object" ? Object.values(node).flatMap(strings) : [];
}

describe("availability", () => {
  it.each(Object.keys(AVAILABILITY) as AvailabilityLocale[])("messages/%s.json use the same wording, with no past date", (locale) => {
    const m = MESSAGES[locale];
    const { from, summary } = AVAILABILITY[locale];
    expect(m.availModal.badge).toBe(summary);
    expect(m.availModal.delayValue).toBe(summary);
    for (const text of [m.metadata.description, m.metadata.descriptionItops, m.profile.availabilityValue, m.faq.items[0].a]) {
      expect(text).toContain(from);
    }
    expect(strings(m).filter((text) => PAST.test(text))).toEqual([]);
  });

  it("falls back to English", () => {
    expect(availability("xx").from).toBe("immediately");
  });
});

describe("applyOverrides", () => {
  it("replaces a fragment or a whole message without changing the original", () => {
    const original = { a: "one two", b: { c: "x" } };
    expect(applyOverrides(original, [{ key: "a", from: "two", to: "three" }, { key: "b.c", value: "y" }])).toEqual({ a: "one three", b: { c: "y" } });
    expect(original).toEqual({ a: "one two", b: { c: "x" } });
  });

  it("throws on a missing path or fragment", () => {
    expect(() => applyOverrides({ a: "x" }, [{ key: "b", value: "y" }])).toThrow(/no message at b/);
    expect(() => applyOverrides({ a: "x" }, [{ key: "a", from: "z", to: "y" }])).toThrow(/not found in a/);
  });
});
