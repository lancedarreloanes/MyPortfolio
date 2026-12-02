/**
 * Centralized Portfolio Configuration (Inspired by Terminal-Bento Layout)
 * -----------------------------------------------------------------------
 * All personal details, education, experience, projects (CMI Careband, QuickFill,
 * and additional builds), Capstone Documentation, and Credentials are structured here.
 *
 * Portrait hover swap files:
 *   - Primary photo: public/images/avatar-primary.jpg
 *   - Hover photo:   public/images/avatar-hover.jpg
 */

export interface SocialLinks {
  github: string;
  githubHandle: string;
  linkedin: string;
  linkedinHandle: string;
  email: string;
  resumeUrl?: string;
}

export interface StackCategory {
  label: string;
  items: string[];
}

export interface ProfileData {
  sidebarBrand: string;
  sidebarSubtitle: string;
  firstName: string;
  badgeText: string;
  revealedLastName: string;
  fullName: string;
  targetRole: string;
  location: string;
  statusLine: string;
  affiliations: { label: string; tag?: string }[];
  professionalSummary: string;
  portraitPrimary: string;
  portraitHover: string;
  portraitAltPrimary: string;
  portraitAltHover: string;
  portraitBadgeIdle: string;
  portraitBadgeHover: string;
  technicalStack: StackCategory[];
  socials: SocialLinks;
}

export interface EducationData {
  degree: string;
  institution: string;
  statusBadge: string;
  timeline: string;
  location: string;
  highlights: string[];
  capstoneTeaserTitle: string;
  capstoneTeaserSummary: string;
  teaserImages: { src: string; alt: string }[];
  keyModules: string[];
}

export interface EventAchievementItem {
  id: string;
  title: string;
  dateAndRole: string;
  badge: string;
  summary: string;
  images?: { src: string; alt: string }[];
}

export interface ExperienceItem {
  id: string;
  title: string;
  organization: string;
  timeframe: string;
  badge: string;
  bullets: string[];
}

export interface ProjectItem {
  id: string;
  title: string;
  category: 'Capstone' | 'Web Apps' | 'Frontend' | 'Systems';
  year: string;
  statusBadge?: string;
  role: string;
  featured?: boolean;
  subtitle: string;
  summary: string;
  builtHighlights: string[];
  stack: string[];
  screenshots: { src: string; alt: string; caption?: string }[];
  repoUrl?: string;
  demoUrl?: string;
  docsAnchor?: string;
}

export interface CapstoneMetric {
  label: string;
  value: string;
  detail: string;
}

export interface CapstoneResponsibility {
  area: string;
  ownershipPercent: number;
  summary: string;
  artifacts: string[];
}

export interface CapstoneModule {
  id: string;
  name: string;
  category: 'Frontend' | 'Backend' | 'Hardware / IoT' | 'Security';
  status: 'Pending Capstone Input' | 'Shipped' | 'Verified';
  summary: string;
  keyDetails: string[];
  stack: string[];
}

export interface CapstoneGalleryItem {
  id: string;
  title: string;
  category: 'Live Frontend' | 'Light / Field UI' | 'Architecture & Mobile';
  caption: string;
  imageUrl: string;
  alt: string;
  tags: string[];
}

export interface ArchitectureNode {
  id: string;
  layer: string;
  title: string;
  subtitle: string;
  tech: string[];
  responsibilities: string[];
  dataFlow: string;
}

export interface EngineeringChallenge {
  title: string;
  problem: string;
  solution: string;
  outcome: string;
}

export interface BuildMilestone {
  phase: string;
  timeframe: string;
  title: string;
  highlights: string[];
}

export interface CapstoneData {
  title: string;
  codename: string;
  tagline: string;
  role: string;
  timeline: string;
  teamStructure: string;
  status: string;
  readyNotice: string;
  liveDemoUrl: string;
  liveFrontendEmbedUrl?: string;
  repoUrl: string;
  visualGallery: CapstoneGalleryItem[];
  overview: {
    problemStatement: string;
    solutionApproach: string;
    targetUsers: string[];
    metrics: CapstoneMetric[];
  };
  whatIDo: {
    intro: string;
    responsibilities: CapstoneResponsibility[];
  };
  whatIBuilt: {
    intro: string;
    modules: CapstoneModule[];
  };
  architecture: {
    intro: string;
    nodes: ArchitectureNode[];
    codeSnippetTitle: string;
    codeSnippet: string;
  };
  challenges: EngineeringChallenge[];
  buildLog: BuildMilestone[];
  verificationSummary: {
    suiteName: string;
    result: string;
    notes: string;
  }[];
}

export interface CertificationItem {
  id: string;
  title: string;
  issuer: string;
  issuedDate: string;
  credentialId: string;
  category: 'NETWORKING & CYBER' | 'AI & DATA' | 'SEMINARS & WORKSHOPS';
  summary: string;
  skills: string[];
  verifyUrl?: string;
  imageUrl?: string;
}

export interface TechnicalSkillDetail {
  groupTitle: string;
  rows: { label: string; items: string }[];
}

