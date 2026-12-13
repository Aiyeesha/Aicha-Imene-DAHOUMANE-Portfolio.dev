import type { MetadataRoute } from "next";
import { getSiteUrl } from "@/lib/siteUrl";

export default function robots(): MetadataRoute.Robots {
  const base = getSiteUrl();

  return {
    rules: {
      userAgent: "*",
      // /api/ is disallowed. /cv/ is not: CVs and diploma PDFs carry an
      // X-Robots-Tag: noindex header (next.config.mjs), which crawlers only
      // read if they may fetch the file.
      // Sensitive paths (/admin, /testimonial-submit) are protected by auth, not listed here,
      // to avoid advertising their existence to attackers via robots.txt reconnaissance.
      // Allow: / is intentionally omitted — it is implicit and would be redundant.
      disallow: ["/api/"],
    },
    sitemap: `${base}/sitemap.xml`,
  };
}
