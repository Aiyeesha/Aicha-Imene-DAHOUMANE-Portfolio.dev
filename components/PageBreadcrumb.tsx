// components/PageBreadcrumb.tsx
// -----------------------------
// Two-level breadcrumb (Home › current page) for simple content pages, with
// its BreadcrumbList JSON-LD. Same markup and style as the breadcrumbs written
// inline on the certifications and status pages. Server component.

import Link from "next/link";
import { getTranslations } from "next-intl/server";
import { getSiteUrl } from "@/lib/siteUrl";
import { jsonLdStringify } from "@/lib/security/jsonLdSafe";

type Props = {
  locale: string;
  /** Path of the current page without the locale, e.g. "/legal". */
  path: string;
  /** Visible name of the current page (already translated). */
  label: string;
};

export default async function PageBreadcrumb({ locale, path, label }: Props) {
  const tc = await getTranslations({ locale, namespace: "common" });
  const siteUrl = getSiteUrl();
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: tc("home"), item: `${siteUrl}/${locale}` },
      { "@type": "ListItem", position: 2, name: label, item: `${siteUrl}/${locale}${path}` },
    ],
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLdStringify(jsonLd) }} />
      <nav aria-label={tc("breadcrumb")} className="mb-6 flex items-center gap-2 text-sm text-muted-2">
        <Link href={`/${locale}`} className="tap-target hover:underline soft-ring rounded-sm px-1">
          {tc("home")}
        </Link>
        <span aria-hidden="true">›</span>
        <span className="text-muted" aria-current="page">{label}</span>
      </nav>
    </>
  );
}
