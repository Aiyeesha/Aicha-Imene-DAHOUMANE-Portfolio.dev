// status/page.tsx
// ----------------
// Public status page. Data comes from the uptime history in Upstash Redis
// (lib/uptime.ts), filled by the daily cron (app/api/cron/ping); no outgoing
// check runs at render time.

import { getTranslations } from "next-intl/server";
import { intlLocale } from "@/lib/i18n/ogLocale";
import { ogLocale, ogAlternateLocales } from "@/lib/i18n/ogLocale";
import Link from "next/link";
import type { Metadata } from "next";
import { UNTESTED_SERVICES, type ServiceStatus } from "@/lib/health";
import { getCheckCounts, getLatencyHistory, getLatestPingReport, getRecentDisruptions } from "@/lib/uptime";
import LatencySparkline from "@/components/LatencySparkline";
import { getSiteUrl } from "@/lib/siteUrl";

// 60-second ISR. Currently no effect: app/layout.tsx reads headers(), which
// makes the route dynamic. Data freshness comes from the Redis cache in
// lib/uptime.ts.
export const revalidate = 60;

// ── Local types ──────────────────────────────────────────────────────────────

type Locale = "en" | "fr" | "es";

// "maintenance" is display-only (never returned by the checks)
type DisplayStatus = ServiceStatus | "maintenance";

// ── Service descriptions (i18n) ──────────────────────────────────────────────

const SERVICE_DESCRIPTIONS: Record<string, Record<Locale, string>> = {
  "Website":              { en: "Next.js frontend — pages, blog, projects",      fr: "Frontend Next.js — pages, blog, projets",              es: "Frontend Next.js — páginas, blog, proyectos" },
  "Contact form":         { en: "Message delivery, rate-limiting, anti-spam",    fr: "Envoi de messages, limitation de débit, anti-spam",    es: "Envío de mensajes, limitación de tasa, anti-spam" },
  "Content integrity":    { en: "Featured projects have complete case-study content", fr: "Les projets mis en avant ont un contenu complet", es: "Los proyectos destacados tienen contenido completo" },
  "Security cluster integrity": { en: "Security projects keep their flag in the content", fr: "Les projets Sécurité gardent leur marqueur dans le contenu", es: "Los proyectos de seguridad conservan su marcador en el contenido" },
  "Cache (Upstash Redis)":{ en: "Response caching and rate-limiting backend",    fr: "Cache des réponses et limitation de débit",             es: "Cache de respuestas y limitación de tasa" },
  "Blog & MDX":           { en: "Salesforce & IT Ops articles — static build",   fr: "Articles Salesforce & IT Ops — build statique",        es: "Artículos de Salesforce & IT Ops — build estático" },
  "PWA / Service Worker": { en: "Offline mode and static asset caching",         fr: "Mode hors-ligne et cache des fichiers statiques",       es: "Modo sin conexión y cache de archivos estáticos" },
};

// Display names: keys stay the technical ids returned by lib/health.ts (and
// /api/health); only this page translates them.
const SERVICE_NAMES: Record<string, Record<Locale, string>> = {
  "Website":              { en: "Website",              fr: "Site web",                       es: "Sitio web" },
  "Contact form":         { en: "Contact form",         fr: "Formulaire de contact",          es: "Formulario de contacto" },
  "Content integrity":    { en: "Content integrity",    fr: "Intégrité du contenu",           es: "Integridad del contenido" },
  "Security cluster integrity": { en: "Security project labelling", fr: "Classement des projets sécurité", es: "Clasificación de los proyectos de seguridad" },
  "Cache (Upstash Redis)":{ en: "Cache (Upstash Redis)", fr: "Cache (Upstash Redis)",         es: "Caché (Upstash Redis)" },
  "Blog & MDX":           { en: "Blog & MDX",           fr: "Blog et MDX",                    es: "Blog y MDX" },
  "PWA / Service Worker": { en: "PWA / Service Worker", fr: "PWA / Service Worker",           es: "PWA / Service Worker" },
};

// ── Visual config per status ──────────────────────────────────────────────────

const STATUS_CONFIG: Record<
  DisplayStatus,
  { label: Record<Locale, string>; dot: string; badge: string; banner: string }
