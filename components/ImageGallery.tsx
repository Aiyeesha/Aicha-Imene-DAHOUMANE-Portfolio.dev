"use client";

import { useLocale, useTranslations } from "next-intl";
import { useMemo, useState } from "react";
import SafeImage from "@/components/SafeImage";
import { hasCaption, isGenericAlt, localizedAlt } from "@/lib/galleryAlt";

/** alt is English; altFr / altEs translate it (lib/galleryAlt.ts). */
export type GalleryImage = { src: string; alt: string; altFr?: string; altEs?: string };

/**
 * ImageGallery
 * ------------
 * Lightweight gallery:
 * - Main 16:9 preview, with its caption when one is written
 * - Thumbnail strip (horizontal scroll)
 * - No external dependencies
 */
export default function ImageGallery({
  images,
  title,
  className = ""
}: {
  images: GalleryImage[];
  /** Project name, used to replace generic alt texts. */
  title: string;
  className?: string;
}) {
  const t = useTranslations();
  const locale = useLocale();
  const safeImages = useMemo(() => images.filter(Boolean), [images]);
  const altFor = (img: GalleryImage, i: number): { alt: string; lang?: string } =>
    isGenericAlt(img.alt)
      ? { alt: t("a11y.galleryImageAlt", { title, index: i + 1, total: safeImages.length }) }
      : localizedAlt(img, locale);
  const [idx, setIdx] = useState(0);

  if (safeImages.length === 0) return null;

  const current = safeImages[Math.min(idx, safeImages.length - 1)];

  return (
    <div className={className}>
      <div className="card overflow-hidden">
        <div className="relative aspect-video w-full">
          <SafeImage
            src={current.src}
            {...altFor(current, safeImages.indexOf(current))}
            sizes="(max-width: 768px) 100vw, 900px"
            className="object-contain bg-white/90 dark:bg-white/10"
            priority={idx === 0}
          />
        </div>
      </div>

      {/* Visible caption; same text as the alt, so hidden from screen readers */}
      {hasCaption(current) && (
        <p aria-hidden="true" className="mt-2 text-sm text-muted">
          {localizedAlt(current, locale).alt}
        </p>
      )}

      {safeImages.length > 1 && (
        <div className="mt-3 flex gap-2 overflow-x-auto pb-1">
          {safeImages.map((img, i) => (
            <button
              key={`${img.src}-${i}`}
              type="button"
              onClick={() => setIdx(i)}
              className={[
                "relative h-16 w-28 shrink-0 overflow-hidden rounded-xl border transition-colors",
                i === idx
                  ? "border-salesforce-400/50"
                  : "border-black/10 dark:border-white/10 hover:border-black/20 dark:hover:border-white/20"
              ].join(" ")}
              aria-label={t("a11y.showImage", { index: i + 1 })}
            >
              {/* Decorative thumbnail: the button already has a name ("Show image N") */}
              <SafeImage src={img.src} alt="" sizes="112px" className="object-contain" />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