export const PROFILE_DATA: ProfileData = {
  sidebarBrand: 'LANCE_HABER',
  sidebarSubtitle: 'BSIT STUDENT // NETWORK ENGR & DATA ANALYST',
  firstName: 'LANCE DARREL',
  badgeText: '[CLASSIFIED]',
  revealedLastName: 'HABER',
  fullName: 'Lance Darrel Haber',
  targetRole: 'Aspiring Network Engineer & Data Analyst',
  location: 'Pampanga, Philippines',
  statusLine: 'STATUS: ONLINE // PH_NODE_01',
  affiliations: [
    { label: 'Pampanga State University', tag: 'ACTIVE_STUDENT' },
    { label: 'BS Information Technology', tag: 'BSIT' },
    { label: 'CMI Careband Development', tag: 'CREATOR' },
    { label: 'QuickFill Web Application', tag: 'DEPLOYED' },
  ],
  professionalSummary:
    'Information Technology student at Pampanga State University aspiring to become a Network Engineer and Data Analyst. Focused on network infrastructure, SQL data analysis, and live telemetry dashboards—demonstrated in projects like CMI Careband (IoT vitals, MySQL analytics & executive reporting) and QuickFill.',
  portraitPrimary: '/images/avatar-primary.jpg',
  portraitHover: '/images/avatar-hover.jpg',
  portraitAltPrimary: 'Lance Darrel Haber primary portrait',
  portraitAltHover: 'Lance Darrel Haber hover alternate portrait',
  portraitBadgeIdle: 'STUDIO // HOVER_PIC',
  portraitBadgeHover: 'SHARINGAN // FRAME_02',
  technicalStack: [
    {
      label: 'NETWORKING & INFRASTRUCTURE',
      items: [
        'Cisco Packet Tracer',
        'TCP/IP',
        'Routing & Switching',
        'Cyber Threat Management',
        'VLANs & Subnetting',
        'Wi-Fi / IoT Telemetry',
      ],
    },
    {
      label: 'DATA ANALYTICS & DATABASES',
      items: ['SQL / MySQL', 'Data Visualization', 'Recharts', 'Telemetry Analytics', 'Excel / Reporting', 'jsPDF Reports'],
    },
    {
      label: 'WEB & CONNECTED SYSTEMS',
      items: ['React 19', 'TypeScript', 'Node.js / Express', 'ESP32 / FreeRTOS', 'Vercel', 'Git & GitHub'],
    },
  ],
  socials: {
    github: 'https://github.com/lancedarreloanes',
    githubHandle: 'github.com/lancedarreloanes',
    linkedin: 'https://linkedin.com/in/',
    linkedinHandle: 'Add your LinkedIn handle in portfolioData.ts',
    email: 'lancedarreloanes27@gmail.com',
    resumeUrl: '#capstone-docs',
  },
};

export const EDUCATION_DATA: EducationData = {
  degree: 'Bachelor of Science in Information Technology',
  institution: 'Pampanga State University',
  statusBadge: 'STATUS: ACTIVE_STUDENT',
  timeline: 'PRESENT',
  location: 'Pampanga, Philippines',
  highlights: [
    'Pursuing BS Information Technology with career focus in Network Engineering and Data Analytics',
    'Built telemetry pipelines, MySQL tracking, and executive analytics dashboards in CMI Careband and QuickFill',
    'Completed Cisco Networking Academy (DICT-ITU DTC Initiative) training & AI Ready ASEAN (12-hour AI program)',
  ],
  capstoneTeaserTitle: 'CMI Careband — Hospital Management & Smart Telemetry System',
  capstoneTeaserSummary:
    'Live Hospital Management System and ESP32 IoT patient telemetry portal built for Candaba Municipal Infirmary, unifying patient records, triage, pharmacy, QR scanning, billing, and analytics.',
  teaserImages: [
    {
      src: '/images/defense/defense-01.jpg',
      alt: 'CareBand Capstone Defense with Panelists (Group Photo 1)',
    },
    {
      src: '/images/defense/defense-02.jpg',
      alt: 'CareBand Capstone Defense with Panelists (Group Photo 2)',
    },
    {
      src: '/images/defense/defense-03.jpg',
      alt: 'CareBand Capstone Team & Adviser Presentation Photo',
    },
    {
      src: '/images/defense/defense-04.jpg',
      alt: 'CareBand Capstone Development Team Portrait',
    },
  ],
  keyModules: [
    'Computer Networking',
    'Routing & Switching',
    'Data Analytics & Visualization',
    'Database Management (SQL)',
    'Information Assurance & Security',
    'Systems Administration',
  ],
};

export const EVENTS_DATA: EventAchievementItem[] = [
  {
    id: 'convergence-iii',
    title: 'Convergence III: From Policy to People: The Governance and Human Side of Cyber Risk',
    dateAndRole: 'JULY 18, 2026 // UNIT_DEVCON · Angeles City, Pampanga',
    badge: 'SEMINAR',
    summary:
      'Attended UNIT_DEVCON seminar in Angeles City, Pampanga focusing on cybersecurity governance, risk management policies, and human-centered security resilience.',
  },
  {
    id: 'convergence-i',
    title: 'Convergence I: Inside the Mind of a Penetration Tester',
    dateAndRole: 'MAY 23, 2026 // UNIT_DEVCON · DICT Pampanga Provincial Office, Mabalacat City, Pampanga',
    badge: 'SEMINAR',
    summary:
      'Participated in UNIT_DEVCON technical seminar at the DICT Pampanga Provincial Office covering penetration testing workflows, threat perspective, and vulnerability assessment.',
  },
  {
    id: 'based-build-pampanga',
    title: 'Based Build Pampanga — Base Batches Workshop Series',
    dateAndRole: 'MARCH 29, 2026 // Base Philippines (CERT #BASE-1753) · MUG & MAGIC, Angeles City, Pampanga',
    badge: 'WORKSHOP',
    summary:
      'Earned Certificate of Participation from Base Philippines during the Base Batches Workshop Series at MUG & MAGIC, Angeles City, Pampanga.',
    images: [
      {
        src: '/images/certs/based-build-pampanga.jpg',
        alt: 'Based Build Pampanga Certificate of Participation',
      },
    ],
  },
];

export const WORK_EXPERIENCE_DATA: ExperienceItem[] = [
  {
    id: 'neeco-ii-immersion',
    title: 'Work Immersion',
    organization: 'Nueva Ecija II Electric Cooperative, Inc. (NEECO II)',
    timeframe: '1 MONTH',
    badge: 'WORK IMMERSION',
    bullets: [
      'Completed a 1-month Work Immersion at Nueva Ecija II Electric Cooperative, Inc. (NEECO II).',
      'Gained practical workplace exposure to operational workflows, IT/office support tasks, and team coordination.',
    ],
  },
  {
    id: 'work-projects',
    title: 'IT Systems, Telemetry & Data Analytics Projects',
    organization: 'Capstone & Independent Builds · Render, Vercel & GitHub',
    timeframe: '2024 – PRESENT',
    badge: 'ACTIVE',
    bullets: [
      'Built CMI Careband telemetry pipelines, MySQL reporting schemas, and executive analytics charts (cmi-careband-hms.onrender.com).',
      'Designed and deployed QuickFill (refilla-quickfill.vercel.app) using React and Vite on Vercel.',
    ],
  },
];