> = {
  operational: {
    label:  { en: "Operational", fr: "Opérationnel", es: "Operativo" },
    dot:    "bg-success-500",
    badge:  "bg-success-500/10 text-success-700 dark:text-success-300",
    banner: "border-success-500/20 bg-success-500/5",
  },
  degraded: {
    label:  { en: "Degraded", fr: "Dégradé", es: "Degradado" },
    dot:    "bg-warning-400",
    badge:  "bg-warning-500/10 text-warning-700 dark:text-warning-300",
    banner: "border-warning-400/20 bg-warning-400/5",
  },
  outage: {
    label:  { en: "Outage", fr: "Panne", es: "Interrupción" },
    dot:    "bg-danger-500",
    badge:  "bg-danger-500/10 text-danger-700 dark:text-danger-300",
    banner: "border-danger-500/20 bg-danger-500/5",
  },
  maintenance: {
    label:  { en: "Maintenance", fr: "Maintenance", es: "Mantenimiento" },
    dot:    "bg-info-400",
    badge:  "bg-info-500/10 text-info-700 dark:text-info-300",
    banner: "border-info-400/20 bg-info-400/5",
  },
};

// ── Metadata ──────────────────────────────────────────────────────────────────

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "statusPage" });
  const siteUrl = getSiteUrl();
  const siteName = process.env.NEXT_PUBLIC_SITE_NAME || "Aïcha Imène DAHOUMANE — Salesforce & IT Ops";
  const urlPath = `${siteUrl}/${locale}/status`;
  const title = t("metaTitle");
  // Daily check (cron at 08:00 UTC, vercel.json), not real time.
  const description = t("metaDescription");
  return {
    title,
    description,
    alternates: {
      canonical: urlPath,
      languages: {
        en: `${siteUrl}/en/status`,
        fr: `${siteUrl}/fr/status`,
        es: `${siteUrl}/es/status`,
        "x-default": `${siteUrl}/en/status`,
      },
    },
    openGraph: {
      title,
      description,
      url: urlPath,
      type: "website",
      locale: ogLocale(locale),
      alternateLocale: ogAlternateLocales(locale),
      siteName,
      images: [{ url: `${siteUrl}/opengraph-image`, width: 1200, height: 630, alt: title }],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [`${siteUrl}/twitter-image`],
    },
    robots: { index: false }, // technical page, no SEO value
  };
}

// ── Page ──────────────────────────────────────────────────────────────────────

