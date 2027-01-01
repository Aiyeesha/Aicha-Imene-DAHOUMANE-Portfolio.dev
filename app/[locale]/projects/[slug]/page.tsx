import { pick } from "@/lib/i18n/pick";
import { getTranslations } from "next-intl/server";
import { ogLocale, ogAlternateLocales } from "@/lib/i18n/ogLocale";
import { getPublishedProjectBySlugWithAssetsCached } from "@/lib/data/projectBySlug.cached";
import { notFound } from "next/navigation";
import ImageGallery from "@/components/ImageGallery";
import { hasCaption, isGenericAlt, localizedAlt } from "@/lib/galleryAlt";
import Image from "next/image";
import ProjectClientLogo from "@/components/ProjectClientLogo";
import Link from "next/link";
import type { Metadata } from "next";
import { getSiteUrl } from "@/lib/siteUrl";
import { jsonLdStringify } from "@/lib/security/jsonLdSafe";
import { getBadgeClass, tBadge } from "@/i18n/projectTaxonomy";
import { resolveProjectMdxLocale } from "@/lib/data/projectMdx";
import { pageTitle, clampDescription } from "@/lib/seo";
import { seoTitle } from "@/content/seoTitles";
import { getProjectSummary, METHODS_USED_AT_WORK, WORK_PROJECT_SLUG } from "@/content/projectSummaries";

// Revalidate project pages every 5 minutes
export const revalidate = 300;

// ── URL safety helper ─────────────────────────────────────────────────────────
function safeHref(url: string | null | undefined): string | null {
  if (!url) return null;
  const trimmed = url.trim();
  // "/path" allowed, protocol-relative "//host" refused (would leave the site).
  if (/^(https?:\/\/|\/(?!\/))/i.test(trimmed)) return trimmed;
  return null;
}

type ProjectSection =
  | { type: "bullets";   title: string; items: string[] }
  | { type: "text";      title: string; paragraphs?: string[]; body?: string }
  | { type: "metrics";   title: string; items: { label: string; value: string; note?: string }[] }
  | { type: "timeline";  title: string; steps: { title?: string; label?: string; description: string }[] }
  | { type: "resources"; title: string; items: { label: string; href: string; note?: string }[] }
  | { type: "code";      title: string; language?: string; code: string; downloadUrl?: string };

type Params = { locale: string; slug: string };

// Locale display names, keyed by the reader's locale (rows) then the target locale (cols).
const LOCALE_NAMES: { en: Record<string, string>; fr: Record<string, string>; es: Record<string, string> } = {
  en: { fr: "French", es: "Spanish", en: "English" },
  fr: { en: "anglaise", es: "espagnole", fr: "française" },
  es: { en: "inglés", fr: "francés", es: "español" },
};

// ── Section accent colours ────────────────────────────────────────────────────
const sectionAccent: Record<string, string> = {
  bullets:   "bg-salesforce-500",
  text:      "bg-itops-500",
  metrics:   "bg-emerald-500",
  timeline:  "bg-amber-500",
  resources: "bg-sky-500",
  code:      "bg-slate-500",
};

