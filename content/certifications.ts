// Certifications & Diplomas Data
export interface Certification {
  id: string;
  name: string;
  issuer: string;
  badgeUrl: string;
  credentialUrl?: string;
  earnedDate: string;
  expirationDate?: string;
  description: string;
  skills: string[];
}

export const certifications: Certification[] = [
  {
    id: 'sf-platform-foundations',
    name: 'Salesforce Certified Platform Foundations',
    issuer: 'Salesforce',
    badgeUrl: '/certifications/sf-platform-foundations-badge.webp',
    credentialUrl: 'https://www.salesforce.com/trailblazer/aidahoumane',
    earnedDate: 'Dec 2026',
    description: 'Salesforce platform fundamentals: ecosystem, navigation, data model, reports and dashboards.',
    skills: ['Salesforce Ecosystem', 'Navigation', 'Data Model', 'Reports & Dashboards']
  },
  {
    id: 'dev-concepteur-logiciel-openclassrooms',
    name: 'Développeur Concepteur Logiciel',
    issuer: 'OpenClassrooms',
    badgeUrl: '/certifications/dev-concepteur-badge.webp',
    earnedDate: 'Oct 2025',
    description: 'RNCP Level 6 professional title (Bac+3/4 equivalent) in software design and development. Salesforce specialization: Apex, Flows, data modeling, CI/CD with Salesforce CLI and GitHub Actions, LWC, security, and permission sets.',
    skills: ['Apex', 'Salesforce Flows', 'LWC', 'Data Modeling', 'CI/CD', 'GitHub Actions', 'Salesforce CLI', 'API Integration', 'Security & Permissions', 'Automated Testing']
  },
  {
    id: 'tssr-greta-valdoise',
    name: 'Higher Technician in Systems & Networks',
    issuer: 'GRETA du Val d\'Oise',
    badgeUrl: '/certifications/systems-networks-badge.webp',
    earnedDate: 'Jun 2023',
    description: 'RNCP Level 5 (Bac+2) in systems and network administration. Two one-month internships at MIDRANGE Group: deployment of 264 workstations (64 re-imaged with Sysprep, 200 via Windows Autopilot), VMware Workstation 17, Windows Server 2022, AD DS, DNS, DHCP, WDS, GPO, PXE, Acronis Cyber Protect Cloud, Datto RMM. pfSense/Squid practised in personal labs.',
    skills: ['Windows Server 2022', 'Active Directory', 'DNS', 'DHCP', 'WDS', 'GPO', 'PXE Deployment', 'VMware Workstation 17', 'pfSense', 'Squid Proxy', 'Acronis Cyber Protect', 'Datto RMM', 'Windows Autopilot', 'Sysprep', 'Blancco Secure Erase', 'Splashtop', 'Autotask', 'Webroot']
  },
  {
    id: 'tai-greta-valdoise',
    name: 'IT Support Technician',
    issuer: 'GRETA du Val d\'Oise — Lycée Louis Jouvet',
    badgeUrl: '/certifications/tai-badge.webp',
    earnedDate: 'Jul 2022',
    description: 'RNCP Level 4 (Bac) in IT support and user assistance. Training at Lycée Louis Jouvet (Taverny). Covers Windows 10 installation, VirtualBox virtualization (training 2022), TP-Link network configuration, Active Directory roaming profiles, and hardware/software support.',
    skills: ['Windows 10', 'VirtualBox (formation 2022)', 'Active Directory', 'Roaming Profiles', 'WiFi Configuration', 'AOMEI Partition Assistant', 'Hardware Diagnosis', 'User Support', 'Messaging Configuration']
  },
  {
    id: 'linguaskill-cambridge',
    name: 'Linguaskill Business — C1 listening / B2 reading',
    issuer: 'Cambridge Assessment English',
    badgeUrl: '/certifications/linguaskill-badge.webp',
    credentialUrl: 'https://results.linguaskill.com',
    earnedDate: 'Apr 2021',
    description: 'Cambridge Business English certification. Score: 180+ (C1) in listening comprehension, 179 (B2) in reading comprehension. Issued via Astrolabe Formation PFD.',
    skills: ['Business English', 'Listening Comprehension', 'Reading Comprehension', 'Professional Communication']
  },
  {
    id: 'inside-lvmh',
    name: 'Inside LVMH Certificate — Creation & Branding, Retail & Client Experience',
    issuer: 'LVMH',
    badgeUrl: '/certifications/inside-lvmh-badge.webp',
    earnedDate: 'Dec 2026',
    description: "LVMH's online programme: the LVMH ecosystem, the fundamentals of the luxury industry and its key challenges, with a specialization in creation & branding, retail and client experience.",
    skills: ['Luxury Industry', 'LVMH Ecosystem', 'Creation & Branding', 'Retail', 'Client Experience']
  }
];

// Booked exam sessions (Salesforce test center, Europe/Paris). Update after
// each result: move the certification to `certifications` once earned.
// `taken` is set by hand, never by the calendar: a session can be postponed.
// Set it to true once the exam has really been taken: the site then says "exam
// taken, result pending". `iso` only feeds __tests__/scheduled-exams.test.ts,
// which fails a week after the date as a reminder to record the result (FAQ,
// About page, this file) or the new date.
export const SCHEDULED_EXAMS = {
  // `iso` is the last day of the exam month, not the exam day: it only drives
  // the reminder. The site and the CVs say "January 2027".
  platformAdministrator: { iso: "2027-01-31", taken: false as boolean, fr: "en janvier 2027", en: "January 2027", es: "enero de 2027" },
} as const;

export type ScheduledExam = (typeof SCHEDULED_EXAMS)[keyof typeof SCHEDULED_EXAMS];

/**
 * True once every booked exam is confirmed as taken (`taken: true` above).
 * From then on, the "exam scheduled for January 2027" wordings of
 * messages/*.json are rewritten to "taken, result pending"
 * (lib/i18n/examTakenOverrides.ts).
 */
export function areScheduledExamsTaken(): boolean {
  return Object.values(SCHEDULED_EXAMS).every((exam) => exam.taken);
}

/** "Examen prévu en janvier 2027", or "Examen passé en janvier 2027 — résultat à venir" once confirmed. */
export function examTargetLabel(exam: ScheduledExam, locale: string): string {
  const { taken } = exam;
  if (locale === "fr") return taken ? `Examen passé ${exam.fr} — résultat à venir` : `Examen prévu ${exam.fr}`;
  if (locale === "es") return taken ? `Examen realizado en ${exam.es} — resultado pendiente` : `Examen previsto para ${exam.es}`;
  return taken ? `Exam taken in ${exam.en} — result pending` : `Exam planned for ${exam.en}`;
}

export const upcomingCertifications: string[] = [
  'Salesforce Platform Administrator — examen prévu en janvier 2027',
  'Salesforce Platform App Builder — 2027',
  'Salesforce Platform Developer (ex-Platform Developer I) — 2027',
  'CompTIA Security+ (SY0-701) — 2027',
];

export const trailheadProfile = {
  rank: "Expeditioner",
  badges: 96,
  points: 60175,
  trails: 16,
  superbadges: 0,
  // Final URL: trailblazer.me/id/… is a retired domain that redirects (302) here.
  profileUrl: 'https://www.salesforce.com/trailblazer/aidahoumane',
  nextRank: {
    name: "Ranger",
    badgesNeeded: 4,
  },
};
