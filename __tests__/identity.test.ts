// __tests__/identity.test.ts
// The canonical title (lib/identity.ts) is copied into messages/*.json, which
// cannot import code: every message that shows it must match, so the hero,
// the badge, the blog author card and the <title> never drift apart again.
// (The CVs are checked in cv-consistency.test.ts.)

import fr from "@/messages/fr.json";
import en from "@/messages/en.json";
import es from "@/messages/es.json";
import { HEADLINE, HEADLINE_SHORT, headline, homeTitle } from "@/lib/identity";
import { TITLE_MAX, TITLE_SUFFIX } from "@/lib/seo";

const MESSAGES = { fr, en, es } as const;

describe("canonical title", () => {
  for (const locale of ["fr", "en", "es"] as const) {
    const m = MESSAGES[locale];
    const sf = HEADLINE.salesforce[locale];
    const it_ = HEADLINE.itops[locale];

    it(`${locale}: default view (hero, badge, author card, <title>)`, () => {
      expect(m.hero.title).toBe(sf);
      expect(m.hero.title_salesforce).toBe(sf);
      expect(m.availModal.badgeRoleSalesforce).toBe(sf);
      expect(m.blogPost.authorRoleSalesforce).toBe(sf);
      expect(m.metadata.title).toBe(homeTitle(TITLE_SUFFIX, TITLE_MAX, locale, "salesforce"));
      expect(m.nav.tagline).toBe(HEADLINE_SHORT.salesforce[locale]);
      expect(m.metadata.description.startsWith(sf)).toBe(true);
    });

    it(`${locale}: IT Ops view (hero, badge, author card, <title>)`, () => {
      expect(m.hero.title_itops).toBe(it_);
      expect(m.availModal.badgeRoleItops).toBe(it_);
      expect(m.blogPost.authorRoleItops).toBe(it_);
      expect(m.metadata.titleItops).toBe(homeTitle(TITLE_SUFFIX, TITLE_MAX, locale, "itops"));
    });
  }

  it("homeTitle() keeps the full headline when it fits, the short form otherwise", () => {
    expect(homeTitle("N", 200, "es", "salesforce")).toBe(`N — ${HEADLINE.salesforce.es}`);
    expect(homeTitle("N", 10, "es", "salesforce")).toBe(`N — ${HEADLINE_SHORT.salesforce.es}`);
  });

  it("headline() falls back to English and defaults to the Salesforce view", () => {
    expect(headline("de")).toBe(HEADLINE.salesforce.en);
    expect(headline("fr", "itops")).toBe(HEADLINE.itops.fr);
  });
});
