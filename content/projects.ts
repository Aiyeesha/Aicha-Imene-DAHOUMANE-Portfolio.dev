// SOURCE OF TRUTH — hand-edit this file.
// Per-slug project card metadata (track, categories, tags, badge, flags,
// featured, sort_order, status, repo/live URLs, EN title/excerpt).
// Per-locale title/heroSubtitle/sections + gallery live in content/projectDetails.ts.
// Deep case studies live in content/projects/<slug>/<locale>.mdx.
// Images: public/projects/<slug>/. Read path: lib/data/projectsSource.ts.

import type { ProjectNature, ProjectPeriod } from "@/lib/projectNature";

export type Project = {
  slug: string;
  title: string | null;
  excerpt: string | null;
  track: string | null;
  categories: string[];
  tags: string[];
  badge?: { label: string; tone?: string; color?: string };
  pdfUrl?: string;
  repoUrl?: string;
  liveUrl?: string;
  techStack?: string[];
  updatedAt?: string;
  highlights?: string[];
  featured: boolean;
  sortOrder: number;
  status: string;
  isBridge?: boolean;
  isSecurity?: boolean;
  /** Project nature (job, training, internship, personal, reconstructed); see lib/projectNature.ts. */
  nature: ProjectNature;
  /** Project-specific period, when known and different from its nature's. */
  period?: ProjectPeriod;
};