function renderSection(section: ProjectSection, idx: number, locale: string, labels: { download: string }) {
  const accent = sectionAccent[section.type] ?? "bg-salesforce-500";

  const wrapper = (children: React.ReactNode) => (
    <div key={idx} className="card p-6 md:p-7">
      <div className="flex items-center gap-3 mb-5">
        <span className={`h-5 w-1.5 rounded-full ${accent} shrink-0`} aria-hidden />
        <h2 className="text-base font-semibold text-strong tracking-tight">{section.title}</h2>
      </div>
      {children}
    </div>
  );

  switch (section.type) {
    case "bullets":
      return wrapper(
        <ul className="space-y-3">
          {section.items.map((item, i) => (
            <li key={i} className="flex gap-3">
              <span className="mt-[5px] h-1.5 w-1.5 shrink-0 rounded-full bg-salesforce-500" aria-hidden />
              <span className="text-sm text-muted leading-relaxed">{item}</span>
            </li>
          ))}
        </ul>
      );

    case "text": {
      // Support both `body` (string) and `paragraphs` (string[]) shapes
      const paras: string[] = section.body
        ? [section.body]
        : Array.isArray(section.paragraphs)
        ? section.paragraphs
        : [];
      return wrapper(
        <div className="space-y-4">
          {paras.map((p, i) => (
            <p key={i} className="text-sm leading-[1.8] text-muted">{p}</p>
          ))}
        </div>
      );
    }

    case "metrics": {
      const isStatLayout = section.items.every((item) => item.value.length <= 18);
      return wrapper(
        isStatLayout ? (
          <div className="grid gap-3 sm:grid-cols-2">
            {section.items.map((item, i) => (
              <div key={i} className="rounded-xl border border-black/8 dark:border-white/8 bg-black/2 dark:bg-white/2 p-4">
                {/* cyan-700 in light mode for 3:1 contrast (large bold text) */}
                <div className="text-2xl font-bold text-salesforce-700 dark:text-salesforce-500 tabular-nums">{item.value}</div>
                <div className="mt-1 text-sm font-medium text-strong">{item.label}</div>
                {item.note ? <div className="mt-1 text-xs text-muted-2">{item.note}</div> : null}
              </div>
            ))}
          </div>
        ) : (
          <dl className="divide-y divide-black/6 dark:divide-white/6">
            {section.items.map((item, i) => (
              <div key={i} className="grid grid-cols-[minmax(120px,160px)_1fr] gap-x-6 py-3 text-sm">
                <dt className="font-medium text-strong self-start pt-0.5 shrink-0">{item.label}</dt>
                <dd className="text-muted leading-relaxed">
                  {item.value}
                  {/* text-muted-2 rather than opacity: 4.5:1 contrast in both themes */}
                  {item.note ? <span className="ml-2 text-xs text-muted-2">({item.note})</span> : null}
                </dd>
              </div>
            ))}
          </dl>
        )
      );
    }

    case "timeline":
      return wrapper(
        <ol className="space-y-0">
          {section.steps.map((step, i) => (
            <li key={i} className="flex gap-4">
              <div className="flex flex-col items-center shrink-0">
                <span className="flex h-8 w-8 items-center justify-center rounded-full bg-amber-500/15 text-xs font-bold text-amber-600 dark:text-amber-300 ring-1 ring-amber-500/20">
                  {i + 1}
                </span>
                {i < section.steps.length - 1 && (
                  <span className="mt-1 flex-1 w-px bg-amber-500/20 min-h-6" />
                )}
              </div>
              <div className="pb-6 min-w-0">
                <div className="text-sm font-semibold text-strong leading-tight">{step.label ?? step.title}</div>
                <div className="mt-2 text-sm text-muted leading-[1.8]">{step.description}</div>
              </div>
            </li>
          ))}
        </ol>
      );

    case "resources":
      return wrapper(
        <ul className="space-y-2.5">
          {section.items.map((item, i) => {
            const href = safeHref(item.href);
            return (
              <li key={i} className="flex items-start gap-3 text-sm">
                <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-sky-500/10 text-sky-500 text-xs" aria-hidden>↗</span>
                <span>
                  {href ? (
                    <a href={href} target="_blank" rel="noreferrer"
                      className="tap-target font-medium text-strong underline underline-offset-4 decoration-black/20 dark:decoration-white/20 hover:text-salesforce-600 dark:hover:text-salesforce-300 transition-colors">
                      {item.label}
                    </a>
                  ) : (
                    <span className="text-muted">{item.label}</span>
                  )}
                  {item.note ? <span className="ml-2 text-xs text-muted-2">{item.note}</span> : null}
                </span>
              </li>
            );
          })}
        </ul>
      );

    case "code": {
      const dlUrl = safeHref(section.downloadUrl);
      return wrapper(
        <>
          <pre className="overflow-x-auto rounded-xl bg-black/4 dark:bg-white/4 border border-black/8 dark:border-white/8 p-5 text-xs leading-relaxed font-mono">
            <code>{section.code}</code>
          </pre>
          {dlUrl ? (
            <a href={dlUrl} className="mt-3 inline-flex items-center gap-1.5 text-sm text-muted underline underline-offset-4 hover:opacity-70 transition-opacity"
              target="_blank" rel="noreferrer">
              ↓ {labels.download}
            </a>
          ) : null}
        </>
      );
    }

    default:
      return null;
  }
}

