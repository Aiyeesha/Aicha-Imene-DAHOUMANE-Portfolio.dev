// content/experience.tsx
// ----------------------
// Experiences shown in the home page "Experience" timeline
// (components/ExperienceTimeline.tsx), newest first. Separate fields (role,
// company, contract type, period, location) build the "Role · Company" title
// and the "Contract · Period · Location" line; `note` is shown before the
// achievements in muted italics.

import { isContractEnded } from "@/lib/availability";

export type Locale = "en" | "fr" | "es";

export type ExperienceItem = {
  id: string;
  role: string;
  company: string;
  contract: string;
  period: string;
  location: string;
  /** Optional note, shown before the achievements. */
  note?: string;
  highlights: string[];
};

/**
 * `now` decides the wording of the current contract's note: "notice period
 * under way" until CONTRACT_END (lib/availability.ts, 1 January 2027), then
 * just the end date. `track` decides the role wording and the order of the
 * achievements.
 */
export function getExperienceItems(
  locale: Locale,
  now: Date = new Date(),
  track: "salesforce" | "itops" = "salesforce",
): ExperienceItem[] {
  const items = getBaseItems(locale, now);
  if (track === "salesforce") return items;
  const { role, permanent, apprenticeshipFirst } = ITOPS_VIEW[locale];
  return items.map((item, i) => {
    // 0: permanent contract, 1: apprenticeship, 2: internships (unchanged).
    if (i === 0) return { ...item, role, highlights: permanent };
    if (i === 1) {
      const first = apprenticeshipFirst.flatMap((start) => item.highlights.filter((h) => h.startsWith(start)));
      return { ...item, role, highlights: [...first, ...item.highlights.filter((h) => !first.includes(h))] };
    }
    return item;
  });
}

/**
 * IT Ops view of the LD Digitales experience: same wording and same order as
 * the IT Ops CVs (public/cv/*-itops*.html), internal IT first.
 */
const ITOPS_VIEW: Record<Locale, { role: string; permanent: string[]; apprenticeshipFirst: string[] }> = {
  fr: {
    role: "Développeuse Salesforce, DevOps et informatique interne",
    permanent: [
      "Informatique interne : comptes et accès Google Workspace et Microsoft 365 ; installation, configuration et dépannage des postes ; support direct aux utilisateurs.",
      "Sauvegarde et restauration des postes, des fichiers cloud, des sites, des outils et des données Salesforce.",
      "Sécurité des accès : MFA et politiques de connexion, Connected Apps (OAuth), Named Credentials, contrôles Health Check et Setup Audit Trail.",
      "CI/CD avec GitHub Actions et Salesforce CLI ; automatisation Apex et Flows : de plusieurs heures de travail manuel à environ 30 minutes, sur deux projets.",
      "Rédaction de procédures techniques et contribution à la base de connaissances interne ; suivi des tâches dans Jira (Kanban).",
      "Au sein d'une équipe de deux personnes : développement Apex, Flows et LWC, administration, intégrations et mise en production. 20+ classes Apex sur les trois ans.",
    ],
    apprenticeshipFirst: ["Informatique interne", "Mise en place de pratiques CI/CD"],
  },
  en: {
    role: "Salesforce Developer, DevOps and internal IT",
    permanent: [
      "Internal IT: Google Workspace and Microsoft 365 accounts and access; workstation installation, configuration and troubleshooting; direct user support.",
      "Backup and restore of workstations, cloud files, websites, tools and Salesforce data.",
      "Access security: MFA and login policies, Connected Apps (OAuth), Named Credentials, Health Check and Setup Audit Trail reviews.",
      "CI/CD with GitHub Actions and Salesforce CLI; Apex and Flow automation: from several hours of manual work down to about 30 minutes, on two projects.",
      "Technical procedures and contribution to the internal knowledge base; task tracking in Jira (Kanban).",
      "In a two-person team: Apex, Flow and LWC development, administration, integrations and releases. 20+ Apex classes over the three years.",
    ],
    apprenticeshipFirst: ["Internal IT", "Implemented CI/CD practices"],
  },
  es: {
    role: "Desarrolladora Salesforce, DevOps e informática interna",
    permanent: [
      "Informática interna: cuentas y accesos de Google Workspace y Microsoft 365; instalación, configuración y resolución de incidencias de puestos; soporte directo a usuarios.",
      "Copia y restauración de puestos, archivos en la nube, sitios, herramientas y datos Salesforce.",
      "Seguridad de accesos: MFA y políticas de inicio de sesión, Connected Apps (OAuth), Named Credentials, controles Health Check y Setup Audit Trail.",
      "CI/CD con GitHub Actions y Salesforce CLI; automatización Apex y Flows: de varias horas de trabajo manual a unos 30 minutos, en dos proyectos.",
      "Redacción de procedimientos técnicos y contribución a la base de conocimiento interna; seguimiento de tareas en Jira (Kanban).",
      "En un equipo de dos personas: desarrollo Apex, Flows y LWC, administración, integraciones y puesta en producción. Más de 20 clases Apex en los tres años.",
    ],
    apprenticeshipFirst: ["Informática interna", "Implementación de prácticas CI/CD"],
  },
};

