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
 * under way" until CONTRACT_END (lib/availability.ts, 1 December 2026), then
 * just the end date.
 */
export function getExperienceItems(locale: Locale, now: Date = new Date()): ExperienceItem[] {
  const ended = isContractEnded(now);
  if (locale === "fr") {
    return [
      {
        id: "exp-ld-cdi",
        role: "Développeuse Salesforce",
        company: "LD Digitales",
        contract: "CDI",
        period: "Oct. 2025 — Nov. 2026",
        location: "Télétravail",
        note: `CDI proposé à l'issue de l'alternance, sans période d'essai. ${ended ? "Fin de contrat le 30 novembre 2026." : "Préavis en cours, fin de contrat le 30 novembre 2026."}`,
        highlights: [
          "Au sein d'une équipe de deux personnes : développement Apex, Flows et LWC, administration, sécurité, intégrations et mise en production.",
          "Optimisation et refactoring du code Apex existant pour améliorer la qualité, la performance et la maintenabilité.",
          "Revues de code et déploiements CI/CD avec Salesforce CLI et GitHub Actions.",
          "Transmission à mon mentor des pratiques Salesforce que j'avais apprises de mon côté, et entraide entre développeurs.",
          "Automatisation de traitements manuels sur deux projets : de plusieurs heures à environ 30 minutes.",
          "Rédaction de procédures techniques et contribution à la base de connaissances interne.",
        ],
      },
      {
        id: "exp-ld-alt",
        role: "Développeuse Salesforce",
        company: "LD Digitales",
        contract: "Alternance",
        period: "Oct. 2023 — Sept. 2025",
        location: "Télétravail",
        highlights: [
          "Développement et maintenance de 10+ classes Apex et batchs pour automatiser le traitement de données et le reporting.",
          "Création de 20+ Flows pour orchestrer les processus métier.",
          "Conception de composants réutilisables via Lightning App Builder et Lightning Web Components.",
          "Mise en place de pratiques CI/CD avec Salesforce CLI et Git, rationalisant les déploiements entre sandboxes.",
          "Support migrations de données (CSV / assistants d’import), avec contrôle qualité et intégrité des données.",
          "Développement d’applications web (Java, JavaScript) en complément des projets Salesforce — intégrations, scripts d’automatisation et interfaces légères.",
          "Administration et requêtage de bases de données relationnelles (PostgreSQL, MySQL) pour les besoins d’intégration et de reporting.",
          "Déploiement et gestion d’applications sur Heroku (pipelines, variables d’environnement, logs de production).",
        ],
      },
      {
        id: "exp-midrange",
        role: "Stagiaire administratrice systèmes et réseaux",
        company: "MIDRANGE Group",
        contract: "2 stages d'un mois",
        period: "Fév. 2023 — Mai 2023",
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
        period: "oct. 2025 — nov. 2026",
        location: "Remoto",
        note: `Conversión directa desde el contrato de formación en alternancia — sin periodo de prueba. ${ended ? "Fin del contrato el 30 de noviembre de 2026." : "Preaviso en curso, fin del contrato el 30 de noviembre de 2026."}`,
        highlights: [
          "En un equipo de dos personas: desarrollo Apex, Flows y LWC, administración, seguridad, integraciones y puesta en producción.",
          "Refactorización del código Apex existente para mejorar la calidad, el rendimiento y la mantenibilidad.",
          "Revisiones de código y despliegues CI/CD con Salesforce CLI y GitHub Actions.",
          "Transmisión a mi mentor de las prácticas de Salesforce que había aprendido por mi cuenta, y ayuda mutua entre desarrolladores.",
          "Automatización de tareas manuales en dos proyectos: de varias horas a unos 30 minutos.",
          "Redacción de procedimientos técnicos y contribución a la base de conocimiento interna.",
        ],
      },
      {
        id: "exp-ld-alt-es",
        role: "Desarrolladora Salesforce",
        company: "LD Digitales",
        contract: "Formación en alternancia",
        period: "oct. 2023 — sept. 2025",
        location: "Remoto",
        highlights: [
          "Desarrollo y mantenimiento de más de 10 clases Apex y batch jobs para automatizar el procesamiento de datos y los informes.",
          "Creación de más de 20 Flows para orquestar procesos de negocio.",
          "Diseño de componentes reutilizables con Lightning App Builder y Lightning Web Components.",
          "Implementación de prácticas CI/CD con Salesforce CLI y Git, agilizando los despliegues entre sandboxes.",
          "Soporte en migraciones de datos (CSV / asistentes de importación), con control de calidad e integridad de los datos.",
          "Desarrollo de funcionalidades web (Java, JavaScript) junto a los proyectos Salesforce — integraciones, scripts de automatización e interfaces ligeras.",
          "Administración y consultas de bases de datos relacionales (PostgreSQL, MySQL) para necesidades de integración e informes.",
          "Despliegue y gestión de aplicaciones en Heroku (pipelines, variables de entorno, logs de producción).",
        ],
      },
      {
        id: "exp-midrange-es",
        role: "Administradora de sistemas y redes en prácticas",
        company: "MIDRANGE Group",
        contract: "2 prácticas de un mes",
        period: "feb. 2023 — may. 2023",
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
      contract: "Full-time",
      period: "Oct 2025 — Nov 2026",
      location: "Remote",
      note: `Direct conversion from apprenticeship — no probation period. ${ended ? "Contract ended November 30, 2026." : "Notice period under way, contract ends November 30, 2026."}`,
      highlights: [
        "In a two-person team: Apex, Flow and LWC development, administration, security, integrations and releases.",
        "Refactored existing Apex codebases to improve quality, performance and maintainability.",
        "Code reviews and CI/CD deployments with Salesforce CLI and GitHub Actions.",
        "Passed on to my mentor the Salesforce practices I had learned on my own, and took part in peer support between developers.",
        "Automated manual processing on two projects: from several hours down to about 30 minutes.",
        "Wrote technical procedures and contributed to the internal knowledge base.",
      ],
    },
    {
      id: "exp-ld-apprenticeship",
      role: "Salesforce Developer",
      company: "LD Digitales",
      contract: "Apprenticeship",
      period: "Oct 2023 — Sep 2025",
      location: "Remote",
      highlights: [
        "Built and maintained 10+ Apex classes and batch jobs to automate data processing and reporting.",
        "Created 20+ Flows to orchestrate business processes.",
        "Delivered reusable UI components with Lightning App Builder and Lightning Web Components.",
        "Implemented CI/CD practices with Salesforce CLI and Git to streamline deployments across sandboxes.",
        "Supported data migrations (CSV/import tools) with strong focus on quality and integrity.",
        "Built web application features in Java and JavaScript alongside Salesforce work — integrations, automation scripts, and lightweight interfaces.",
        "Queried and administered relational databases (PostgreSQL, MySQL) for integration and reporting needs.",
        "Deployed and managed applications on Heroku (pipelines, environment variables, production logs).",
      ],
    },
    {
      id: "exp-midrange-intern",
      role: "Systems & Network Administrator Intern",
      company: "MIDRANGE Group",
      contract: "Two 1-month internships",
      period: "Feb 2023 — May 2023",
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
