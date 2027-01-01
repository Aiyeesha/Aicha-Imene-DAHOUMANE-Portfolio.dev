"use client";

import { pick } from "@/lib/i18n/pick";
import Link from "next/link";
import { useTranslations } from "next-intl";
import { useTrack } from "@/app/[locale]/providers";
import BookingLink from "@/components/BookingLink";
import TrackAwareServices from "@/components/TrackAwareServicesLoader";
import { availabilityLabels } from "@/lib/availability";

type AvailabilityStatus = "open" | "limited" | "unavailable";

const AVAILABILITY: { status: AvailabilityStatus } = {
  status: "open",
};

export default function WorkWithMeContent({ locale, availableNow, contractEnded }: { locale: string; availableNow: boolean; contractEnded: boolean }) {
  // Phase computed by the server (page.tsx) so server and client render the
  // same wording, even at the switch date.
  const START = availabilityLabels(locale, availableNow);
  const { track } = useTrack();
  const lang: "fr" | "es" | "en" = locale === "fr" ? "fr" : locale === "es" ? "es" : "en";
  const startFrom = START.from;
  const isSf = track === "salesforce";
  // FAQ from the `faq` namespace of messages/*.json, also used by the FAQPage
  // JSON-LD in page.tsx.
  const tFaq = useTranslations("faq");
  const tw = useTranslations("workWithMePage");
  const tSections = useTranslations("sections");
  const faqItems = tFaq.raw("items") as { q: string; a: string }[];

  // ── Track accent colours ──────────────────────────────────────────────────
  const accent = isSf
    ? {
        kicker:     "text-salesforce-700 dark:text-salesforce-400", // cyan-600 on white is 3.68:1
        domainBadge:"bg-salesforce-500/10 border-salesforce-200 dark:border-salesforce-800 text-salesforce-700 dark:text-salesforce-300",
        stepNum:    "bg-salesforce-500/10 text-salesforce-700 dark:text-salesforce-300",
        stepBadge:  "bg-salesforce-500/10 text-salesforce-700 dark:text-salesforce-300",
        ctaSection: "border-salesforce-200 dark:border-salesforce-800 bg-salesforce-500/5 dark:bg-salesforce-500/10",
        // cyan-700: white text on cyan-600 is only 3.68:1 (AA needs 4.5:1)
        ctaBtn:     "bg-salesforce-700 hover:bg-salesforce-800 text-white",
      }
    : {
        kicker:     "text-itops-600 dark:text-itops-400",
        domainBadge:"bg-itops-500/10 border-itops-200 dark:border-itops-800 text-itops-700 dark:text-itops-300",
        stepNum:    "bg-itops-500/10 text-itops-700 dark:text-itops-300",
        stepBadge:  "bg-itops-500/10 text-itops-700 dark:text-itops-300",
        ctaSection: "border-itops-200 dark:border-itops-800 bg-itops-500/5 dark:bg-itops-500/10",
        ctaBtn:     "bg-itops-600 hover:bg-itops-700 text-white",
      };

  // ── "Hire me" content (permanent role, as on the CVs).
  // The /work-with-me URL is kept for existing links.
  const labels = {
    kicker:         tw("kicker"),
    h1:             tw("h1"),
    // Past tense once the contract has ended (December 2026); the start date
    // (startFrom) follows the availability separately.
    subtitle:       contractEnded
      ? pick({
          fr: `Après trois ans de développement Salesforce chez LD Digitales (alternance puis CDI, d'octobre 2023 à décembre 2026), je recherche mon prochain poste, disponible ${startFrom} : un rôle où Salesforce et l'infrastructure se croisent. Voici l'essentiel pour un recruteur, en une page.`,
          es: `Tras tres años de desarrollo Salesforce en LD Digitales (formación dual y después contrato indefinido, de octubre de 2023 a diciembre de 2026), busco mi próximo puesto, disponible ${startFrom}: un rol donde Salesforce e infraestructura se cruzan. Aquí tienes lo esencial para un reclutador, en una página.`,
          en: `After three years of Salesforce development at LD Digitales (work-study, then full-time, October 2023 to December 2026), I'm looking for my next role, available ${startFrom}: one where Salesforce and infrastructure meet. Here is everything a recruiter needs, on one page.`,
        }, locale)
      : pick({
          fr: `Développeuse Salesforce en CDI chez LD Digitales, en préavis jusqu'en décembre 2026, je recherche mon prochain poste, disponible ${startFrom} : un rôle où Salesforce et l'infrastructure se croisent. Voici l'essentiel pour un recruteur, en une page.`,
          es: `Desarrolladora Salesforce con contrato indefinido en LD Digitales, en preaviso hasta diciembre de 2026, busco mi próximo puesto, disponible ${startFrom}: un rol donde Salesforce e infraestructura se cruzan. Aquí tienes lo esencial para un reclutador, en una página.`,
          en: `A full-time Salesforce Developer at LD Digitales, working my notice until December 2026, I'm looking for my next role, available ${startFrom}: one where Salesforce and infrastructure meet. Here is everything a recruiter needs, on one page.`,
        }, locale),

    availTitle:     tw("availTitle"),
    availOpen:      tw("availOpen"),
    availLimited:   tw("availLimited"),
    availNo:        tw("availNo"),
    availSince:     START.summary,
    availContracts: tw("availContracts"),
    availMode:      tw("availMode"),

    lookingTitle:   tw("lookingTitle"),
    domainsLabel:   tw("domainsLabel"),
    // Areas on an equal footing. DevOps is the orientation of the systems &
    // network role, not a separate engineer title; cybersecurity stays at
    // beginner level.
    domains:        pick({
      fr: ["Administratrice, développeuse ou consultante Salesforce", "Administratrice systèmes & réseaux orientée DevOps", "Cybersécurité (niveau débutant)"],
      es: ["Administradora, desarrolladora o consultora Salesforce", "Administradora de sistemas y redes orientada a DevOps", "Ciberseguridad (nivel principiante)"],
      en: ["Salesforce Administrator, Developer or Consultant", "DevOps-oriented Systems & Network Administrator", "Cybersecurity (beginner level)"],
    }, locale),
    domainsOpen:    tw("domainsOpen"),
    durationLabel:  tw("durationLabel"),
    durations:      pick({
      fr: ["CDI"],
      es: ["Indefinido"],
      en: ["Permanent"],
    }, locale),
    modeLabel:      tw("modeLabel"),
    modes:          pick({
      fr: ["De préférence hybride ou sur site · Télétravail complet possible", "Paris / Île-de-France", "Mobilité et relocalisation (France et international)", "Tous secteurs · études de cas en luxe et assurance (projets de formation) · certificat Inside LVMH"],
      es: ["Preferiblemente híbrido o presencial · 100 % en remoto posible", "París / Île-de-France", "Movilidad y reubicación (Francia e internacional)", "Todos los sectores · estudios de caso en lujo y seguros (proyectos de formación) · certificado Inside LVMH"],
      en: ["Preferably hybrid or on-site · Fully remote possible", "Paris / Île-de-France", "Mobility and relocation (France and abroad)", "Any industry · case studies in luxury and insurance (training projects) · Inside LVMH Certificate"],
    }, locale),

    processTitle:   tw("processTitle"),
    steps: pick({
      fr: [
          { n: "01", title: "Premier contact",      desc: "Par email, LinkedIn ou le formulaire recruteur. Je réponds sous 48 h, avec mon CV adapté au poste.",                        badge: "48 h" },
          { n: "02", title: "Entretiens",           desc: "Échange RH, entretien technique (Apex, SOQL, Flow, ou mise en situation systèmes et réseaux), rencontre de l'équipe.",       badge: "Dès maintenant" },
          { n: "03", title: "Prise de poste",       desc: `Disponible ${START.from}. Diplômes consultables sur la page Certifications.`,                                            badge: START.badge },
        ],
      es: [
          { n: "01", title: "Primer contacto",      desc: "Por email, LinkedIn o el formulario para reclutadores. Respondo en 48 h, con mi CV adaptado al puesto.",                     badge: "48 h" },
          { n: "02", title: "Entrevistas",          desc: "Entrevista de RR. HH., entrevista técnica (Apex, SOQL, Flow o caso práctico de sistemas y redes), encuentro con el equipo.", badge: "Desde ya" },
          { n: "03", title: "Incorporación",        desc: `Incorporación ${START.from}; diplomas consultables en la página Certificaciones.`,                             badge: START.badge },
        ],
      en: [
          { n: "01", title: "First contact",        desc: "By email, LinkedIn or the recruiter form. I reply within 48 hours, with a résumé tailored to the role.",                    badge: "48 h" },
          { n: "02", title: "Interviews",           desc: "HR screening, technical interview (Apex, SOQL, Flow, or a systems and network scenario), meeting the team.",                 badge: "Now" },
          { n: "03", title: "Start",                desc: `Start ${START.from}; diplomas viewable on the Certifications page.`,                                                  badge: START.badge },
        ],
    }, locale),

    ctaTitle:    tw("ctaTitle"),
    ctaSubtitle: tw("ctaSubtitle"),
    ctaContact:  tw("ctaContact"),
    ctaCall:     tw("ctaCall"),
    ctaCv:       tw("ctaCv"),
    ctaHybrid:   tw("ctaHybrid"),
    backHome:    tw("backHome"),
    breadHome:   tw("breadHome"),
    breadLabel:  tw("breadLabel"),
  };

  const statusLabel = AVAILABILITY.status === "open" ? labels.availOpen
    : AVAILABILITY.status === "limited" ? labels.availLimited : labels.availNo;
  const statusColor = AVAILABILITY.status === "open"
    ? "bg-success-500/10 text-success-700 dark:text-success-300 border-success-200 dark:border-success-800"
    : AVAILABILITY.status === "limited"
      ? "bg-warning-500/10 text-warning-700 dark:text-warning-300 border-warning-200 dark:border-warning-800"
      : "bg-danger-500/10 text-danger-700 dark:text-danger-300 border-danger-200 dark:border-danger-800";
  const dotColor = AVAILABILITY.status === "open" ? "bg-success-500"
    : AVAILABILITY.status === "limited" ? "bg-warning-500" : "bg-danger-500";

  // The breadcrumb JSON-LD is emitted by page.tsx.
  const cvUrl = `/cv/Aicha-Imene-DAHOUMANE-CV-${lang}-hybrid.pdf`;

  return (
    <div className="mx-auto max-w-3xl px-4 py-10">
      {/* Breadcrumb */}
      <nav aria-label={labels.breadLabel} className="mb-6 flex items-center gap-2 text-sm text-muted-2">
        <Link href={`/${locale}`} className="tap-target hover:underline soft-ring rounded-sm px-1">{labels.breadHome}</Link>
        <span aria-hidden="true">›</span>
        <span className="text-muted">{labels.h1}</span>
      </nav>

      {/* Header */}
      <header className="mb-10">
        <p className={`text-xs font-semibold uppercase tracking-widest mb-2 ${accent.kicker}`}>{labels.kicker}</p>
        <h1 className="text-4xl font-display font-semibold tracking-tight">{labels.h1}</h1>
        <p className="mt-4 text-base text-muted leading-relaxed max-w-xl">{labels.subtitle}</p>
      </header>

      {/* Availability */}
      <section aria-labelledby="section-availability" className="mb-10">
        <h2 id="section-availability" className="text-lg font-semibold mb-4">{labels.availTitle}</h2>
        <div className="rounded-2xl border border-black/10 dark:border-white/10 bg-white dark:bg-white/3 p-6 flex flex-col sm:flex-row sm:items-center gap-4">
          <div className={`inline-flex items-center gap-2 rounded-full border px-3 py-1.5 text-sm font-medium self-start ${statusColor}`}>
            <span className={`h-2 w-2 rounded-full ${dotColor} ${AVAILABILITY.status === "open" ? "animate-pulse" : ""}`} />
            {statusLabel}
          </div>
          <div className="flex flex-col gap-1 text-sm text-muted">
            <span>{labels.availSince}</span>
            <span>{labels.availContracts}</span>
            <span>{labels.availMode}</span>
          </div>
        </div>
      </section>

      {/* What I'm looking for */}
      <section aria-labelledby="section-looking" className="mb-10">
        <h2 id="section-looking" className="text-lg font-semibold mb-4">{labels.lookingTitle}</h2>
        <div className="rounded-2xl border border-black/10 dark:border-white/10 bg-white dark:bg-white/3 p-6 space-y-5">
          <div>
            <p className="text-xs font-semibold uppercase tracking-widest text-muted-2 mb-2">{labels.domainsLabel}</p>
            <div className="flex flex-wrap gap-2">
              {labels.domains.map((d) => (
                <span key={d} className={`rounded-full border px-3 py-1 text-sm font-medium ${accent.domainBadge}`}>{d}</span>
              ))}
            </div>
            <p className="mt-2 text-sm text-muted leading-relaxed">{labels.domainsOpen}</p>
          </div>
          <div>
            <p className="text-xs font-semibold uppercase tracking-widest text-muted-2 mb-2">{labels.durationLabel}</p>
            <div className="flex flex-wrap gap-2">
              {labels.durations.map((d) => (
                <span key={d} className="rounded-full bg-black/5 dark:bg-white/5 border border-black/10 dark:border-white/10 text-slate-700 dark:text-slate-300 px-3 py-1 text-sm">{d}</span>
              ))}
            </div>
          </div>
          <div>
            <p className="text-xs font-semibold uppercase tracking-widest text-muted-2 mb-2">{labels.modeLabel}</p>
            <div className="flex flex-wrap gap-2">
              {labels.modes.map((m) => (
                <span key={m} className="rounded-full bg-black/5 dark:bg-white/5 border border-black/10 dark:border-white/10 text-slate-700 dark:text-slate-300 px-3 py-1 text-sm">{m}</span>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Services for the active track. Moved here from the home page, which
          they made ~4,400px longer on mobile; #services is the nav target. */}
      <section id="services" aria-labelledby="section-services" className="mb-10 scroll-mt-24">
        <h2 id="section-services" className="text-lg font-semibold">{tSections("services_title")}</h2>
        <p className="mt-2 text-sm text-muted">{tSections("services_subtitle")}</p>
        <TrackAwareServices locale={lang} />
      </section>

      {/* Process */}
      <section aria-labelledby="section-process" className="mb-10">
        <h2 id="section-process" className="text-lg font-semibold mb-4">{labels.processTitle}</h2>
        <ol className="space-y-4">
          {labels.steps.map((step) => (
            <li key={step.n} className="flex gap-4 rounded-2xl border border-black/10 dark:border-white/10 bg-white dark:bg-white/3 p-5">
              <div className={`shrink-0 w-10 h-10 rounded-xl font-bold text-sm grid place-items-center ${accent.stepNum}`}>{step.n}</div>
              <div className="min-w-0 flex-1">
                <div className="flex items-center gap-2 flex-wrap">
                  <span className="font-semibold text-slate-900 dark:text-white">{step.title}</span>
                  <span className={`rounded-full text-xs px-2 py-0.5 font-medium ${accent.stepBadge}`}>{step.badge}</span>
                </div>
                <p className="mt-1 text-sm text-muted leading-relaxed">{step.desc}</p>
              </div>
            </li>
          ))}
        </ol>
      </section>

      {/* CTA */}
      <section aria-labelledby="section-cta" className={`mb-10 rounded-2xl border p-8 text-center ${accent.ctaSection}`}>
        <h2 id="section-cta" className="text-xl font-semibold text-slate-900 dark:text-white">{labels.ctaTitle}</h2>
        <p className="mt-2 text-sm text-muted">{labels.ctaSubtitle}</p>
        <div className="mt-6 flex flex-wrap justify-center gap-3">
          <Link href={`/${locale}#contact`} className={`inline-flex items-center gap-2 rounded-full px-6 py-2.5 text-sm font-medium soft-ring transition-colors ${accent.ctaBtn}`}>
            {labels.ctaContact}
          </Link>
          <BookingLink
            variant="plain"
            label={labels.ctaCall}
            className="inline-flex items-center gap-2 rounded-full border border-black/10 dark:border-white/10 bg-white dark:bg-white/5 hover:bg-black/5 dark:hover:bg-white/10 text-slate-700 dark:text-white px-6 py-2.5 text-sm font-medium soft-ring transition-colors"
          />
          <a href={cvUrl} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-full border border-black/10 dark:border-white/10 bg-white dark:bg-white/5 hover:bg-black/5 dark:hover:bg-white/10 text-slate-700 dark:text-white px-6 py-2.5 text-sm font-medium soft-ring transition-colors">
            {labels.ctaCv}
          </a>
          <Link href={`/${locale}/hybride`} className="inline-flex items-center gap-2 rounded-full border border-black/10 dark:border-white/10 bg-white dark:bg-white/5 hover:bg-black/5 dark:hover:bg-white/10 text-slate-700 dark:text-white px-6 py-2.5 text-sm font-medium soft-ring transition-colors">
            {labels.ctaHybrid}
          </Link>
        </div>
      </section>

      {/* FAQ */}
      <section aria-labelledby="section-faq" className="mb-10">
        <h2 id="section-faq" className="text-lg font-semibold">{tFaq("title")}</h2>
        <p className="mt-1 mb-4 text-sm text-muted">{tFaq("subtitle")}</p>
        <dl className="space-y-4">
          {faqItems.map((item) => (
            <div key={item.q} className="rounded-2xl border border-black/10 dark:border-white/10 bg-white dark:bg-white/3 p-5">
              <dt className="font-medium text-slate-900 dark:text-white">{item.q}</dt>
              <dd className="mt-1.5 text-sm text-muted leading-relaxed">{item.a}</dd>
            </div>
          ))}
        </dl>
      </section>

      {/* Back */}
      <div className="border-t border-black/10 dark:border-white/10 pt-8">
        <Link href={`/${locale}`} className="inline-flex items-center gap-2 rounded-full border border-black/10 dark:border-white/10 px-5 py-2.5 text-sm text-muted-2 hover:bg-black/5 dark:hover:bg-white/5 soft-ring transition-colors">
          {labels.backHome}
        </Link>
      </div>
    </div>
  );
}