export const LEADERSHIP_DATA: ExperienceItem[] = [
  {
    id: 'lead-1',
    title: 'Capstone Developer & Active Tech Community Participant',
    organization: 'CMI Careband · UNIT_DEVCON · Base Philippines',
    timeframe: '2025 – PRESENT',
    badge: 'ACTIVE',
    bullets: [
      'Co-developed and defended CMI Careband (Candaba Municipal Infirmary) with our BSIT capstone team at Pampanga State University.',
      'Actively attends cybersecurity, networking, and developer seminars across Pampanga (UNIT_DEVCON, DICT Pampanga, Base Philippines).',
    ],
  },
];

export const PROJECTS_DATA: ProjectItem[] = [
  {
    id: 'cmi-careband',
    title: 'CMI CAREBAND — HOSPITAL HMS & SMART TELEMETRY',
    category: 'Capstone',
    year: '2026',
    statusBadge: 'LIVE // ONRENDER + IOT',
    role: 'CREATOR & SYSTEM DEVELOPER',
    featured: true,
    subtitle: '',
    summary:
      'An integrated Hospital Management System and IoT patient telemetry platform built for Candaba Municipal Infirmary. It connects ESP32 wearable monitors with a web portal covering floor triage, patient records, appointments, pharmacy inventory, QR wristband scanning, billing, analytics, and staff access control.',
    builtHighlights: [],
    stack: [
      'React 19',
      'Node.js / Express',
      'MySQL',
      'ESP32 / FreeRTOS',
      'MAX30102',
      'Recharts 3.8',
      'ISO/IEC 18004 QR',
    ],
    screenshots: [
      {
        src: '/images/cmi/01-login.png',
        alt: 'CMI Careband Candaba Municipal Infirmary Portal Splash Screen',
        caption: '01 · Login Splash',
      },
      {
        src: '/images/cmi/02-dashboard.jpg',
        alt: 'Hospital Command Dashboard & Floor Triage Queue',
        caption: '02 · Command Dashboard',
      },
      {
        src: '/images/cmi/03-patients.jpg',
        alt: 'Active Patient Directory (Inpatient / Outpatient)',
        caption: '03 · Patient Directory',
      },
      {
        src: '/images/cmi/04-appointments.jpg',
        alt: 'Appointments & Live Visit Queue',
        caption: '04 · Appointments & Visit Queue',
      },
      {
        src: '/images/cmi/05-pharmacy.jpg',
        alt: 'Pharmacy Inventory & Philippine Hospital Formulary',
        caption: '05 · Pharmacy Inventory',
      },
      {
        src: '/images/cmi/06-scanner.jpg',
        alt: 'Instant QR Wristband Scanner',
        caption: '06 · QR Wristband Scanner',
      },
      {
        src: '/images/cmi/07-watches.jpg',
        alt: 'Careband IoT Telemetry & Watch Management',
        caption: '07 · Watch Management & IoT',
      },
      {
        src: '/images/cmi/08-billing.jpg',
        alt: 'Billing & Cashier Ledger with PhilHealth / Senior Citizen Discounts',
        caption: '08 · Billing & Cashier Ledger',
      },
      {
        src: '/images/cmi/09-reports.jpg',
        alt: 'Reports & Executive Analytics with PDF Export',
        caption: '09 · Reports & Analytics',
      },
      {
        src: '/images/cmi/10-users.jpg',
        alt: 'Staff & Access Management (Doctors, Nurses, Billing, Admin)',
        caption: '10 · Staff & Access Management',
      },
    ],
    demoUrl: 'https://cmi-careband-hms.onrender.com',
    repoUrl: 'https://github.com/lancedarreloanes',
    docsAnchor: '#capstone-docs',
  },
  {
    id: 'quickfill',
    title: 'QUICKFILL (REFILLA-QUICKFILL)',
    category: 'Web Apps',
    year: '2026',
    statusBadge: 'LIVE // VERCEL',
    role: 'CREATOR & DEVELOPER',
    featured: false,
    subtitle: 'Live Vite + React web application deployed on Vercel',
    summary:
      'Modern Vite-powered web application deployed to production on Vercel at refilla-quickfill.vercel.app. Built for fast, streamlined user workflows with a responsive React frontend.',
    builtHighlights: [
      'Built and bundled with Vite + React for fast load performance',
      'Deployed live to production on Vercel (refilla-quickfill.vercel.app)',
    ],
    stack: ['React', 'Vite', 'TypeScript', 'Tailwind CSS', 'Vercel'],
    screenshots: [
      {
        src: '/images/projects/quickfill.svg',
        alt: 'QuickFill deployed web app banner',
        caption: 'QuickFill Live Production Build',
      },
    ],
    demoUrl: 'https://refilla-quickfill.vercel.app',
    repoUrl: 'https://github.com/lancedarreloanes',
  },
  {
    id: 'my-portfolio',
    title: 'LIVE PORTFOLIO & CAPSTONE DOCS PLATFORM',
    category: 'Frontend',
    year: '2026',
    statusBadge: 'DEPLOY_READY',
    role: 'CREATOR & ARCHITECT',
    subtitle: 'Modern React portfolio with dark/light theme, hover portrait & docs reader',
    summary:
      'Custom React 19 + TypeScript portfolio inspired by cyber-terminal editorial layouts, featuring an interactive dual-photo hover portrait, dark/light mode toggle, project showcase, credentials gallery, and Capstone Documentation reader.',
    builtHighlights: [
      'Zero-flash dark & light mode persisted in localStorage',
      'Interactive hover portrait swap + live browser screenshot/photo tester',
      'Built-in 7-chapter Capstone Documentation viewer and architecture explorer',
    ],
    stack: ['React 19', 'TypeScript', 'Tailwind CSS v4', 'Vite 8', 'Vercel'],
    screenshots: [
      {
        src: '/images/capstone/capstone-frontend-dark.svg',
        alt: 'Portfolio and docs dark mode view',
      },
      {
        src: '/images/capstone/capstone-frontend-light.svg',
        alt: 'Portfolio and docs light mode view',
      },
    ],
    repoUrl: 'https://github.com/lancedarreloanes/MyPortfolio',
    demoUrl: '#top',
  },
  {
    id: 'additional-project-slot',
    title: 'ADD MORE PROJECTS HERE',
    category: 'Systems',
    year: '2025',
    statusBadge: 'TEMPLATE_SLOT',
    role: 'YOUR ROLE',
    subtitle: 'Slot ready for your other school, freelance, or GitHub projects',
    summary:
      'Duplicate or edit this entry in src/data/portfolioData.ts to showcase any other web apps, mobile apps, APIs, or class projects you built along with their screenshots.',
    builtHighlights: [
      'Supports multi-image screenshot galleries with full-screen zoom lightbox',
      'Includes direct GitHub Repository and Live Demo action buttons',
    ],
    stack: ['React', 'Node.js', 'MySQL / PostgreSQL', 'GitHub'],
    screenshots: [
      {
        src: '/images/projects/project-devpulse.svg',
        alt: 'Project template preview',
      },
      {
        src: '/images/projects/project-lattice.svg',
        alt: 'Project template secondary preview',
      },
    ],
    repoUrl: 'https://github.com/lancedarreloanes',
  },
];

