// __tests__/site-url.test.ts
// getSiteUrl(): callers append "/path", so the configured URL must never
// keep its trailing slash (it gave links such as "//fr/testimonial-submit").

import { getSiteUrl } from "@/lib/siteUrl";

describe("getSiteUrl", () => {
  const initial = process.env.NEXT_PUBLIC_SITE_URL;

  afterEach(() => {
    if (initial === undefined) delete process.env.NEXT_PUBLIC_SITE_URL;
    else process.env.NEXT_PUBLIC_SITE_URL = initial;
  });

  it.each(["https://example.com", "https://example.com/", "https://example.com//"])(
    "renvoie %s sans barre oblique finale",
    (value) => {
      process.env.NEXT_PUBLIC_SITE_URL = value;
      expect(getSiteUrl()).toBe("https://example.com");
    },
  );
});
