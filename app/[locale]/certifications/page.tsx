// certifications/page.tsx
// -----------------------
// "Certifications & diplomas" page in three sections:
//   1. Completed (green ✓): RNCP diplomas + Linguaskill + Inside LVMH
//   2. Active (cyan ↻): Trailhead Ranger
//   3. In preparation (amber ◎): Salesforce, CompTIA Security+
// Data: content/certifications.ts (static).

import { getTranslations } from "next-intl/server";
import { pick } from "@/lib/i18n/pick";
import { ogLocale, ogAlternateLocales } from "@/lib/i18n/ogLocale";
import { SCHEDULED_EXAMS, examTargetLabel, trailheadProfile } from "@/content/certifications";
import AnimatedCounter from "@/components/AnimatedCounter";
import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import { getSiteUrl } from "@/lib/siteUrl";
import { jsonLdStringify } from "@/lib/security/jsonLdSafe";

// ── Metadata ──────────────────────────────────────────────────────────────────

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "certificationsPage" });
  const siteUrl = getSiteUrl();
  const siteName = process.env.NEXT_PUBLIC_SITE_NAME || "Aïcha Imène DAHOUMANE — Salesforce & IT Ops";
  const title = t("metaTitle");
  const description = t("metaDescription");
  const urlPath = `${siteUrl}/${locale}/certifications`;
  return {
    title,
    description,
    alternates: {
      canonical: urlPath,
      languages: {
        en: `${siteUrl}/en/certifications`,
        fr: `${siteUrl}/fr/certifications`,
        es: `${siteUrl}/es/certifications`,
        "x-default": `${siteUrl}/en/certifications`,
      }
    },
    openGraph: {
      title,
      description,
      url: urlPath,
      type: "website",
      locale: ogLocale(locale),
      alternateLocale: ogAlternateLocales(locale),
      siteName,
      images: [{ url: `${siteUrl}/${locale}/certifications/opengraph-image`, width: 1200, height: 630, alt: title }],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [`${siteUrl}/${locale}/certifications/opengraph-image`],
    },
  };
}

// ── Helpers: status badges ─────────────────────────────────────────────────────

type StatusBadgeProps = {
  status: "completed" | "active" | "upcoming";
  locale: string;
};

