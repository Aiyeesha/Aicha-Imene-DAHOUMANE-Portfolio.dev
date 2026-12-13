// components/blog/SeriesBanner.tsx
// ---------------------------------
// "This article is part of series X" banner, shown below the tags on a blog
// post: series name, position (e.g. "2 / 4"), progress bar and links to the
// previous and next articles. Server component.

import Link from "next/link";
import { getTranslations } from "next-intl/server";
import { pick } from "@/lib/i18n/pick";
import type { SeriePosition } from "@/content/blog/series";
import { readPostMeta } from "@/content/blog/fs";
import type { BlogLocale } from "@/content/blog/fs";

type Props = {
  position: SeriePosition;
  locale:   BlogLocale;
};

export default async function SeriesBanner({ position, locale }: Props) {
  const t  = await getTranslations({ locale, namespace: "blogPost" });
  const tc = await getTranslations({ locale, namespace: "common" });
  const { serie, index, prevSlug, nextSlug } = position;

  // Titles of the adjacent articles
  const prevMeta = prevSlug ? readPostMeta(locale, prevSlug) : null;
  const nextMeta = nextSlug ? readPostMeta(locale, nextSlug) : null;

  const serieName  = pick(serie.name, locale);
  const total      = serie.slugs.length;
  const position1  = index + 1; // 1-based for display

  return (
    <aside
      aria-label={t("seriesAria", { name: serieName })}
      className="mt-6 rounded-2xl border border-salesforce-200 dark:border-salesforce-800/50 bg-salesforce-50/60 dark:bg-salesforce-950/30 px-5 py-4"
    >
      {/* Header: icon + series name + position */}
      <div className="flex flex-wrap items-center gap-2">
        {/* Series icon */}
        <span aria-hidden="true" className="text-base">📚</span>

        <span className="text-xs font-semibold uppercase tracking-wider text-salesforce-700 dark:text-salesforce-400">
          {t("series")}
        </span>

        <span className="text-sm font-semibold text-salesforce-900 dark:text-salesforce-200">
          {serieName}
        </span>

        {/* Position badge */}
        <span className="ml-auto shrink-0 rounded-full bg-salesforce-100 dark:bg-salesforce-900/50 px-2.5 py-0.5 text-xs font-medium text-salesforce-800 dark:text-salesforce-300">
          {position1} / {total}
        </span>
      </div>

      {/* Progress bar */}
      <div
        aria-hidden="true"
        className="mt-3 h-1 w-full overflow-hidden rounded-full bg-salesforce-200/60 dark:bg-salesforce-800/40"
      >
        <div
          className="h-full rounded-full bg-salesforce-500 dark:bg-salesforce-400 transition-all"
          style={{ width: `${(position1 / total) * 100}%` }}
        />
      </div>

      {/* Series navigation */}
      {(prevMeta || nextMeta) && (
        <div className="mt-3 grid grid-cols-2 gap-2 text-sm">
          {/* Previous article */}
          {prevMeta ? (
            <Link
              href={`/${locale}/blog/${prevSlug}`}
              className="flex flex-col gap-0.5 rounded-xl px-3 py-2 hover:bg-salesforce-100/60 dark:hover:bg-salesforce-900/30 transition-colors"
            >
              <span className="text-xs text-salesforce-700 dark:text-salesforce-400">
                ← {tc("previous")}
              </span>
              <span className="font-medium text-salesforce-900 dark:text-salesforce-200 line-clamp-2 leading-snug">
                {prevMeta.title}
              </span>
            </Link>
          ) : (
            <div /> /* placeholder that keeps "next" on the right */
          )}

          {/* Next article */}
          {nextMeta ? (
            <Link
              href={`/${locale}/blog/${nextSlug}`}
              className="flex flex-col gap-0.5 rounded-xl px-3 py-2 text-right hover:bg-salesforce-100/60 dark:hover:bg-salesforce-900/30 transition-colors"
            >
              <span className="text-xs text-salesforce-700 dark:text-salesforce-400">
                {tc("next")} →
              </span>
              <span className="font-medium text-salesforce-900 dark:text-salesforce-200 line-clamp-2 leading-snug">
                {nextMeta.title}
              </span>
            </Link>
          ) : null}
        </div>
      )}
    </aside>
  );
}
