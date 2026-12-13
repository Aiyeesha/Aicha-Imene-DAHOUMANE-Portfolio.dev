"use client";

// BlogAuthorCard.tsx
// ------------------
// "About the author" card at the end of each article. Content, accent colour
// and badge follow the active track (Salesforce → cyan, IT Ops → violet),
// like AboutTrackIntro.

import Image from "next/image";
import Link from "next/link";
import { useTranslations } from "next-intl";
import { useTrack } from "@/app/[locale]/providers";

type Props = {
  authorName:    string;
  avatarUrl:     string;
  locale:        string;
  linkedInUrl?:  string;
  articleTrack?: "salesforce" | "itops";
};

export default function BlogAuthorCard({ authorName, avatarUrl, locale, linkedInUrl, articleTrack }: Props) {
  const t            = useTranslations("blogPost");
  const { track }    = useTrack();
  // Styling follows the user's track preference; badge label follows the article's topic.
  const isSalesforce = track === "salesforce";
  const badgeIsSalesforce = (articleTrack ?? track) === "salesforce";

  const badgeClass = isSalesforce
    ? "border-salesforce-500/30 bg-salesforce-500/10 text-salesforce-700 dark:text-salesforce-300"
    : "border-itops-500/30 bg-itops-500/10 text-itops-700 dark:text-itops-300";

  const borderClass = isSalesforce
    ? "border-salesforce-500/20"
    : "border-itops-500/20";

  const roleClass = isSalesforce
    ? "text-salesforce-700 dark:text-salesforce-400"
    : "text-itops-700 dark:text-itops-400";

  const trackLabel = badgeIsSalesforce ? "Salesforce" : "IT Ops";

  return (
    <div className={`rounded-2xl border p-6 space-y-4 ${borderClass}`}>

      {/* Top row: avatar + identity + track badge */}
      <div className="flex items-center gap-4">
        <div className={`shrink-0 rounded-full p-[2.5px] ${isSalesforce ? "bg-linear-to-br from-salesforce-400 via-sky-500 to-salesforce-deep-600" : "bg-linear-to-br from-itops-400 via-itops-deep-500 to-itops-600"}`}>
          <Image
            src={avatarUrl}
            alt={authorName}
            width={56}
            height={56}
            className="h-14 w-14 rounded-full object-cover object-top"
          />
        </div>

        <div className="flex-1 min-w-0">
          <div className="text-[11px] font-semibold uppercase tracking-widest text-muted-2">
            {t("author")}
          </div>
          <div className="mt-0.5 font-semibold text-strong leading-tight">{authorName}</div>
          <div className={`text-sm font-medium ${roleClass}`}>
            {isSalesforce ? t("authorRoleSalesforce") : t("authorRoleItops")}
          </div>
        </div>

        {/* Track badge, same style as AboutTrackIntro */}
        <span className={`hidden sm:inline-flex items-center rounded-full border px-3 py-1 text-xs font-semibold shrink-0 ${badgeClass}`}>
          {trackLabel}
        </span>
      </div>

      {/* Track-aware bio */}
      <p className="text-sm leading-relaxed text-muted">
        {isSalesforce ? t("authorBioSalesforce") : t("authorBioItops")}
      </p>

      {/* Links */}
      <div className="flex flex-wrap items-center gap-2 pt-1">
        <Link
          href={`/${locale}/about`}
          className={`inline-flex items-center gap-1 rounded-full border px-4 py-1.5 text-xs font-medium soft-ring transition-colors hover:opacity-80 ${isSalesforce ? "border-salesforce-500/30 bg-salesforce-500/10 text-salesforce-700 dark:text-salesforce-300" : "border-itops-500/30 bg-itops-500/10 text-itops-700 dark:text-itops-300"}`}
        >
          {t("authorProfileLink")}
        </Link>
        {linkedInUrl && (
          <a
            href={linkedInUrl}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1.5 rounded-full border border-black/10 dark:border-white/10 bg-black/5 dark:bg-white/5 px-4 py-1.5 text-xs font-medium hover:bg-black/10 dark:hover:bg-white/10 soft-ring transition-colors"
          >
            <svg aria-hidden="true" viewBox="0 0 24 24" fill="currentColor" className="h-3.5 w-3.5 opacity-60">
              <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
            </svg>
            LinkedIn
          </a>
        )}
      </div>
    </div>
  );
}
