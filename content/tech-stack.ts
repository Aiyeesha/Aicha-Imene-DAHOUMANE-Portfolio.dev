// content/tech-stack.ts
// ---------------------
// Data for the tech stack grid (TechStackGrid). Each technology has:
//   id       — unique slug
//   name     — display name
//   abbr     — 2-3 letters for the badge
//   category — groups badges by colour
//   usage    — how the technology was used, a verifiable fact rather than a
//              self-rated level (a 1–4 scale after 2–3 years of experience
//              invited challenge in interviews):
//                "work"     — used in a job (LD Digitales, alternance then CDI)
//                "project"  — used in projects (this site, training projects)
//                "training" — used during internships (MIDRANGE Group) and
//                             training (TSSR), and in personal labs
//   proof    — optional site path showing it in use (a published project or
//              the colophon); checked by __tests__/tech-stack.test.ts
//   context  — short context sentence (EN, with FR/ES translations): where it
//              was used, never a number of years
//   track    — "salesforce" | "itops" | "both"

export type Locale = "en" | "fr" | "es";

export type TechUsage = "work" | "project" | "training";

export type TechCategory =
  | "salesforce"  // Salesforce platform — cyan
  | "code"        // Programming — violet
  | "devops"      // CI/CD, pipelines — orange
  | "systems"     // Systems, networks — emerald
  | "data"        // Databases, integrations — amber
  | "tools";      // Cross-cutting tools — slate

export type TechItem = {
  id: string;
  name: string;
  abbr: string;
  category: TechCategory;
  usage: TechUsage;
  /** Site path (without locale) of a page showing it in use. */
  proof?: string;
  context: Record<Locale, string>;
  track: "salesforce" | "itops" | "both";
};

// ── Data ───────────────────────────────────────────────────────────────────