// ── Metadata ──────────────────────────────────────────────────────────────────
export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const { locale, slug } = await params;
  const project = await getPublishedProjectBySlugWithAssetsCached(locale, slug);
  if (!project) return { title: (await getTranslations({ locale, namespace: "projectNotFound" }))("title") };

  const siteName = process.env.NEXT_PUBLIC_SITE_NAME || "Aïcha Imène DAHOUMANE — Salesforce & IT Ops";
  const siteUrl = getSiteUrl();

  // Shared title template and bounded description (lib/seo.ts).
  // Short <title> when the project title is too long (content/seoTitles.ts).
  const title = pageTitle(seoTitle("project", slug, locale) ?? project.title);
  const description = clampDescription(project.hero_subtitle ?? project.summary ?? project.title);
  const canonical = `${siteUrl}/${locale}/projects/${slug}`;

  // Share image: the project's own 1200×630 card (./opengraph-image.tsx:
  // title, summary, stack, track colour). The first gallery screenshot used
  // to be advertised instead, declared as 1200×630 although the covers range
  // from 108×126 to 1191×1684 (WebP): LinkedIn and Facebook then cropped
  // them badly or dropped the preview (Facebook needs at least 200×200).
  const ogImage = `${siteUrl}/${locale}/projects/${slug}/opengraph-image`;

  const languages: Record<string, string> = {
    en: `${siteUrl}/en/projects/${slug}`,
    fr: `${siteUrl}/fr/projects/${slug}`,
    es: `${siteUrl}/es/projects/${slug}`,
    "x-default": `${siteUrl}/en/projects/${slug}`,
  };

  return {
    title,
    description,
    alternates: { canonical, languages },
    openGraph: {
      type: "article",
      title: project.title,
      description,
      url: canonical,
      locale: ogLocale(locale),
      alternateLocale: ogAlternateLocales(locale),
      siteName,
      images: [{ url: ogImage, width: 1200, height: 630, alt: project.title }],
    },
    twitter: {
      card: "summary_large_image",
      title: project.title,
      description,
      images: [ogImage],
    },
  };
}