export const CAPSTONE_DATA: CapstoneData = {
  title: 'CMI Careband — Hospital Management & Smart Telemetry System',
  codename: 'CMI_CAREBAND // ARCHIVE_04',
  tagline:
    'An integrated Hospital Management System and ESP32 IoT patient telemetry platform for Candaba Municipal Infirmary, unifying wearable vitals monitoring with clinical workflows, QR scanning, billing, and analytics.',
  role: 'System Architect · Telemetry, Data & IoT Systems',
  timeline: '2025 – 2026',
  teamStructure: 'End-to-End ESP32 Firmware + Node.js/MySQL Backend + React 19 Portal',
  status: 'LIVE // CMI-CAREBAND-HMS.ONRENDER.COM',
  readyNotice:
    'Live screenshots and architecture for CMI Careband (Candaba Municipal Infirmary) are now loaded below. Click any screenshot to zoom or switch to the Live Embed tab.',
  liveDemoUrl: 'https://cmi-careband-hms.onrender.com',
  liveFrontendEmbedUrl: 'https://cmi-careband-hms.onrender.com',
  repoUrl: 'https://github.com/lancedarreloanes',
  visualGallery: [
    {
      id: 'cmi-login-live',
      title: '01 · Candaba Municipal Infirmary Splash Screen',
      category: 'Live Frontend',
      caption:
        'Branded CMI Careband boot & authentication screen for Candaba Municipal Infirmary.',
      imageUrl: '/images/cmi/01-login.png',
      alt: 'CMI Careband Candaba Municipal Infirmary Login Screen',
      tags: ['Candaba Municipal Infirmary', 'Auth'],
    },
    {
      id: 'cmi-dashboard-live',
      title: '02 · Hospital Command Dashboard & Triage Queue',
      category: 'Live Frontend',
      caption:
        'Live command view displaying active patients, daily consultations, attending physicians, revenue & unpaid bills, quick actions, and live floor triage queue.',
      imageUrl: '/images/cmi/02-dashboard.jpg',
      alt: 'CMI Careband live Hospital Command Dashboard',
      tags: ['React 19', 'Command Dashboard', 'Triage Queue'],
    },
    {
      id: 'cmi-patients-live',
      title: '03 · Active Patient Directory (IPD / OPD)',
      category: 'Live Frontend',
      caption:
        'Filterable clinical directory separating Inpatient (IPD), Outpatient (OPD), Scheduled, and Returning multi-visit encounters with assigned wards & charts.',
      imageUrl: '/images/cmi/03-patients.jpg',
      alt: 'CMI Careband Active Patient Directory',
      tags: ['EHR', 'Inpatient / Outpatient', 'Search & Filters'],
    },
    {
      id: 'cmi-appointments-live',
      title: '04 · Appointments & Live Visit Queue',
      category: 'Live Frontend',
      caption:
        'Tracks active visit queue, live consultations, completed visits, doctor filters, and chief complaint clinical notes.',
      imageUrl: '/images/cmi/04-appointments.jpg',
      alt: 'CMI Careband Appointments & Live Visit Queue',
      tags: ['Scheduling', 'Visit Queue', 'Clinical Notes'],
    },
    {
      id: 'cmi-pharmacy-live',
      title: '05 · Pharmacy Inventory & Philippine Hospital Formulary',
      category: 'Live Frontend',
      caption:
        'Real-time medication stock control, batch lots, low-stock reorder alerts, therapeutic class filtering, and expiration monitoring.',
      imageUrl: '/images/cmi/05-pharmacy.jpg',
      alt: 'CMI Careband Pharmacy Inventory & Hospital Formulary',
      tags: ['Formulary', 'Stock Alerts', 'Expiry Tracking'],
    },
    {
      id: 'cmi-scanner-live',
      title: '06 · Instant QR Wristband Scanner (/scanner)',
      category: 'Live Frontend',
      caption:
        'Camera and USB deep-link wristband scanner supporting /scan/patient/:id, CAREBAND:PATIENT:{id}, and CB-WATCH codes for instant patient routing.',
      imageUrl: '/images/cmi/06-scanner.jpg',
      alt: 'CMI Careband Instant QR Wristband Scanner',
      tags: ['ISO/IEC 18004 QR', 'Camera + USB Scan', 'Deep Links'],
    },
    {
      id: 'cmi-watches-live',
      title: '07 · Careband IoT Telemetry & Watch Management',
      category: 'Live Frontend',
      caption:
        'Manages paired ESP32-C3 / ESP32 smartwatches, live Heart Rate & SpO2 metrics, battery charge, patient pairing, Recharts waveforms, and SOS triggers.',
      imageUrl: '/images/cmi/07-watches.jpg',
      alt: 'CMI Careband Watch Management & IoT Telemetry page',
      tags: ['ESP32 IoT', 'Waveforms', '2-Way Sync'],
    },
    {
      id: 'cmi-billing-live',
      title: '08 · Billing & Cashier Ledger (PhilHealth / Discounts)',
      category: 'Live Frontend',
      caption:
        'Tracks invoices, revenue collected, unpaid receivables, pharmacy vs consultation charges, and printable official receipts.',
      imageUrl: '/images/cmi/08-billing.jpg',
      alt: 'CMI Careband Billing & Cashier Ledger',
      tags: ['Invoicing', 'Official Receipts', 'PhilHealth Ready'],
    },
    {
      id: 'cmi-reports-live',
      title: '09 · Reports & Executive Analytics + PDF Export',
      category: 'Light / Field UI',
      caption:
        'Monthly registration trends, paid vs unpaid billing charts, consultation & demographic splits, and one-click PDF report compilation.',
      imageUrl: '/images/cmi/09-reports.jpg',
      alt: 'CMI Careband Reports & Executive Analytics',
      tags: ['Recharts', 'jsPDF Export', 'Executive KPIs'],
    },
    {
      id: 'cmi-users-live',
      title: '10 · Staff & Role-Based Access Management',
      category: 'Live Frontend',
      caption:
        'Role-based clinical access management for Attending Physicians, Nursing Staff, Billing/Cashier, and System Administrators.',
      imageUrl: '/images/cmi/10-users.jpg',
      alt: 'CMI Careband Staff & Access Management',
      tags: ['RBAC', 'Doctors / Nurses / Admin'],
    },
    {
      id: 'cmi-esp32-arch',
      title: '11 · Dual-Core ESP32 FreeRTOS Architecture & GPIO Wiring',
      category: 'Architecture & Mobile',
      caption:
        'Core 0 handles Wi-Fi HTTP sync & SOS dispatch; Core 1 drives SSD1306 OLED & MAX30102 over I2C (GPIO 21/22), with GPIO 26 Deep Sleep and GPIO 27 multi-gesture control.',
      imageUrl: '/images/capstone/cmi-esp32-arch.svg',
      alt: 'CMI Careband ESP32 FreeRTOS dual-core architecture and wiring guide',
      tags: ['FreeRTOS Dual-Core', 'GPIO 21/22/26/27', '500mAh Calibrated'],
    },
  ],
  overview: {
    problemStatement:
      'Hospital staff need continuous, reliable visibility into inpatient vitals (Heart Rate and SpO2) and instant emergency alerting without manual charting delays or locked vendor ecosystems.',
    solutionApproach:
      'Built CMI Careband: an ESP32 + MAX30102 wearable that streams vitals every 4 seconds over Wi-Fi to a Node.js/Express + MySQL backend, renders dual-axis Recharts waveforms in React 19, triggers a global audio-visual SOS banner, and generates dynamic on-watch ISO/IEC 18004 QR codes for instant mobile EHR access.',
    targetUsers: [
      'Hospital Nurses & Staff monitoring Watches.jsx & global EmergencySosBanner',
      'Attending Physicians reviewing PatientRecord.jsx vitals & medical notes',
      'Patients & Caregivers scanning the OLED QR code to view /watch/:qrCode',
    ],
    metrics: [
      { label: 'Biosensor Rate', value: '40 Hz', detail: 'MAX30102 BPM & SpO2 on Core 1' },
      { label: 'Firmware Design', value: 'Dual-Core', detail: 'FreeRTOS Core 0 Net / Core 1 UI' },
      { label: 'Battery Calib', value: '126s / 1%', detail: '500mAh flash-persisted curve' },
      { label: '2-Way Sync', value: '< 4 sec', detail: 'SOS resolve & 100% battery reset' },
    ],
  },
  whatIDo: {
    intro:
      'Architected and built CMI Careband across hardware firmware, network communication, relational database persistence, and the React 19 web portal.',
    responsibilities: [
      {
        area: 'ESP32 Firmware, FreeRTOS & Hardware Wiring',
        ownershipPercent: 90,
        summary:
          'Split networking (Core 0) and I2C sensor/OLED loops (Core 1) in sketch_sep14a.ino, added richard_qrcode ISO/IEC 18004 rendering, 500mAh Preferences.h battery calibration, brownout stability (WIFI_POWER_11dBm), and GPIO 26/27 gestures.',
        artifacts: ['sketch_sep14a.ino', 'richard_qrcode.c/.h', 'GPIO 21/22/26/27 Wiring'],
      },
      {
        area: 'Node.js / Express API & MySQL Schema',
        ownershipPercent: 90,
        summary:
          'Implemented REST routes for vitals ingestion (PUT /api/watches/:id/vitals), SOS triggers (POST /api/watches/:id/sos), 2-way battery resets, and public mobile EHR lookup backed by MySQL tables.',
        artifacts: ['watches.js / patients.js', 'MySQL Pool (db.js)', 'appointments & invoices'],
      },
      {
        area: 'React 19 Hospital Dashboard & Mobile Portal',
        ownershipPercent: 95,
        summary:
          'Built EmergencySosBanner.jsx (Web Audio API siren + 1-click resolve), LiveTelemetryChart.jsx (Recharts 3.8 AreaChart), Watches.jsx, PatientRecord.jsx, and WatchLanding.jsx with jsPDF clinical exports.',
        artifacts: ['LiveTelemetryChart.jsx', 'EmergencySosBanner.jsx', 'WatchLanding.jsx + jsPDF'],
      },
    ],
  },
  whatIBuilt: {
    intro:
      'Every major subsystem delivered inside the CMI Careband Hospital Management & Smart Telemetry System.',
    modules: [
      {
        id: 'esp32-wearable',
        name: 'Smart Wearable Telemetry (ESP32 + MAX30102 + SSD1306)',
        category: 'Hardware / IoT',
        status: 'Shipped',
        summary:
          '40Hz optical BPM & SpO2 biosensing with auto-cycling 10s Vitals/QR OLED display, brownout protection, WIFI_POWER_11dBm stability, and 500mAh flash-persisted discharge calibration.',
        keyDetails: [
          'Core 0 runs background Wi-Fi HTTP sync; Core 1 handles I2C OLED & MAX30102 polling without bus lockups',
          'Button 1 (GPIO 26) triggers Deep Sleep / Wakeup; Button 2 (GPIO 27) handles Mode toggle, 2s SOS hold, and 3-click battery reset',
          'Generates dynamic ISO/IEC 18004 patient QR codes on-device via richard_qrcode.c/.h',
        ],
        stack: ['ESP32', 'FreeRTOS', 'MAX30102', 'SSD1306 OLED', 'Preferences.h'],
      },
      {
        id: 'dual-sos',
        name: 'Dual-Trigger Emergency SOS & Web Audio Siren',
        category: 'Security',
        status: 'Verified',
        summary:
          'Activates SOS via a 2-second hardware hold countdown or automatic 30-second no-vitals detection, flashing an inverted OLED strobe and raising a global hospital alert.',
        keyDetails: [
          'EmergencySosBanner.jsx displays patient, watch ID, BPM, SpO2, and timestamp across all admin routes',
          'Synthesizes medical alert siren via Web Audio API with sound/mute toggle',
          '2-way resolution: Button 2 cancels on-watch, or "Resolve SOS" clears the watch over Wi-Fi within 4 seconds',
        ],
        stack: ['Web Audio API', 'POST /api/watches/:id/sos', 'OLED Strobe'],
      },
      {
        id: 'recharts-telemetry',
        name: 'Real-Time Vitals Telemetry Graphs (Recharts 3.8)',
        category: 'Frontend',
        status: 'Shipped',
        summary:
          'LiveTelemetryChart.jsx renders dual-axis AreaChart waveforms with Ruby Red BPM and Electric Cyan SpO2 gradients plus filter controls and clinical averages.',
        keyDetails: [
          'Supports All Vitals, Heart Rate Only, and SpO2 Only view modes with Average, Peak, and Min metrics',
          'Embedded in Watches.jsx modal, PatientRecord.jsx inpatient monitor, and WatchLanding.jsx public portal',
        ],
        stack: ['React 19', 'Recharts 3.8', 'AreaChart'],
      },
      {
        id: 'battery-sync',
        name: '2-Way Battery Calibration & Synchronization',
        category: 'Backend',
        status: 'Verified',
        summary:
          'Software-calibrated 500mAh curve (126s per 1% drop) saved to flash memory with instant two-way sync between watch hardware and hospital staff controls.',
        keyDetails: [
          'Clicking "Mark 100%" dispatches reset_battery: 100 on the next 4-second telemetry cycle',
          '3 quick clicks on Button 2 resets the watch directly to 100% with OLED confirmation',
        ],
        stack: ['POST /api/watches/:id/reset-battery', 'Preferences.h', 'Node.js'],
      },
      {
        id: 'mobile-qr-portal',
        name: 'Mobile Electronic Patient Portal (/watch/:qrCode)',
        category: 'Frontend',
        status: 'Shipped',
        summary:
          'QR-scanned mobile EHR delivering demographics, live vitals, appointments, itemized invoices, clinical records, and official jsPDF + autoTable PDF downloads.',
        keyDetails: [
          'Dynamic LAN IP detection via config.js for seamless phone access over hospital Wi-Fi',
          'Served by /public/watch/:qrCode backed by MySQL patients, medical_records, appointments & invoices tables',
        ],
        stack: ['React 19', 'jsPDF', 'autoTable', 'MySQL'],
      },
    ],
  },
  architecture: {
    intro:
      'Click any tier in the CMI Careband system pipeline to inspect its exact hardware pins, REST endpoints, MySQL tables, and React components.',
    nodes: [
      {
        id: 'device',
        layer: '01 // ESP32 SMARTWATCH',
        title: 'Dual-Core FreeRTOS Wearable',
        subtitle: 'MAX30102 + SSD1306 OLED',
        tech: ['ESP32', 'FreeRTOS', 'MAX30102 (40Hz)', 'SSD1306', 'richard_qrcode'],
        responsibilities: [
          'Core 1 polls MAX30102 over I2C (GPIO 21 SDA / GPIO 22 SCL) and renders vitals/QR/SOS strobe on OLED',
          'Core 0 manages Wi-Fi (WIFI_POWER_11dBm) HTTP vitals sync and emergency SOS dispatch',
          'GPIO 26 Deep Sleep / Wakeup & GPIO 27 multi-gesture control + 500mAh Preferences.h battery state',
        ],
        dataFlow: 'Sends Wi-Fi HTTP JSON payloads every 4s to the Express backend and receives reset/SOS ack flags.',
      },
      {
        id: 'backend',
        layer: '02 // EXPRESS BACKEND',
        title: 'Node.js + Express REST API',
        subtitle: 'Telemetry, SOS & EHR Broker',
        tech: ['Node.js', 'Express', 'watches.js', 'patients.js', 'invoices.js'],
        responsibilities: [
          'Ingests live vitals via PUT /api/watches/:id/vitals and records history',
          'Handles SOS triggers (POST /api/watches/:id/sos) and 2-way battery reset (POST /api/watches/:id/reset-battery)',
          'Serves mobile EHR data via /public/watch/:qrCode plus appointments, medical records, and invoices',
        ],
        dataFlow: 'Validates hardware/web requests and queries the MySQL connection pool (db.js).',
      },
      {
        id: 'database',
        layer: '03 // MYSQL DATABASE',
        title: 'HMS Relational Persistence',
        subtitle: 'Telemetry + Clinical Records',
        tech: ['MySQL', 'watches', 'watch_vitals_history', 'patients', 'invoices'],
        responsibilities: [
          'Stores watch assignments, live BPM/SpO2, battery level, and active SOS state in watches & watch_vitals_history',
          'Persists patient demographics, medical_records, appointments, and itemized billing invoices',
        ],
        dataFlow: 'Provides low-latency reads for both live hospital monitoring and QR-scanned patient portals.',
      },
      {
        id: 'frontend',
        layer: '04 // REACT 19 PORTAL',
        title: 'Hospital Admin & Mobile QR UI',
        subtitle: 'Recharts 3.8 + Web Audio + jsPDF',
        tech: ['React 19', 'Recharts 3.8', 'Web Audio API', 'jsPDF', 'config.js'],
        responsibilities: [
          'Renders global EmergencySosBanner.jsx siren alert across Dashboard.jsx, Watches.jsx, and PatientRecord.jsx',
          'Plots dual-axis AreaChart BPM & SpO2 waveforms inside LiveTelemetryChart.jsx',
          'Serves /watch/:qrCode (WatchLanding.jsx) with dynamic LAN IP support and 1-tap clinical PDF compilation',
        ],
        dataFlow: 'Polls live telemetry & SOS state and pushes 1-click Resolve SOS / Mark 100% commands back to ESP32.',
      },
    ],
    codeSnippetTitle: 'CAREBAND/backend/routes/watches.js — Core Endpoints & Hardware Flow',
    codeSnippet: `// CMI Careband Watch Telemetry, Emergency SOS & 2-Way Battery Sync API
PUT  /api/watches/:id/vitals         // Core 0 Wi-Fi sync: BPM, SpO2, battery %
POST /api/watches/:id/sos            // Triggered by 2s Button 2 hold or 30s no-vitals
POST /api/watches/:id/reset-battery  // 1-click dashboard reset_battery: 100 (<4s sync)
GET  /public/watch/:qrCode           // Mobile Patient Portal (EHR, Bills, Schedules)`,
  },
  challenges: [
    {
      title: 'Preventing I2C Sensor Lockups & UI Stalls During Wi-Fi Sync',
      problem:
        'Polling the MAX30102 biosensor at 40Hz and updating the SSD1306 OLED on the same loop as blocking Wi-Fi HTTP requests risked UI freezes and I2C lockups.',
      solution:
        'Implemented a Dual-Core FreeRTOS split in sketch_sep14a.ino: Core 0 exclusively runs Wi-Fi transmission and SOS dispatch, while Core 1 exclusively handles OLED rendering and high-frequency MAX30102 polling.',
      outcome:
        'Smooth, uninterrupted 40Hz vitals sampling and responsive button/OLED interaction alongside background HTTP sync.',
    },
    {
      title: 'Eliminating Battery Voltage Sags & Brownouts on ESP32',
      problem:
        'Peak Wi-Fi transmit bursts on a 500mAh LiPo battery can trigger ESP32 brownout resets and lose battery percentage state on restart.',
      solution:
        'Disabled the startup brownout detector (WRITE_PERI_REG), capped Wi-Fi TX power to WIFI_POWER_11dBm with sleep disabled, calibrated a 126s/1% discharge curve, and persisted charge state in flash via Preferences.h.',
      outcome:
        'Reliable wireless telemetry without unexpected brownout reboots, plus instant 2-way reset via 3 clicks or the web dashboard.',
    },
    {
      title: 'Detecting Unattended Detachment or Critical No-Vitals Events',
      problem:
        'A patient removing the band or losing pulse needs immediate nurse attention even if they cannot press the SOS hold button.',
      solution:
        'Added an automatic 30-second no-vitals countdown on the watch (1s/30s -> 30s/30s) that flashes an inverted OLED emergency strobe and activates EmergencySosBanner.jsx with a synthesized Web Audio API siren.',
      outcome:
        'Guarantees hospital-wide visibility with <4-second 2-way resolution from either the watch button or dashboard.',
    },
  ],
  buildLog: [
    {
      phase: 'PHASE 01',
      timeframe: 'Hardware & Firmware',
      title: 'ESP32 Wearable Wiring & Dual-Core FreeRTOS Sketch',
      highlights: [
        'Wired MAX30102 + SSD1306 OLED (GPIO 21/22), TP4056 500mAh LiPo, and GPIO 26/27 buttons',
        'Integrated richard_qrcode ISO/IEC 18004 QR generator, Preferences.h calibration & dual-trigger SOS',
      ],
    },
    {
      phase: 'PHASE 02',
      timeframe: 'Backend & MySQL',
      title: 'Express REST API & Hospital Relational Database',
      highlights: [
        'Built watches, patients, appointments, invoices, and medical routes with MySQL connection pool',
        'Implemented 4-second 2-way command dispatch for Resolve SOS and Battery Reset',
      ],
    },
    {
      phase: 'PHASE 03',
      timeframe: 'Frontend & Portal',
      title: 'React 19 Command Dashboard, Recharts & Mobile QR Portal',
      highlights: [
        'Built LiveTelemetryChart.jsx, global Web Audio EmergencySosBanner.jsx, and jsPDF clinical exports',
        'Added dynamic LAN IP detection in config.js so smartphones can scan /watch/:qrCode directly',
      ],
    },
  ],
  verificationSummary: [
    {
      suiteName: 'Wearable Telemetry & SOS Loop (ESP32 Core 0 / Core 1)',
      result: 'OPERATIONAL',
      notes: '40Hz MAX30102 sampling, 2s SOS hold, 30s no-vitals alarm & <4s 2-way dashboard sync.',
    },
    {
      suiteName: 'Hospital Web Portal (React 19 + Recharts 3.8)',
      result: 'OPERATIONAL',
      notes: 'Dashboard, Watches, PatientRecord, WatchLanding (/watch/:qrCode) & jsPDF export verified.',
    },
  ],
};