const TECH_STACK: TechItem[] = [
  // ── Salesforce platform ────────────────────────────────────────────────
  {
    id: "apex",
    name: "Apex",
    abbr: "Ax",
    category: "salesforce",
    usage: "work",
    proof: "/projects/idemconnect-apex-backend",
    context: {
      en: "20+ classes, plus triggers and batch jobs in production.",
      fr: "20+ classes, des triggers et batchs en production.",
      es: "Más de 20 clases, además de triggers y batch jobs en producción.",
    },
    track: "salesforce",
  },
  {
    id: "flow-builder",
    name: "Flow Builder",
    abbr: "FL",
    category: "salesforce",
    usage: "work",
    proof: "/projects/tours-for-life-salesforce-solution",
    context: {
      en: "20+ Flows built to automate business processes.",
      fr: "20+ Flows créés pour automatiser les processus métier.",
      es: "Más de 20 Flows creados para automatizar procesos de negocio.",
    },
    track: "salesforce",
  },
  {
    id: "lwc",
    name: "LWC",
    abbr: "LW",
    category: "salesforce",
    usage: "work",
    proof: "/projects/nova-manufacturing-classic-to-lightning",
    context: {
      en: "Reusable Lightning Web Components for custom UI.",
      fr: "Composants LWC réutilisables pour interfaces personnalisées.",
      es: "Componentes LWC reutilizables para interfaces personalizadas.",
    },
    track: "salesforce",
  },
  {
    id: "soql",
    name: "SOQL / SOSL",
    abbr: "SQ",
    category: "salesforce",
    usage: "work",
    proof: "/projects/fasha-apex-backend-optimization",
    context: {
      en: "Complex queries, governor limits awareness, optimized reports.",
      fr: "Requêtes complexes, respect des governor limits, rapports optimisés.",
      es: "Consultas complejas, respeto de los governor limits, informes optimizados.",
    },
    track: "salesforce",
  },
  {
    id: "salesforce-cli",
    name: "Salesforce CLI",
    abbr: "SF",
    category: "salesforce",
    usage: "work",
    proof: "/projects/cicd-pipeline-setup",
    context: {
      en: "Deployments, scratch orgs, metadata management.",
      fr: "Déploiements, scratch orgs, gestion des métadonnées.",
      es: "Despliegues, scratch orgs, gestión de metadatos.",
    },
    track: "salesforce",
  },

  // ── Programming ────────────────────────────────────────────────────────
  {
    id: "javascript",
    name: "JavaScript",
    abbr: "JS",
    category: "code",
    usage: "work",
    context: {
      en: "Used for LWC, Next.js and scripting.",
      fr: "Utilisé pour LWC, Next.js et l'automatisation.",
      es: "Usado para LWC, Next.js y automatización.",
    },
    track: "both",
  },
  {
    id: "typescript",
    name: "TypeScript",
    abbr: "TS",
    category: "code",
    usage: "project",
    proof: "/colophon",
    context: {
      en: "Type-safe Next.js application and API routes.",
      fr: "Application Next.js typée et routes API.",
      es: "Aplicación Next.js tipada y rutas API.",
    },
    track: "both",
  },
  {
    id: "java",
    name: "Java",
    abbr: "Jv",
    category: "code",
    usage: "work",
    context: {
      en: "Used at work, in my training projects and in personal labs.",
      fr: "Pratiqué en entreprise, dans mes projets de formation et en labs personnels.",
      es: "Utilizado en la empresa, en mis proyectos de formación y en laboratorios personales.",
    },
    track: "salesforce",
  },
  {
    id: "bash",
    name: "Bash / Shell",
    abbr: "sh",
    category: "code",
    usage: "project",
    context: {
      en: "Automation scripts for system administration tasks.",
      fr: "Scripts d'automatisation pour l'administration systèmes.",
      es: "Scripts de automatización para tareas de administración de sistemas.",
    },
    track: "itops",
  },

  // ── DevOps & CI/CD ─────────────────────────────────────────────────────
  {
    id: "github-actions",
    name: "GitHub Actions",
    abbr: "GA",
    category: "devops",
    usage: "work",
    proof: "/projects/cicd-pipeline-setup",
    context: {
      en: "CI pipelines: lint, typecheck, test, build.",
      fr: "Pipelines CI : lint, typecheck, tests, build.",
      es: "Pipelines CI: lint, typecheck, tests, build.",
    },
    track: "both",
  },
  {
    id: "git",
    name: "Git",
    abbr: "Gt",
    category: "devops",
    usage: "work",
    context: {
      en: "Daily use: branching, PRs, conflict resolution.",
      fr: "Usage quotidien : branches, PRs, résolution de conflits.",
      es: "Uso diario: ramas, PRs, resolución de conflictos.",
    },
    track: "both",
  },
  {
    id: "docker",
    name: "Docker",
    abbr: "Dk",
    category: "devops",
    usage: "project",
    context: {
      en: "Basics: images for CI. Personal project on hold.",
      fr: "Notions : images pour la CI. Projet personnel en pause.",
      es: "Nociones: imágenes para CI. Proyecto personal en pausa.",
    },
    track: "itops",
  },
  {
    id: "ansible",
    name: "Ansible",
    abbr: "An",
    category: "devops",
    usage: "training",
    context: {
      en: "Personal lab: configuration management.",
      fr: "Lab personnel : gestion de configuration.",
      es: "Laboratorio personal: gestión de configuración.",
    },
    track: "itops",
  },
  {
    id: "jenkins",
    name: "Jenkins",
    abbr: "Jk",
    category: "devops",
    usage: "training",
    context: {
      en: "Personal lab: CI/CD pipelines.",
      fr: "Lab personnel : pipelines CI/CD.",
      es: "Laboratorio personal: pipelines CI/CD.",
    },
    track: "itops",
  },
  {
    id: "nextjs",
    name: "Next.js",
    abbr: "Nx",
    category: "devops",
    usage: "project",
    proof: "/colophon",
    context: {
      en: "This portfolio. App Router, SSR, i18n, Upstash Redis.",
      fr: "Ce portfolio. App Router, SSR, i18n, Upstash Redis.",
      es: "Este portfolio. App Router, SSR, i18n, Upstash Redis.",
    },
    track: "salesforce",
  },

  // ── Systems & networks ─────────────────────────────────────────────────
  {
    id: "linux",
    name: "Linux",
    abbr: "Lx",
    category: "systems",
    usage: "training",
    context: {
      en: "Server and desktop, practised in my personal labs beyond training: Ubuntu Server, Debian, scripting, SSH and UFW hardening.",
      fr: "Serveur et desktop, pratiqués dans mes labs personnels en dehors des formations : Ubuntu Server, Debian, scripts, durcissement SSH et UFW.",
      es: "Servidor y escritorio, practicados en mis laboratorios personales más allá de la formación: Ubuntu Server, Debian, scripts, refuerzo de SSH y UFW.",
    },
    track: "itops",
  },
  {
    id: "windows-server",
    name: "Windows Server",
    abbr: "WS",
    category: "systems",
    usage: "training",
    proof: "/projects/it-ops-virtualization-lab",
    context: {
      en: "Personal labs, two 1-month internships (MIDRANGE Group) and TSSR training: AD DS, DNS, DHCP, GPO.",
      fr: "Labs personnels, deux stages d'un mois (MIDRANGE Group) et formation TSSR : AD DS, DNS, DHCP, GPO.",
      es: "Laboratorios personales, dos prácticas de un mes (MIDRANGE Group) y formación TSSR: AD DS, DNS, DHCP, GPO.",
    },
    track: "itops",
  },
  {
    id: "active-directory",
    name: "Active Directory",
    abbr: "AD",
    category: "systems",
    usage: "training",
    proof: "/projects/it-ops-virtualization-lab",
    context: {
      en: "User management, group policies, LDAP.",
      fr: "Gestion utilisateurs, stratégies de groupe, LDAP.",
      es: "Gestión de usuarios, directivas de grupo, LDAP.",
    },
    track: "itops",
  },
  {
    id: "proxmox",
    name: "Proxmox VE",
    abbr: "Px",
    category: "systems",
    usage: "training",
    context: {
      en: "Personal lab: virtualization.",
      fr: "Lab personnel : virtualisation.",
      es: "Laboratorio personal: virtualización.",
    },
    track: "itops",
  },
  {
    id: "pfsense",
    name: "pfSense",
    abbr: "pf",
    category: "systems",
    usage: "training",
    proof: "/projects/it-ops-network-security",
    context: {
      en: "Personal lab: firewall and web filtering with Squid.",
      fr: "Lab personnel : pare-feu et filtrage web avec Squid.",
      es: "Laboratorio personal: firewall y filtrado web con Squid.",
    },
    track: "itops",
  },

  // ── Data & integrations ────────────────────────────────────────────────
  {
    id: "supabase",
    name: "Supabase",
    abbr: "Sb",
    category: "data",
    usage: "project",
    context: {
      en: "PostgreSQL backend: RLS, migrations, API routes (earlier versions of this portfolio).",
      fr: "Backend PostgreSQL : RLS, migrations, routes API (premières versions de ce portfolio).",
      es: "Backend PostgreSQL: RLS, migraciones, rutas API (versiones anteriores de este portfolio).",
    },
    track: "salesforce",
  },
  {
    id: "rest-api",
    name: "REST / SOAP",
    abbr: "API",
    category: "data",
    usage: "work",
    proof: "/projects/legarant-axg-salesforce-deployment",
    context: {
      en: "Salesforce integrations with external systems.",
      fr: "Intégrations Salesforce avec des systèmes externes.",
      es: "Integraciones Salesforce con sistemas externos.",
    },
    track: "salesforce",
  },
  {
    id: "redis",
    name: "Redis / Upstash",
    abbr: "Re",
    category: "data",
    usage: "project",
    proof: "/colophon",
    context: {
      en: "Cache layer and rate-limiting on this portfolio.",
      fr: "Cache et rate-limiting sur ce portfolio.",
      es: "Capa de caché y limitación de tasa en este portfolio.",
    },
    track: "salesforce",
  },

  // ── Cross-cutting tools ────────────────────────────────────────────────
  {
    id: "vscode",
    name: "VS Code",
    abbr: "VS",
    category: "tools",
    usage: "work",
    context: {
      en: "Primary IDE: extensions, debugging, CLI integration.",
      fr: "IDE principal : extensions, débogage, intégration CLI.",
      es: "IDE principal: extensiones, depuración, integración CLI.",
    },
    track: "both",
  },
  {
    id: "datto-rmm",
    name: "Datto RMM",
    abbr: "DR",
    category: "tools",
    usage: "training",
    proof: "/projects/it-ops-rmm-supervision",
    context: {
      en: "Two 1-month internships (MIDRANGE Group): remote monitoring and management.",
      fr: "Deux stages d'un mois (MIDRANGE Group) : supervision et gestion à distance.",
      es: "Dos prácticas de un mes (MIDRANGE Group): supervisión y gestión remota.",
    },
    track: "itops",
  },
  {
    id: "acronis",
    name: "Acronis",
    abbr: "Ac",
    category: "tools",
    usage: "training",
    proof: "/projects/it-ops-acronis-backup",
    context: {
      en: "Two 1-month internships (MIDRANGE Group), then a personal lab: backup and restore.",
      fr: "Deux stages d'un mois (MIDRANGE Group), puis lab personnel : sauvegarde et restauration.",
      es: "Dos prácticas de un mes (MIDRANGE Group) y laboratorio personal: copia y restauración.",
    },
    track: "itops",
  },
];

