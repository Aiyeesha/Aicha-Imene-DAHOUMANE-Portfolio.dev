// lib/i18n/applyOverrides.ts
// Rewrites of messages/*.json applied at request time, for wordings that
// depend on an event (see examTakenOverrides.ts). Each rule targets one
// message by its dotted path ("faq.items.0.a"):
// - { from, to } replaces a fragment, so the rest of the message can still be
//   edited in messages/*.json;
// - { value } replaces the whole message.

export type OverrideRule = { key: string } & ({ from: string; to: string } | { value: string });

type Json = string | number | boolean | null | Json[] | { [k: string]: Json };

/**
 * Returns a copy of `messages` with the rules applied. Throws when a path or a
 * fragment is missing, so a stale rule is caught by the tests, not shipped.
 */
export function applyOverrides<T>(messages: T, rules: OverrideRule[]): T {
  // Messages are plain JSON: a JSON round trip is a full deep copy.
  const copy = JSON.parse(JSON.stringify(messages)) as Json;
  for (const rule of rules) {
    const parts = rule.key.split(".");
    const last = parts.pop()!;
    let node: Json = copy;
    for (const p of parts) {
      node = node && typeof node === "object" ? (node as Record<string, Json>)[p] : undefined as unknown as Json;
    }
    const parent = node as Record<string, Json> | undefined;
    const current = parent && typeof parent === "object" ? parent[last] : undefined;
    if (typeof current !== "string") throw new Error(`message override: no message at ${rule.key}`);
    if ("value" in rule) {
      parent![last] = rule.value;
    } else {
      if (!current.includes(rule.from)) throw new Error(`message override: "${rule.from}" not found in ${rule.key}`);
      parent![last] = current.replace(rule.from, rule.to);
    }
  }
  return copy as unknown as T;
}