export const CERTIFICATIONS_DATA: CertificationItem[] = [
  {
    id: 'cisco-cyber-threat-mgmt',
    title: 'Vulnerability Assessment and Risk Management (Cyber Threat Management)',
    issuer: 'Cisco Networking Academy · DICT-ITU DTC Initiative',
    issuedDate: 'August 21, 2026',
    credentialId: 'CISCO // 16 HOURS',
    category: 'NETWORKING & CYBER',
    summary:
      '16-hour Cisco Networking Academy training under the DICT-ITU DTC Initiative covering cybersecurity governance, vulnerability assessment, risk and threat management, and Cybersecurity Essentials.',
    skills: ['Cyber Threat Management', 'Vulnerability Assessment', 'Risk Governance', 'Cybersecurity Essentials'],
    verifyUrl: '',
  },
  {
    id: 'cisco-packet-tracer',
    title: 'Exploring Networking with Cisco Packet Tracer',
    issuer: 'Cisco Networking Academy · DICT-ITU DTC Initiative',
    issuedDate: 'August 21, 2026',
    credentialId: 'ed2dd712-e229-4ab6-a963-fd99bf5fde60',
    category: 'NETWORKING & CYBER',
    summary:
      '3-hour hands-on Cisco Networking Academy course under the DICT-ITU DTC Initiative (Instructor: Ofelia Borral) focused on setting up, managing, and monitoring a branch office network using Cisco Packet Tracer.',
    skills: ['Cisco Packet Tracer', 'Branch Office Networking', 'Network Monitoring', 'Device Configuration'],
    imageUrl: '/images/certs/cisco-packet-tracer.jpg',
    verifyUrl: '',
  },
  {
    id: 'ai-ready-asean',
    title: 'AI Ready ASEAN — Certificate of Completion',
    issuer: 'ASEAN Foundation (with support from Google.org) · AIClassASEAN.org',
    issuedDate: 'May 11, 2026',
    credentialId: 'ASEAN // 12 HOURS',
    category: 'AI & DATA',
    summary:
      'Completed all chapters of the 12-hour AI learning modules via www.AIClassASEAN.org, demonstrating a strong commitment to building future-ready skills in artificial intelligence.',
    skills: ['Artificial Intelligence', 'AI Literacy', 'Data & AI Foundations', 'Responsible AI'],
    imageUrl: '/images/certs/ai-ready-asean.jpg',
    verifyUrl: '',
  },
  {
    id: 'seminar-convergence-iii',
    title: 'Convergence III: From Policy to People: The Governance and Human Side of Cyber Risk',
    issuer: 'UNIT_DEVCON · Angeles City, Pampanga',
    issuedDate: 'July 18, 2026',
    credentialId: 'SEMINAR // UNIT_DEVCON',
    category: 'SEMINARS & WORKSHOPS',
    summary:
      'Seminar exploring cybersecurity governance, organizational policy design, and managing the human side of cyber risk.',
    skills: ['Cyber Risk Governance', 'Security Policy', 'Human Factors'],
    verifyUrl: '',
  },
  {
    id: 'seminar-convergence-i',
    title: 'Convergence I: Inside the Mind of a Penetration Tester',
    issuer: 'UNIT_DEVCON · DICT Pampanga Provincial Office, Mabalacat City',
    issuedDate: 'May 23, 2026',
    credentialId: 'SEMINAR // DICT PAMPANGA',
    category: 'SEMINARS & WORKSHOPS',
    summary:
      'Technical seminar hosted at DICT Pampanga Provincial Office diving into penetration testing methodology, adversary mindset, and vulnerability analysis.',
    skills: ['Penetration Testing', 'Offensive Security', 'Threat Analysis'],
    verifyUrl: '',
  },
  {
    id: 'workshop-based-build-pampanga',
    title: 'Based Build Pampanga — Base Batches Workshop Series',
    issuer: 'Base Philippines (Certificate of Participation) · Angeles City',
    issuedDate: 'March 29, 2026',
    credentialId: 'CERT #BASE-1753 // EVENT: O5EWEA',
    category: 'SEMINARS & WORKSHOPS',
    summary:
      'Certificate of Participation awarded by Base Philippines for the Based Build Pampanga — Base Batches Workshop Series held at MUG & MAGIC, Angeles City, Pampanga.',
    skills: ['Builder Workshop', 'Rapid Prototyping', 'Community Collaboration'],
    imageUrl: '/images/certs/based-build-pampanga.jpg',
    verifyUrl: '',
  },
];

