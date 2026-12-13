// content/seoTitles.ts
// --------------------
// Short <title> for the blog posts and projects whose own title is too long
// for search results (Google truncates beyond about 60–65 characters). Only
// the <title> and og:title use it: the heading on the page keeps the full
// title. Checked by __tests__/seo-titles.test.ts: with this map applied, no
// post or project title goes over TITLE_MAX (lib/seo.ts).

import type { AppLocale as Locale } from "@/i18n/routing";

type ShortTitles = Partial<Record<Locale, string>>;

export const BLOG_SEO_TITLES: Record<string, ShortTitles> = {
  "msp-internship-lessons": {
    en: "Two one-month MSP internships: monitoring, backups, support",
    fr: "Deux stages en ESN/MSP : supervision, sauvegardes, support",
    es: "Dos prácticas en un MSP: supervisión, copias y soporte",
  },
  "salesforce-sandbox-management": {
    en: "Salesforce Sandboxes: Types, Refresh Strategy, Deployment",
    fr: "Sandboxes Salesforce : types, rafraîchissement, déploiement",
    es: "Sandboxes de Salesforce: tipos, refresh y despliegue",
  },
  "soql-performance-optimization": {
    en: "SOQL Performance: From Slow Queries to Sub-Second Results",
    fr: "Performances SOQL : des requêtes lentes à moins d'une seconde",
    es: "Rendimiento SOQL: de consultas lentas a menos de un segundo",
  },
  "is-security-data-integrity-bug": {
    fr: "Un bug d'intégrité silencieux dans mon pipeline de sécurité",
    es: "Un bug silencioso de integridad en mi pipeline de seguridad",
  },
  "windows-autopilot-deployment": {
    en: "Windows Autopilot: Deploying 200+ Workstations, Step by Step",
    fr: "Windows Autopilot : déployer plus de 200 postes, pas à pas",
    es: "Windows Autopilot: desplegar más de 200 equipos, paso a paso",
  },
  "pfsense-squid-proxy-setup": {
    en: "pfSense + Squid: Secure Internet Access with Filtering",
    fr: "pfSense + Squid : accès internet sécurisé et filtré",
    es: "pfSense + Squid: acceso a internet seguro y filtrado",
  },
  "salesforce-governor-limits": {
    en: "Salesforce Governor Limits: Understand, Monitor, Avoid",
    es: "Governor Limits en Salesforce: entender, monitorear, evitar",
  },
  "active-directory-gpo-best-practices": {
    en: "Active Directory & GPO: Administration and Security",
    fr: "Active Directory et GPO : administration et sécurité",
    es: "Active Directory y GPO: administración y seguridad",
  },
  "windows-server-2022-hardening": {
    es: "Hardening de Windows Server 2022: checklist práctica",
  },
};

export const PROJECT_SEO_TITLES: Record<string, ShortTitles> = {
  "cve-watchlist": {
    en: "CVE Watchlist — which published vulnerabilities affect us",
    fr: "Veille CVE — les vulnérabilités qui nous touchent vraiment",
    es: "Vigilancia de CVE — las vulnerabilidades que nos afectan",
  },
  risque360: {
    en: "risque360 — STRIDE, Vendor Risk & Incident Recalibration",
    fr: "risque360 — STRIDE, risques fournisseurs et incidents",
    es: "risque360 — STRIDE, riesgo de proveedores e incidentes",
  },
  "nova-manufacturing-classic-to-lightning": {
    en: "Classic to Lightning Migration (Nova Manufacturing)",
    fr: "Migration Classic vers Lightning (Nova Manufacturing)",
    es: "Migración de Classic a Lightning (Nova Manufacturing)",
  },
  "it-ops-acronis-backup": {
    es: "Supervisión de copias en la nube con Acronis Cyber Backup",
  },
  "log-anomaly-detector": {
    fr: "Log Anomaly Detector — analyse de logs d'authentification",
    es: "Log Anomaly Detector — análisis de logs de autenticación",
  },
  "vulnerability-assessment-report": {
    en: "Vulnerability Assessment — from engagement letter to report",
    fr: "Évaluation des vulnérabilités, de la mission au rapport",
    es: "Evaluación de vulnerabilidades, del encargo al informe",
  },
  "avenir-telecom-lightning-app": {
    fr: "Application Lightning et backlog Agile (Avenir Télécom)",
  },
};

/** Short title of a post or project in a locale, if one is needed. */
export function seoTitle(kind: "blog" | "project", slug: string, locale: string): string | undefined {
  const map = kind === "blog" ? BLOG_SEO_TITLES : PROJECT_SEO_TITLES;
  return map[slug]?.[locale as Locale];
}
