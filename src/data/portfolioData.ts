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
  category: 'Capstone' | 'Full-Stack' | 'Frontend' | 'Systems';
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
  category: 'DEVELOPMENT' | 'CLOUD & DEVOPS' | 'SYSTEMS & DATA' | 'EVENTS';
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
  sidebarSubtitle: 'BSIT STUDENT // ASPIRING NETWORK ENGINEER',
  firstName: 'LANCE DARREL',
  badgeText: '[CLASSIFIED]',
  revealedLastName: 'HABER',
  fullName: 'Lance Darrel Haber',
  targetRole: 'Aspiring Network Engineer & Full-Stack Builder',
  location: 'Pampanga, Philippines',
  statusLine: 'STATUS: ONLINE // PH_NODE_01',
  affiliations: [
    { label: 'Pampanga State University', tag: 'ACTIVE_STUDENT' },
    { label: 'BS Information Technology', tag: 'BSIT' },
    { label: 'CMI Careband Development', tag: 'CREATOR' },
    { label: 'QuickFill Web Application', tag: 'DEPLOYED' },
  ],
  professionalSummary:
    'Information Technology student at Pampanga State University aspiring to become a Network Engineer. Combining foundational computer networking, systems troubleshooting, and modern React web development to build practical projects like CMI Careband and QuickFill.',
  portraitPrimary: '/images/avatar-primary.jpg',
  portraitHover: '/images/avatar-hover.jpg',
  portraitAltPrimary: 'Lance Darrel Haber primary portrait',
  portraitAltHover: 'Lance Darrel Haber hover alternate portrait',
  portraitBadgeIdle: 'STUDIO // HOVER_PIC',
  portraitBadgeHover: 'SHARINGAN // FRAME_02',
  technicalStack: [
    {
      label: 'NETWORKING & INFRASTRUCTURE',
      items: ['TCP/IP', 'Routing & Switching', 'VLANs & Subnetting', 'DNS / DHCP', 'Network Security', 'Linux Basics'],
    },
    {
      label: 'WEB & DEVELOPMENT',
      items: ['React', 'TypeScript', 'Vite', 'Tailwind CSS', 'HTML/CSS', 'JavaScript'],
    },
    {
      label: 'TOOLS & DEPLOYMENT',
      items: ['Vercel', 'Git & GitHub', 'REST APIs', 'MySQL / Databases', 'Troubleshooting'],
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
    'Pursuing a degree in Information Technology with a strong career focus on Network Engineering',
    'Hands-on builder of full-stack web apps and connected systems including CMI Careband and QuickFill',
    'Update these bullets in src/data/portfolioData.ts with your year level, honors, and campus orgs',
  ],
  capstoneTeaserTitle: 'CMI Careband (Capstone / Featured System — Full Docs Ready)',
  capstoneTeaserSummary:
    'Care-oriented monitoring and assistance system built to bridge patient/user safety with live web tracking. Detailed capstone documentation will be finalized here.',
  teaserImages: [
    {
      src: '/images/projects/cmi-careband.svg',
      alt: 'CMI Careband system overview preview',
    },
    {
      src: '/images/capstone/capstone-frontend-dark.svg',
      alt: 'Live frontend dark mode dashboard preview',
    },
    {
      src: '/images/capstone/capstone-frontend-light.svg',
      alt: 'Live frontend light mode analytics view',
    },
    {
      src: '/images/capstone/capstone-architecture-visual.svg',
      alt: 'System architecture and mobile responsive view',
    },
  ],
  keyModules: [
    'Computer Networking',
    'Routing & Switching',
    'Information Assurance & Security',
    'Web Development',
    'Database Management',
    'Systems Administration',
  ],
};

