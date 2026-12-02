/**
 * Centralized Portfolio, Projects, Certifications & Capstone Documentation Data
 * -----------------------------------------------------------------------------
 * Edit this file to update all personal info, capstone documentation, visual
 * screenshots, projects, and earned certifications.
 *
 * Portrait hover swap files:
 *   - Primary photo: public/images/avatar-primary.jpg
 *   - Hover photo:   public/images/avatar-hover.jpg
 *
 * Capstone visual gallery files:
 *   - public/images/capstone/capstone-frontend-dark.svg
 *   - public/images/capstone/capstone-frontend-light.svg
 *   - public/images/capstone/capstone-architecture-visual.svg
 */

export interface SocialLinks {
  github: string;
  linkedin: string;
  email: string;
  website?: string;
  resume?: string;
}

export interface ProfileData {
  name: string;
  brandMark: string;
  role: string;
  availability: string;
  location: string;
  headline: string;
  subheadline: string;
  portraitPrimary: string;
  portraitHover: string;
  portraitAltPrimary: string;
  portraitAltHover: string;
  portraitBadgeIdle: string;
  portraitBadgeHover: string;
  quickFacts: { label: string; value: string }[];
  socials: SocialLinks;
}

export interface CapabilityItem {
  id: string;
  title: string;
  summary: string;
  deliverables: string[];
  tools: string[];
  icon: 'layout' | 'server' | 'database' | 'workflow';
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
  category: 'Frontend' | 'Backend' | 'Infrastructure' | 'Security';
  status: 'Shipped' | 'Verified';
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
  liveDemoUrl: string;
  liveFrontendEmbedUrl?: string;
  repoUrl: string;
  paperUrl: string;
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

export interface ProjectItem {
  id: string;
  title: string;
  category: 'Full-Stack' | 'Frontend' | 'Systems';
  year: string;
  role: string;
  featured?: boolean;
  thumbnailUrl: string;
  summary: string;
  builtHighlights: string[];
  stack: string[];
  repoUrl: string;
  demoUrl?: string;
}

export interface CertificationItem {
  id: string;
  title: string;
  issuer: string;
  issuedDate: string;
  credentialId: string;
  category: 'Frontend & Web' | 'Cloud & DevOps' | 'Backend & Data' | 'Security & Systems';
  summary: string;
  skills: string[];
  verifyUrl: string;
  imageUrl?: string;
}

export interface SkillGroup {
  category: string;
  items: string[];
}

export const PROFILE_DATA: ProfileData = {
  name: 'Your Name',
  brandMark: 'DEV.IO',
  role: 'Full-Stack & Systems Engineer',
  availability: 'Open to Software Engineering Roles',
  location: 'Philippines / Remote',
  headline: 'Crafting modern React experiences and full-stack systems built to scale.',
  subheadline:
    'I design aesthetic, high-performance web applications, document end-to-end capstone architectures, and ship clean production builds ready for the cloud.',
  portraitPrimary: '/images/avatar-primary.jpg',
  portraitHover: '/images/avatar-hover.jpg',
  portraitAltPrimary: 'Primary studio portrait',
  portraitAltHover: 'Hover alternate smiling studio portrait with glasses',
  portraitBadgeIdle: 'Studio Mode · Hover me',
  portraitBadgeHover: 'Builder Mode · Active',
  quickFacts: [
    { label: 'Capstone Role', value: 'Lead Architect & Full-Stack' },
    { label: 'Core Stack', value: 'React 19 · TypeScript · Node' },
    { label: 'Deployment', value: 'Vercel Edge · Vite · CI/CD' },
  ],
  socials: {
    github: 'https://github.com/your-username',
    linkedin: 'https://linkedin.com/in/your-username',
    email: 'hello@yourdomain.com',
    website: '',
    resume: '#capstone-docs',
  },
};

export const CAPABILITIES_DATA: CapabilityItem[] = [
  {
    id: 'frontend-systems',
    title: 'Modern React & Interface Craft',
    summary:
      'Building aesthetic, accessible React & TypeScript interfaces with fluid light/dark theming, zero layout shift, and responsive polish.',
    deliverables: [
      'Bento & editorial UI systems (Light / Dark mode)',
      'Type-safe state, optimistic updates & live streams',
      'Core Web Vitals & Vite bundle optimization',
    ],
    tools: ['React 19', 'TypeScript', 'Vite', 'Tailwind CSS'],
    icon: 'layout',
  },
  {
    id: 'backend-apis',
    title: 'API Design & Real-Time Services',
    summary:
      'Architecting clean REST and WebSocket services with strict validation, role-based access control, and resilient reconnect behavior.',
    deliverables: [
      'Auth & session pipelines (JWT / RBAC)',
      'Event-driven WebSocket telemetry streams',
      'Idempotent webhooks & rate-limited endpoints',
    ],
    tools: ['Node.js', 'Express / Fastify', 'WebSockets', 'Zod'],
    icon: 'server',
  },
  {
    id: 'data-architecture',
    title: 'Database Modeling & Query Speed',
    summary:
      'Designing normalized PostgreSQL schemas, targeted indexes, and Redis caching layers built to stay responsive under concurrent usage.',
    deliverables: [
      'Normalized PostgreSQL schemas & migrations',
      'Redis pub/sub & low-latency event routing',
      'Immutable audit logs & compliance reporting',
    ],
    tools: ['PostgreSQL', 'Prisma / Drizzle', 'Redis', 'SQL'],
    icon: 'database',
  },
  {
    id: 'devops-docs',
    title: 'Vercel Delivery & Technical Docs',
    summary:
      'Turning complex capstone requirements into tested, continuously deployed apps backed by visual documentation and architecture diagrams.',
    deliverables: [
      'Vercel production deployments & GitHub CI',
      'Automated unit, API & E2E browser suites',
      'Interactive system docs & UI walkthroughs',
    ],
    tools: ['Vercel', 'Docker', 'GitHub Actions', 'Playwright'],
    icon: 'workflow',
  },
];

export const CAPSTONE_DATA: CapstoneData = {
  title: 'PulseOps — Real-Time Operations & Telemetry Capstone Platform',
  codename: 'CAPSTONE-2026',
  tagline:
    'An end-to-end incident triage, live telemetry, and dispatch platform built to replace fragmented spreadsheets and manual handoffs.',
  role: 'Lead Full-Stack Architect & Frontend Engineer',
  timeline: 'Aug 2025 – Apr 2026 (2 Semesters)',
  teamStructure: 'Capstone Engineering Lead (Owned Frontend Console, Architecture & Real-Time Sync)',
  status: 'Live Build · Capstone Defended',
  liveDemoUrl: 'https://github.com/your-username/pulseops-capstone',
  liveFrontendEmbedUrl: '',
  repoUrl: 'https://github.com/your-username/pulseops-capstone',
  paperUrl: '#capstone-verification',
  visualGallery: [
    {
      id: 'live-dark-console',
      title: 'Live Frontend — Dark Operations Console',
      category: 'Live Frontend',
      caption:
        'Primary dispatcher workspace featuring real-time WebSocket incident streaming, KPI telemetry cards, and live throughput charts.',
      imageUrl: '/images/capstone/capstone-frontend-dark.svg',
      alt: 'Dark mode live frontend operations console dashboard screenshot',
      tags: ['React 19', 'WebSockets', 'Dark UI'],
    },
    {
      id: 'live-light-console',
      title: 'Live Frontend — Light Field & Analytics View',
      category: 'Light / Field UI',
      caption:
        'High-contrast daylight UI engineered for field tablets, SLA trend inspection, and immutable audit trail verification.',
      imageUrl: '/images/capstone/capstone-frontend-light.svg',
      alt: 'Light mode analytics and immutable audit log frontend screenshot',
      tags: ['Light Mode', 'SLA Analytics', 'Audit Logs'],
    },
    {
      id: 'arch-mobile-view',
      title: 'System Architecture & Mobile Field Client',
      category: 'Architecture & Mobile',
      caption:
        'End-to-end tier data flow paired with the responsive mobile technician view supporting offline draft queuing and delta catch-up.',
      imageUrl: '/images/capstone/capstone-architecture-visual.svg',
      alt: 'Capstone four-tier architecture diagram alongside mobile field technician UI',
      tags: ['4-Tier Architecture', 'Mobile Responsive', 'CI/CD'],
    },
  ],
  overview: {
    problemStatement:
      'Operations teams relied on disconnected chat threads, manual paper logs, and static spreadsheets to track maintenance incidents and equipment health. Critical alerts lacked priority routing, causing delayed response times and zero audit visibility.',
    solutionApproach:
      'Engineered a unified real-time web platform combining a modern React operator console, automated severity triage rules, WebSocket live updates, and immutable audit trails backed by PostgreSQL and Redis.',
    targetUsers: [
      'Operations Dispatchers managing live incident queues',
      'Field Technicians updating repair status from mobile browsers',
      'Administrators reviewing SLA metrics & compliance audit logs',
    ],
    metrics: [
      {
        label: 'Mean Alert-to-Acknowledge',
        value: '42 sec',
        detail: 'Down from ~6.5 min manual handoff baseline in pilot testing',
      },
      {
        label: 'Live Event Latency',
        value: '< 120 ms',
        detail: 'WebSocket broadcast round-trip across connected dashboards',
      },
      {
        label: 'Client Bundle Footprint',
        value: '148 KB',
        detail: 'Gzipped initial route payload via Vite code-splitting',
      },
      {
        label: 'Automated Checks',
        value: '94% Pass',
        detail: 'Unit, API contract, and E2E critical-path verification',
      },
    ],
  },
  whatIDo: {
    intro:
      'Across the capstone lifecycle, I acted as Lead Architect and primary full-stack implementer—translating stakeholder workflows into clean schemas, interactive UI modules, and automated deployments.',
    responsibilities: [
      {
        area: 'Frontend Architecture & Live Console UI',
        ownershipPercent: 90,
        summary:
          'Built the React + TypeScript operator dashboard, theme system, optimistic incident updates, filterable dispatch tables, and mobile technician view.',
        artifacts: ['Component Library', 'WebSocket State Sync Hook', 'Dual Light/Dark Theme'],
      },
      {
        area: 'Backend API & Real-Time Event Broker',
        ownershipPercent: 75,
        summary:
          'Designed REST endpoints, JWT/RBAC middleware, validation schemas, and the Redis-backed WebSocket broadcaster for instant multi-client updates.',
        artifacts: ['REST API Spec', 'RBAC Policy Layer', 'WS Pub/Sub Dispatcher'],
      },
      {
        area: 'Database Schema & Audit Pipeline',
        ownershipPercent: 80,
        summary:
          'Authored the relational PostgreSQL schema, foreign-key constraints, composite indexes for queue filtering, and append-only history logs.',
        artifacts: ['ERD & Migrations', 'Audit Trigger Strategy', 'Seed & Benchmark Scripts'],
      },
      {
        area: 'Testing, Vercel CI/CD & Documentation',
        ownershipPercent: 85,
        summary:
          'Configured GitHub Actions CI pipelines, Playwright smoke tests, Docker environments, and authored the visual system documentation.',
        artifacts: ['CI Pipeline Config', 'Dockerized Stack', 'Technical Defense Docs'],
      },
    ],
  },
  whatIBuilt: {
    intro:
      'Core production subsystems designed and implemented inside the capstone build, organized by engineering layer.',
    modules: [
      {
        id: 'triage-console',
        name: 'Real-Time Incident Triage Board',
        category: 'Frontend',
        status: 'Shipped',
        summary:
          'Keyboard-navigable dispatch console supporting instant severity filtering, live assignee updates, and zero-reload state synchronization across browsers.',
        keyDetails: [
          'Built optimistic mutation queue with automatic rollback on network failure',
          'Implemented responsive dark & light modes for control rooms and field tablets',
          'Virtual scrolling for high-volume historical incident logs',
        ],
        stack: ['React 19', 'TypeScript', 'Tailwind CSS', 'WebSockets'],
      },
      {
        id: 'ws-sync-engine',
        name: 'Event-Driven State Sync & Delta Catch-Up',
        category: 'Backend',
        status: 'Shipped',
        summary:
          'Lightweight WebSocket fan-out layer powered by Redis channels that keeps dispatchers, supervisors, and mobile units aligned in real time.',
        keyDetails: [
          'Exponential-backoff reconnection with missed-event delta replay',
          'Channel-scoped room authorization mapped to user RBAC permissions',
          'Structured JSON event envelopes validated with TypeScript & Zod',
        ],
        stack: ['Node.js', 'WebSocket (ws)', 'Redis Pub/Sub', 'Zod'],
      },
      {
        id: 'rbac-audit',
        name: 'Role-Based Access & Immutable Audit Trail',
        category: 'Security',
        status: 'Verified',
        summary:
          'Granular permission model separating Viewers, Field Technicians, Dispatchers, and Admins, paired with tamper-evident state transition records.',
        keyDetails: [
          'Short-lived access tokens + secure HTTP-only refresh rotation',
          'Every status change writes a timestamped actor-action-diff record',
          'Exportable CSV/JSON compliance summaries for thesis evaluation',
        ],
        stack: ['PostgreSQL', 'JWT', 'Bcrypt', 'Middleware Guards'],
      },
      {
        id: 'telemetry-ingest',
        name: 'Sensor & Webhook Ingestion Pipeline',
        category: 'Infrastructure',
        status: 'Verified',
        summary:
          'Automated rule engine converting incoming threshold alerts or form reports into deduplicated, prioritized work orders.',
        keyDetails: [
          'Deduplication window prevents duplicate tickets during sensor spikes',
          'Signature-verified webhook endpoint with rate limiting',
          'Docker Compose & Vercel preview pipelines for rapid testing',
        ],
        stack: ['Docker', 'PostgreSQL', 'Express', 'GitHub Actions'],
      },
    ],
  },
  architecture: {
    intro:
      'Click any tier below to inspect what runs inside it, how data moves across boundaries, and which technologies power the system.',
    nodes: [
      {
        id: 'client',
        layer: '01 · Client Tier',
        title: 'React 19 SPA & Mobile Field View',
        subtitle: 'Vite + TypeScript + Tailwind',
        tech: ['React 19', 'TypeScript', 'Vite', 'Tailwind CSS'],
        responsibilities: [
          'Renders live dispatch queue, SLA gauges, and dual-theme UI',
          'Maintains optimistic local cache synchronized with server deltas',
          'Supports offline draft queuing for field technicians',
        ],
        dataFlow: 'HTTPS JSON requests for mutations + persistent WSS stream for live board updates.',
      },
      {
        id: 'gateway',
        layer: '02 · Edge & Auth',
        title: 'API Gateway & RBAC Middleware',
        subtitle: 'Schema Validation + Auth Guards',
        tech: ['Node.js', 'Zod Validation', 'JWT Rotation', 'Rate Limiter'],
        responsibilities: [
          'Verifies access tokens and enforces role-scoped endpoint permissions',
          'Validates request payloads before reaching domain handlers',
          'Normalizes error envelopes with trace IDs for fast debugging',
        ],
        dataFlow: 'Forwards authenticated commands to Domain Services; rejects invalid schemas at the edge.',
      },
      {
        id: 'services',
        layer: '03 · Core Engine',
        title: 'Triage Service & WS Broadcaster',
        subtitle: 'Business Rules + Real-Time Fan-Out',
        tech: ['TypeScript Services', 'ws Server', 'Rule Engine'],
        responsibilities: [
          'Computes incident priority scores and auto-assigns standby teams',
          'Deduplicates repetitive sensor alerts within configurable windows',
          'Emits typed domain events to connected workspace rooms',
        ],
        dataFlow: 'Commits transactional changes to PostgreSQL, then publishes event IDs through Redis.',
      },
      {
        id: 'data',
        layer: '04 · Data Layer',
        title: 'PostgreSQL + Redis Cache/Broker',
        subtitle: 'ACID Storage + Low-Latency Pub/Sub',
        tech: ['PostgreSQL 16', 'Redis 7', 'Indexed Audit Logs'],
        responsibilities: [
          'Persists incidents, users, assets, and immutable transition logs',
          'Indexes hot queue queries by status, severity, and building zone',
          'Coordinates multi-instance WebSocket broadcasts via Redis Pub/Sub',
        ],
        dataFlow: 'Serves relational reads under 15ms and distributes live state updates across workers.',
      },
    ],
    codeSnippetTitle: 'src/hooks/useRealtimeSync.ts — Delta Catch-Up Pattern Built for Capstone',
    codeSnippet: `// Ensures field clients never miss updates during brief Wi-Fi drops
export function useRealtimeSync(workspaceId: string, lastEventCursor: string) {
  useEffect(() => {
    const socket = new WebSocket(\`\${WS_URL}/rooms/\${workspaceId}?since=\${lastEventCursor}\`);

    socket.onmessage = (event) => {
      const envelope = IncidentEventSchema.parse(JSON.parse(event.data));
      dispatchOptimisticMerge(envelope);
    };

    return () => socket.close();
  }, [workspaceId, lastEventCursor]);
}`,
  },
  challenges: [
    {
      title: 'Stale Board State After Brief Mobile Disconnects',
      problem:
        'Field technicians moving between concrete basements frequently dropped WebSocket connections for 10–30 seconds and returned to stale ticket assignments.',
      solution:
        'Added monotonic event cursors to every mutation. Upon reconnect, the client passes its last-seen cursor in the handshake query so the server replays only missed deltas instead of reloading the full board.',
      outcome:
        'Eliminated duplicate dispatch actions during hallway handoffs and cut reconnect payload size by ~88%.',
    },
    {
      title: 'Alert Storms From Noisy Hardware Thresholds',
      problem:
        'Simulated sensors flickering near threshold boundaries spawned dozens of identical high-priority tickets within two minutes.',
      solution:
        'Implemented an idempotent fingerprint key (assetId + metricRule + activeWindow) inside the ingestion service that groups repeated triggers onto the active ticket timeline.',
      outcome:
        'Reduced noise tickets by 79% during stress benchmarks while keeping every raw spike recorded in the audit log.',
    },
    {
      title: 'Maintaining Readability Across Bright Field & Dark Control Rooms',
      problem:
        'Operators in dark control rooms needed low-glare dark surfaces, while technicians outdoors needed high-contrast sunlight-legible light mode.',
      solution:
        'Designed a semantic token system persisted in localStorage with pre-hydration class injection to avoid theme flash.',
      outcome:
        'Consistent contrast ratios and instant zero-flicker toggling across every chart, table, and doc view.',
    },
  ],
  buildLog: [
    {
      phase: 'Phase 01',
      timeframe: 'Aug – Sep 2025',
      title: 'Discovery, Stakeholder Interviews & System RFC',
      highlights: [
        'Mapped operational workflows and documented 14 manual bottlenecks',
        'Authored relational ERD, API contract draft, and security threat model',
      ],
    },
    {
      phase: 'Phase 02',
      timeframe: 'Oct – Dec 2025',
      title: 'Core API, Auth Pipeline & Database Foundation',
      highlights: [
        'Built PostgreSQL migrations, RBAC guards, and incident lifecycle API',
        'Delivered Docker Compose stack enabling repeatable team onboarding',
      ],
    },
    {
      phase: 'Phase 03',
      timeframe: 'Jan – Feb 2026',
      title: 'React Operator Console & Real-Time WebSockets',
      highlights: [
        'Implemented live triage board, delta catch-up sync, and dark/light theme',
        'Integrated sensor deduplication rules and SLA compliance dashboards',
      ],
    },
    {
      phase: 'Phase 04',
      timeframe: 'Mar – Apr 2026',
      title: 'Load Testing, Pilot Simulation & Thesis Defense',
      highlights: [
        'Ran end-to-end Playwright flows & 200-concurrent-client WebSocket tests',
        'Published visual technical documentation and successfully defended capstone',
      ],
    },
  ],
  verificationSummary: [
    {
      suiteName: 'Domain & Triage Unit Tests (Vitest)',
      result: '48 / 48 Passing',
      notes: 'Covers severity scoring, deduplication windows, and RBAC guards.',
    },
    {
      suiteName: 'API Contract & Migration Checks',
      result: '24 / 24 Passing',
      notes: 'Runs against ephemeral PostgreSQL + Redis test containers.',
    },
    {
      suiteName: 'Critical-Path E2E Flows (Playwright)',
      result: '12 / 12 Passing',
      notes: 'Verifies login, live ticket dispatch, WebSocket sync, and theme switch.',
    },
  ],
};

export const PROJECTS_DATA: ProjectItem[] = [
  {
    id: 'pulseops-capstone',
    title: 'PulseOps — Real-Time Operations & Telemetry Console',
    category: 'Full-Stack',
    year: '2026',
    role: 'Lead Architect',
    featured: true,
    thumbnailUrl: '/images/capstone/capstone-frontend-dark.svg',
    summary:
      'Flagship capstone platform unifying WebSocket incident triage, SLA analytics, RBAC security, and immutable PostgreSQL audit logs.',
    builtHighlights: [
      'Sub-120ms live WebSocket event broadcast with delta cursor recovery',
      'Full dual-theme React 19 UI + automated Playwright verification',
    ],
    stack: ['React 19', 'TypeScript', 'Node.js', 'PostgreSQL', 'Redis'],
    repoUrl: 'https://github.com/your-username/pulseops-capstone',
    demoUrl: '#capstone-docs',
  },
  {
    id: 'devpulse-cli',
    title: 'DevPulse — Local Environment Diagnostics CLI & Web UI',
    category: 'Systems',
    year: '2026',
    role: 'Sole Creator',
    featured: true,
    thumbnailUrl: '/images/projects/project-devpulse.svg',
    summary:
      'Cross-platform developer tool inspecting port bindings, service health, and env drift, streaming live status into a local React dashboard.',
    builtHighlights: [
      'Zero-dependency Node diagnostics daemon + SSE live log viewer',
      'Exportable Markdown diagnostic reports for rapid bug triage',
    ],
    stack: ['TypeScript', 'Node.js', 'React', 'Server-Sent Events'],
    repoUrl: 'https://github.com/your-username/devpulse',
    demoUrl: 'https://github.com/your-username/devpulse',
  },
  {
    id: 'canvas-notes',
    title: 'Lattice — Local-First Markdown & Diagram Workspace',
    category: 'Frontend',
    year: '2025',
    role: 'Frontend Architect',
    featured: true,
    thumbnailUrl: '/images/projects/project-lattice.svg',
    summary:
      'Keyboard-first technical notebook combining split Markdown editing, IndexedDB persistence, and instant command-palette navigation.',
    builtHighlights: [
      'Sub-16ms live search across 2,000+ indexed notes via Web Worker',
      'Full dark/light theme parity with custom syntax highlighting',
    ],
    stack: ['React', 'TypeScript', 'IndexedDB', 'Web Workers', 'Tailwind'],
    repoUrl: 'https://github.com/your-username/lattice-notes',
    demoUrl: 'https://github.com/your-username/lattice-notes',
  },
  {
    id: 'ledgerflow-api',
    title: 'LedgerFlow — Idempotent Billing & Webhook Sandbox',
    category: 'Full-Stack',
    year: '2025',
    role: 'Backend & UI Developer',
    thumbnailUrl: '/images/projects/project-ledgerflow.svg',
    summary:
      'Multi-tenant invoice and webhook replay engine built to practice atomic ledger transactions and HMAC signature verification.',
    builtHighlights: [
      'Double-entry transaction safety with PostgreSQL serializable isolation',
      'Interactive React event inspector for replaying failed deliveries',
    ],
    stack: ['React', 'Node.js', 'PostgreSQL', 'Docker'],
    repoUrl: 'https://github.com/your-username/ledgerflow',
  },
];

export const CERTIFICATIONS_DATA: CertificationItem[] = [
  {
    id: 'meta-frontend',
    title: 'Meta Front-End Developer Professional Certificate',
    issuer: 'Meta · Coursera',
    issuedDate: '2025',
    credentialId: 'META-FE-2025-01',
    category: 'Frontend & Web',
    summary:
      'Covered component architecture in React, responsive design systems, semantic accessibility, and version-controlled UI delivery.',
    skills: ['React', 'JavaScript / TS', 'UI/UX Craft', 'Accessibility'],
    verifyUrl: 'https://coursera.org/',
  },
  {
    id: 'aws-cloud-practitioner',
    title: 'AWS Certified Cloud Practitioner (Foundational)',
    issuer: 'Amazon Web Services',
    issuedDate: '2025',
    credentialId: 'AWS-CCP-2025-02',
    category: 'Cloud & DevOps',
    summary:
      'Validated cloud architecture concepts, IAM security boundaries, serverless edge networking, and cost-aware deployment workflows.',
    skills: ['Cloud Architecture', 'IAM & Security', 'Edge CDN', 'CI/CD'],
    verifyUrl: 'https://aws.amazon.com/certification/',
  },
  {
    id: 'freecodecamp-backend',
    title: 'Back End Development and APIs Certification',
    issuer: 'freeCodeCamp',
    issuedDate: '2024',
    credentialId: 'FCC-API-2024-03',
    category: 'Backend & Data',
    summary:
      'Built and tested RESTful microservices, schema validation middleware, and persistent database integrations with Node.js.',
    skills: ['Node.js', 'Express', 'REST APIs', 'Database Modeling'],
    verifyUrl: 'https://www.freecodecamp.org/',
  },
  {
    id: 'google-cybersecurity',
    title: 'Foundations of Cybersecurity & Web App Hardening',
    issuer: 'Google · Coursera',
    issuedDate: '2025',
    credentialId: 'GOOG-SEC-2025-04',
    category: 'Security & Systems',
    summary:
      'Applied threat modeling, least-privilege RBAC design, audit logging practices, and OWASP input validation.',
    skills: ['RBAC', 'Threat Modeling', 'Audit Logging', 'OWASP'],
    verifyUrl: 'https://coursera.org/',
  },
];

export const SKILL_GROUPS: SkillGroup[] = [
  {
    category: 'Frontend & UI Build',
    items: ['React 19', 'TypeScript', 'Vite', 'Tailwind CSS', 'Next.js', 'Accessibility (WCAG)'],
  },
  {
    category: 'Backend & Real-Time',
    items: ['Node.js', 'Express / Fastify', 'REST APIs', 'WebSockets', 'JWT / RBAC', 'Zod'],
  },
  {
    category: 'Data, Cloud & QA',
    items: ['PostgreSQL', 'Redis', 'Vercel', 'Docker', 'GitHub Actions', 'Playwright / Vitest'],
  },
];