export default async function StatusPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const safeLocale: Locale = locale === "fr" ? "fr" : locale === "es" ? "es" : "en";
  const t = await getTranslations({ locale: safeLocale, namespace: "statusPage" });

  // Latest report stored by the cron, checks passed and latency history, all
  // from the Redis uptime history; no live outgoing calls.
  const [report, checkCounts, latencyHistory, disruptions] = await Promise.all([
    getLatestPingReport(),
    getCheckCounts(),
    getLatencyHistory(),
    getRecentDisruptions(),
  ]);

  // No check recorded yet (first deployment, Redis unreachable): the status
  // is unknown, never assumed "operational".
  const global   = report?.overall ?? "operational";
  const cfg      = report
    ? STATUS_CONFIG[global]
    : { dot: "bg-slate-400", banner: "border-black/10 bg-black/2 dark:border-white/10 dark:bg-white/2" };
  const checkedAt = report
    // Explicit Europe/Paris time zone with its name: the page is rendered on
    // the server (UTC). dateStyle/timeStyle cannot be combined with
    // timeZoneName (Intl TypeError), hence the detailed fields.
    ? new Date(report.checkedAt).toLocaleString(intlLocale(safeLocale), {
        day: "numeric",
        month: "short",
        year: "numeric",
        hour: "2-digit",
        minute: "2-digit",
        timeZone: "Europe/Paris",
        timeZoneName: "short",
      })
    : "—";

  // Staleness guard: warn when data is older than 48h
  const STALE_THRESHOLD_HOURS = 48;
  // eslint-disable-next-line react-hooks/purity -- async server component, not a React hook
  const nowMs = Date.now();
  const ageHours = report
    ? (nowMs - new Date(report.checkedAt).getTime()) / (1000 * 3600)
    : null;
  const isStale = ageHours !== null && ageHours > STALE_THRESHOLD_HOURS;

  const labels = {
    headline:      t("headline"),
    breadcrumb:    t("breadcrumb"),
    home:          t("home"),
    ariaLabel:     t("ariaLabel"),
    allOk:         t("allOk"),
    degraded:      t("degraded"),
    outage:        t("outage"),
    maintenance:   t("maintenance"),
    checkNote:     t("checkNote"),
    servicesTitle: t("servicesTitle"),
    untestedTitle: t("untestedTitle"),
    untestedNote:  t("untestedNote"),
    lastChecked:   t("lastChecked"),
    latency:       t("latency"),
    sparklineLabel: t("sparklineLabel"),
    backHome:      t("backHome"),
    unknown:       t("unknown"),
    noIncidents:   t("noIncidents"),
    noHistory:     t("noHistory"),
    incidentTitle: t("incidentTitle"),
    apiLink:       t("apiLink"),
    staleWarning:  t("staleWarning", { hours: Math.floor(ageHours ?? 0) }),
  };

  // Only the services with a real check get a status and a score.
  const testedServices = (report?.services ?? []).filter((s) => !UNTESTED_SERVICES.includes(s.name));

  const globalMessage =
    !report                  ? labels.unknown  :
    global === "operational" ? labels.allOk    :
    global === "degraded"    ? labels.degraded :
    global === "outage"      ? labels.outage   :
                               labels.maintenance;

  return (
    <div className="mx-auto max-w-3xl px-4 py-10">

      {/* ── Breadcrumb ────────────────────────────────────────────────────── */}
      <nav aria-label={labels.ariaLabel} className="mb-6 flex items-center gap-2 text-sm text-muted-2">
        <Link href={`/${safeLocale}`} className="tap-target hover:underline soft-ring rounded-sm px-1">
          {labels.home}
        </Link>
        <span aria-hidden="true">›</span>
        <span className="text-muted">{labels.breadcrumb}</span>
      </nav>

      {/* ── Page title, the only h1 ──────────────────────────────────────── */}
      <h1 className="mb-6 text-3xl font-bold tracking-tight">{labels.headline}</h1>

      {/* ── Staleness warning (data > 48h) ──────────────────────────────── */}
      {isStale && (
        <div
          role="alert"
          className="mb-6 flex items-start gap-3 rounded-xl border border-warning-400/30 bg-warning-400/8 px-4 py-3 text-sm text-warning-700 dark:text-warning-300"
        >
          <span aria-hidden="true" className="mt-0.5 flex-none text-base">⚠</span>
          <span>{labels.staleWarning}</span>
        </div>
      )}

      {/* ── Global status banner ──────────────────────────────────────────── */}
      <div className={`mb-10 flex items-center gap-4 rounded-2xl border p-6 ${cfg.banner}`}>
        <span className="relative flex h-4 w-4 flex-none" aria-hidden="true">
          <span className={`absolute inline-flex h-full w-full animate-ping rounded-full opacity-60 motion-reduce:animate-none ${cfg.dot}`} />
          <span className={`relative inline-flex h-4 w-4 rounded-full ${cfg.dot}`} />
        </span>
        <div>
          <p className="text-base font-semibold">{globalMessage}</p>
          <p className="mt-0.5 text-xs text-muted-2">
            {labels.lastChecked} : {checkedAt}
          </p>
          {/* One check a day: say so next to the result. */}
          <p className="mt-2 text-xs text-muted">{labels.checkNote}</p>
        </div>
      </div>

      {/* ── Services ──────────────────────────────────────────────────────── */}
      <section aria-labelledby="services-heading">
        <h2 id="services-heading" className="mb-4 text-xl font-semibold">
          {labels.servicesTitle}
        </h2>

        {/* Without any recorded check, no empty box. */}
        {testedServices.length > 0 && (
        <div className="divide-y divide-black/5 dark:divide-white/5 rounded-2xl border border-black/10 dark:border-white/10 overflow-hidden">
          {testedServices.map((service) => {
            const s = STATUS_CONFIG[service.status];
            const desc = SERVICE_DESCRIPTIONS[service.name]?.[safeLocale] ?? "";
            return (
              <div
                key={service.name}
                // Below sm the name and description get their own line (they
                // were cut to "Formul…" at 375px); one row from sm upwards.
                className="flex flex-col items-start gap-2 bg-white dark:bg-white/2 px-4 py-4 sm:flex-row sm:items-center sm:justify-between sm:gap-4 sm:px-6"
              >
                <div className="min-w-0">
                  <p className="text-sm font-medium sm:truncate">{SERVICE_NAMES[service.name]?.[safeLocale] ?? service.name}</p>
                  <p className="text-xs text-muted-2">{desc}</p>
                </div>

                <div className="flex items-center gap-2 shrink-0 sm:gap-3">
                  {/* 7-day latency sparkline, hidden below sm */}
                  {(latencyHistory[service.name]?.length ?? 0) >= 2 && (
                    <span title={labels.sparklineLabel} className="hidden sm:inline">
                      <LatencySparkline data={latencyHistory[service.name]} />
                    </span>
                  )}
                  {/* Current latency (only when measured) */}
                  {service.latencyMs !== null && service.latencyMs > 0 && (
                    <span className="whitespace-nowrap text-xs text-muted-2 tabular-nums">
                      {service.latencyMs} ms
                    </span>
                  )}
                  {/* Daily checks passed over the last 30 days */}
                  {checkCounts[service.name] && (
                    <span className="text-xs text-muted-2 tabular-nums">
                      {t("checksPassed", checkCounts[service.name])}
                    </span>
                  )}
                  <span className={`rounded-full px-2.5 py-1 text-xs font-medium ${s.badge}`}>
                    {s.label[safeLocale]}
                  </span>
                </div>
              </div>
            );
          })}
        </div>
        )}

        {/* Services without a check of their own: no status, no score. */}
        <div className="mt-4 rounded-2xl border border-dashed border-black/10 dark:border-white/10 px-4 py-4 sm:px-6">
          <h3 className="text-sm font-medium">{labels.untestedTitle}</h3>
          <p className="mt-1 text-xs text-muted">{labels.untestedNote}</p>
          <ul className="mt-2 list-disc pl-5 text-xs text-muted">
            {UNTESTED_SERVICES.map((name) => (
              <li key={name}>{SERVICE_NAMES[name]?.[safeLocale] ?? name}</li>
            ))}
          </ul>
        </div>
      </section>

      {/* ── Incident history ──────────────────────────────────────────────── */}
      <section aria-labelledby="incidents-heading" className="mt-10">
        <h2 id="incidents-heading" className="mb-4 text-xl font-semibold">
          {labels.incidentTitle}
        </h2>
        {/* Built from the daily checks (lib/uptime.ts computeDisruptions),
            never written by hand. */}
        {disruptions.length === 0 ? (
          <div className="rounded-2xl border border-black/10 dark:border-white/10 bg-white dark:bg-white/2 px-6 py-8 text-center">
            <p className="text-sm text-muted-2">{report ? labels.noIncidents : labels.noHistory}</p>
          </div>
        ) : (
          <ul className="divide-y divide-black/5 dark:divide-white/5 rounded-2xl border border-black/10 dark:border-white/10 overflow-hidden">
            {disruptions.map((d) => (
              <li key={d.checkedAt} className="bg-white dark:bg-white/2 px-4 py-3 sm:px-6">
                <p className="text-xs text-muted-2">
                  {new Date(d.checkedAt).toLocaleString(intlLocale(safeLocale), {
                    day: "numeric", month: "short", year: "numeric", hour: "2-digit", minute: "2-digit",
                    timeZone: "Europe/Paris", timeZoneName: "short",
                  })}
                </p>
                <ul className="mt-1 flex flex-wrap gap-2">
                  {d.services.map((svc) => (
                    <li key={svc.name} className={`rounded-full px-2.5 py-1 text-xs font-medium ${STATUS_CONFIG[svc.status].badge}`}>
                      {SERVICE_NAMES[svc.name]?.[safeLocale] ?? svc.name} · {STATUS_CONFIG[svc.status].label[safeLocale]}
                    </li>
                  ))}
                </ul>
              </li>
            ))}
          </ul>
        )}
      </section>

      {/* ── JSON endpoint link ────────────────────────────────────────────── */}
      <div className="mt-6 text-center">
        <a
          href="/api/health"
          target="_blank"
          rel="noreferrer"
          className="tap-target text-xs text-muted-2 hover:underline soft-ring rounded-sm"
        >
          {labels.apiLink}
        </a>
      </div>

      {/* ── Back to home ──────────────────────────────────────────────────── */}
      <div className="mt-10 border-t border-black/10 dark:border-white/10 pt-8">
        <Link
          href={`/${safeLocale}`}
          className="inline-flex items-center gap-2 rounded-full border border-black/10 dark:border-white/10 px-5 py-2.5 text-sm text-muted-2 hover:bg-black/5 dark:hover:bg-white/5 soft-ring transition-colors"
        >
          {labels.backHome}
        </Link>
      </div>
    </div>
  );
}