export const TECHNICAL_SKILLS_DETAIL: TechnicalSkillDetail[] = [
  {
    groupTitle: 'NETWORKING & CYBERSECURITY (ASPIRING NETWORK ENGINEER)',
    rows: [
      { label: 'Core Networking', items: 'Cisco Packet Tracer, Branch Office Setup & Monitoring, TCP/IP, Subnetting, VLANs, Routing & Switching' },
      { label: 'Security & Risk', items: 'Vulnerability Assessment, Cyber Threat Management, Cybersecurity Essentials, Network Diagnostics' },
    ],
  },
  {
    groupTitle: 'DATA ANALYTICS, AI & DATABASES (ASPIRING DATA ANALYST)',
    rows: [
      { label: 'SQL & Modeling', items: 'MySQL, Relational Schemas, Telemetry History & Clinical Aggregations' },
      { label: 'Charts, Reporting & AI', items: 'Recharts Dashboards, Revenue & Census Trends, jsPDF Reports, Excel, AI Foundations (AI Ready ASEAN)' },
    ],
  },
  {
    groupTitle: 'CONNECTED SYSTEMS & WEB DEPLOYMENT',
    rows: [
      { label: 'Platforms & Tools', items: 'React 19, TypeScript, Vite, Node.js/Express, ESP32, Vercel, GitHub' },
    ],
  },
];