export const EVENTS_DATA: EventAchievementItem[] = [
  {
    id: 'event-1',
    title: 'Add Hackathon, Org Event, or Seminar Here',
    dateAndRole: '2026 // ROLE: DEVELOPER / PARTICIPANT',
    badge: 'UPDATE_IN_DATA',
    summary:
      'Slot ready for your competitions, hackathons, school tech showcases, or defense milestones. Click to toggle event pictures once added.',
    images: [
      {
        src: '/images/capstone/capstone-frontend-dark.svg',
        alt: 'Event showcase placeholder',
      },
    ],
  },
];

export const WORK_EXPERIENCE_DATA: ExperienceItem[] = [
  {
    id: 'work-1',
    title: 'Full-Stack Web Developer (Projects & Freelance)',
    organization: 'Independent Builds · Vercel & GitHub',
    timeframe: '2024 – PRESENT',
    badge: 'ACTIVE',
    bullets: [
      'Designed and shipped live React + Vite web applications including QuickFill (refilla-quickfill.vercel.app).',
      'Engineered CMI Careband and full-stack software prototypes with responsive dark/light interfaces.',
      'Replace or add your internships, OJT, or freelance roles inside WORK_EXPERIENCE_DATA.',
    ],
  },
];

export const LEADERSHIP_DATA: ExperienceItem[] = [
  {
    id: 'lead-1',
    title: 'Project Builder & Technical Contributor',
    organization: 'CMI Careband & Academic Team Projects',
    timeframe: '2025 – PRESENT',
    badge: 'CURRENT',
    bullets: [
      'Add your student organizations, team lead roles, or community memberships here.',
    ],
  },
];

