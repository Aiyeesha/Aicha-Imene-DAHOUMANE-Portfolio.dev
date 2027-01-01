// page.tsx — home page (one-page landing)
// ---------------------------------------
// Each section is an independent component.

import { ogLocale, ogAlternateLocales } from "@/lib/i18n/ogLocale";
import { rssAlternates } from "@/lib/seo";
import dynamic from "next/dynamic";
import TrackAwareHero from "./track-aware-hero";
import Reveal from "@/components/Reveal";
import ExperienceTimeline from "@/components/ExperienceTimeline";
import SkeletonCard from "@/components/SkeletonCard";
// Above the fold: loaded immediately
import TrackAwareSkills from "@/components/TrackAwareSkills";
import RecruiterPaths from "@/components/RecruiterPaths";
import CertificationsHighlight from "@/components/CertificationsHighlight";
// Below the fold: lazy-loaded to reduce initial JS.
//
const TrustedBy          = dynamic(() => import("@/components/TrustedBy"));
const GlobalMetrics      = dynamic(() => import("@/components/GlobalMetrics"));
const FeaturedProjects   = dynamic(() => import("@/components/FeaturedProjects"), {
  loading: () => <div className="mt-5 grid gap-4 md:grid-cols-2"><SkeletonCard /><SkeletonCard /></div>,
});
const LatestPosts        = dynamic(() => import("@/components/LatestPosts"), {
  loading: () => <div className="mt-8 grid gap-4 md:grid-cols-2"><SkeletonCard lines={2} /><SkeletonCard lines={2} /></div>,
});
const ContactForm        = dynamic(() => import("@/components/ContactForm"));
const Testimonials       = dynamic(() => import("@/components/Testimonials"));
import { getExperienceItems } from "@/content/experience";
import { showTestimonials, testimonials } from "@/content/testimonials";
import { getTranslations } from "next-intl/server";
import type { Metadata } from "next";
import { cookies } from "next/headers";
import { getSiteUrl } from "@/lib/siteUrl";
import Link from "next/link";
import { getPublishedProjectsWithAssetsCached } from "@/lib/data/projects.cached";
import { toFeaturedProjectCards } from "@/lib/data/featuredProjects";

type Props = { params: Promise<{ locale: "en" | "fr" | "es" }> };

// ── Home metadata ───────────────────────────────────────────────────────────
// Defined on the page, not the layout, so the 404 page and pages without
// their own metadata do not inherit this canonical and description.
export async function generateMetadata({
  params
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale: rawLocale } = await params;
  const locale = rawLocale === "fr" ? "fr" : rawLocale === "es" ? "es" : "en";
  const t = await getTranslations({ locale: locale });

  // Read the track cookie so a link shared by a returning IT Ops visitor gets
  // an IT Ops title and description in its preview. First-time visitors (no
  // cookie) get the generic title.
  const trackCookie = (await cookies()).get("track")?.value;
  const isItops = trackCookie === "itops";

  const title = t(isItops ? "metadata.titleItops" : "metadata.title");
  const description = t(isItops ? "metadata.descriptionItops" : "metadata.description");

  const siteUrl = getSiteUrl();

  const canonical = `${siteUrl}/${locale}`;

  return {
    title,
    description,
    alternates: {
      canonical,
      languages: {
        en: `${siteUrl}/en`,
        fr: `${siteUrl}/fr`,
        es: `${siteUrl}/es`,
        "x-default": `${siteUrl}/en`,
      },
      ...rssAlternates(locale),
    },
    openGraph: {
      type: "website",
      url: canonical,
      locale: ogLocale(locale),
      alternateLocale: ogAlternateLocales(locale),
      title,
      description,
      siteName: "Aïcha Imène DAHOUMANE — Salesforce & IT Ops",
      images: [
        {
          // Absolute URL: some OG crawlers (LinkedIn, Slack, WhatsApp) ignore
          // metadataBase and fail on relative URLs.
          // Localised image (app/[locale]/opengraph-image.tsx)
          url: `${siteUrl}/${locale}/opengraph-image`,
          width: 1200,
          height: 630,
          alt: title
        }
      ]
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [`${siteUrl}/${locale}/opengraph-image`]
    }
  };
}


