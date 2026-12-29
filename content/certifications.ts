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
    id: 'dev-concepteur-logiciel-openclassrooms',
    name: 'Développeur Concepteur Logiciel',
    issuer: 'OpenClassrooms',
    badgeUrl: '/certifications/dev-concepteur-badge.png',
    earnedDate: 'Oct 2025',
    description: 'RNCP Level 6 professional title (Bac+3/4 equivalent) in software design and development. Salesforce specialization: Apex, Flows, data modeling, CI/CD with Salesforce CLI and GitHub Actions, LWC, security, and permission sets.',
    skills: ['Apex', 'Salesforce Flows', 'LWC', 'Data Modeling', 'CI/CD', 'GitHub Actions', 'Salesforce CLI', 'API Integration', 'Security & Permissions', 'Automated Testing']
  },
  {
    id: 'tssr-greta-valdoise',
    name: 'Higher Technician in Systems & Networks',
    issuer: 'GRETA du Val d\'Oise',
    badgeUrl: '/certifications/systems-networks-badge.png',
    earnedDate: 'Jun 2023',
    description: 'RNCP Level 5 (Bac+2) in systems and network administration. Two one-month internships at MIDRANGE Group: deployment of 264 workstations (64 re-imaged with Sysprep, 200 via Windows Autopilot), VMware Workstation 17, Windows Server 2022, AD DS, DNS, DHCP, WDS, GPO, PXE, Acronis Cyber Protect Cloud, Datto RMM. pfSense/Squid practised in personal labs.',
    skills: ['Windows Server 2022', 'Active Directory', 'DNS', 'DHCP', 'WDS', 'GPO', 'PXE Deployment', 'VMware Workstation 17', 'pfSense', 'Squid Proxy', 'Acronis Cyber Protect', 'Datto RMM', 'Windows Autopilot', 'Sysprep', 'Blancco Secure Erase', 'Splashtop', 'Autotask', 'Webroot']
  },
  {
    id: 'tai-greta-valdoise',
    name: 'IT Support Technician',
    issuer: 'GRETA du Val d\'Oise — Lycée Louis Jouvet',
    badgeUrl: '/certifications/tai-badge.png',
    earnedDate: 'Jul 2022',
    description: 'RNCP Level 4 (Bac) in IT support and user assistance. Training at Lycée Louis Jouvet (Taverny). Covers Windows 10 installation, VirtualBox virtualization (training 2022), TP-Link network configuration, Active Directory roaming profiles, and hardware/software support.',
    skills: ['Windows 10', 'VirtualBox (formation 2022)', 'Active Directory', 'Roaming Profiles', 'WiFi Configuration', 'AOMEI Partition Assistant', 'Hardware Diagnosis', 'User Support', 'Messaging Configuration']
  },
  {
    id: 'sf-platform-foundations',
    name: 'Salesforce Certified Platform Foundations',
    issuer: 'Salesforce',
    badgeUrl: '/certifications/sf-platform-foundations-badge.png',
    // credentialUrl: add the public verification link once Salesforce has
    // published the credential (about 48 h after the exam).
    earnedDate: 'Dec 2026',
    description: 'Salesforce platform fundamentals: ecosystem, navigation, data model, reports and dashboards.',
    skills: ['Salesforce Ecosystem', 'Navigation', 'Data Model', 'Reports & Dashboards']
  },
  {
    id: 'linguaskill-cambridge',
    name: 'Linguaskill Business — C1',
    issuer: 'Cambridge Assessment English',
    badgeUrl: '/certifications/linguaskill-badge.png',
    credentialUrl: 'https://results.linguaskill.com',
    earnedDate: 'Apr 2021',
    description: 'Cambridge Business English certification. Score: 180+ (C1) in listening comprehension, 179 (B2) in reading comprehension. Issued via Astrolabe Formation PFD.',
    skills: ['Business English', 'Listening Comprehension', 'Reading Comprehension', 'Professional Communication']
  },
  {
    id: 'inside-lvmh',
    name: 'Inside LVMH Certificate — Creation & Branding, Retail & Client Experience',
    issuer: 'LVMH',
    badgeUrl: '/certifications/inside-lvmh-badge.png',
    earnedDate: 'Dec 2026',
    description: "LVMH's online programme: the LVMH ecosystem, the fundamentals of the luxury industry and its key challenges, with a specialization in creation & branding, retail and client experience.",
    skills: ['Luxury Industry', 'LVMH Ecosystem', 'Creation & Branding', 'Retail', 'Client Experience']
  }
];

// Booked exam sessions (Salesforce test center, Europe/Paris). Update after
// each result: move the certification to `certifications` once earned.
// `iso` drives the label: once the day is over, /certifications shows
// "exam taken, result pending" instead of a date in the past, and
// __tests__/scheduled-exams.test.ts fails a week later as a reminder to
// record the result (FAQ, About page, this file).
export const SCHEDULED_EXAMS = {
  // `iso` stays exact (it drives the switch below) but is never displayed:
  // the site and the CVs only say "January 2027".
  platformAdministrator: { iso: "2027-01-13", fr: "en janvier 2027", en: "January 2027", es: "enero de 2027" },
} as const;

export type ScheduledExam = (typeof SCHEDULED_EXAMS)[keyof typeof SCHEDULED_EXAMS];

/** True once the exam day is over in Paris time (the exam centre's zone). */
export function isExamPast(exam: ScheduledExam, now: Date = new Date()): boolean {
  // Day after the exam, 00:00 Europe/Paris. CET (UTC+1) applies in winter;
  // a fixed offset is enough for winter dates and avoids a timezone library.
  const dayAfter = new Date(`${exam.iso}T00:00:00+01:00`);
  dayAfter.setUTCDate(dayAfter.getUTCDate() + 1);
  return now.getTime() >= dayAfter.getTime();
}

/**
 * True once every booked exam is over (Paris time). From then on, the dated
 * "exam scheduled for January 2027" wordings of messages/*.json are
 * rewritten to "taken, results pending" (lib/i18n/examTakenOverrides.ts),
 * like the availability date (lib/availability.ts).
 */
export function areScheduledExamsPast(now: Date = new Date()): boolean {
  return Object.values(SCHEDULED_EXAMS).every((exam) => isExamPast(exam, now));
}

/** "Examen prévu en janvier 2027", or "Examen passé en janvier 2027 — résultat à venir" afterwards. */
export function examTargetLabel(exam: ScheduledExam, locale: string, now: Date = new Date()): string {
  const past = isExamPast(exam, now);
  if (locale === "fr") return past ? `Examen passé ${exam.fr} — résultat à venir` : `Examen prévu ${exam.fr}`;
  if (locale === "es") return past ? `Examen realizado en ${exam.es} — resultado pendiente` : `Examen previsto para ${exam.es}`;
  return past ? `Exam taken in ${exam.en} — result pending` : `Exam planned for ${exam.en}`;
}

export const upcomingCertifications: string[] = [
  'Salesforce Platform Administrator — examen prévu en janvier 2027',
  'Salesforce Platform App Builder — 2027',
  'Salesforce Platform Developer (ex-Platform Developer I) — 2027',
  'CompTIA Security+ (SY0-701) — 2027',
];

export const trailheadProfile = {
  rank: "Expeditioner",
  badges: 94,
  points: 59775,
  trails: 14,
  superbadges: 0,
  // Final URL: trailblazer.me/id/… is a retired domain that redirects (302) here.
  profileUrl: 'https://www.salesforce.com/trailblazer/aidahoumane',
  nextRank: {
    name: "Ranger",
    badgesNeeded: 6,
  },
};