export const PROJECTS_DATA: ProjectItem[] = [
  {
    id: 'cmi-careband',
    title: 'CMI CAREBAND',
    category: 'Capstone',
    year: '2026',
    statusBadge: 'CAPSTONE // IN PROGRESS',
    role: 'CREATOR & DEVELOPER',
    featured: true,
    subtitle: 'Connected Care & Monitoring System (Full Capstone Docs Coming Soon)',
    summary:
      'CMI Careband is a care-monitoring project built to deliver timely tracking, status alerts, and a responsive web interface. Full technical capstone documentation, hardware/software details, and live screenshots will be added in the next update.',
    builtHighlights: [
      'Designed the core CMI Careband concept and responsive frontend interface',
      'Structured for real-time status visibility, alerts, and user-friendly dashboard workflows',
      'Expand this card with your exact CMI Careband GitHub repo, live frontend link, and screenshots',
    ],
    stack: ['React', 'TypeScript', 'Tailwind CSS', 'Vite', 'Connected System'],
    screenshots: [
      {
        src: '/images/projects/cmi-careband.svg',
        alt: 'CMI Careband preview banner',
        caption: 'CMI Careband Overview',
      },
      {
        src: '/images/capstone/capstone-frontend-dark.svg',
        alt: 'CMI Careband dark dashboard concept',
        caption: 'Live Frontend View',
      },
    ],
    repoUrl: 'https://github.com/lancedarreloanes',
    docsAnchor: '#capstone-docs',
  },
  {
    id: 'quickfill',
    title: 'QUICKFILL (REFILLA-QUICKFILL)',
    category: 'Full-Stack',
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
  title: 'CMI Careband — Capstone Documentation Hub',
  codename: 'CAPSTONE_ARCHIVE_04',
  tagline:
    'Structured technical documentation for your CMI Careband capstone — covering problem statement, what you do, what you built, live frontend screenshots, architecture, and verification.',
  role: 'Capstone Lead / Full-Stack Developer',
  timeline: '2025 – 2026',
  teamStructure: 'Ready for your capstone team & role breakdown',
  status: 'READY_FOR_CAPSTONE_DETAILS',
  readyNotice:
    'Capstone documentation structure is pre-built and ready. Whenever you are ready to add your full CMI Careband capstone details and screenshots, update CAPSTONE_DATA in src/data/portfolioData.ts or drop them in chat.',
  liveDemoUrl: 'https://github.com/lancedarreloanes',
  liveFrontendEmbedUrl: '',
  repoUrl: 'https://github.com/lancedarreloanes',
  visualGallery: [
    {
      id: 'cmi-hero-visual',
      title: 'CMI Careband — System & Capstone Banner',
      category: 'Live Frontend',
      caption:
        'Placeholder visual for CMI Careband. Use "Add Doc Pics" or replace files in public/images/capstone/ with your real frontend screenshots.',
      imageUrl: '/images/projects/cmi-careband.svg',
      alt: 'CMI Careband visual placeholder',
      tags: ['CMI Careband', 'Capstone', 'Frontend'],
    },
    {
      id: 'live-dark-console',
      title: 'Live Frontend — Dark Operations View (Template)',
      category: 'Live Frontend',
      caption:
        'Sample dark-mode dashboard layout showing how live frontend screenshots and telemetry cards display inside your documentation.',
      imageUrl: '/images/capstone/capstone-frontend-dark.svg',
      alt: 'Dark mode live frontend sample screenshot',
      tags: ['React', 'Dark UI', 'Live Telemetry'],
    },
    {
      id: 'live-light-console',
      title: 'Live Frontend — Light Analytics View (Template)',
      category: 'Light / Field UI',
      caption:
        'Sample light-mode view demonstrating high-contrast field views and audit logs.',
      imageUrl: '/images/capstone/capstone-frontend-light.svg',
      alt: 'Light mode analytics sample screenshot',
      tags: ['Light Mode', 'Analytics', 'Logs'],
    },
    {
      id: 'arch-mobile-view',
      title: 'System Architecture & Mobile Companion (Template)',
      category: 'Architecture & Mobile',
      caption:
        'Sample 4-tier architecture and mobile companion view ready to be customized with your capstone diagram.',
      imageUrl: '/images/capstone/capstone-architecture-visual.svg',
      alt: 'System architecture and mobile view template',
      tags: ['Architecture', 'Mobile View'],
    },
  ],
  overview: {
    problemStatement:
      'Describe the real-world problem your CMI Careband capstone addresses (who faces it, why current workflows fall short, and what risk or delay it solves).',
    solutionApproach:
      'Summarize how CMI Careband solves the problem end-to-end — combining the wearable/care interface, live frontend web app, alerts, and data persistence.',
    targetUsers: [
      'Primary Caregivers & Family Members monitoring status',
      'Clinical / Facility Staff responding to care alerts',
      'Administrators reviewing logs & device readiness',
    ],
    metrics: [
      { label: 'Capstone Project', value: 'CMI Careband', detail: 'Featured flagship build' },
      { label: 'Frontend Stack', value: 'React + Vite', detail: 'Dark & light mode ready' },
      { label: 'Documentation', value: '7 Chapters', detail: 'Ready for your live specs' },
      { label: 'Status', value: 'Add Later', detail: 'Edit CAPSTONE_DATA anytime' },
    ],
  },
  whatIDo: {
    intro:
      'Outline your exact responsibilities across the capstone — from UI/UX design and React frontend engineering to backend APIs, device integration, and testing.',
    responsibilities: [
      {
        area: 'Frontend Engineering & Live Dashboard',
        ownershipPercent: 90,
        summary:
          'Built the responsive React user interface, state updates, theme switcher, and visual monitoring views.',
        artifacts: ['React UI Components', 'Responsive Layout', 'Live Status Views'],
      },
      {
        area: 'System Integration & API Workflows',
        ownershipPercent: 80,
        summary:
          'Connected frontend views with backend endpoints, authentication, and real-time data flows.',
        artifacts: ['API Integration', 'Data Validation', 'Alert Logic'],
      },
      {
        area: 'Testing & Deployment Documentation',
        ownershipPercent: 85,
        summary:
          'Prepared deployment configs, test verification checklists, and technical capstone documentation.',
        artifacts: ['Vercel Deployment', 'Test Checklist', 'Architecture Docs'],
      },
    ],
  },
  whatIBuilt: {
    intro:
      'List each major module you built for CMI Careband as you finalize your capstone writeup.',
    modules: [
      {
        id: 'careband-ui',
        name: 'CMI Careband Web Monitoring Frontend',
        category: 'Frontend',
        status: 'Pending Capstone Input',
        summary:
          'Live frontend console displaying user/device status, alerts, and historical activity.',
        keyDetails: [
          'Add your exact features, screenshots, and live URL when ready',
          'Supports dark and light theme modes cleanly',
        ],
        stack: ['React', 'TypeScript', 'Tailwind CSS'],
      },
      {
        id: 'careband-backend',
        name: 'Alert & Telemetry Sync Service',
        category: 'Backend',
        status: 'Pending Capstone Input',
        summary:
          'Handles incoming status events, validation, and storage for caregiver visibility.',
        keyDetails: [
          'Update with your actual backend runtime, database, and endpoints',
        ],
        stack: ['API / Backend', 'Database'],
      },
    ],
  },
  architecture: {
    intro:
      'Click any tier below to inspect the planned architecture template — customize each node to match CMI Careband.',
    nodes: [
      {
        id: 'client',
        layer: '01 // CLIENT TIER',
        title: 'React Web Dashboard',
        subtitle: 'Vite + TypeScript + Tailwind',
        tech: ['React', 'TypeScript', 'Vite', 'Tailwind CSS'],
        responsibilities: [
          'Renders live care status, alerts, and responsive dashboard views',
          'Provides dark and light mode support across desktop and mobile',
        ],
        dataFlow: 'Consumes REST / real-time endpoints from the API tier.',
      },
      {
        id: 'gateway',
        layer: '02 // API & AUTH',
        title: 'Backend Service & Access Guards',
        subtitle: 'Validation + Auth',
        tech: ['API Layer', 'Auth', 'Validation'],
        responsibilities: [
          'Authenticates caregivers and administrators',
          'Validates incoming careband payloads and routes alerts',
        ],
        dataFlow: 'Processes requests and persists state to the data tier.',
      },
      {
        id: 'device',
        layer: '03 // HARDWARE / SENSOR',
        title: 'CMI Careband Device / Input',
        subtitle: 'Wearable / Telemetry Source',
        tech: ['Careband Module', 'Telemetry'],
        responsibilities: [
          'Captures core signals / safety events and transmits updates',
          'Update this node with your exact microcontroller/sensors when ready',
        ],
        dataFlow: 'Sends periodic status packets & emergency triggers to the backend.',
      },
      {
        id: 'data',
        layer: '04 // DATA TIER',
        title: 'Database & Alert History',
        subtitle: 'Persistent Storage',
        tech: ['Database', 'Event Logs'],
        responsibilities: [
          'Stores user profiles, careband pairings, and timestamped logs',
          'Enables fast status lookup and historical reporting',
        ],
        dataFlow: 'Maintains durable records for caregiver dashboards and capstone defense.',
      },
    ],
    codeSnippetTitle: 'src/data/portfolioData.ts — Update CAPSTONE_DATA when ready',
    codeSnippet: `// Replace CAPSTONE_DATA sections with your CMI Careband code & API snippets:
export const CAPSTONE_STATUS = {
  project: 'CMI Careband',
  owner: 'Lance Darrel Haber',
  readyToCustomize: true,
};`,
  },
  challenges: [
    {
      title: 'Add Your Key Capstone Engineering Challenge Here',
      problem: 'Describe a real technical bottleneck you encountered while building CMI Careband.',
      solution: 'Explain the engineering fix or architectural decision you implemented.',
      outcome: 'State the measurable result or improvement after the fix.',
    },
  ],
  buildLog: [
    {
      phase: 'PHASE 01',
      timeframe: 'Planning',
      title: 'CMI Careband Concept & System Design',
      highlights: ['Add your proposal, planning, and design milestones here'],
    },
    {
      phase: 'PHASE 02',
      timeframe: 'Development',
      title: 'Core Build & Frontend Implementation',
      highlights: ['Add your coding sprints and integration milestones here'],
    },
    {
      phase: 'PHASE 03',
      timeframe: 'Defense & Deploy',
      title: 'Testing, Documentation & Live Showcase',
      highlights: ['Add your final testing results and live deployment link here'],
    },
  ],
  verificationSummary: [
    {
      suiteName: 'Portfolio & Capstone Docs UI Build',
      result: 'READY',
      notes: 'Add your CMI Careband test results & defense benchmarks here later.',
    },
  ],
};

export const CERTIFICATIONS_DATA: CertificationItem[] = [
  {
    id: 'cert-slot-1',
    title: 'ADD YOUR FIRST CERTIFICATE HERE',
    issuer: 'ISSUER NAME (E.G. CISCO / COURSERA / TESDA)',
    issuedDate: '2026',
    credentialId: 'CERT-001',
    category: 'DEVELOPMENT',
    summary:
      'Replace with your earned certificate title, issuer, date, credential ID, and attach your certificate image in public/images/certs/.',
    skills: ['React', 'TypeScript', 'Web Development'],
    verifyUrl: '',
  },
  {
    id: 'cert-slot-2',
    title: 'ADD CLOUD / DEPLOYMENT CERTIFICATE',
    issuer: 'ISSUER NAME (E.G. AWS / GOOGLE / MICROSOFT)',
    issuedDate: '2025',
    credentialId: 'CERT-002',
    category: 'CLOUD & DEVOPS',
    summary:
      'Update this slot in CERTIFICATIONS_DATA inside src/data/portfolioData.ts with your real credential.',
    skills: ['Cloud Fundamentals', 'Deployment', 'CI/CD'],
    verifyUrl: '',
  },
  {
    id: 'cert-slot-3',
    title: 'ADD SYSTEMS / NETWORKING CERTIFICATE',
    issuer: 'ISSUER NAME',
    issuedDate: '2025',
    credentialId: 'CERT-003',
    category: 'SYSTEMS & DATA',
    summary:
      'Supports clicking to open a full certificate preview modal with verification link.',
    skills: ['Databases', 'Networking', 'APIs'],
    verifyUrl: '',
  },
  {
    id: 'cert-slot-4',
    title: 'ADD HACKATHON / SEMINAR CERTIFICATE',
    issuer: 'EVENT OR ORGANIZATION NAME',
    issuedDate: '2025',
    credentialId: 'CERT-004',
    category: 'EVENTS',
    summary:
      'Add participation, recognition, or seminar certificates you earned during college or tech events.',
    skills: ['Teamwork', 'Problem Solving', 'Presentation'],
    verifyUrl: '',
  },
];

export const TECHNICAL_SKILLS_DETAIL: TechnicalSkillDetail[] = [
  {
    groupTitle: 'NETWORKING & INFRASTRUCTURE (ASPIRING NETWORK ENGINEER)',
    rows: [
      { label: 'Core Networking', items: 'TCP/IP, IPv4/IPv6 Subnetting, VLANs, Routing & Switching Basics' },
      { label: 'Services & Security', items: 'DNS, DHCP, Firewall Concepts, Network Diagnostics & Troubleshooting' },
    ],
  },
  {
    groupTitle: 'FRONTEND & WEB SYSTEMS',
    rows: [
      { label: 'Core Stack', items: 'React, TypeScript, JavaScript (ES2023+), HTML5, CSS3' },
      { label: 'Styling & Build', items: 'Tailwind CSS, Vite, Responsive Design, Dark/Light Theme Systems' },
    ],
  },
  {
    groupTitle: 'CLOUD, DEPLOYMENT & CONNECTED PROJECTS',
    rows: [
      { label: 'Platforms & Data', items: 'Vercel, GitHub, Git CLI, MySQL / Databases, CMI Careband & QuickFill' },
    ],
  },
];
