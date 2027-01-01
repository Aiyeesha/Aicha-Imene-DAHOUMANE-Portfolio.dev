// content/homeFeatured.ts
// -----------------------
// The four projects shown on the home page for each track, in order, each
// with one quantified result line. Few cards, each with a number, convince a
// recruiter faster than a long list; every other project stays on /projects.
//
// Every figure below comes from the project's own published content
// (content/projectHighlights.ts, content/projects/<slug>): never add a number
// that the project page does not show. Checked by
// __tests__/home-featured.test.ts (slugs exist, are published and featured,
// four per track, a result line in every locale).

export type HomeTrack = "salesforce" | "itops";
export type HomeFeaturedEntry = {
  slug: string;
  /** One-line, quantified result shown on the card. */
  result: { fr: string; en: string; es: string };
};

export const HOME_FEATURED: Record<HomeTrack, HomeFeaturedEntry[]> = {
  salesforce: [
    // Salesforce ⇄ infrastructure bridge project: first.
    {
      slug: "legarant-axg-salesforce-deployment",
      result: {
        fr: "Apex REST + application Heroku, 2 environnements isolés reliés par une pipeline",
        en: "Apex REST + Heroku app, 2 isolated environments linked by a pipeline",
        es: "Apex REST + aplicación Heroku, 2 entornos aislados unidos por un pipeline",
      },
    },
    {
      slug: "idemconnect-apex-backend",
      result: {
        fr: "23 tests unitaires, 100 % de réussite, 90 % de couverture",
        en: "23 unit tests, 100% passing, 90% coverage",
        es: "23 pruebas unitarias, 100 % superadas, 90 % de cobertura",
      },
    },
    {
      slug: "ltp-apex-backend-prototype",
      result: {
        fr: "Conçu pour 500 000 lignes/heure (Bulk API v2), stratégie d'import de 2,1 M de comptes",
        en: "Designed for 500,000 rows/hour (Bulk API v2), import strategy for 2.1M accounts",
        es: "Diseñado para 500 000 filas/hora (Bulk API v2), estrategia de importación de 2,1 M de cuentas",
      },
    },
    {
      slug: "fasha-apex-backend-optimization",
      result: {
        fr: "2 bugs corrigés (dont un blocage dès 100 commandes par compte), plus de 85 % de couverture",
        en: "2 bugs fixed (one blocked accounts past 100 orders), over 85% test coverage",
        es: "2 errores corregidos (uno bloqueaba las cuentas con más de 100 pedidos), más del 85 % de cobertura",
      },
    },
  ],
  itops: [
    {
      slug: "portfolio-devops-operations",
      result: {
        fr: "5 workflows automatisés, 4 contrôles de santé quotidiens, 6 playbooks d'incident",
        en: "5 automated workflows, 4 daily health checks, 6 incident playbooks",
        es: "5 workflows automatizados, 4 comprobaciones de salud diarias, 6 playbooks de incidentes",
      },
    },
    {
      slug: "workstation-mass-deployment",
      result: {
        fr: "264 postes Dell : 64 réimagés (Sysprep), 200 enrôlés via Windows Autopilot",
        en: "264 Dell devices: 64 re-imaged (Sysprep), 200 enrolled through Windows Autopilot",
        es: "264 equipos Dell: 64 reinstalados (Sysprep), 200 inscritos mediante Windows Autopilot",
      },
    },
    {
      slug: "it-ops-virtualization-lab",
      result: {
        fr: "4 machines virtuelles, Windows Server 2022 : AD DS, DNS, DHCP, GPO et installation des postes par PXE",
        en: "4 virtual machines, Windows Server 2022: AD DS, DNS, DHCP, GPO and PXE workstation installs",
        es: "4 máquinas virtuales, Windows Server 2022: AD DS, DNS, DHCP, GPO e instalación de equipos por PXE",
      },
    },
    {
      slug: "incident-response-playbook",
      result: {
        fr: "7 playbooks, 219 actions à cocher, techniques MITRE ATT&CK vérifiées",
        en: "7 playbooks, 219 checklist actions, verified MITRE ATT&CK techniques",
        es: "7 playbooks, 219 acciones verificables, técnicas MITRE ATT&CK comprobadas",
      },
    },
  ],
};