// ── Helpers ────────────────────────────────────────────────────────────────

/**
 * Technologies for the active track ("both" is in both).
 */
export function getTechStack(track: "salesforce" | "itops"): TechItem[] {
  return TECH_STACK.filter((t) => t.track === track || t.track === "both");
}

/**
 * Usage labels per locale.
 */
export const USAGE_LABELS: Record<TechUsage, Record<Locale, string>> = {
  work:     { en: "At work",               fr: "En poste",            es: "En el puesto"          },
  project:  { en: "In projects",           fr: "En projet",           es: "En proyectos"          },
  training: { en: "Internships, training & labs", fr: "Stages, formation & labs", es: "Prácticas, formación y labs" },
};

/** Label of the proof link in the tooltip. */
export const PROOF_LABEL: Record<Locale, string> = {
  en: "See it in use",
  fr: "Voir en pratique",
  es: "Verlo en práctica",
};

/**
 * Badge colours per category (Tailwind classes).
 */
export const CATEGORY_COLORS: Record<TechCategory, {
  bg: string;
  text: string;
  border: string;
}> = {
  salesforce: {
    bg:     "bg-salesforce-500/15 dark:bg-salesforce-400/10",
    text:   "text-salesforce-800 dark:text-salesforce-300",
    border: "border-salesforce-500/20",
  },
  code: {
    bg:     "bg-itops-500/15 dark:bg-itops-400/10",
    text:   "text-itops-800 dark:text-itops-300",
    border: "border-itops-500/20",
  },
  devops: {
    bg:     "bg-orange-500/15 dark:bg-orange-400/10",
    text:   "text-orange-800 dark:text-orange-300",
    border: "border-orange-500/20",
  },
  systems: {
    bg:     "bg-itops-500/15 dark:bg-itops-400/10",
    text:   "text-itops-800 dark:text-itops-300",
    border: "border-itops-500/20",
  },
  data: {
    bg:     "bg-amber-500/15 dark:bg-amber-400/10",
    text:   "text-amber-800 dark:text-amber-300",
    border: "border-amber-500/20",
  },
  tools: {
    bg:     "bg-slate-500/15 dark:bg-slate-400/10",
    text:   "text-slate-700 dark:text-slate-300",
    border: "border-slate-500/20",
  },
};