export const projects: Project[] = [
  {
    "slug": "hardware-upgrade-hp-laptop",
    "nature": "personal",
    "title": "HP Laptop Hardware Upgrade — RAM & SSD",
    "excerpt": "Full hardware upgrade of an HP laptop: sourced compatible 32 GB DDR4 RAM and 2 TB Samsung SSD, Acronis drive clone for zero data loss, disassembly and post-upgrade validation.",
    "track": "itops",
    "categories": [
      "IT Ops",
      "Hardware",
      "Maintenance"
    ],
    "tags": [
      "IT Ops",
      "Windows",
      "Hardware",
      "Backup"
    ],
    "badge": {
      "tone": "personal",
      "label": "PERSONAL PROJECT"
    },
    "techStack": [
      "Acronis True Image",
      "Samsung SSD",
      "DDR4 RAM",
      "Windows Update"
    ],
    "highlights": [
      "RAM: 16 GB → 32 GB (2 × 16 GB DDR4), no reinstall required",
      "Storage: 500 GB HDD → 2 TB Samsung SSD",
      "Acronis clone: original system preserved on new SSD, zero data loss",
      "Component compatibility verified before purchase",
      "Full driver and Windows update pass post-upgrade"
    ],
    "featured": false,
    "sortOrder": 70,
    "status": "draft"
  },
  {
    "slug": "hemebiotech-java-debug",
    "nature": "openclassrooms",
    "title": "Java debugging & refactor (Heme Biotech)",
    "excerpt": "Bugfix and refactor of a Java symptom analytics app: correct counts, alphabetic output, and a maintainable OOP architecture.",
    "track": "itops",
    "categories": [
      "Java",
      "Quality",
      "Development"
    ],
    "tags": [
      "Debugging",
      "OOP",
      "Git",
      "Javadoc"
    ],
    "badge": {
      "tone": "training",
      "label": "TRAINING PROJECT"
    },
    "repoUrl": "https://github.com/Aiyeesha/Hemebiotech",
    "techStack": [
      "Java",
      "Maven",
      "JUnit",
      "Debugging",
      "IntelliJ IDEA",
      "Log4j"
    ],
    "updatedAt": "2025-02-04T00:00:00+00:00",
    "highlights": [
      "Bug fixed via Map.merge() aggregation inside a TreeMap, which solves both counting and alphabetical sorting in a single structure",
      "Refactored into 4 classes + 2 interfaces (ISymptomReader/ISymptomWriter): reading, counting and writing separated",
      "Full Javadoc + public GitHub repository (fork of the OpenClassrooms template)"
    ],
    "featured": false,
    "sortOrder": 200,
    "status": "draft"
  },
  {
    "slug": "homelab-cowrie-honeypot",
    "nature": "personal",
    "period": { "fr": "juil. 2026", "en": "Jul 2026", "es": "jul. 2026" },
    "title": "SSH/Telnet Honeypot with Cowrie",
    "excerpt": "Deployed a Cowrie honeypot on an isolated VMware lab to capture, log, and analyze an SSH brute-force attack: including a full rebuild of the attacker machine after a real incident.",
    "track": "itops",
    "categories": [
      "IT Ops",
      "Security",
      "Network"
    ],
    "tags": [
      "Honeypot",
      "Cowrie",
      "SSH",
      "Brute Force",
      "Log Analysis",
      "Blue Team",
      "Red Team"
    ],
    "badge": {
      "tone": "personal",
      "label": "PERSONAL PROJECT"
    },
    "techStack": [
      "Kali Linux",
      "Cowrie",
      "VMware Workstation Pro",
      "Python",
      "Hydra",
      "iptables",
      "jq"
    ],
    "highlights": [
      "Cowrie honeypot deployed and isolated on a dedicated VMnet2 network",
      "Hydra brute-force attack executed and analyzed (3 passwords recovered, then 15 accepted with the rockyou list)",
      "17 attacker commands captured and parsed with jq",
      "Attacker VM fully rebuilt after a lab lockout incident"
    ],
    "featured": false,
    "sortOrder": 22,
    "status": "published",
    "isSecurity": true
  },
  {
    "slug": "homelab-network-sniffing",
    "nature": "personal",
    "title": "Network Sniffing: tcpdump, Wireshark & Scapy",
    "excerpt": "Captured and analyzed network traffic on an isolated lab to demonstrate why unencrypted protocols (HTTP, FTP) expose data in plaintext: including a custom Python sniffer built with Scapy.",
    "track": "itops",
    "categories": [
      "IT Ops",
      "Security",
      "Network"
    ],
    "tags": [
      "Sniffing",
      "Wireshark",
      "tcpdump",
      "Scapy",
      "Network Security",
      "Blue Team"
    ],
    "badge": {
      "tone": "personal",
      "label": "PERSONAL PROJECT"
    },
    "techStack": [
      "Kali Linux",
      "tcpdump",
      "Wireshark",
      "Scapy",
      "Python",
      "vsftpd"
    ],
    "highlights": [
      "ARP/ICMP, HTTP, and FTP traffic captured and analyzed on an isolated lab",
      "FTP credentials intercepted in plaintext (USER/PASS visible without any cracking tool)",
      "Custom Python network sniffer built with Scapy, tested on live traffic"
    ],
    "featured": false,
    "sortOrder": 0,
    "status": "published",
    "isSecurity": true
  },
  {
    "slug": "homelab-password-cracking-lab",
    "nature": "personal",
    "period": { "fr": "juil. 2026", "en": "Jul 2026", "es": "jul. 2026" },
    "title": "Password Cracking: Hashing, Salting & Stretching",
    "excerpt": "Hands-on study of password storage (hashing, salting, stretching) with John the Ripper and Hashcat, including a measured MD5 vs bcrypt benchmark and full troubleshooting of a GPU-less Hashcat environment.",
    "track": "itops",
    "categories": [
      "IT Ops",
      "Security"
    ],
    "tags": [
      "Password Cracking",
      "Hashing",
      "John the Ripper",
      "Hashcat",
      "Cryptography",
      "OpenCL"
    ],
    "badge": {
      "tone": "personal",
      "label": "PERSONAL PROJECT"
    },
    "techStack": [
      "Kali Linux",
      "John the Ripper",
      "Hashcat",
      "OpenSSL",
      "Mesa OpenCL",
      "rockyou.txt"
    ],
    "highlights": [
      "Measured MD5 vs bcrypt benchmark (~25,900x factor)",
      "Full OpenCL/Mesa troubleshooting chain resolved without a dedicated GPU",
      "Multi-user case study: weak password cracked, long passphrase stayed out of reach",
      "Dictionary, rule-based, mask and brute-force attacks all documented"
    ],
    "featured": false,
    "sortOrder": 0,
    "status": "published",
    "isSecurity": true
  },
  {
    "slug": "it-ops-disk-backup",
    "nature": "greta_tai",
    "title": "Disk Partitioning & Backup (AOMEI + Windows Server Backup)",
    "excerpt": "Backup strategy on VMs: partition resize with AOMEI Partition Assistant, full disk image with AOMEI Backupper Standard, and scheduled Windows Server Backup on a Windows Server 2012 VM.",
    "track": "itops",
    "categories": [
      "IT Ops",
      "Backup",
      "Systems"
    ],
    "tags": [
      "AOMEI",
      "Backup",
      "Windows Server",
      "Windows"
    ],
    "badge": {
      "tone": "training",
      "label": "TRAINING LAB"
    },
    "techStack": [
      "AOMEI Backupper",
      "Windows Server Backup",
      "Disk Management",
      "Partitioning"
    ],
    "highlights": [
      "Resized partition E: (50 GB → 47.71 GB) on a virtual disk using AOMEI Partition Assistant",
      "Created a full disk image backup with AOMEI Backupper Standard: operation completed successfully",
      "Installed the Windows Server Backup feature via Server Manager on Windows Server 2012",
      "Configured a scheduled daily VSS backup (14:00) to a dedicated virtual disk (22.67 GB transferred)",
      "Supervised training exercise: Greta du Val d'Oise, Lycée Louis Jouvet (Taverny)"
    ],
    "featured": false,
    "sortOrder": 80,
    "status": "draft"
  },
  {
    "slug": "it-ops-roaming-profiles",
    "nature": "greta_tai",
    "title": "Configuring AD DS Roaming Profiles",
    "excerpt": "Roaming profile infrastructure on ebtai.fr domain: shared folder with Modify permissions for EBTAI\\Utilisateurs, AD profile path configured, and profile auto-creation validated on user login.",
    "track": "itops",
    "categories": [
      "IT Ops",
      "Identity",
      "Systems"
    ],
    "tags": [
      "AD DS",
      "Roaming Profiles",
      "Windows Server"
    ],
    "badge": {
      "tone": "training",
      "label": "TRAINING LAB"
    },
    "techStack": [
      "Active Directory",
      "Windows Server",
      "Group Policy",
      "AD DS",
      "SYSVOL"
    ],
    "highlights": [
      "Created shared folder \"Profil itinérant\" on the server with permissions: EBTAI\\\\Utilisateurs (Modify + Read)",
      "Configured NTFS Full Control permissions for profile folder ownership",
      "Set user profile path in AD Users & Computers: \\\\DC1\\Profil itinérants\\%username%",
      "Verified roaming profile creation: technicien.tai.V6 folder appeared in share after first client login",
      "Domain: ebtai.fr, supervised training exercise"
    ],
    "featured": false,
    "sortOrder": 110,
    "status": "draft"
  },
  {
    "slug": "it-ops-virtualization-lab",
    "nature": "greta_tssr",
    "title": "Maintaining a Virtualized IT Environment",
    "excerpt": "Full virtual infrastructure on VMware Workstation Pro 17: 4 VMs running AD DS, DNS, DHCP, WDS and a Windows file share on a private 192.168.100.0/24 LAN.",
    "track": "itops",
    "categories": [
      "IT Ops",
      "Systems",
      "Virtualization"
    ],
    "tags": [
      "VMware",
      "Windows Server",
      "AD DS",
      "DHCP",
      "Roaming Profiles",
      "Deployment",
      "Windows"
    ],
    "badge": {
      "tone": "training",
      "label": "TRAINING LAB"
    },
    "techStack": [
      "VMware",
      "Hyper-V",
      "VirtualBox",
      "Virtualization",
      "Windows Server",
      "Snapshots"
    ],
    "highlights": [
      "Designed the full network architecture on a VMware NAT segment (192.168.100.0/24)",
      "Deployed AD DS, DNS, DHCP, and WDS roles on a single Windows Server 2022 VM",
      "Automated OS provisioning via PXE boot (WDS + DHCP option 060 PXEClient)",
      "Applied GPOs, roaming profiles, and a mapped shared drive (\\\\DCAD22\\Partage)",
      "Joined a Windows 10 client to the domain with admin-controlled WDS approval"
    ],
    "featured": true,
    "sortOrder": 50,
    "status": "published"
  },
  {
    "slug": "it-ops-workstation-setup",
    "nature": "greta_tai",
    "title": "Workstation Setup: Windows 10 Install & Software Deployment",
    "excerpt": "Full workstation provisioning: clean Windows 10 install with custom partition, French OOBE configuration, then automated multi-app deployment using Ninite + Office 2016 in parallel.",
    "track": "itops",
    "categories": [
      "IT Ops",
      "Deployment",
      "Software"
    ],
    "tags": [
      "Windows",
      "Deployment"
    ],
    "badge": {
      "tone": "training",
      "label": "TRAINING LAB"
    },
    "techStack": [
      "Windows 10",
      "SCCM",
      "Software Deployment",
      "IT Support",
      "Ghost",
      "Sysprep"
    ],
    "highlights": [
      "Modified BIOS boot order to boot from USB and performed a clean Windows 10 Pro 64-bit install",
      "Verified drivers (audio, network, GPU) post-installation",
      "Deployed multiple applications simultaneously via Ninite (no toolbars, unattended)",
      "Installed Office 2016 Professional Plus with activation key provided by trainer",
      "Configured backup, personalization, and user account settings to finalize the workstation"
    ],
    "featured": false,
    "sortOrder": 90,
    "status": "draft"
  },
  {
    "slug": "parkit-java-testing",
    "nature": "openclassrooms",
    "title": "Java testing & TDD feature delivery (Parkit)",
    "excerpt": "TDD-driven feature delivery (30-min free parking + 5% recurring discount), bugfixes and a full unit + integration test suite with JaCoCo/Surefire evidence.",
    "track": "itops",
    "categories": [
      "Java",
      "Testing",
      "Development"
    ],
    "tags": [
      "JUnit",
      "Mockito",
      "TDD",
      "Maven",
      "JaCoCo",
      "Surefire"
    ],
    "badge": {
      "tone": "training",
      "label": "TRAINING PROJECT"
    },
    "repoUrl": "https://github.com/Aiyeesha/ParkingSystem",
    "techStack": [
      "Java",
      "JUnit 5",
      "Mockito",
      "TDD",
      "Maven",
      "IntelliJ IDEA"
    ],
    "updatedAt": "2025-02-04T00:00:00+00:00",
    "highlights": [
      "TDD feature delivery (free + discount rules)",
      "Unit + integration test suite (JUnit/Mockito)",
      "JaCoCo/Surefire evidence for coverage and runs"
    ],
    "featured": false,
    "sortOrder": 210,
    "status": "draft"
  },
  {
    "slug": "pochlib-ui",
    "nature": "openclassrooms",
    "title": "SPA front-end UI (Poch'Lib)",
    "excerpt": "Single-page, mobile-first UI built from functional specs and wireframes: book search/add, list display/removal, DOM updates and Fetch-based API integration.",
    "track": "itops",
    "categories": [
      "Front-end",
      "UI/UX",
      "Development"
    ],
    "tags": [
      "HTML",
      "Sass",
      "JavaScript",
      "SPA",
      "Responsive",
      "Fetch",
      "DOM"
    ],
    "badge": {
      "tone": "training",
      "label": "TRAINING PROJECT"
    },
    "repoUrl": "https://github.com/Aiyeesha/PochLib",
    "liveUrl": "https://aiyeesha.github.io/PochLib/",
    "techStack": [
      "React",
      "JavaScript",
      "HTML",
      "CSS",
      "REST API",
      "SPA"
    ],
    "updatedAt": "2025-02-04T00:00:00+00:00",
    "highlights": [
      "Mobile-first SPA built from wireframes and functional specs, with zero JS framework",
      "Google Books API integration (Fetch) + list persistence via sessionStorage",
      "Code split into 3 ES6 modules (application.js, search.js, util.js) + structured SASS"
    ],
    "featured": false,
    "sortOrder": 220,
    "status": "draft"
  },
  {
    "slug": "python-network-scanner",
    "nature": "personal",
    "period": { "fr": "févr. – nov. 2026", "en": "Feb – Nov 2026", "es": "feb. – nov. 2026" },
    "title": "Port Scanner — Async TCP Scanner & Detection Lab",
    "excerpt": "Zero-dependency asyncio TCP port scanner, secure by default (private networks only), that rates every open service by risk with a defensive recommendation: plus a hardened local web UI and a Blue Team detection kit (Wireshark, Suricata, Sigma) replayed in CI.",
    "track": "itops",
    "categories": [
      "Security",
      "Network",
      "Development"
    ],
    "tags": [
      "Python",
      "asyncio",
      "Network Security",
      "Blue Team",
      "Suricata",
      "Sigma",
      "MITRE ATT&CK",
      "GitHub Actions"
    ],
    "badge": {
      "tone": "personal",
      "label": "PERSONAL PROJECT"
    },
    "repoUrl": "https://github.com/Aiyeesha/port-scanner",
    "techStack": [
      "Python",
      "asyncio",
      "pytest",
      "Ruff",
      "Suricata",
      "Sigma",
      "Wireshark",
      "GitHub Actions"
    ],
    "updatedAt": "2026-11-04",
    "highlights": [
      "Async TCP connect scan with bounded concurrency and a secure-by-default target guard",
      "~50 service profiles with risk level and defensive recommendation",
      "Hardened local web UI: per-launch token, Host/Origin checks, strict CSP",
      "Suricata and Sigma rules replayed on lab captures in CI (MITRE ATT&CK T1046)"
    ],
    "featured": false,
    "sortOrder": 240,
    "status": "published",
    "isSecurity": true
  },
  {
    "slug": "python-password-checker",
    "nature": "personal",
    "period": { "fr": "févr. – nov. 2026", "en": "Feb – Nov 2026", "es": "feb. – nov. 2026" },
    "title": "Password Checker — Strength & Breach Analyzer",
    "excerpt": "Zero-dependency Python CLI and bilingual web app estimating a password's effective entropy (common words, leet speak, keyboard walks, sequences) and checking breaches via the Pwned Passwords k-anonymity API: only 5 hash characters ever leave the device.",
    "track": "itops",
    "categories": [
      "Security",
      "Development"
    ],
    "tags": [
      "Python",
      "TypeScript",
      "Security",
      "k-anonymity",
      "HaveIBeenPwned",
      "CLI",
      "GitHub Actions",
      "CSP"
    ],
    "badge": {
      "tone": "personal",
      "label": "PERSONAL PROJECT"
    },
    "repoUrl": "https://github.com/Aiyeesha/password-checker",
    "liveUrl": "https://aiyeesha.github.io/password-checker/",
    "techStack": [
      "Python",
      "TypeScript",
      "Web Crypto API",
      "pytest",
      "Node.js test runner",
      "GitHub Actions",
      "GitHub Pages"
    ],
    "updatedAt": "2026-11-11",
    "highlights": [
      "Effective entropy: dictionary, leet speak, keyboard walks, sequences",
      "k-anonymity breach check: only 5 SHA-1 characters sent",
      "Bilingual web app with strict CSP on GitHub Pages",
      "77 Python + 48 TypeScript tests, 22 cases shared by both engines"
    ],
    "featured": false,
    "sortOrder": 230,
    "status": "published",
    "isSecurity": true
  },
  {
    "slug": "risk-assessment-matrix",
    "nature": "personal",
    "period": { "fr": "mai – nov. 2026", "en": "May – Nov 2026", "es": "may. – nov. 2026" },
    "title": "Risk Assessment Matrix — ISO 27005 & EBIOS RM Risk Register",
    "excerpt": "A methodical risk register for small and mid-sized organisations, aligned with ISO/IEC 27005:2022 and EBIOS Risk Manager: a configurable, CI-checked method (5×5 and EBIOS RM 4×4 presets), inherent and residual risk, formal acceptance by the right authority, reviews, with self-contained HTML reports, safe CSV import/export and a web interface.",
    "track": "itops",
    "categories": [
      "Risk Management",
      "Security",
      "Development"
    ],
    "tags": [
      "Risk Assessment",
      "GRC",
      "ISO/IEC 27005",
      "ISO/IEC 27001",
      "EBIOS RM",
      "MITRE ATT&CK",
      "Python",
      "TypeScript"
    ],
    "badge": {
      "tone": "personal",
      "label": "PERSONAL PROJECT"
    },
    "repoUrl": "https://github.com/Aiyeesha/risk-assessment-matrix",
    "liveUrl": "https://aiyeesha.github.io/risk-assessment-matrix/",
    "techStack": [
      "Python",
      "TOML",
      "pytest",
      "TypeScript",
      "Node.js test runner",
      "GitHub Actions",
      "GitHub Pages"
    ],
    "updatedAt": "2026-11-08",
    "highlights": [
      "Configurable method in TOML, validated in CI: 5×5 (ISO/IEC 27005) and EBIOS RM 4×4 presets",
      "Formal acceptance enforced: right authority, maximum duration, expiry warnings",
      "Self-contained HTML reports under a strict CSP, CSV import/export protected against formula injection",
      "Web interface: clickable inherent/residual heat maps, filters, action plan and review schedule"
    ],
    "featured": false,
    "sortOrder": 275,
    "status": "published",
    "isSecurity": true
  },
  {
    "slug": "security-monitoring-dashboard",
    "nature": "personal",
    "period": { "fr": "mai – juil. 2026", "en": "May – Jul 2026", "es": "may. – jul. 2026" },
    "title": "Security Monitoring Dashboard (FastAPI + React)",
    "excerpt": "Full-stack security monitoring dashboard built with FastAPI and React/TypeScript. Streams security events in real time via WebSocket, classifies alerts by severity, and tracks MTTR: now with SQLite persistence, API-key-protected ingestion, and a Pytest test suite.",
    "track": "itops",
    "categories": [
      "Security",
      "Monitoring"
    ],
    "tags": [
      "FastAPI",
      "React",
      "WebSocket",
      "SQLite",
      "Pytest"
    ],
    "badge": {
      "tone": "personal",
      "label": "PERSONAL PROJECT"
    },
    "techStack": [
      "Python",
      "FastAPI",
      "SQLAlchemy",
      "SQLite",
      "React",
      "TypeScript",
      "WebSocket",
      "Vite",
      "Docker",
      "Pytest"
    ],
    "highlights": [
      "Real-time security event streaming via WebSocket",
      "Alert severity classification: Critical / High / Medium / Low / Info",
      "SQLite persistence + API-key-protected ingestion (added in a backend restructure)",
      "Pytest suite covering events and metrics endpoints",
      "Dark-theme responsive UI: one-command Docker Compose deployment"
    ],
    "featured": false,
    "sortOrder": 280,
    "status": "published",
    "isSecurity": true
  },
  {
    "slug": "second-brain-claude-code",
    "nature": "personal",
    "title": "Second Brain 2.0 — Claude Code + Notion",
    "excerpt": "Persistent memory system coupling Claude Code CLI and Notion: the AI automatically reads and enriches a personal knowledge base between sessions.",
    "track": "itops",
    "categories": [],
    "tags": [
      "Claude Code",
      "Notion",
      "MCP",
      "AI",
      "Productivity",
      "Automation"
    ],
    "badge": {
      "tone": "personal",
      "label": "Personal — In Progress"
    },
    "featured": false,
    "sortOrder": 5,
    "status": "draft"
  },
  {
    "slug": "it-ops-rmm-supervision",
    "nature": "internship",
    "title": "Infrastructure Monitoring with Datto RMM",
    "excerpt": "At MIDRANGE Group, I remotely supervised a fleet of 550+ devices daily in Datto RMM, closed antivirus coverage gaps via Quick Jobs, and delivered remote client support through Splashtop.",
    "track": "itops",
    "categories": [
      "IT Ops",
      "Operations",
      "IT Support"
    ],
    "tags": [
      "RMM",
      "Monitoring",
      "Windows",
      "User Support",
      "Ticketing"
    ],
    "badge": {
      "tone": "client",
      "label": "FIELD PRACTICE"
    },
    "techStack": [
      "Datto RMM",
      "Autotask",
      "Windows Server",
      "Monitoring",
      "ITSM"
    ],
    "highlights": [
      "I remotely monitored 550+ devices (desktops, laptops, servers) across multiple client sites via the Datto RMM dashboard",
      "I checked patch status, antivirus coverage, and software inventory for managed endpoints",
      "I deployed software components (MalwareBytes) remotely via Quick Jobs without on-site intervention",
      "I used Splashtop remote access to assist end users and troubleshoot issues on client machines",
      "I worked within the IT Operations team of a real MSP alongside a senior SysAdmin"
    ],
    "featured": false,
    "sortOrder": 10,
    "status": "draft"
  },
  {
    "slug": "workstation-mass-deployment",
    "nature": "internship",
    "title": "Mass Workstation Deployment — 264 Dell Devices",
    "excerpt": "At MIDRANGE Group, I provisioned a 264-device fleet end to end (64 repurposed Optiplex + 200 new Optiplex and Latitude): Blancco certified wipe, Sysprep imaging, and Windows Autopilot enrollment.",
    "track": "itops",
    "categories": [
      "IT Ops",
      "Deployment",
      "Endpoint"
    ],
    "tags": [
      "IT Ops",
      "Windows",
      "Deployment",
      "Security"
    ],
    "badge": {
      "tone": "client",
      "label": "FIELD PRACTICE"
    },
    "techStack": [
      "Windows Autopilot",
      "Dell ImageAssist",
      "Blancco",
      "Sysprep",
      "WinPE / DISM",
      "PowerShell"
    ],
    "highlights": [
      "I wiped 64 Dell Optiplex units with Blancco (NIST 800-88 erasure) and imaged them from a Sysprep golden image (WDS/PXE or WinPE USB key)",
      "I prepared 200 new Dell devices (Optiplex and Latitude) with Windows Autopilot before handover, collecting hardware hashes with Dell ImageAssist and PowerShell",
      "I generated a Blancco compliance certificate for every wiped device",
      "I applied BitLocker and Defender by following the company's internal documentation"
    ],
    "featured": true,
    "sortOrder": 20,
    "status": "published"
  },
  {
    "slug": "it-ops-incident-management",
    "nature": "internship",
    "title": "IT Incident Management — Autotask, Webroot & Datto RMM",
    "excerpt": "At MIDRANGE Group MSP, I took part in triaging and following up the team's client tickets in Autotask PSA (316 tickets), resolving part of them myself (Tier-1/2 support, remote resolution via Splashtop, time billing).",
    "track": "itops",
    "categories": [
      "IT Ops",
      "IT Support"
    ],
    "tags": [
      "IT Ops",
      "ITSM",
      "Security",
      "RMM",
      "Windows"
    ],
    "badge": {
      "tone": "client",
      "label": "FIELD PRACTICE"
    },
    "techStack": [
      "Autotask",
      "Datto RMM",
      "Webroot",
      "ITSM",
      "Windows Server",
      "Ticketing"
    ],
    "highlights": [
      "I triaged incoming tickets in Autotask (phone / email / Datto RMM agent)",
      "I diagnosed issues remotely via Datto RMM: no on-site intervention needed",
      "I resolved a Webroot false positive by URL suppression from the management console",
      "I restored client access without reinstalling or reconfiguring Webroot",
      "I documented every resolution in an Autotask time entry for billing and audit trail"
    ],
    "featured": false,
    "sortOrder": 30,
    "status": "draft"
  },
  {
    "slug": "it-ops-acronis-backup",
    "nature": "internship",
    "title": "Backup monitoring with Acronis",
    "excerpt": "At MIDRANGE Group, I took part in the daily backup monitoring of 105 protected devices: reading the dashboard, looking for the cause of alerts and handling part of them.",
    "track": "itops",
    "categories": [
      "IT Ops",
      "Backup",
      "Operations"
    ],
    "tags": [
      "Acronis",
      "Backup",
      "Monitoring",
      "Windows Server"
    ],
    "badge": {
      "tone": "client",
      "label": "FIELD PRACTICE"
    },
    "techStack": [
      "Acronis Cyber Backup",
      "Windows Server",
      "Backup & Recovery",
      "Cloud Storage"
    ],
    "highlights": [
      "I followed the backup dashboard of 105 protected devices every day",
      "I looked for the cause of alerts: storage, offline server, backup plan or network",
      "I handled part of the alerts myself with the Acronis tools",
      "I observed the work done by the team on Cyber Protect Cloud and on the storage locations"
    ],
    "featured": false,
    "sortOrder": 40,
    "status": "published"
  },
  {
    "slug": "it-ops-network-security",
    "nature": "personal",
    "title": "Securing Internet Access with pfSense & Squid",
    "excerpt": "Network perimeter security lab: pfSense 2.6 VM as LAN gateway, firewall rules blocking server internet access, Squid + SquidGuard transparent proxy with URL filtering, LightSquid reporting and internal CA for HTTPS inspection.",
    "track": "itops",
    "categories": [
      "IT Ops",
      "Network",
      "Security"
    ],
    "tags": [
      "pfSense",
      "Squid",
      "Firewall",
      "Routing",
      "Security"
    ],
    "badge": {
      "tone": "personal",
      "label": "PERSONAL PROJECT"
    },
    "techStack": [
      "pfSense",
      "Squid Proxy",
      "Firewall",
      "Network Security",
      "FreeBSD"
    ],
    "highlights": [
      "Deployed pfSense 2.6 with dual NIC: WAN bridged to 4G modem, LAN on VMnet8 (192.168.100.0/24)",
      "Created IP aliases (SRV, Client) and firewall rules blocking servers from direct internet access",
      "Installed and configured Squid transparent proxy with SquidGuard URL filtering",
      "Generated a self-signed internal CA (Pfsense-CA) for HTTPS inspection",
      "Validated traffic control: server-to-internet blocked, LAN clients routed through proxy"
    ],
    "featured": false,
    "sortOrder": 50,
    "status": "published",
    "isSecurity": true
  },
  {
    "slug": "nextjs-admin-dashboard",
    "nature": "personal",
    "title": "Admin Dashboard — Next.js 16 + Supabase",
    "excerpt": "Secure admin dashboard protected by HTTP Basic Auth, powered by a Supabase service_role client. Visualize projects, contact messages, certifications and testimonials: no extra dependencies.",
    "track": "itops",
    "categories": [
      "Web",
      "Front-end",
      "Development"
    ],
    "tags": [
      "Next.js",
      "Supabase",
      "Dashboard",
      "Security",
      "Web"
    ],
    "badge": {
      "tone": "personal",
      "label": "PERSONAL PROJECT"
    },
    "repoUrl": "https://github.com/Aiyeesha/Aicha-Imene-DAHOUMANE-Portfolio.dev",
    "techStack": [
      "Next.js 16",
      "Supabase",
      "TypeScript",
      "Tailwind CSS",
      "HTTP Basic Auth",
      "Edge Runtime"
    ],
    "highlights": [
      "HTTP Basic Auth on Edge runtime (atob: no Buffer needed)",
      "Supabase service_role bypasses RLS to read private contact messages",
      "100% Server Components: zero client JavaScript",
      "No extra npm packages: proxy.ts + env vars is all it takes",
      "robots: index: false, never indexed by search engines"
    ],
    "featured": false,
    "sortOrder": 60,
    "status": "draft"
  },
  {
    "slug": "incident-management-dashboard",
    "nature": "personal",
    "title": "Incident Management Dashboard — Next.js, Supabase & TypeScript",
    "excerpt": "Admin-only tool that turns a written incident-response playbook into an operational workflow: create an incident by type, get an auto-generated response checklist grouped by phase, track completion and status in real time.",
    "track": "itops",
    "categories": [
      "IT Ops",
      "Incident Management",
      "Security"
    ],
    "tags": [
      "Next.js",
      "Supabase",
      "TypeScript",
      "PostgreSQL",
      "Security",
      "Dashboard"
    ],
    "badge": {
      "tone": "personal",
      "label": "Personal — In Progress"
    },
    "techStack": [
      "Next.js 16",
      "Supabase",
      "PostgreSQL",
      "TypeScript",
      "Server Actions",
      "Row Level Security"
    ],
    "highlights": [
      "Auto-generates a phase-grouped response checklist from a real incident-response playbook",
      "New Postgres tables with RLS deny-all: service_role access only, same pattern as the rest of /admin",
      "Server Actions re-check Basic Auth server-side, in addition to the existing middleware guard",
      "Pure progress/grouping functions kept free of server-only imports: unit-tested without mocks",
      "Covers all 6 incident types from the companion playbook repo: malware, ransomware, data breach, phishing, unauthorized access, DoS/DDoS"
    ],
    "featured": false,
    "sortOrder": 85,
    "status": "draft"
  },
  {
    "slug": "it-ops-wifi-config",
    "nature": "greta_tai",
    "title": "Wi-Fi Access Point Configuration (TP-Link)",
    "excerpt": "End-to-end TP-Link AP setup: WAN/LAN addressing, integrated DHCP server, SSID + WPA2-PSK security hardening, validated with a test device obtaining DHCP and reaching internet.",
    "track": "itops",
    "categories": [
      "IT Ops",
      "Network"
    ],
    "tags": [
      "Wi‑Fi",
      "DHCP",
      "Routing"
    ],
    "badge": {
      "tone": "training",
      "label": "TRAINING LAB"
    },
    "highlights": [
      "Connected to access point default IP and logged in with factory credentials",
      "Configured router mode: WAN IP via DHCP, LAN static IP with DHCP scope enabled",
      "Set up SSID, WPA2 security type, and Wi-Fi password",
      "Configured optional static DHCP leases using client MAC addresses",
      "Verified internet connectivity and access point status after saving configuration"
    ],
    "featured": false,
    "sortOrder": 100,
    "status": "draft"
  },
  {
    "slug": "it-ops-hardware-procurement",
    "nature": "greta_tai",
    "title": "Hardware Procurement: Drafting a Multi-PC Quote",
    "excerpt": "Full procurement workflow for a mid-range workstation: requirements analysis, B2B component research (LDLC Pro, Materiel.net), compatibility validation, and Excel quote under 1 000 € ex-VAT.",
    "track": "itops",
    "categories": [
      "IT Ops",
      "Hardware"
    ],
    "tags": [
      "Procurement",
      "Sizing",
      "Excel"
    ],
    "badge": {
      "tone": "training",
      "label": "TRAINING LAB"
    },
    "highlights": [
      "Researched compatible desktop components on LDLC Pro based on client specifications",
      "Selected and compared components (case, motherboard, CPU, RAM, storage, PSU) for multiple units",
      "Compiled a structured procurement quote in Excel with part references, unit prices, and totals",
      "Presented the quote to the trainer for review and validation",
      "Group exercise (team of 4): Greta du Val d'Oise, supervised by the trainer"
    ],
    "featured": false,
    "sortOrder": 120,
    "status": "draft"
  },
  {
    "slug": "it-ops-email-config",
    "nature": "greta_tai",
    "title": "Configuring Outlook 2016 Email Account",
    "excerpt": "Day-1 user onboarding scenario: Outlook 2016 account auto-configured via Exchange ActiveSync (t•••7@outlook.fr), bidirectional test email validated, inbox ready in under 5 minutes.",
    "track": "itops",
    "categories": [
      "IT Ops",
      "IT Support"
    ],
    "tags": [
      "Outlook",
      "Email"
    ],
    "badge": {
      "tone": "training",
      "label": "TRAINING LAB"
    },
    "highlights": [
      "Drafted a user support script covering the full Outlook 2016 account setup procedure",
      "Launched Outlook, navigated to File → Account Settings → New to add a new email account",
      "Configured automatic account setup: name, email address (t•••7@outlook.fr), and password",
      "Verified successful configuration and received a test email from t•••12@outlook.fr",
      "Supervised by the trainer: Greta du Val d'Oise"
    ],
    "featured": false,
    "sortOrder": 130,
    "status": "draft"
  },
  {
    "slug": "cyber-soc-curriculum",
    "nature": "personal",
    "title": "Cyber Curriculum — 70 SOC Projects",
    "excerpt": "Practical cybersecurity training program: 70 hands-on projects covering SIEM, threat hunting, incident response, forensics and red team basics.",
    "track": "itops",
    "categories": [],
    "tags": [
      "Cybersecurity",
      "SOC",
      "SIEM",
      "Splunk",
      "Wazuh",
      "Elastic",
      "Python",
      "Threat Hunting"
    ],
    "badge": {
      "tone": "personal",
      "label": "Personal — In Progress"
    },
    "featured": false,
    "sortOrder": 260,
    "status": "draft"
  },
  {
    "slug": "vulnerability-assessment-report",
    "nature": "personal",
    "period": { "fr": "mai – nov. 2026", "en": "May – Nov 2026", "es": "may. – nov. 2026" },
    "title": "Vulnerability Assessment Report — scoped audit, CVSS 4.0 & CISA KEV",
    "excerpt": "An end-to-end vulnerability assessment toolkit: a written, authorised scope checked before anything runs, Nmap/OpenVAS/Nuclei import, rate-limited non-intrusive checks with an audit log, CVSS 4.0 scoring, prioritisation with CISA's KEV catalogue, and a self-contained report, plus a web interface to explore the remediation plan.",
    "track": "itops",
    "categories": [
      "Vulnerability Management",
      "Security",
      "Development"
    ],
    "tags": [
      "Vulnerability Assessment",
      "CVSS 4.0",
      "CISA KEV",
      "Nmap",
      "OpenVAS",
      "Nuclei",
      "Python",
      "TypeScript"
    ],
    "badge": {
      "tone": "personal",
      "label": "PERSONAL PROJECT"
    },
    "repoUrl": "https://github.com/Aiyeesha/vulnerability-assessment-report",
    "liveUrl": "https://aiyeesha.github.io/vulnerability-assessment-report/",
    "techStack": [
      "Python",
      "TOML",
      "pytest",
      "TypeScript",
      "Node.js test runner",
      "GitHub Actions",
      "GitHub Pages"
    ],
    "updatedAt": "2026-11-13",
    "highlights": [
      "Written authorisation and scope checked before any import or connection, with DNS rebinding protection",
      "CVSS 4.0 and 3.1 computed from the vector, validated against 30,000 vectors and the full 3.1 space",
      "Prioritisation P1–P4 from severity, exposure and CISA's KEV catalogue, with due dates",
      "Self-contained HTML report under a strict CSP, JSON export and a web interface with CSV plan export"
    ],
    "featured": false,
    "sortOrder": 270,
    "status": "published",
    "isSecurity": true
  },
  {
    "slug": "incident-response-tracker",
    "nature": "personal",
    "period": { "fr": "juil. 2026", "en": "Jul 2026", "es": "jul. 2026" },
    "title": "Incident Response Tracker — SOC Ticketing Workflow",
    "excerpt": "Ticketing workflow for security incidents enforcing a strict lifecycle via a state machine, a per-severity SLA clock, and a timestamped audit trail of every status change, comment, and assignment.",
    "track": "itops",
    "categories": [
      "Security",
      "Incident Response"
    ],
    "tags": [
      "State Machine",
      "SLA",
      "FastAPI",
      "React",
      "Audit Trail"
    ],
    "badge": {
      "tone": "personal",
      "label": "PERSONAL PROJECT"
    },
    "techStack": [
      "Python",
      "FastAPI",
      "SQLAlchemy",
      "React",
      "TypeScript",
      "Vite",
      "SQLite",
      "Docker",
      "Pytest"
    ],
    "highlights": [
      "Enforced lifecycle: new → triaged → investigating → contained → resolved → closed, illegal transitions rejected with HTTP 409",
      "Per-severity SLA clock: critical 4h, high 24h, medium 72h, low 7 days",
      "Full audit trail: every status change, comment, and assignment timestamped",
      "15 automated tests, including pure unit tests of the state machine with zero database dependency",
      "Verified live: an illegal new→resolved transition correctly rejected with a 409 and the allowed-states list"
    ],
    "featured": false,
    "sortOrder": 261,
    "status": "published",
    "isSecurity": true
  },
  {
    "slug": "cve-watchlist",
    "nature": "personal",
    "period": { "fr": "juil. – nov. 2026", "en": "Jul – Nov 2026", "es": "jul. – nov. 2026" },
    "title": "CVE Watchlist — daily vulnerability watch with NVD, CISA KEV & EPSS",
    "excerpt": "A vulnerability watch for an inventory of products: precise CPE matching against the NVD, prioritisation driven by known exploitation (CISA KEV) and exploitation probability (FIRST EPSS) before CVSS severity, documented risk decisions, day-to-day change tracking, and a GitHub Action that runs the real watch every day and publishes it to a web interface.",
    "track": "itops",
    "categories": [
      "Vulnerability Management",
      "Security",
      "Development"
    ],
    "tags": [
      "CVE",
      "NVD API",
      "CPE 2.3",
      "CISA KEV",
      "EPSS",
      "CVSS",
      "Python",
      "TypeScript"
    ],
    "badge": {
      "tone": "personal",
      "label": "PERSONAL PROJECT"
    },
    "repoUrl": "https://github.com/Aiyeesha/cve-watchlist",
    "liveUrl": "https://aiyeesha.github.io/cve-watchlist/",
    "techStack": [
      "Python",
      "TOML",
      "pytest",
      "TypeScript",
      "Node.js test runner",
      "GitHub Actions",
      "GitHub Pages"
    ],
    "updatedAt": "2026-11-13",
    "highlights": [
      "CPE 2.3 matching against NVD configurations, cross-checked with the NVD's own cpeName results on real products",
      "Priority P1–P4 driven by exploitation first (CISA KEV, FIRST EPSS), then CVSS severity and exposure",
      "Risk decisions (not affected, mitigated, accepted) that must be justified and expire",
      "Daily GitHub Action: real NVD, KEV and EPSS data, changes since the last run, published web interface"
    ],
    "featured": false,
    "sortOrder": 271,
    "status": "published",
    "isSecurity": true
  },
  {
    "slug": "log-anomaly-detector",
    "nature": "personal",
    "period": { "fr": "juil. – nov. 2026", "en": "Jul – Nov 2026", "es": "jul. – nov. 2026" },
    "title": "Log Anomaly Detector — Rule-Based Auth Log Analysis",
    "excerpt": "Rule-based detection engine for authentication logs, surfacing brute-force attempts, impossible-travel logins, credential-stuffing bursts, and off-hours access: each rule a pure, unit-tested function with zero I/O.",
    "track": "itops",
    "categories": [
      "Security",
      "Detection Engineering"
    ],
    "tags": [
      "Anomaly Detection",
      "Brute Force",
      "FastAPI",
      "React"
    ],
    "badge": {
      "tone": "personal",
      "label": "PERSONAL PROJECT"
    },
    "techStack": [
      "Python",
      "FastAPI",
      "SQLAlchemy",
      "React",
      "TypeScript",
      "Vite",
      "SQLite",
      "Docker",
      "Pytest"
    ],
    "highlights": [
      "Four independent detection rules: brute force, impossible travel, credential stuffing, off-hours access",
      "Anomaly deduplication: a rule will not re-fire for the same subject within its own time window",
      "Deterministic demo scenario reproducibly triggers all four rules: verified live, including dedup on replay",
      "20 automated tests, all 4 rules unit-tested via plain event dicts: zero database or clock dependency",
      "Generates alerts by reasoning over sequences of events, instead of just displaying pre-existing ones"
    ],
    "featured": false,
    "sortOrder": 263,
    "status": "published",
    "isSecurity": true
  },
  {
    "slug": "cosmonote-clone",
    "nature": "personal",
    "title": "Cosmonote Clone — AI Meeting Transcription",
    "excerpt": "Functional clone of Cosmonote: automatic audio transcription via Whisper, AI meeting summaries, Supabase storage and Next.js interface.",
    "track": "itops",
    "categories": [],
    "tags": [
      "Next.js",
      "OpenAI",
      "Whisper",
      "Supabase",
      "AI",
      "Transcription",
      "TypeScript"
    ],
    "badge": {
      "tone": "personal",
      "label": "Personal — Coming Soon"
    },
    "featured": false,
    "sortOrder": 265,
    "status": "draft"
  },
  {
    "slug": "incident-response-playbook",
    "nature": "personal",
    "period": { "fr": "mai – nov. 2026", "en": "May – Nov 2026", "es": "may. – nov. 2026" },
    "title": "Incident Response Playbook — Bilingual SOC Procedures & Checks",
    "excerpt": "Seven step-by-step incident response playbooks (ransomware, data breach, phishing, compromised account…) in French and English, aligned with NIST SP 800-61r3, MITRE ATT&CK and EU/French legal deadlines: validated in CI by a zero-dependency Python tool, with a web interface for triage, legal deadline countdowns and checklists.",
    "track": "itops",
    "categories": [
      "Incident Response",
      "Security",
      "Development"
    ],
    "tags": [
      "Incident Response",
      "Blue Team",
      "NIST SP 800-61",
      "MITRE ATT&CK",
      "GDPR",
      "NIS 2",
      "Python",
      "TypeScript"
    ],
    "badge": {
      "tone": "personal",
      "label": "PERSONAL PROJECT"
    },
    "repoUrl": "https://github.com/Aiyeesha/incident-response-playbook",
    "liveUrl": "https://aiyeesha.github.io/incident-response-playbook/",
    "techStack": [
      "Markdown",
      "Python",
      "pytest",
      "TypeScript",
      "Node.js test runner",
      "MITRE ATT&CK",
      "GitHub Actions",
      "GitHub Pages"
    ],
    "updatedAt": "2026-11-08",
    "highlights": [
      "7 playbooks in 8 numbered phases, 219 checklist actions per language (FR/EN)",
      "Every MITRE ATT&CK technique checked against the official 20.1 data: revoked ones rejected",
      "GDPR, NIS 2 and police-report (cyber insurance) deadlines built into the procedures",
      "Web interface: severity triage, legal deadline countdowns, timestamped checklist, Markdown report"
    ],
    "featured": true,
    "sortOrder": 24,
    "status": "published",
    "isSecurity": true
  },
  {
    "slug": "risque360",
    "nature": "personal",
    "period": { "fr": "juil. 2026", "en": "Jul 2026", "es": "jul. 2026" },
    "title": "risque360 — STRIDE Threat Modeling, Vendor Risk & Incident Recalibration",
    "excerpt": "Unified risk register combining three sources under one Likelihood × Impact scoring engine: STRIDE threat modeling per application component, vendor/third-party risk scored by a transparent heuristic, and an incident log that suggests a probability recalibration over a rolling 12-month window, never applied without an explicit click.",
    "track": "itops",
    "categories": [
      "Security",
      "Risk Management"
    ],
    "tags": [
      "STRIDE",
      "Threat Modeling",
      "Vendor Risk",
      "GRC",
      "Python CLI"
    ],
    "badge": {
      "tone": "personal",
      "label": "PERSONAL PROJECT"
    },
    "liveUrl": "https://aiyeesha.github.io/risque360/",
    "techStack": [
      "JavaScript",
      "HTML",
      "CSS",
      "Python",
      "Jinja2",
      "Pytest"
    ],
    "highlights": [
      "STRIDE threat modeling: turn an application component + threat category into a scored, trackable risk",
      "Vendor/third-party risk scored by a transparent heuristic (access level + questionnaire status + known incidents), always editable afterward",
      "Incident log recalibrates probability over a rolling 12-month window (3-5 incidents: +1, 6+: +2), proposed, never auto-applied",
      "Python CLI mirrors the recalibration logic exactly (--recalibrer), plus HTML report generation",
      "6 pytest tests, including one verifying the recalibration preview never mutates the risk it evaluates"
    ],
    "featured": false,
    "sortOrder": 300,
    "status": "published",
    "isSecurity": true
  },
  {
    "slug": "bdr-prospection-tool",
    "nature": "personal",
    "title": "BdR Prospection Tool — Salesforce Outreach",
    "excerpt": "Personal project: automatic Salesforce lead scoring, Outreach.io sequences and pipeline dashboards built entirely with native Salesforce stack.",
    "track": "salesforce",
    "categories": [],
    "tags": [
      "Salesforce",
      "Apex",
      "LWC",
      "Flows",
      "Outreach.io",
      "Sales Ops",
      "Automation"
    ],
    "badge": {
      "tone": "personal",
      "label": "PERSONAL PROJECT"
    },
    "featured": false,
    "sortOrder": -5,
    "status": "draft"
  },
  {
    "slug": "avenir-telecom-lightning-app",
    "nature": "rncp",
    "period": { "fr": "remis en mars 2025", "en": "submitted Mar 2025", "es": "entregado en mar. 2025" },
    "title": "Lightning app delivery & backlog (Avenir Télécom)",
    "excerpt": "Scrum product backlog (20 user stories) and test plan for Avenir Télécom's field Lightning app, with real-time DeviQo integration and Dev Org hardening, then a Kanban evolutions backlog after an audit and a 3-month pilot.",
    "track": "salesforce",
    "categories": [
      "Salesforce",
      "Solution"
    ],
    "tags": [
      "Lightning",
      "Scrum",
      "Kanban",
      "Backlog",
      "Testing"
    ],
    "badge": {
      "tone": "training",
      "label": "RNCP 6 TRAINING PROJECT"
    },
    "repoUrl": "https://github.com/Aiyeesha/Avenir-TELECOM",
    "techStack": [
      "Salesforce",
      "LWC",
      "Lightning App Builder",
      "Agile",
      "Scrum",
      "Notion"
    ],
    "updatedAt": "2026-11-11",
    "highlights": [
      "20 costed and prioritized user stories (SIREN webservice validation, real-time DeviQo quotes <2s, auto PDF + email generation, GDPR purge)",
      "Test plan with 20 test classes and an Apex best-practices reference (bulkification, one trigger per object, ≥75% coverage)",
      "Post-pilot Kanban backlog: 3 evolutions, 3 fixes and 3 bugs from the simulated pilot (E1-E3, C1-C3, B001-B003)"
    ],
    "featured": false,
    "sortOrder": 10,
    "status": "published"
  },
  {
    "slug": "digit-learning-salesforce-update",
    "nature": "rncp",
    "period": { "fr": "remis en déc. 2023", "en": "submitted Dec 2023", "es": "entregado en dic. 2023" },
    "title": "Salesforce application update (Digit Learning)",
    "excerpt": "Internal quality audit and Salesforce modernization for Digit Learning: a new Purchased Training junction object to lift the \"one student = one training\" limitation, automated enrollment and mentor assignment, and 3 new management reports.",
    "track": "salesforce",
    "categories": [
      "Salesforce",
      "Maintenance"
    ],
    "tags": [
      "Audit",
      "Automation",
      "Data Model",
      "Deployment",
      "Excel",
      "Quality"
    ],
    "badge": {
      "tone": "training",
      "label": "RNCP 6 TRAINING PROJECT"
    },
    "techStack": [
      "Salesforce",
      "Flow Builder",
      "Data Modeling",
      "Reports & Dashboards",
      "Data Loader",
      "Workbench"
    ],
    "updatedAt": "2025-02-04T00:00:00+00:00",
    "highlights": [
      "Audit finding fixed: a student could only be linked to a single training, resolved with a Purchased Training junction object (master-detail)",
      "Processing time estimated from the scenario's interviews: mentor assignment + enrollment down from 30+ min to 5 min/student, catalog management from 30+ min to 15 min",
      "3 reports delivered: available seats per training, students by status/mentor, prospect → active client conversion rate"
    ],
    "featured": false,
    "sortOrder": 20,
    "status": "published"
  },
  {
    "slug": "tours-for-life-salesforce-solution",
    "nature": "rncp",
    "period": { "fr": "remis en févr. 2024", "en": "submitted Feb 2024", "es": "entregado en feb. 2024" },
    "title": "Salesforce solution design (Tours For Life)",
    "excerpt": "Salesforce Sales Cloud solution design for Tours for Life: Person Accounts for the Prospect → Traveler conversion, separate Trip / Purchased Trip / Bus Fleet objects, Flow automations (seat decrement, confirmation email) and a North/South role-based security model.",
    "track": "salesforce",
    "categories": [
      "Salesforce",
      "Solution"
    ],
    "tags": [
      "Lead Conversion",
      "Person Accounts",
      "Data Model",
      "Flow",
      "Reports",
      "Security",
      "Fleet"
    ],
    "badge": {
      "tone": "training",
      "label": "RNCP 6 TRAINING PROJECT"
    },
    "techStack": [
      "Salesforce",
      "Sales Cloud",
      "Flow Builder",
      "Reports & Dashboards",
      "Data Modeling"
    ],
    "updatedAt": "2025-02-04T00:00:00+00:00",
    "highlights": [
      "5-object data model: Prospect (Lead), Traveler (Person Account), distinct Trip and Purchased Trip objects, Bus Fleet linked to multiple trips",
      "2 record-triggered Flows: automatic available-seats decrement + confirmation email on prospect status change",
      "North/South role-based security with Sharing Rules, per-object OWD (Private / Public Read/Write / Controlled by Parent)"
    ],
    "featured": false,
    "sortOrder": 30,
    "status": "published"
  },
  {
    "slug": "idemconnect-apex-backend",
    "nature": "rncp",
    "period": { "fr": "remis en sept. 2025", "en": "submitted Sep 2025", "es": "entregado en sept. 2025" },
    "title": "Apex backend development (iDEM Connect)",
    "excerpt": "Full Apex backend (trigger + handlers, batch, scheduler) for iDEM Connect: 3 business rules implemented, 23 tests at 100% pass rate, 91% org-wide coverage, structured technical documentation with a requirements-to-tests traceability matrix.",
    "track": "salesforce",
    "categories": [
      "Salesforce",
      "Back-end",
      "Security"
    ],
    "tags": [
      "Apex",
      "Batch",
      "Testing"
    ],
    "badge": {
      "tone": "training",
      "label": "RNCP 6 TRAINING PROJECT"
    },
    "repoUrl": "https://github.com/Aiyeesha/iDEM-Connect",
    "techStack": [
      "Salesforce",
      "Apex",
      "REST API",
      "SOQL",
      "Integration",
      "Web Services"
    ],
    "updatedAt": "2026-11-11",
    "highlights": [
      "3 business rules (RG-01/02/03) implemented via a strict trigger-handler pattern, zero logic in the trigger",
      "Batch + Scheduler for the monthly automatic re-engagement of dormant accounts, with configurable deduplication",
      "23 unit tests, 100% pass rate, 91% org-wide coverage: per-class breakdown documented",
      "Security enforced throughout: WITH SECURITY_ENFORCED, stripInaccessible, explicit CRUD/FLS checks on WHERE filters, which that clause does not cover"
    ],
    "featured": true,
    "sortOrder": 1,
    "status": "published",
    "isSecurity": true
  },
  {
    "slug": "wirebright-visualforce-to-lightning",
    "nature": "rncp",
    "period": { "fr": "remis en nov. 2024", "en": "submitted Nov 2024", "es": "entregado en nov. 2024" },
    "title": "Visualforce to Lightning migration (WireBrite)",
    "excerpt": "Technical specifications and Classic-to-Lightning migration prototype for EG Manufacture: converting a Visualforce page into a Lightning Web Component and a JavaScript button into an Aura Quick Action, with detailed cost estimates and risk management.",
    "track": "salesforce",
    "categories": [
      "Salesforce",
      "Migration"
    ],
    "tags": [
      "Lightning",
      "Visualforce",
      "Apex"
    ],
    "badge": {
      "tone": "training",
      "label": "RNCP 6 TRAINING PROJECT"
    },
    "repoUrl": "https://github.com/Aiyeesha/WireBrite-Consulting-Migration-Backup-Visualforce-jsbProject-",
    "techStack": [
      "Salesforce",
      "LWC",
      "Visualforce",
      "Apex",
      "Lightning Design System",
      "Migration"
    ],
    "updatedAt": "2025-02-04T00:00:00+00:00",
    "highlights": [
      "AccountOpportunitiesSearch LWC prototype (dynamic opportunity search) + AccountOpportunitiesController Apex class",
      "UpdateLeadStatus Aura Quick Action prototype, replacing a JavaScript button incompatible with Lightning",
      "Detailed cost estimate (17 dev days) and per-component risk matrix with mitigation strategies"
    ],
    "featured": false,
    "sortOrder": 2,
    "status": "published"
  },
  {
    "slug": "ltp-apex-backend-prototype",
    "nature": "rncp",
    "title": "Delivery tracking CRM design (LTP)",
    "excerpt": "Complete design of a multi-carrier Salesforce delivery-tracking backend for Le Temps des Papillons: real-time architecture (Apex REST webhook + Queueable + LWC) for 2 carriers, Talend/Bulk API v2 batch flow for the 3rd, zone-based security model and import strategy for 2.1M accounts.",
    "track": "salesforce",
    "categories": [
      "Salesforce",
      "Architecture",
      "Back-end",
      "Security",
      "Luxury & Fashion"
    ],
    "tags": [
      "UML",
      "Data Model",
      "Sharing",
      "Data Import",
      "Integration"
    ],
    "badge": {
      "tone": "training",
      "label": "RNCP 6 TRAINING PROJECT"
    },
    "techStack": [
      "Salesforce",
      "Apex",
      "SOQL",
      "Data Modeling",
      "CRM",
      "Triggers"
    ],
    "updatedAt": "2026-11-11",
    "highlights": [
      "Real-time architecture: Apex REST webhook (DeliveryWebhook) + Platform Event + limit-aware Queueable (RefreshStatusQueueable) + deliveryTracker LWC",
      "Batch integration: Talend + Bulk API v2, target of 500,000 lines/hour, upsert on External Id (Tracking_Number__c)",
      "Zone-based security model: single profile + roles + sharing rules, targeted FLS (locked Zone__c, masked financial fields)",
      "Import strategy for 2.1M accounts / 3.2M contacts with a validated dependency order across 10 objects"
    ],
    "featured": true,
    "sortOrder": 3,
    "status": "published",
    "isSecurity": true
  },
  {
    "slug": "fasha-apex-backend-optimization",
    "nature": "rncp",
    "period": { "fr": "remis en juin 2025", "en": "submitted Jun 2025", "es": "entregado en jun. 2025" },
    "title": "Apex backend optimization (FASHA)",
    "excerpt": "Audited and fixed a buggy Apex backend for FASHA: a trigger that broke past 100 orders per account, an amount calculation that was silently wrong on bulk import, code with no reliable tests, full refactor into a bulk-safe handler pattern, >85% coverage.",
    "track": "salesforce",
    "categories": [
      "Salesforce",
      "Performance",
      "Luxury & Fashion"
    ],
    "tags": [
      "Apex",
      "Optimization",
      "Batch"
    ],
    "badge": {
      "tone": "training",
      "label": "RNCP 6 TRAINING PROJECT"
    },
    "repoUrl": "https://github.com/Aiyeesha/Optimisez-un-backend-Apex",
    "techStack": [
      "Salesforce",
      "Apex",
      "SOQL",
      "Triggers",
      "Batch Apex",
      "Governor Limits"
    ],
    "updatedAt": "2025-02-04T00:00:00+00:00",
    "highlights": [
      "Bug diagnosed and fixed: the original trigger specifically failed once an account had more than 100 orders (not bulk-safe)",
      "Second bug: the NetAmount calculation worked from the UI but was silently wrong on bulk Data Loader imports",
      "Full refactor into a handler pattern (AccountService, OrderTriggerHandler) + async processing (@future, Batch, Scheduler)",
      ">85% test coverage with TestDataFactory, up from unreliable tests at the start"
    ],
    "featured": true,
    "sortOrder": 4,
    "status": "published"
  },
  {
    "slug": "legarant-axg-salesforce-deployment",
    "nature": "rncp_capstone",
    "period": { "fr": "remis en sept. 2025", "en": "submitted Sep 2025", "es": "entregado en sept. 2025" },
    "title": "Salesforce deployment with Heroku (Legarant‑AXG)",
    "excerpt": "Deployment strategy and documentation: environments, release process, API tests, and a traceable staging-to-production promotion procedure.",
    "track": "salesforce",
    "categories": [
      "Salesforce",
      "DevOps",
      "Security"
    ],
    "tags": [
      "Deployment",
      "Heroku",
      "Postman"
    ],
    "badge": {
      "tone": "capstone",
      "label": "CAPSTONE RNCP 6"
    },
    "repoUrl": "https://github.com/Aiyeesha/legarant-axg",
    "techStack": [
      "Salesforce",
      "Heroku",
      "Heroku Connect",
      "PostgreSQL",
      "CI/CD",
      "Git"
    ],
    "updatedAt": "2026-11-11",
    "highlights": [
      "🔗 Proof point: Salesforce dev + Heroku infra delivered together, not two separate skillsets",
      "Security: scoped OAuth tokens, no secrets in code, GDPR-safe intra-EU data flow",
      "Environment strategy (test → production) with traceability",
      "Deployment runbook + validation checklist",
      "API validation suite (Postman) for rollout"
    ],
    "featured": true,
    "sortOrder": 0,
    "status": "published",
    "isBridge": true,
    "isSecurity": true
  },
  {
    "slug": "portfolio-devops-operations",
    "nature": "personal",
    "title": "This portfolio, run like a production service",
    "excerpt": "The site you are reading, operated like a production service: CI with security gates, a strict per-request CSP, daily monitoring with a public status page, production drift detection and an incident runbook.",
    "track": "itops",
    "categories": [
      "DevOps",
      "Monitoring",
      "Security"
    ],
    "tags": [
      "CI/CD",
      "GitHub Actions",
      "Monitoring",
      "Security"
    ],
    "badge": {
      "tone": "personal",
      "label": "PERSONAL PROJECT"
    },
    "repoUrl": "https://github.com/Aiyeesha/Aicha-Imene-DAHOUMANE-Portfolio.dev",
    "liveUrl": "https://aicha-imene-dahoumane-portfolio.vercel.app",
    "techStack": [
      "GitHub Actions",
      "Vercel",
      "Next.js",
      "Upstash Redis",
      "Playwright",
      "Lighthouse CI",
      "CodeQL",
      "gitleaks"
    ],
    "updatedAt": "2026-12-13",
    "highlights": [
      "5 automated workflows: CI, CodeQL, Scorecard, content safety, drift check",
      "4 daily health checks, public status page, webhook alerts",
      "Incident dashboard with checklists from 6 written playbooks"
    ],
    "featured": true,
    "sortOrder": 7,
    "status": "published"
  },
  {
    "slug": "cicd-pipeline-setup",
    "nature": "personal",
    "title": "CI/CD Pipeline — Multi-environment Salesforce Deployment",
    "excerpt": "Design of a Salesforce release pipeline: Git branching strategy, automated Apex validation on every Pull Request via GitHub Actions, staged sandbox promotion and a documented rollback procedure.",
    "track": "salesforce",
    "categories": [
      "DevOps",
      "Automation",
      "Deployment"
    ],
    "tags": [
      "CI/CD",
      "GitHub Actions",
      "Salesforce CLI"
    ],
    "badge": {
      "tone": "personal",
      "label": "PERSONAL PROJECT"
    },
    "techStack": [
      "Salesforce DX",
      "GitHub Actions",
      "CI/CD",
      "Git",
      "Sandbox Management"
    ],
    "updatedAt": "2025-02-04T00:00:00+00:00",
    "highlights": [
      "Branching strategy + environment promotions",
      "Automated validations + SFDX deployments",
      "Secrets management + rollback guidelines"
    ],
    "isBridge": true,
    "featured": false,
    "sortOrder": 6,
    "status": "published"
  },
  {
    "slug": "industrak-salesforce",
    "nature": "personal",
    "title": "IndusTrak — Salesforce FSL Portfolio",
    "excerpt": "Full Salesforce Field Service Lightning demo for the industrial sector: dispatching, SLAs, field intervention management.",
    "track": "salesforce",
    "categories": [],
    "tags": [
      "Salesforce",
      "FSL",
      "Field Service",
      "Apex",
      "LWC",
      "Flows"
    ],
    "badge": {
      "tone": "personal",
      "label": "Personal — Coming Soon"
    },
    "techStack": [
      "Salesforce",
      "FSL",
      "Field Service Lightning",
      "Apex",
      "Flow Builder",
      "LWC"
    ],
    "featured": false,
    "sortOrder": 99,
    "status": "draft"
  },
  {
    "slug": "ld-digitales-salesforce-automation",
    "nature": "work",
    "title": "Salesforce automation and integration (LD Digitales)",
    "excerpt": "Work done in my job, first for a client of LD Digitales, then for the company itself: Apex, Flows, LWC, REST API, Heroku and access rights.",
    "track": "salesforce",
    "categories": [
      "Salesforce",
      "Integration",
      "Security"
    ],
    "tags": [
      "Apex",
      "Flow",
      "LWC",
      "REST",
      "Security"
    ],
    "badge": {
      "tone": "client",
      "label": "WORK PROJECT"
    },
    "techStack": [
      "Salesforce",
      "Apex",
      "Flow",
      "Lightning Web Components",
      "REST API",
      "Heroku"
    ],
    "highlights": [
      "Several hours of manual processing cut to about 30 minutes, on two projects",
      "Apex, Flows, LWC, REST API, web services and Heroku",
      "Access rights: OWD, FLS, profiles, Permission Sets and an integration user"
    ],
    "featured": true,
    "sortOrder": -10,
    "status": "published",
    "isBridge": true,
    "isSecurity": true
  },
  {
    "slug": "nova-manufacturing-classic-to-lightning",
    "nature": "reconstructed",
    "title": "Salesforce Classic to Lightning Experience Migration (Nova Manufacturing)",
    "excerpt": "Full Classic to Lightning migration for an international industrial equipment manufacturer (~150 sales reps across 3 sites/hubs in Europe): rebuilt Visualforce pages and JS buttons as LWC/Flow, and systematically hardened legacy Apex security (with sharing, stripInaccessible, consolidating 8 near-duplicate profiles into 5 Permission Set Groups).",
    "track": "salesforce",
    "categories": [
      "Salesforce",
      "Architecture",
      "Security",
      "Migration"
    ],
    "tags": [
      "Apex",
      "LWC",
      "Flow",
      "Security",
      "Migration"
    ],
    "badge": {
      "tone": "simulation",
      "label": "RECONSTRUCTED CASE STUDY"
    },
    "techStack": [
      "Lightning Web Components",
      "Apex",
      "SOQL",
      "Flow",
      "Permission Set Groups",
      "Named Credentials",
      "Salesforce Security Model"
    ],
    "updatedAt": "2026-07-26T20:41:45.278831+00:00",
    "highlights": [
      "Hardened security on 4 legacy Apex classes plus secure-by-design on 4 new classes built for the project: systematic with sharing and stripInaccessible() across all 8",
      "Consolidated 8 near-duplicate profiles into 5 Permission Set Groups",
      "Full Visualforce/JS Buttons/Process Builder migration to LWC/Flow, bulk-tested on 200+ records"
    ],
    "featured": false,
    "sortOrder": 100,
    "status": "published",
    "isSecurity": true
  },
];