function getBaseItems(locale: Locale, now: Date): ExperienceItem[] {
  const ended = isContractEnded(now);
  if (locale === "fr") {
    return [
      {
        id: "exp-ld-cdi",
        role: "Développeuse Salesforce",
        company: "LD Digitales",
        contract: "CDI",
        period: "Oct. 2025 – Déc. 2026",
        location: "Télétravail",
        note: `CDI proposé à l'issue de l'alternance, sans période d'essai. ${ended ? "Fin de contrat en décembre 2026." : "Préavis en cours, fin de contrat en décembre 2026."}`,
        highlights: [
          "Automatisation de traitements manuels sur deux projets : de plusieurs heures à environ 30 minutes.",
          "Au sein d'une équipe de deux personnes : développement Apex, Flows et LWC, administration, sécurité, intégrations et mise en production. 20+ classes Apex sur les trois ans.",
          "Optimisation et refactoring du code Apex existant pour améliorer la qualité, la performance et la maintenabilité.",
          "Revues de code et déploiements CI/CD avec Salesforce CLI et GitHub Actions.",
          "Partage de pratiques Salesforce et revues de code croisées avec mon mentor.",
          "Informatique interne : comptes et accès Google Workspace et Microsoft 365, installation et dépannage des postes, support direct aux utilisateurs.",
          "Rédaction de procédures techniques et contribution à la base de connaissances interne.",
        ],
      },
      {
        id: "exp-ld-alt",
        role: "Développeuse Salesforce",
        company: "LD Digitales",
        contract: "Alternance",
        period: "Oct. 2023 – Sept. 2025",
        location: "Télétravail",
        highlights: [
          "Développement et maintenance de classes Apex et de batchs pour automatiser le traitement de données et le reporting.",
          "Création de 20+ Flows pour orchestrer les processus métier.",
          "Conception de composants réutilisables via Lightning App Builder et Lightning Web Components.",
          "Mise en place de pratiques CI/CD avec Salesforce CLI et Git, rationalisant les déploiements entre sandboxes.",
          "Support migrations de données (CSV / assistants d’import), avec contrôle qualité et intégrité des données.",
          "Informatique interne, en plus du développement Salesforce : postes, comptes, support aux utilisateurs, sauvegarde et restauration.",
          "Java, JavaScript, PostgreSQL, MySQL et Heroku : pratiqués en entreprise, dans mes projets OpenClassrooms et dans mes labs personnels.",
        ],
      },
      {
        id: "exp-midrange",
        role: "Stagiaire administratrice systèmes et réseaux",
        company: "MIDRANGE Group",
        contract: "2 stages d'un mois",
        period: "Fév. 2023 – Mai 2023",
        location: "France · Présentiel",
        highlights: [
          "Support de proximité et à distance d’un parc de 50+ postes de travail et portables.",
          "Installation et maintenance de logiciels (Blancco, Acronis, Datto RMM).",
          "Supervision de l’infrastructure réseau et réponse à des incidents de sécurité, dont des exercices de type ransomware.",
          "Déploiement de 264 postes Dell : 64 réimagés (Sysprep, WDS/PXE) et 200 via Windows Autopilot.",
        ],
      },
    ];
  }

  if (locale === "es") {
    return [
      {
        id: "exp-ld-cdi-es",
        role: "Desarrolladora Salesforce",
        company: "LD Digitales",
        contract: "Contrato indefinido",
        period: "oct. 2025 – dic. 2026",
        location: "Remoto",
        note: `Conversión directa desde el contrato de formación en alternancia, sin periodo de prueba. ${ended ? "Fin del contrato en diciembre de 2026." : "Preaviso en curso, fin del contrato en diciembre de 2026."}`,
        highlights: [
          "Automatización de tareas manuales en dos proyectos: de varias horas a unos 30 minutos.",
          "En un equipo de dos personas: desarrollo Apex, Flows y LWC, administración, seguridad, integraciones y puesta en producción. Más de 20 clases Apex en los tres años.",
          "Refactorización del código Apex existente para mejorar la calidad, el rendimiento y la mantenibilidad.",
          "Revisiones de código y despliegues CI/CD con Salesforce CLI y GitHub Actions.",
          "Intercambio de prácticas de Salesforce y revisiones de código cruzadas con mi mentor.",
          "Informática interna: cuentas y accesos de Google Workspace y Microsoft 365, instalación y resolución de incidencias de puestos, soporte directo a usuarios.",
          "Redacción de procedimientos técnicos y contribución a la base de conocimiento interna.",
        ],
      },
      {
        id: "exp-ld-alt-es",
        role: "Desarrolladora Salesforce",
        company: "LD Digitales",
        contract: "Formación en alternancia",
        period: "oct. 2023 – sept. 2025",
        location: "Remoto",
        highlights: [
          "Desarrollo y mantenimiento de clases Apex y batch jobs para automatizar el procesamiento de datos y los informes.",
          "Creación de más de 20 Flows para orquestar procesos de negocio.",
          "Diseño de componentes reutilizables con Lightning App Builder y Lightning Web Components.",
          "Implementación de prácticas CI/CD con Salesforce CLI y Git, agilizando los despliegues entre sandboxes.",
          "Soporte en migraciones de datos (CSV / asistentes de importación), con control de calidad e integridad de los datos.",
          "Informática interna, además del desarrollo Salesforce: puestos, cuentas, soporte a usuarios, copia y restauración.",
          "Java, JavaScript, PostgreSQL, MySQL y Heroku: practicados en la empresa, en mis proyectos de OpenClassrooms y en mis laboratorios personales.",
        ],
      },
      {
        id: "exp-midrange-es",
        role: "Administradora de sistemas y redes en prácticas",
        company: "MIDRANGE Group",
        contract: "2 prácticas de un mes",
        period: "feb. 2023 – may. 2023",
        location: "Francia · Presencial",
        highlights: [
          "Soporte presencial y remoto de un parque de más de 50 puestos de trabajo y portátiles.",
          "Instalación y mantenimiento de software (Blancco, Acronis, Datto RMM).",
          "Supervisión de la infraestructura de red y respuesta a incidentes de seguridad, incluidos simulacros de tipo ransomware.",
          "Despliegue de 264 puestos Dell: 64 reinstalados por imagen (Sysprep, WDS/PXE) y 200 con Windows Autopilot.",
        ],
      },
    ];
  }

  // EN
  return [
    {
      id: "exp-ld-ft",
      role: "Salesforce Developer",
      company: "LD Digitales",
      contract: "Permanent",
      period: "Oct 2025 – Dec 2026",
      location: "Remote",
      note: `Direct conversion from apprenticeship, with no probation period. ${ended ? "Contract ended in December 2026." : "Notice period under way, contract ends in December 2026."}`,
      highlights: [
        "Automated manual processing on two projects: from several hours down to about 30 minutes.",
        "In a two-person team: Apex, Flow and LWC development, administration, security, integrations and releases. 20+ Apex classes over the three years.",
        "Refactored existing Apex codebases to improve quality, performance and maintainability.",
        "Code reviews and CI/CD deployments with Salesforce CLI and GitHub Actions.",
        "Shared Salesforce practices and exchanged code reviews with my mentor.",
        "Internal IT: Google Workspace and Microsoft 365 accounts and access, workstation setup and troubleshooting, direct user support.",
        "Wrote technical procedures and contributed to the internal knowledge base.",
      ],
    },
    {
      id: "exp-ld-apprenticeship",
      role: "Salesforce Developer",
      company: "LD Digitales",
      contract: "Apprenticeship",
      period: "Oct 2023 – Sep 2025",
      location: "Remote",
      highlights: [
        "Built and maintained Apex classes and batch jobs to automate data processing and reporting.",
        "Created 20+ Flows to orchestrate business processes.",
        "Delivered reusable UI components with Lightning App Builder and Lightning Web Components.",
        "Implemented CI/CD practices with Salesforce CLI and Git to streamline deployments across sandboxes.",
        "Supported data migrations (CSV/import tools) with strong focus on quality and integrity.",
        "Internal IT, alongside Salesforce development: workstations, accounts, user support, backup and restore.",
        "Java, JavaScript, PostgreSQL, MySQL and Heroku: used at work, in my OpenClassrooms projects and in my personal labs.",
      ],
    },
    {
      id: "exp-midrange-intern",
      role: "Systems & Network Administrator Intern",
      company: "MIDRANGE Group",
      contract: "Two 1-month internships",
      period: "Feb 2023 – May 2023",
      location: "France · On-site",
      highlights: [
        "On-site and remote support for a fleet of 50+ workstations and laptops.",
        "Installed and maintained software using tools like Blancco, Acronis and Datto RMM.",
        "Monitored network infrastructure and responded to security incidents, including ransomware drills.",
        "Deployed 264 Dell workstations: 64 re-imaged (Sysprep, WDS/PXE) and 200 through Windows Autopilot.",
      ],
    },
  ];
}