async function StatusBadge({ status, locale }: StatusBadgeProps) {
  const t = await getTranslations({ locale, namespace: "certificationsPage" });

  // Colours and labels per status
  const config = {
    completed: {
      label: t("statusEarned"),
      className:
        "bg-success-100 text-success-800 dark:bg-success-900/30 dark:text-success-300 border border-success-200 dark:border-success-800",
    },
    active: {
      label: t("statusActive"),
      className:
        "bg-salesforce-100 text-salesforce-800 dark:bg-salesforce-900/30 dark:text-salesforce-300 border border-salesforce-200 dark:border-salesforce-800",
    },
    upcoming: {
      label: t("statusUpcoming"),
      className:
        "bg-warning-100 text-warning-800 dark:bg-warning-900/30 dark:text-warning-300 border border-warning-200 dark:border-warning-800",
    },
  };

  const { label, className } = config[status];

  return (
    <span className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium ${className}`}>
      {label}
    </span>
  );
}

// Certificates, not diplomas: the link is worded accordingly.
const CERTIFICATE_IDS = new Set(["sf-platform-foundations", "linguaskill-cambridge", "inside-lvmh"]);

// ── Certification icon (logo when available, initials badge otherwise) ──────────

function CertIcon({
  initials, color, logoUrl
}: { initials: string; color: string; logoUrl?: string }) {
  if (logoUrl) {
    return (
      <div
        aria-hidden="true"
        className="flex h-14 w-14 shrink-0 items-center justify-center rounded-xl border border-black/8 dark:border-white/8 bg-white dark:bg-white/5 p-2"
      >
        <Image
          src={logoUrl}
          alt=""
          width={48}
          height={48}
          className="h-10 w-10 object-contain"
          loading="lazy"
        />
      </div>
    );
  }
  return (
    <div
      aria-hidden="true"
      className={`flex h-14 w-14 shrink-0 items-center justify-center rounded-xl text-base font-bold text-white ${color}`}
    >
      {initials}
    </div>
  );
}

// ── Page ───────────────────────────────────────────────────────────────────────

type PageProps = {
  params: Promise<{ locale: string }>;
};

export default async function CertificationsPage({ params }: PageProps) {
  const { locale } = await params;
  const safeLocale = locale === "fr" ? "fr" : locale === "es" ? "es" : "en";
  const t  = await getTranslations({ locale, namespace: "certificationsPage" });
  const tn = await getTranslations({ locale, namespace: "nav" });

  // Static data only (complete, in every locale); Supabase is not used here.

  // ── Static i18n content ───────────────────────────────────────────────────

  const labels = {
    sectionCompleted: t("sectionCompleted"),
    sectionCompletedSub: t("sectionCompletedSub"),
    sectionActive: t("sectionActive"),
    sectionActiveSub: t("sectionActiveSub"),
    sectionUpcoming: t("sectionUpcoming"),
    sectionUpcomingSub: t("sectionUpcomingSub"),
    trailheadBadges: t("trailheadBadges"),
    trailheadPoints: t("trailheadPoints"),
    trailheadTrails: t("trailheadTrails"),
    trailheadProfile: t("trailheadProfile"),
    trailheadHint: t("trailheadHint"),
    activelyPreparing: t("activelyPreparing"),
    backHome: t("backHome"),
    credentialLink: t("credentialLink"),
    diplomaLink: t("diplomaLink"),
    certificateLink: t("certificateLink"),
    breadcrumbHome: t("breadcrumbHome"),
    breadcrumbCerts: tn("certifications"),
    intro: t("intro"),
  };

  // ── Completed certifications: translated labels ───────────────────────────

  const completedCerts = [
    // Most relevant first: Salesforce certification, then the RNCP titles from
    // the highest level down, then languages and industry certificates.
    {
      id: "sf-platform-foundations",
      name: "Salesforce Certified Platform Foundations",
      issuer: "Salesforce",
      earnedDate: pick({ fr: "29 déc. 2026", es: "29 de dic. de 2026", en: "Dec 29, 2026" }, locale),
      level: pick({ fr: "Certification officielle Salesforce", es: "Certificación oficial de Salesforce", en: "Official Salesforce certification" }, locale),
      description: pick({
        fr: "Fondamentaux de la plateforme Salesforce : écosystème, navigation, modèle de données, rapports et tableaux de bord.",
        es: "Fundamentos de la plataforma Salesforce: ecosistema, navegación, modelo de datos, informes y paneles.",
        en: "Salesforce platform fundamentals: ecosystem, navigation, data model, reports and dashboards.",
      }, locale),
      skills: ["Salesforce Ecosystem", "Navigation", "Data Model", "Reports & Dashboards"],
      // Public Trailblazer profile: lists the certification (Dec 2026).
      credentialUrl: trailheadProfile.profileUrl,
      diplomaUrl: "/certifications/sf-platform-foundations-certificate.pdf",
      initials: "PF",
      color: "bg-sky-700",
      logoUrl: "/certifications/sf-platform-foundations-badge.webp",
    },
    {
      id: "dev-concepteur-logiciel-openclassrooms",
      name: pick({
        fr: "Développeur Concepteur Logiciel",
        es: "Développeur Concepteur Logiciel",
        en: "Développeur Concepteur Logiciel",
      }, locale),
      issuer: "OpenClassrooms",
      earnedDate: pick({ fr: "Oct. 2025", es: "Oct. 2025", en: "Oct 2025" }, locale),
      // RNCP35976: the record the diploma cites (France compétences decision
      // published Oct 15, 2021); since replaced by RNCP38038.
      level: pick({ fr: "Titre RNCP niveau 6 (Bac+3/4) · RNCP35976", es: "Título RNCP nivel 6 (equivalente a Bac+3/4) · RNCP35976", en: "RNCP Level 6 (Bac+3/4 equivalent) · RNCP35976" }, locale),
      description: pick({
        fr: "Titre professionnel en conception et développement logiciel avec spécialisation Salesforce : Apex, Flows, modélisation des données, CI/CD (Salesforce CLI, GitHub Actions), LWC, sécurité et permission sets.",
        es: "Título profesional en diseño y desarrollo de software con especialización en Salesforce: Apex, Flows, modelado de datos, CI/CD (Salesforce CLI, GitHub Actions), LWC, seguridad y permission sets.",
        en: "Professional title in software design & development. Salesforce specialization: Apex, Flows, data modeling, CI/CD with Salesforce CLI and GitHub Actions, LWC, security, and permission sets.",
      }, locale),
      skills: ["Apex", "Salesforce Flows", "LWC", "Data Modeling", "CI/CD", "GitHub Actions", "Salesforce CLI", "API Integration", "Security & Permissions", "Automated Testing"],
      credentialUrl: "https://www.francecompetences.fr/recherche/rncp/35976/",
      diplomaUrl: "/certifications/openclassrooms-dcl-diploma.pdf",
      initials: "DCL",
      color: "bg-indigo-700",
      logoUrl: "/certifications/dev-concepteur-badge.webp",
    },
    {
      id: "tssr-greta-valdoise",
      name: pick({
        fr: "Technicienne Supérieure Systèmes & Réseaux",
        es: "Técnica Superior en Sistemas y Redes",
        en: "Higher Technician in Systems & Networks",
      }, locale),
      issuer: "GRETA du Val d'Oise",
      earnedDate: pick({ fr: "27 juin 2023", es: "27 de junio de 2023", en: "June 27, 2023" }, locale),
      trainingPeriod: pick({ fr: "oct. 2022 – juin 2023", es: "oct. 2022 – jun. 2023", en: "Oct 2022 – Jun 2023" }, locale),
      level: pick({ fr: "Titre RNCP niveau 5 (Bac+2)", es: "Título RNCP nivel 5 (equivalente a Bac+2)", en: "RNCP Level 5 (Bac+2)" }, locale),
      description: pick({
        fr: "Administration systèmes & réseaux. Deux stages d'un mois chez MIDRANGE Group : déploiement de 264 postes Dell (dont 200 via Windows Autopilot), Windows Server 2022 (AD DS, DNS, DHCP, GPO, WDS, PXE), Acronis, Datto RMM. pfSense/Squid pratiqués en lab personnel.",
        es: "Administración de sistemas y redes. Dos prácticas de un mes en MIDRANGE Group: despliegue de 264 equipos Dell (200 de ellos vía Windows Autopilot), Windows Server 2022 (AD DS, DNS, DHCP, GPO, WDS, PXE), Acronis, Datto RMM. pfSense/Squid practicados en laboratorio personal.",
        en: "Systems & network administration. Two one-month internships at MIDRANGE Group: deployment of 264 Dell workstations (200 of them via Windows Autopilot), Windows Server 2022 (AD DS, DNS, DHCP, GPO, WDS, PXE), Acronis, Datto RMM. pfSense/Squid practised in personal labs.",
      }, locale),
      skills: ["Windows Server 2022", "Active Directory", "DNS / DHCP / WDS", "GPO", "PXE", "VMware Workstation 17", "pfSense", "Squid Proxy", "Acronis Cyber Protect", "Datto RMM", "Windows Autopilot"],
      credentialUrl: undefined,
      diplomaUrl: "/certifications/tssr-greta-diploma.pdf",
      initials: "TSSR",
      color: "bg-blue-700",
      logoUrl: "/certifications/systems-networks-badge.webp",
    },
    {
      id: "tai-greta-valdoise",
      name: pick({
        fr: "Technicienne d'Assistance Informatique",
        es: "Técnica de Asistencia Informática",
        en: "IT Support Technician",
      }, locale),
      issuer: "GRETA du Val d'Oise — Lycée Louis Jouvet",
      // Award date of the diploma; the training period is shown separately.
      earnedDate: pick({ fr: "4 juillet 2022", es: "4 de julio de 2022", en: "July 4, 2022" }, locale),
      trainingPeriod: pick({ fr: "janv. – juil. 2022", es: "ene. – jul. 2022", en: "Jan – Jul 2022" }, locale),
      level: pick({ fr: "Titre RNCP niveau 4 (Bac)", es: "Título RNCP nivel 4 (equivalente a Bachillerato)", en: "RNCP Level 4 (Bac)" }, locale),
      description: pick({
        fr: "Support et assistance informatique. Formation au Lycée Louis Jouvet (Taverny). Installation Windows 10, virtualisation VirtualBox, configuration réseau TP-Link, profils itinérants Active Directory, diagnostic matériel.",
        es: "Soporte y asistencia informática. Formación en el Lycée Louis Jouvet (Taverny). Instalación de Windows 10, virtualización con VirtualBox, configuración de red TP-Link, perfiles móviles de Active Directory, diagnóstico de hardware.",
        en: "IT support and user assistance. Training at Lycée Louis Jouvet (Taverny). Windows 10 installation, VirtualBox virtualization, TP-Link network configuration, Active Directory roaming profiles, hardware diagnosis.",
      }, locale),
      skills: ["Windows 10", "VirtualBox", "Active Directory", "Roaming Profiles", "WiFi Configuration", "Hardware Diagnosis", "User Support"],
      credentialUrl: undefined,
      diplomaUrl: "/certifications/tai-greta-diploma.pdf",
      initials: "TAI",
      color: "bg-itops-700",
      logoUrl: "/certifications/tai-badge.webp",
    },
    {
      id: "linguaskill-cambridge",
      name: pick({ fr: "Linguaskill Business — C1 écoute / B2 lecture", es: "Linguaskill Business — C1 comprensión oral / B2 lectura", en: "Linguaskill Business — C1 listening / B2 reading" }, locale),
      issuer: "Cambridge Assessment English",
      earnedDate: pick({ fr: "Avr. 2021", es: "Abr. 2021", en: "Apr 2021" }, locale),
      level: pick({ fr: "Score 180+ (C1) écoute · 179 (B2) lecture", es: "Puntuación 180+ (C1) comprensión oral · 179 (B2) comprensión lectora", en: "Score 180+ (C1) listening · 179 (B2) reading" }, locale),
      description: pick({
        fr: "Certification anglais des affaires Cambridge. Score : 180+ (C1) compréhension orale, 179 (B2) compréhension écrite. Délivré via Astrolabe Formation PFD.",
        es: "Certificación de inglés de negocios de Cambridge. Puntuación: 180+ (C1) comprensión oral, 179 (B2) comprensión lectora. Emitida a través de Astrolabe Formation PFD.",
        en: "Cambridge Business English certification. Score: 180+ (C1) listening, 179 (B2) reading. Issued via Astrolabe Formation PFD.",
      }, locale),
      skills: ["Business English", "Listening Comprehension", "Reading Comprehension", "Professional Communication"],
      diplomaUrl: "/certifications/Certification_LINGUASKILL_Page_1.webp",
      initials: "C1",
      color: "bg-rose-700",
      logoUrl: "/certifications/linguaskill-badge.webp",
    },
    {
      id: "inside-lvmh",
      name: "Inside LVMH Certificate",
      issuer: "LVMH",
      earnedDate: pick({ fr: "14 déc. 2026", es: "14 de dic. de 2026", en: "Dec 14, 2026" }, locale),
      level: pick({
        fr: "Spécialisation Creation & Branding, Retail & Client Experience",
        es: "Especialización Creation & Branding, Retail & Client Experience",
        en: "Specialization: Creation & Branding, Retail & Client Experience",
      }, locale),
      description: pick({
        fr: "Programme en ligne du groupe LVMH : l'écosystème LVMH, les fondamentaux de l'industrie du luxe et ses enjeux, avec une spécialisation en création et image de marque, retail et expérience client.",
        es: "Programa en línea del grupo LVMH: el ecosistema LVMH, los fundamentos de la industria del lujo y sus retos, con una especialización en creación e imagen de marca, retail y experiencia de cliente.",
        en: "LVMH's online programme: the LVMH ecosystem, the fundamentals of the luxury industry and its key challenges, with a specialization in creation & branding, retail and client experience.",
      }, locale),
      skills: ["Luxury Industry", "LVMH Ecosystem", "Creation & Branding", "Retail", "Client Experience"],
      diplomaUrl: "/certifications/inside-lvmh-certificate.pdf",
      initials: "LVMH",
      color: "bg-slate-800",
      logoUrl: "/certifications/inside-lvmh-badge.webp",
    },
  ];

  // Upcoming certifications: only the near-term ones are listed (one booked
  // Salesforce exam in January 2027, then the rest of 2027). Certifications postponed with no date
  // are deliberately not shown; a long list of intentions hurts credibility.
  type UpcomingItem = {
    id: string;
    name: string;
    issuer: string;
    target: string;
    description: string;
    initials: string;
    color: string;
    logoUrl?: string;
    track: "salesforce" | "comptia";
    isActive?: boolean;
    /** Planned for later, not yet in preparation: neutral badge. */
    isPlanned?: boolean;
  };

  const upcomingItems: UpcomingItem[] = [
    // ── Booked exams (dates in content/certifications.ts), then 2027 ────────
    // Wording matches the FAQ and the About page: update all three after
    // each result.
    {
      id: "sf-platform-administrator",
      name: "Salesforce Platform Administrator",
      issuer: "Salesforce",
      target: examTargetLabel(SCHEDULED_EXAMS.platformAdministrator, locale),
      description: pick({
        fr: "Administration de la plateforme : configuration, sécurité, automatisations Flows, gestion des utilisateurs et maintenance org.",
        es: "Administración de la plataforma: configuración, seguridad, automatizaciones con Flows, gestión de usuarios y mantenimiento de la org.",
        en: "Platform administration: configuration, security, Flow automations, user management and org maintenance.",
      }, locale),
      initials: "ADM",
      color: "bg-sky-800",
      logoUrl: "/certifications/salesforce.svg",
      track: "salesforce",
    },
    {
      id: "sf-platform-app-builder",
      name: "Salesforce Platform App Builder",
      issuer: "Salesforce",
      target: "2027",
      isPlanned: true,
      description: pick({
        fr: "Conception et déploiement d’applications personnalisées sur la plateforme Salesforce avec les outils low-code.",
        es: "Diseño y despliegue de aplicaciones personalizadas en la plataforma Salesforce con herramientas low-code.",
        en: "Design and deployment of custom applications on the Salesforce platform using low-code tools.",
      }, locale),
      initials: "PAB",
      color: "bg-sky-800",
      logoUrl: "/certifications/salesforce.svg",
      track: "salesforce",
    },
    {
      id: "sf-platform-developer-i",
      name: "Salesforce Platform Developer",
      issuer: "Salesforce",
      target: "2027",
      isPlanned: true,
      description: pick({
        fr: "Développement Salesforce : Apex, SOQL, Lightning Web Components, tests unitaires et bonnes pratiques.",
        es: "Desarrollo Salesforce: Apex, SOQL, Lightning Web Components, pruebas unitarias y buenas prácticas.",
        en: "Salesforce development: Apex, SOQL, Lightning Web Components, unit testing and best practices.",
      }, locale),
      initials: "PDI",
      color: "bg-sky-800",
      logoUrl: "/certifications/salesforce.svg",
      track: "salesforce",
    },
    // ── Cybersecurity: a single certification shown (2027) ──────────────────
    {
      id: "comptia-security-plus",
      name: "CompTIA Security+ (SY0-701)",
      issuer: "CompTIA",
      target: "2027",
      isPlanned: true,
      description: pick({
        fr: "Certification cybersécurité de référence : menaces, architecture de sécurité, gestion des identités et réponse aux incidents.",
        es: "Certificación de ciberseguridad de referencia: amenazas, arquitectura de seguridad, gestión de identidades y respuesta a incidentes.",
        en: "Industry-standard cybersecurity cert: threats, security architecture, identity management and incident response.",
      }, locale),
      initials: "S+",
      color: "bg-red-700",
      logoUrl: "/certifications/comptia-security.svg",
      track: "comptia",
    },
  ];

  const certs2026 = upcomingItems;

  // ── JSON-LD: BreadcrumbList ───────────────────────────────────────────────
  const siteUrl = getSiteUrl();
  const jsonLdBreadcrumb = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: labels.breadcrumbHome, item: `${siteUrl}/${safeLocale}` },
      { "@type": "ListItem", position: 2, name: labels.breadcrumbCerts, item: `${siteUrl}/${safeLocale}/certifications` },
    ],
  };

  return (
    <div className="mx-auto max-w-4xl px-4 py-10">
      {/* Structured data: BreadcrumbList */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: jsonLdStringify(jsonLdBreadcrumb) }}
      />

      {/* ── Breadcrumb ─────────────────────────────────────────────────────── */}
      <nav
        aria-label={t("breadcrumb")}
        className="mb-6 flex items-center gap-2 text-sm text-muted-2"
      >
        <Link href={`/${safeLocale}`} className="tap-target hover:underline soft-ring rounded-sm px-1">
          {labels.breadcrumbHome}
        </Link>
        <span aria-hidden="true">›</span>
        <span className="text-muted">{labels.breadcrumbCerts}</span>
      </nav>

      {/* ── Header ──────────────────────────────────────────────────────────── */}
      <h1 className="text-3xl font-semibold">
        {t("title")}
      </h1>
      <p className="mt-3 text-muted">{labels.intro}</p>

      {/* ══════════════════════════════════════════════════════════════════════ */}
      {/* SECTION 1 — Completed                                                 */}
      {/* ══════════════════════════════════════════════════════════════════════ */}
      <section aria-labelledby="section-completed" className="mt-12">
        <div className="flex items-center gap-3">
          <h2 id="section-completed" className="text-xl font-semibold">
            {labels.sectionCompleted}
          </h2>
          <StatusBadge status="completed" locale={safeLocale} />
        </div>
        <p className="mt-1 text-sm text-muted">{labels.sectionCompletedSub}</p>

        <div className="mt-6 grid gap-5 sm:grid-cols-2">
          {/* Static certifications */}
          {completedCerts.map((cert) => (
            <article
              key={cert.id}
              id={cert.id}
              className="scroll-mt-24 rounded-2xl border border-black/10 dark:border-white/10 bg-white dark:bg-white/3 p-5 transition-shadow hover:shadow-md dark:hover:shadow-none"
            >
              {/* Card header */}
              <div className="flex items-start gap-4">
                <CertIcon initials={cert.initials} color={cert.color} logoUrl={(cert as { logoUrl?: string }).logoUrl} />
                <div className="min-w-0">
                  <h3 className="text-base font-semibold leading-snug text-slate-900 dark:text-white">{cert.name}</h3>
                  <p className="mt-0.5 text-sm text-muted">{cert.issuer}</p>
                  <p className="mt-0.5 text-xs text-muted-2">{cert.level}</p>
                  <p className="mt-0.5 text-xs text-muted-2">
                    {t("earnedLabel")} {cert.earnedDate}
                  </p>
                  {/* Training period, for diplomas earned after a course */}
                  {"trainingPeriod" in cert && cert.trainingPeriod && (
                    <p className="mt-0.5 text-xs text-muted-2">
                      {t("trainingLabel")} {cert.trainingPeriod}
                    </p>
                  )}
                </div>
              </div>

              {/* Description */}
              <p className="mt-4 text-sm text-muted leading-relaxed">{cert.description}</p>

              {/* Skill tags */}
              {cert.skills.length > 0 && (
                <div className="mt-4 flex flex-wrap gap-1.5">
                  {cert.skills.map((skill) => (
                    <span
                      key={skill}
                      className="rounded-full border border-black/10 dark:border-white/10 bg-black/5 dark:bg-white/5 px-2.5 py-0.5 text-xs"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              )}

              {/* Diploma + verification links. py-2 enlarges the tap target
                  (20px → 36px); mt-2 / -mb-2 absorb that padding so the
                  card's spacing is unchanged. */}
              {((cert as any).diplomaUrl || cert.credentialUrl) && (
                <div className="mt-2 -mb-2 flex flex-wrap gap-x-4">
                  {(cert as any).diplomaUrl && (
                    <a
                      href={(cert as any).diplomaUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-block py-2 text-sm underline underline-offset-4 hover:opacity-80"
                    >
                      {CERTIFICATE_IDS.has(cert.id) ? labels.certificateLink : labels.diplomaLink}<span aria-hidden="true"> ↗</span>
                    </a>
                  )}
                  {cert.credentialUrl && (
                    <a
                      href={cert.credentialUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-block py-2 text-sm underline underline-offset-4 hover:opacity-80"
                    >
                      {labels.credentialLink}<span aria-hidden="true"> ↗</span>
                    </a>
                  )}
                </div>
              )}
            </article>
          ))}

        </div>
      </section>

      {/* ══════════════════════════════════════════════════════════════════════ */}
      {/* SECTION 2 — Active: Trailhead Ranger                                  */}
      {/* ══════════════════════════════════════════════════════════════════════ */}
      <section aria-labelledby="section-active" className="mt-14">
        <div className="flex items-center gap-3">
          <h2 id="section-active" className="text-xl font-semibold">
            {labels.sectionActive}
          </h2>
          <StatusBadge status="active" locale={safeLocale} />
        </div>
        <p className="mt-1 text-sm text-muted">{labels.sectionActiveSub}</p>

        <div className="mt-6">
          <article className="rounded-2xl border border-black/10 dark:border-white/10 bg-white dark:bg-white/3 p-6 transition-shadow hover:shadow-md dark:hover:shadow-none">
            <div className="flex flex-col gap-6 sm:flex-row sm:items-start">

              {/* Trailhead icon */}
              <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-xl bg-linear-to-br from-salesforce-500 to-salesforce-deep-600 text-lg font-bold text-white">
                ☁
              </div>

              {/* Text */}
              <div className="flex-1">
                <div className="flex flex-wrap items-center gap-3">
                  <h3 className="text-base font-semibold text-slate-900 dark:text-white">Trailhead Expeditioner</h3>
                </div>
                <p className="mt-0.5 text-sm text-muted">Salesforce Trailhead</p>
                <p className="mt-2 text-sm text-muted leading-relaxed">{labels.trailheadHint}</p>

                {/* Trailhead stats */}
                <div className="mt-5 grid grid-cols-3 gap-4">
                  <div className="rounded-xl border border-black/10 dark:border-white/10 bg-black/5 dark:bg-white/5 px-4 py-3 text-center">
                    <p className="text-xl font-bold text-slate-900 dark:text-white">
                      <AnimatedCounter value={trailheadProfile.badges} />
                    </p>
                    <p className="mt-0.5 text-xs text-muted">{labels.trailheadBadges}</p>
                  </div>
                  <div className="rounded-xl border border-black/10 dark:border-white/10 bg-black/5 dark:bg-white/5 px-4 py-3 text-center">
                    <p className="text-xl font-bold text-slate-900 dark:text-white">
                      <AnimatedCounter value={trailheadProfile.points} />
                    </p>
                    <p className="mt-0.5 text-xs text-muted">{labels.trailheadPoints}</p>
                  </div>
                  <div className="rounded-xl border border-black/10 dark:border-white/10 bg-black/5 dark:bg-white/5 px-4 py-3 text-center">
                    <p className="text-xl font-bold text-slate-900 dark:text-white">
                      <AnimatedCounter value={trailheadProfile.trails} />
                    </p>
                    <p className="mt-0.5 text-xs text-muted">{labels.trailheadTrails}</p>
                  </div>
                </div>

                {/* Progress to Ranger */}
                <div className="mt-5">
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-xs text-muted-2">
                      {t("rangerProgress", { badges: trailheadProfile.badges })}
                    </span>
                    <span className="text-xs font-medium text-salesforce-700 dark:text-salesforce-300">
                      {trailheadProfile.badges}%
                    </span>
                  </div>
                  <div
                    role="progressbar"
                    aria-valuenow={trailheadProfile.badges}
                    aria-valuemin={0}
                    aria-valuemax={100}
                    aria-label={t("rangerProgressLabel")}
                    className="h-1.5 w-full rounded-full bg-black/10 dark:bg-white/10 overflow-hidden"
                  >
                    <div
                      className="h-full rounded-full bg-salesforce-500"
                      style={{ width: `${trailheadProfile.badges}%` }}
                    />
                  </div>
                </div>

                {/* Profile link */}
                <div className="mt-4">
                  <a
                    href={trailheadProfile.profileUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 rounded-full border border-black/10 dark:border-white/10 bg-black/5 dark:bg-white/5 px-4 py-1.5 text-sm hover:bg-black/10 dark:hover:bg-white/10 soft-ring"
                  >
                    {labels.trailheadProfile}<span aria-hidden="true"> ↗</span>
                  </a>
                </div>
              </div>
            </div>
          </article>
        </div>
      </section>

      {/* ══════════════════════════════════════════════════════════════════════ */}
      {/* SECTION 3 — In preparation                                            */}
      {/* ══════════════════════════════════════════════════════════════════════ */}
      <section aria-labelledby="section-upcoming" className="mt-14">
        <div className="flex items-center gap-3">
          <h2 id="section-upcoming" className="text-xl font-semibold">
            {labels.sectionUpcoming}
          </h2>
          <StatusBadge status="upcoming" locale={safeLocale} />
        </div>
        <p className="mt-1 text-sm text-muted">{labels.sectionUpcomingSub}</p>

        {/* ── Upcoming ─────────────────────────────────────────────────────── */}
        <div className="mt-8">
          <div className="flex items-center gap-2 mb-4">
            <span className="text-sm font-semibold text-slate-700 dark:text-slate-300">
              {t("inProgressTitle")}
            </span>
            <span className="text-xs text-muted-2">
              {t("inProgressSub")}
            </span>
          </div>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {certs2026.map((cert) => (
              <article
                key={cert.id}
                id={cert.id}
                className="scroll-mt-24 rounded-2xl border border-black/10 dark:border-white/10 bg-white dark:bg-white/3 p-5 transition-shadow hover:shadow-md dark:hover:shadow-none"
              >
                <div className="flex items-start gap-3">
                  <CertIcon initials={cert.initials} color={cert.color} logoUrl={cert.logoUrl} />
                  <div className="min-w-0">
                    <h3 className="text-sm font-semibold leading-snug text-slate-900 dark:text-white">{cert.name}</h3>
                    <p className="mt-0.5 text-xs text-muted">{cert.issuer}</p>
                  </div>
                </div>
                <p className="mt-4 text-sm text-muted leading-relaxed">{cert.description}</p>
                <div className="mt-4 flex items-center gap-2">
                  {cert.isActive ? (
                    <span className="inline-flex items-center rounded-full bg-salesforce-100 dark:bg-salesforce-900/30 px-2.5 py-0.5 text-xs font-medium text-salesforce-800 dark:text-salesforce-300 border border-salesforce-200 dark:border-salesforce-800">
                      {t("inProgressBadge")}
                    </span>
                  ) : cert.isPlanned ? (
                    <span className="inline-flex items-center rounded-full bg-slate-100 dark:bg-white/5 px-2.5 py-0.5 text-xs font-medium text-slate-700 dark:text-slate-300 border border-black/10 dark:border-white/10">
                      {t("plannedBadge")}
                    </span>
                  ) : (
                    <span className="inline-flex items-center rounded-full bg-warning-100 dark:bg-warning-900/30 px-2.5 py-0.5 text-xs font-medium text-warning-800 dark:text-warning-300">
                      {labels.activelyPreparing}
                    </span>
                  )}
                  <span className="text-xs text-muted-2">— {cert.target}</span>
                </div>
              </article>
            ))}
          </div>
        </div>

      </section>

      {/* ── Back to home ─────────────────────────────────────────────────────── */}
      <div className="mt-14 border-t border-black/10 dark:border-white/10 pt-8">
        <Link
          href={`/${safeLocale}`}
          className="inline-flex items-center gap-2 rounded-full border border-black/10 dark:border-white/10 bg-black/5 dark:bg-white/5 px-5 py-2 text-sm hover:bg-black/10 dark:hover:bg-white/10 soft-ring"
        >
          ← {labels.backHome}
        </Link>
      </div>
    </div>
  );
}