// ── Page ──────────────────────────────────────────────────────────────────────
export default async function ProjectPage({ params }: { params: Promise<Params> }) {
  const { locale, slug } = await params;

  const project = await getPublishedProjectBySlugWithAssetsCached(locale, slug);
  if (!project) return notFound();

  const siteUrl = getSiteUrl();

  const t  = await getTranslations({ locale, namespace: "projectPage" });
  const tc = await getTranslations({ locale, namespace: "common" });
  const tn = await getTranslations({ locale, namespace: "nav" });
  const tp = await getTranslations({ locale, namespace: "projects" });
  const safeLocale = locale === "fr" ? "fr" : locale === "es" ? "es" : "en";

  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: tc("home"),
        item: `${siteUrl}/${locale}`,
      },
      {
        "@type": "ListItem",
        position: 2,
        name: tn("projects"),
        item: `${siteUrl}/${locale}/projects`,
      },
      {
        "@type": "ListItem",
        position: 3,
        name: project.title,
        item: `${siteUrl}/${locale}/projects/${slug}`,
      },
    ],
  };

  const projectDescription = project.hero_subtitle ?? project.summary ?? project.title;
  const projectCoverSrc = project.gallery?.[0]?.src;
  const projectCoverUrl = projectCoverSrc
    ? projectCoverSrc.startsWith("http") ? projectCoverSrc : `${siteUrl}${projectCoverSrc}`
    : undefined;

  const softwareSchema: Record<string, unknown> = {
    "@context": "https://schema.org",
    "@type": "CreativeWork",
    name: project.title,
    description: projectDescription,
    url: `${siteUrl}/${locale}/projects/${slug}`,
    inLanguage: locale,
    author: {
      "@type": "Person",
      name: "Aïcha Imène DAHOUMANE",
      url: `${siteUrl}/${locale}/about`,
    },
    ...(projectCoverUrl && { image: projectCoverUrl }),
    ...((project.tags ?? []).length > 0 && { keywords: (project.tags as string[]).join(", ") }),
  };

  const badge       = project.badge ?? null;
  const nature      = project.nature ?? null;
  const tags        = (project.tags ?? []) as string[];
  const techStack   = project.tech_stack ?? [];
  const sections    = (project.sections ?? []) as ProjectSection[];
  const heroSubtitle = project.hero_subtitle ?? project.summary ?? null;
  const gallery     = project.gallery ?? [];
  const summary     = getProjectSummary(slug, locale);

  // Deep case studies are authored as MDX (content/projects/<slug>/<locale>.mdx).
  // When present, the MDX body replaces the structured `sections[]` render below.
  const mdxLocale = resolveProjectMdxLocale(slug, locale);
  let MdxBody: React.ComponentType | null = null;
  if (mdxLocale) {
    try {
      const mod = await import(`@/content/projects/${slug}/${mdxLocale}.mdx`);
      MdxBody = (mod.default ?? null) as React.ComponentType | null;
    } catch {
      MdxBody = null;
    }
  }

  const badgeClass = getBadgeClass(badge?.tone);

  const repoHref = safeHref(project.repo_url);
  const liveHref = safeHref(project.live_url);

  // Cover = first gallery image. Remaining go to the gallery viewer.
  const coverImage  = gallery[0] ?? null;
  const coverAlt: { alt: string; lang?: string } = !coverImage
    ? { alt: "" }
    : isGenericAlt(coverImage.alt)
      ? { alt: `${project.title} — ${t("coverAlt")}` }
      : localizedAlt(coverImage, locale);
  const galleryRest = gallery.slice(1);


  return (
    // <article>, not <main>: the [locale] layout already renders
    // <main id="main">, and a project page is standalone content.
    // overflow-wrap: anywhere (inherited) lets long unbroken strings
    // (method names, hostnames) wrap inside flex/grid cells instead of
    // widening the page on mobile; <pre> blocks keep their own scroll.
    <article className="py-10 md:py-16 [overflow-wrap:anywhere]">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: jsonLdStringify(breadcrumbSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: jsonLdStringify(softwareSchema) }}
      />
      <div className="container mx-auto max-w-6xl px-4">

        {/* ── BACK ─────────────────────────────────────────────────────────── */}
        <Link
          href={`/${locale}/projects`}
          className="tap-target inline-flex items-center gap-1.5 text-sm text-muted hover:text-salesforce-600 dark:hover:text-salesforce-300 transition-colors soft-ring rounded-full"
        >
          ← {t("backToProjects")}
        </Link>

        {/* ── COVER IMAGE ──────────────────────────────────────────────────── */}
        {coverImage && (
          <div className="mt-8 card overflow-hidden">
            <div className="relative aspect-video w-full">
              <Image
                src={coverImage.src}
                alt={coverAlt.alt}
                lang={coverAlt.lang}
                fill
                sizes="(max-width: 768px) 100vw, 1200px"
                className="object-contain bg-white/90 dark:bg-white/5"
                priority
                // Optimised by next/image, except SVG
                unoptimized={coverImage.src.endsWith(".svg")}
              />
            </div>
          </div>
        )}
        {/* Visible caption; same text as the alt, so hidden from screen readers */}
        {coverImage && hasCaption(coverImage) && (
          <p aria-hidden="true" className="mt-2 text-sm text-muted">{coverAlt.alt}</p>
        )}

        {/* ── LOCALE FALLBACK NOTICE ───────────────────────────────────────────
            getPublishedProjectBySlugWithAssets falls back to another locale's
            published row when the requested locale has none (translation gap,
            or a same-slug revision still in draft). That fallback is silent at
            the data layer, so it's made visible here rather than letting a
            visitor mistake unrelated-locale content for a native page. */}
        {project.locale !== locale && (
          <div className="mt-8 rounded-xl border border-warning-500/20 bg-warning-500/10 px-4 py-3 text-sm text-warning-800 dark:text-warning-300">
            {t("localeFallback", { language: pick(LOCALE_NAMES, locale)[project.locale] ?? project.locale })}
          </div>
        )}

        {/* ── HERO TEXT ────────────────────────────────────────────────────── */}
        <header className="mt-8">
          {(badge || project.is_bridge) && (
            <div className="mb-3 flex flex-wrap items-center gap-2">
              {badge && <span className={badgeClass}>{tBadge(badge.label, safeLocale)}</span>}
              {project.is_bridge && (
                <span className="badge badge-bridge">
                  {t("bridge")}
                </span>
              )}
            </div>
          )}
          <div className="flex flex-wrap items-center justify-between gap-3">
            <h1 className="text-3xl md:text-4xl font-bold text-strong leading-tight tracking-tight">
              {project.title}
            </h1>
            {/* Client logo: nothing if missing (most projects have none) */}
            <ProjectClientLogo slug={project.slug} alt={project.title} />
          </div>
          {heroSubtitle && (
            <p className="mt-4 text-base md:text-lg text-muted leading-relaxed max-w-3xl">
              {heroSubtitle}
            </p>
          )}
          {/* ── PROJECT NATURE ────────────────────────────────────────────────
              One line saying whether this is a training, internship, personal
              or reconstructed project, with its period when known
              (lib/projectNature.ts). */}
          {nature && (
            <aside
              aria-label={t("natureLabel")}
              className="mt-6 max-w-3xl rounded-xl border border-black/10 dark:border-white/10 bg-black/3 dark:bg-white/4 px-4 py-3 text-sm"
            >
              <p className="font-medium text-strong">
                {nature.label}
                {nature.period && <span className="text-muted font-normal"> · {nature.period}</span>}
              </p>
              <p className="mt-1 text-muted">{nature.note}</p>
            </aside>
          )}
        </header>

        <div className="mt-8 h-px w-full bg-black/8 dark:bg-white/8" />

        {/* ── TWO-COLUMN LAYOUT ────────────────────────────────────────────── */}
        <div className="mt-10 lg:grid lg:grid-cols-3 lg:gap-10 lg:items-start">

          {/* ── LEFT: SECTIONS (2/3) ─────────────────────────────────────── */}
          <div className="lg:col-span-2 space-y-5">

            {/* Five-line summary, before the long case study */}
            {summary && (
              <section aria-labelledby="project-summary" className="card p-6 md:p-7">
                <h2 id="project-summary" className="text-base font-semibold text-strong tracking-tight">
                  {t("summaryTitle")}
                </h2>
                <dl className="mt-4 space-y-3 text-sm leading-relaxed">
                  {([
                    ["summaryProblem", summary.problem],
                    ["summaryRole", summary.role],
                    ["summaryResult", summary.result],
                    ["summaryLimit", summary.limit],
                  ] as const).map(([key, text]) => (
                    <div key={key} className="sm:grid sm:grid-cols-[6rem_1fr] sm:gap-4">
                      <dt className="font-medium text-strong">{t(key)}</dt>
                      <dd className="text-muted">{text}</dd>
                    </div>
                  ))}
                  {/* Internship and confidential work have no code to show */}
                  {nature?.nature !== "internship" && nature?.nature !== "work" && <div className="sm:grid sm:grid-cols-[6rem_1fr] sm:gap-4">
                    <dt className="font-medium text-strong">{t("summaryCode")}</dt>
                    <dd className="text-muted">
                      {repoHref ? (
                        <a href={repoHref} target="_blank" rel="noreferrer" className="tap-target underline underline-offset-2 soft-ring rounded-sm">
                          {repoHref.replace("https://github.com/", "")}
                        </a>
                      ) : (
                        t("summaryNoCode")
                      )}
                    </dd>
                  </div>}
                </dl>
                {METHODS_USED_AT_WORK.has(slug) && (
                  <p className="mt-4 border-t border-black/8 dark:border-white/8 pt-4 text-sm text-muted">
                    {t.rich("usedAtWork", {
                      link: (chunks) => (
                        <Link
                          href={`/${locale}/projects/${WORK_PROJECT_SLUG}`}
                          className="tap-target underline underline-offset-2 soft-ring rounded-sm"
                        >
                          {chunks}
                        </Link>
                      ),
                    })}
                  </p>
                )}
              </section>
            )}

            {MdxBody ? (
              <div className="mdx space-y-5 text-slate-700 dark:text-white/80">
                <MdxBody />
              </div>
            ) : (
              sections.map((section, idx) => renderSection(section, idx, locale, { download: tc("download") }))
            )}

            {/* Gallery viewer — remaining screenshots */}
            {galleryRest.length > 0 && (
              <div className="card p-6 md:p-7">
                <div className="flex items-center gap-3 mb-5">
                  <span className="h-5 w-1.5 rounded-full bg-slate-400 shrink-0" aria-hidden />
                  <h2 className="text-base font-semibold text-strong tracking-tight">
                    {t("screenshots")}
                  </h2>
                </div>
                <ImageGallery images={galleryRest} title={project.title} />
              </div>
            )}
          </div>

          {/* ── RIGHT: STICKY SIDEBAR (1/3) ──────────────────────────────── */}
          <aside className="mt-8 lg:mt-0">
            <div className="lg:sticky lg:top-[calc(var(--nav-h)+1.5rem)] space-y-4">

              {/* Project metadata card */}
              <div className="card p-5 space-y-5">
                <p className="text-xs font-semibold uppercase tracking-widest text-muted-2">
                  {t("info")}
                </p>

                {badge && (
                  <div>
                    <p className="text-xs uppercase tracking-wider text-muted-2 mb-2">{tp("typeLabel")}</p>
                    <span className={badgeClass}>{tBadge(badge.label, safeLocale)}</span>
                  </div>
                )}

                {nature?.period && (
                  <div>
                    <p className="text-xs uppercase tracking-wider text-muted-2 mb-2">
                      {t("period")}
                    </p>
                    <p className="text-sm text-strong">{nature.period}</p>
                  </div>
                )}

                {project.is_bridge && (
                  <div>
                    <p className="text-xs uppercase tracking-wider text-muted-2 mb-2">
                      {t("profile")}
                    </p>
                    <span className="badge badge-bridge">
                      {t("bridge")}
                    </span>
                  </div>
                )}

                {tags.length > 0 && (
                  <div>
                    <p className="text-xs uppercase tracking-wider text-muted-2 mb-2">
                      {t("skills")}
                    </p>
                    <div className="flex flex-wrap gap-1.5">
                      {tags.map((tag) => (
                        <span key={tag} className="chip">{tag}</span>
                      ))}
                    </div>
                  </div>
                )}

                {techStack.length > 0 && (
                  <div>
                    <p className="text-xs uppercase tracking-wider text-muted-2 mb-2">
                      {t("techStack")}
                    </p>
                    <div className="flex flex-wrap gap-1.5">
                      {techStack.map((t) => (
                        <span key={t} className="chip">{t}</span>
                      ))}
                    </div>
                  </div>
                )}
              </div>

              {/* Action buttons */}
              {(repoHref || liveHref) && (
                <div className="flex flex-col gap-2">
                  {repoHref && (
                    <a
                      href={repoHref}
                      target="_blank"
                      rel="noreferrer"
                      className="flex items-center justify-center gap-2 rounded-xl border border-black/10 dark:border-white/10 bg-black/5 dark:bg-white/5 px-4 py-3 text-sm font-medium hover:bg-black/10 dark:hover:bg-white/10 transition-colors soft-ring text-strong"
                    >
                      <span aria-hidden>↗</span>
                      {t("viewSource")}
                    </a>
                  )}
                  {liveHref && (
                    <a
                      href={liveHref}
                      target="_blank"
                      rel="noreferrer"
                      className="flex items-center justify-center gap-2 rounded-xl bg-salesforce-500 px-4 py-3 text-sm font-semibold text-black hover:opacity-90 transition-opacity soft-ring"
                    >
                      <span aria-hidden>↗</span>
                      {t("liveDemo")}
                    </a>
                  )}
                </div>
              )}

              {/* Back link — repeated for easy access on long pages */}
              <Link
                href={`/${locale}/projects`}
                className="tap-target flex items-center gap-1.5 text-sm text-muted hover:text-salesforce-600 dark:hover:text-salesforce-300 transition-colors soft-ring rounded-full"
              >
                ← {t("allProjects")}
              </Link>

            </div>
          </aside>
        </div>

      </div>
    </article>
  );
}