// Hourly ISR. Currently no effect on the Vercel CDN: app/layout.tsx reads
// headers(), which makes the route dynamic (Cache-Control: no-store). Kept for
// when HTML caching moves to a reverse proxy.
export const revalidate = 3600;

export default async function Home({ params }: Props) {
  const { locale } = await params;
  const t = await getTranslations({ locale });
  const experienceItems = getExperienceItems(locale);
  const featuredProjects = toFeaturedProjectCards(await getPublishedProjectsWithAssetsCached(locale));


  return (
    <>
      {/* Hash scrolling (#anchor) is handled once, by Navbar (lib/anchorScroll.ts). */}

      {/* HERO: photo, title, badges, two CTAs. TrackAwareHero is a client
          component (the track comes from a cookie read on the client), so
          BAILOUT_TO_CLIENT_SIDE_RENDERING in the streamed HTML is expected.
          min-h prevents a height collapse during the entrance animation. */}
      <section id="hero" className="py-8 md:py-10 min-h-[320px] sm:min-h-[400px]">
        <div className="pt-4 md:pt-6">
          <TrackAwareHero />
        </div>

        {/* Subtle separator */}
        <div className="mt-12">
          <div className="h-px w-full bg-black/10 dark:bg-white/10" />
        </div>
      </section>

      {/* EXPERIENCE: right below the hero, so a recruiter sees the current job
          history before the projects. On phones each role shows its first
          lines, the rest opens with a native <details> (no JavaScript). */}
      <section id="experience" className="py-14">
        <Reveal>
          <h2 className="text-3xl font-semibold">{t("sections.experience_title")}</h2>
        </Reveal>
        {/* Always expanded from the sm breakpoint up. */}
        <div className="mt-8">
          <Reveal delayMs={110}>
            <ExperienceTimeline items={experienceItems} moreLabel={t("sections.experience_more")} />
          </Reveal>
        </div>

        {/* Compact certifications block (details on /certifications) */}
        <Reveal delayMs={150}>
          <CertificationsHighlight locale={locale} />
        </Reveal>
      </section>

      {/* WHAT ROLE ARE YOU HIRING FOR? Recruiter entry point: hybrid profile
          or Salesforce / IT Ops track, with the matching CV.
          Before the projects, which follow the chosen track. */}
      <RecruiterPaths />

      {/* PROJECTS: evidence, after the experience. Three cards on phones, four
          from the sm breakpoint up. section-stripe (alternate background). */}
      <section id="projects" className="section-stripe py-14">
        <div>
          <Reveal>
            <h2 className="text-xl font-semibold">{t("projects.featured")}</h2>
          </Reveal>
          <div className="mt-5">
            <FeaturedProjects projects={featuredProjects} />
          </div>
          <div className="mt-6 flex justify-end">
            <Link
              href={`/${locale}/projects`}
              className="inline-flex items-center gap-2 rounded-full border border-black/10 dark:border-white/10 bg-black/5 dark:bg-white/5 px-5 py-2 text-sm hover:bg-black/10 dark:hover:bg-white/10 soft-ring"
              aria-label={t("common.viewAllProjects")}
            >
              {t("common.viewAllProjects")} →
            </Link>
          </div>
        </div>
      </section>

      {/* SALESFORCE ⇄ INFRA BRIDGE: the most direct evidence of the hybrid
          profile, placed early: Legarant-AXG, then the CI/CD pipeline (both
          isBridge in content/projects.ts). Cyan→violet gradient as in
          .badge-bridge. One more piece of evidence is withdrawn until its
          project is finished; see lib/retiredTerms.ts. */}
      <section id="bridge" className="py-14">
        <Reveal>
          <div
            className="rounded-2xl border-transparent bg-linear-to-r from-salesforce-500/10 to-itops-500/10 dark:from-salesforce-400/10 dark:to-itops-400/10 p-6 md:p-8"
            style={{ borderImage: "linear-gradient(to right, rgb(34 211 238 / 0.4), rgb(167 139 250 / 0.4)) 1", borderWidth: "1px", borderStyle: "solid" }}
          >
            <h2 className="text-2xl font-semibold">{t("sections.bridge_title")}</h2>
            {/* Three bullets, readable in a few seconds. */}
            <ul className="mt-4 list-disc space-y-2 pl-5 text-muted leading-[1.8] marker:text-salesforce-500 dark:marker:text-salesforce-400">
              {(t.raw("sections.bridge_points") as string[]).map((point) => (
                <li key={point}>{point}</li>
              ))}
            </ul>
            <div className="mt-5 flex flex-wrap gap-3">
              <Link
                href={`/${locale}/projects/legarant-axg-salesforce-deployment`}
                className="inline-flex items-center gap-2 rounded-full border border-black/10 dark:border-white/10 bg-black/5 dark:bg-white/5 px-5 py-2 text-sm hover:bg-black/10 dark:hover:bg-white/10 soft-ring"
              >
                {t("sections.bridge_cta")}
                <span aria-hidden="true"> →</span>
              </Link>
              <Link
                href={`/${locale}/projects/cicd-pipeline-setup`}
                className="inline-flex items-center gap-2 rounded-full border border-black/10 dark:border-white/10 bg-black/5 dark:bg-white/5 px-5 py-2 text-sm hover:bg-black/10 dark:hover:bg-white/10 soft-ring"
              >
                {t("sections.bridge_cta_cicd")}
                <span aria-hidden="true"> →</span>
              </Link>
            </div>
          </div>
        </Reveal>
      </section>

      {/* SKILLS — section-stripe */}
      <section id="skills" className="section-stripe py-14">
        <Reveal>
          <h2 className="text-3xl font-semibold">{t("sections.skills_title")}</h2>
        </Reveal>
        <Reveal delayMs={70}>
          <p className="mt-3 text-muted">{t("sections.skills_subtitle")}</p>
        </Reveal>

        <TrackAwareSkills locale={locale} />
      </section>

      {/* TESTIMONIALS / COMPANY LOGOS — default background.
          showTestimonials (env flag + at least one real entry) shows real
          testimonials; otherwise the "They trusted me" logo strip. */}
      <section id={showTestimonials ? "testimonials" : "trusted-by"} className="py-14">
        {showTestimonials ? (
          <>
            <Reveal>
              <h2 className="text-3xl font-semibold">{t("sections.testimonials_title")}</h2>
            </Reveal>
            <Reveal delayMs={70}>
              <p className="mt-3 text-muted">{t("sections.testimonials_subtitle")}</p>
            </Reveal>
            <div className="mt-8">
              <Testimonials items={testimonials} />
            </div>
          </>
        ) : (
          <>
            <TrustedBy />
            {/* Animated key metrics */}
            <GlobalMetrics />
          </>
        )}
      </section>

      {/* BLOG — section-stripe */}
      <section id="blog" className="section-stripe py-14">
        <Reveal>
          <h2 className="text-3xl font-semibold">{t("sections.blog_title")}</h2>
        </Reveal>
        <Reveal delayMs={70}>
          <p className="mt-3 text-muted">{t("sections.blog_subtitle")}</p>
        </Reveal>
        <div className="mt-4 sm:mt-8">
          {/* No track: the latest posts across tracks (a per-track choice
              would block SSR). */}
          <LatestPosts locale={locale} />
        </div>
      </section>

      {/* CONTACT — default background */}
      <section id="contact" className="py-14">
        <Reveal>
          <h2 className="text-3xl font-semibold">{t("sections.contact_title")}</h2>
        </Reveal>
        <Reveal delayMs={70}>
          <p className="mt-3 text-muted">{t("sections.contact_subtitle")}</p>
        </Reveal>
        <div className="mt-6">
          <Reveal delayMs={110}>
            <ContactForm />
          </Reveal>
        </div>
        {/* Testimonial invitation links are generated with
            POST /api/admin/testimonial-invite (signed, time-limited). */}
      </section>
    </>
  );
}
