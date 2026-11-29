import type { Dictionary } from './ko';

const dict: Dictionary = {
  meta: {
    brandName: 'Ted Ryu',
    title: 'Ted Ryu — Backend Engineer',
    siteName: 'Ted Ryu · Portfolio',
    description:
      'Backend engineer and former tech lead on the FLFI fintech platform. I have built SaaS and AI orchestration backends.',
  },
  nav: {
    about: 'About',
    manifesto: 'Approach',
    experience: 'Experience',
    projects: 'Projects',
    skills: 'Skills',
    writing: 'Writing',
    contact: 'Contact',
  },
  common: {
    present: 'Present',
    years: 'yr',
    months: 'mo',
    showOlder: 'Show earlier experience',
    hideOlder: 'Hide',
    readMore: 'Read more',
    theme: 'Theme',
    themeLight: 'Light',
    themeDark: 'Dark',
    themeSystem: 'System',
    skipToContent: 'Skip to content',
    openMenu: 'Open menu',
    closeMenu: 'Close menu',
    primaryNavigation: 'Primary navigation',
    mobileNavigation: 'Mobile navigation',
    notFoundTitle: 'Page not found',
    notFoundDescription: 'The page you requested does not exist or has moved.',
    backHome: 'Go home',
    revealEmail: 'Reveal email address',
    printPage: 'Print / PDF',
    commandPaletteOpen: 'Open section search',
    commandPaletteTitle: 'Jump to section',
    commandPaletteSearch: 'Search sections...',
    commandPaletteEmpty: 'No matching sections',
    commandPaletteHeading: 'Navigate',
  },
  employment: {
    fulltime: 'Full-time',
    freelance: 'Freelance',
    contract: 'Contract',
  },
  hero: {
    name: 'Ted Ryu',
    altName: 'Jaeyeong You',
    role: 'Backend engineer and former tech lead on the FLFI fintech platform',
    tagline: 'I have built SaaS and AI orchestration backends.',
    ctaProjects: 'View selected work',
    ctaContact: 'Get in touch',
    availability: {
      open: 'Freelance available · Open to full-time roles',
      limited: 'Selective engagements only',
      closed: 'Not taking new inquiries',
    },
    availabilityBadge: {
      open: 'Open',
      limited: 'Limited',
      closed: 'Closed',
    },
  },
  about: {
    sectionTitle: 'About',
    eyebrow: 'About',
    impact:
      'I have spent most of my career turning rough product ideas into systems people can actually use and teams can keep operating. Across fintech, blockchain, SaaS, and AI, the pattern has been the same: reduce complexity, shorten the distance from prototype to production, and leave the system steadier than I found it.',
    philosophyTitle: 'What I care about',
    philosophy1:
      'The resume carries the numbers, but I care more about the structure underneath them. I keep returning to release pipelines that can be rolled back without panic, payment and settlement flows that stay consistent under failure, and operator-facing tools that still leave room for human judgment when the stakes are real.',
    philosophy2:
      'LinkedIn and a resume usually preserve titles and outcomes. GitHub and writing preserve how you think. I try to leave both behind: evidence that something shipped, and a clear trail of why the system took this shape. New tools matter, but clear ownership, observability, and boring reliability matter longer.',
    philosophy3:
      'Recently that has meant wiring LLMs and agents into product and back-office workflows. I like automation, but I do not romanticize it. I prefer to be explicit about what the system can safely repeat and what a person still needs to decide. More than shipping fast, I care about leaving a system that still runs well after the excitement wears off.',
  },
  manifesto: {
    sectionTitle: 'Working with AI',
    eyebrow: 'Approach',
    thesis:
      'I move fast with AI, but I keep architecture, guardrails, and final verification in human hands.',
    mindsetTitle: 'Principles',
    actionsTitle: 'In practice',
    mindset: [
      {
        key: 'structure',
        title: 'I design the structure first',
        note:
          'For agentic systems and automation, architecture, guardrails, and auditability come before prompt iteration.',
      },
      {
        key: 'verify',
        title: 'I verify through domain knowledge',
        note:
          'The more I understand the domain, the better I can ask, review, and reject low-quality output.',
      },
    ],
    actions: [
      'I turn repetitive work and ops bottlenecks into automatable workflows.',
      'I prototype small, then let metrics and user feedback decide the next move.',
      'I adopt new tools quickly, but I hold production quality to a stricter bar.',
    ],
  },
  experience: {
    sectionTitle: 'Experience',
    eyebrow: 'Experience',
    timelineLabel: 'Career Timeline',
    items: {
      kalron: {
        company: 'Kalron',
        summary:
          'Leading development of a LINE chatbot for sports-uniform orders in Japan and an in-house design-work system.',
        bullets: [
          'Took over a LINE chatbot already in production (three bots for baseball, soccer, and basketball on a single NestJS backend) and added CS flows such as handover to human agents, absence handling, and conversation summaries, plus an LLM response evaluation (eval) module.',
          'Extended the order and marketing flows with WooCommerce order sync, acquisition-source and UTM tracking, and re-engagement messages.',
          'Built AI image-retouching jobs and a generation pipeline that turns logos into SVG for the in-house work system, and implemented per-team design statistics screens.',
        ],
      },
      masblue: {
        company: 'Masblue (masblue.studio)',
        summary: 'Reframed insurance back-office work into an agent orchestration flow',
        bullets: [
          "Designing the backend that decomposes a US insurance carrier's back-office workflows into LLM agents. Each step carries domain guardrails, human-in-the-loop checkpoints, and audit logs so automation and regulatory fit advance together.",
          'Every agent call — input, output, intermediate state, cost, latency — is persisted as a structured event traced through OpenTelemetry, so failures can be audited, reproduced, and rolled back to satisfy compliance review.',
        ],
      },
      onto: {
        company: 'Ontoh Vision',
        summary: 'Designed the vision pipeline from on-site inference to cloud delivery',
        bullets: [
          'Designed an end-to-end CCTV (RTSP) → on-site GPU inference → Cloudflare R2 pipeline.',
          'Camera nodes extend horizontally with secret-based auth alone.',
        ],
      },
      rootstone: {
        company: 'Rootstone',
        summary: 'Ran trading reporting and market-making infrastructure',
        bullets: [
          'Designed and operated a B2B trading performance reporting system.',
          'Built a crypto arbitrage / market-making engine on Electron + Node.js + PostgreSQL + Redis + WebSocket.',
        ],
      },
      dio: {
        company: 'DIO Freelance Platform',
        summary: 'Built payment, settlement, and LLM workflows across several 0→1 products',
        bullets: [
          '(Woo-Yeon-Hee) Modeled the matching, checkout, and auto-settlement flow as a state machine with event sourcing.',
          '(Linker) Combined Toss PG and Kakao AlimTalk via an outbox pattern.',
          '(Momentir) Designed an LLM pipeline that summarizes client notes and extracts follow-up schedules. Structured outputs flow through an agent-approval UI so nothing slips past CRM.',
          '(Hidden Gem) Built a PostGIS + Redis location / category feed backend.',
          '(Randibot) Built the backend MVP — RCMS / K-Startup scraping ETL + multi-tenant (tenancyId = workspaceId) architecture so onboarding a new agency is a config change.',
        ],
      },
      dssolve: {
        company: 'DS Solve, Inc.',
        summary: 'Continued Randibot development on a direct contract',
        bullets: [
          'Continued development of the Randibot backend MVP, built as a DIO project, under a direct contract with DS Solve.',
        ],
      },
      miso: {
        company: 'Miso Inc.',
        summary: 'Built Cognito auth with legacy-user migration',
        bullets: [
          'Built an AWS Cognito authentication system. OTP flows were introduced to the CX CRM.',
        ],
      },
      'flfi-okx': {
        company: 'FLFI',
        summary: 'Rejoined to build a crypto derivatives exchange',
        bullets: ['Built a crypto derivatives exchange on OKX Broker API.'],
      },
      flfi: {
        company: 'FLFI',
        summary: 'Led the backend and deployment redesign of a fintech platform',
        bullets: [
          'Backend Tech Lead — re-cut the NestJS backend, Vue 3 frontend, and AWS infra along coherent domain boundaries. Drove sprint-velocity and deploy-frequency improvements alongside code-review culture.',
          'Built a zero-downtime blue-green pipeline on EKS with Karpenter, ArgoCD, and Helm.',
          'Designed a Lambda@Edge + CloudFront image CDN.',
          'Delivered an end-to-end Blockchain DApp in ethers.js — MetaMask login, tx signing, token balance lookups.',
        ],
      },
      aligo: {
        company: 'ALIGO',
        summary: 'Operated business messaging APIs and queue infrastructure',
        bullets: [
          'Operated a Vanilla PHP 7 business-messaging dispatch API and server. Per-customer queues + weighted round-robin improved fairness; retries use exponential backoff on isolated queues to spread load.',
          'Turned Kakao AlimTalk / FriendTalk into reusable APIs. A shared template and approval-status dashboard reduced integration effort for downstream vendors and cut CX back-office workload.',
        ],
      },
      'studio-bloom': {
        company: 'Studio Bloom',
        summary: 'Built a P2P lending product and fintech reconciliation flow',
        bullets: [
          'Built a P2P lending solution as a WordPress plugin, integrated with the Paygate Seyfert fintech API (virtual accounts, investing, repayment, status).',
        ],
      },
      ninefive: {
        company: 'Ninefive',
        summary: 'Delivered promo interactions without dropping accessibility quality',
        bullets: [
          'Shipped product promo-page interactions, paired with a KWAH accessibility checklist.',
        ],
      },
      '4depth': {
        company: '4depth',
        summary: 'Built public-sector sites with accessibility-first frontends',
        bullets: [
          'Delivered public-sector websites with WCAG accessibility and responsive markup.',
        ],
      },
    },
  },
  projects: {
    sectionTitle: 'Projects',
    eyebrow: 'Selected Work',
    description: 'A curated mix of shipped public products and closed or internal work.',
    viewSite: 'Open site',
    viewCaseStudy: 'Case study',
    backToProjects: 'Back to projects',
    publicGroup: 'Live products',
    publicGroupDesc: 'Services delivered through freelance engagements',
    internalGroup: 'Closed & internal work',
    status: {
      live: 'Live',
      discontinued: 'Shut down',
      internal: 'Internal',
    },
    items: {
      randibot: {
        title: 'Randibot',
        desc:
          'RCMS · K-Startup research budget management SaaS. ETL pipeline and multi-tenant backend for public-funded project operations.',
      },
      momentir: {
        title: 'Momentir',
        desc:
          'AI-powered CRM for insurance agents. Uses LLMs to summarize client notes and auto-schedule follow-ups, saving operational effort.',
      },
      nursevillage: {
        title: 'Nursevillage',
        desc:
          'iOS/Android community app for nurses — location-based social feed with collection analytics dashboards.',
      },
      'flfi-exchange': {
        title: 'FLFI Derivatives Exchange',
        desc:
          'Crypto derivatives exchange on OKX Broker API — real-time streaming, matching, and position management.',
      },
      'flfi-lending': {
        title: 'FLFI Fintech Platform',
        desc:
          'NestJS + Vue 3 + EKS end-to-end architecture, blue-green delivery, image CDN, and Web3 DApp.',
      },
      'ontoh-vision': {
        title: 'Ontoh Vision',
        desc: 'CCTV (RTSP) → on-site AI event detection → Cloudflare R2 workflow.',
      },
      'rootstone-trading': {
        title: 'Rootstone Trading',
        desc:
          'Electron desktop system for crypto arbitrage and market-making portfolios.',
      },
    },
  },
  skills: {
    sectionTitle: 'Skills',
    eyebrow: 'Craft',
    description:
      "Split between 'signature stacks' and secondary tools picked up where needed.",
    signaturesTitle: 'Signature stacks',
    othersTitle: 'Other tools I reach for',
    signatures: [
      {
        key: 'backend-ts',
        title: 'Node.js · NestJS · TypeScript',
        note: 'Primary stack for SaaS/fintech backends — REST, event-driven, multi-tenant.',
      },
      {
        key: 'cloud',
        title: 'AWS · Kubernetes',
        note: 'EKS + Karpenter + ArgoCD zero-downtime delivery.',
      },
      {
        key: 'data',
        title: 'PostgreSQL · Redis',
        note: 'Schema design, indexing, caching, and queues to separate read/write paths.',
      },
      {
        key: 'ai',
        title: 'LLM · RAG',
        note: 'OpenAI API + LangChain for RAG and agent workflows.',
      },
      {
        key: 'blockchain',
        title: 'web3.js · Solidity · Ethers.js',
        note: 'DApp frontends with on-chain events; MetaMask login and tx signing.',
      },
    ],
    others: {
      backend: 'Express · Python (FastAPI) · Go · Spring Boot · PHP',
      frontend: 'React · Next.js · Vue.js · Nuxt · Svelte · React Native · Flutter',
      data: 'MySQL · MongoDB · Elasticsearch · InfluxDB · Pinecone',
      infra: 'Docker · GitHub Actions · Nginx · Terraform · RabbitMQ',
    },
    othersLabels: {
      backend: 'Backend',
      frontend: 'Frontend',
      data: 'Data',
      infra: 'Infra',
    },
  },
  writing: {
    sectionTitle: 'Writing',
    eyebrow: 'Writing',
    backToList: 'All writing',
    writtenInKorean: 'This article is written in Korean.',
    items: {
      'this-site': {
        title: 'Building this site',
        summary:
          'A retrospective on designing a Next.js · 4-locale · GitHub Pages résumé from scratch.',
        date: '2026-04',
      },
      'multi-tenant-saas': {
        title: 'Notes on 0→1 multi-tenant SaaS',
        summary:
          'tenancyId = workspaceId, Postgres RLS considerations, and wiring Stripe subscriptions.',
        date: '2026-05',
      },
      'agent-orchestration': {
        title: 'LLM Agent Orchestration: HIL · Audit · Rollback',
        summary:
          'Lessons from decomposing an insurance domain into LLM agents — observability and failure design patterns.',
        date: '2026-06',
      },
      'blue-green': {
        title: 'Zero-Downtime Blue-Green',
        summary:
          'Deployment staging and regression safety nets on EKS + Karpenter + ArgoCD + Helm.',
        date: '2026-07',
      },
    },
  },
  reading: {
    sectionTitle: 'Reading & Tools',
    eyebrow: 'Reading · Tools',
    booksTitle: 'Currently reading',
    toolsTitle: 'Daily tools',
  },
  interests: {
    sectionTitle: 'Interests',
    eyebrow: 'Interests',
    items: {
      infra: {
        title: 'Infrastructure reliability',
        desc: 'SDLC · CI/CD · zero-downtime delivery · observability.',
      },
      ai: {
        title: 'AI / LLM applications',
        desc: 'RAG pipelines, vector DBs, and agent workflows.',
      },
      blockchain: {
        title: 'Blockchain',
        desc: 'DApps, smart contracts, and Web3 frontends.',
      },
      network: {
        title: 'Networking & security',
        desc: 'Real-time (WebSocket / RTSP), authn/authz design.',
      },
    },
  },
  contact: {
    sectionTitle: 'Contact',
    eyebrow: 'Contact',
    headline: "Let's build the next thing together.",
    cta: 'Open to new opportunities and collaborations. Reach out on any channel below.',
    locationLabel: 'Location',
    locationValue: 'Seoul, Korea',
    emailLabel: 'Email',
    freelanceLabel: 'Freelance profile',
    freelanceValue: 'heyted.dev',
    githubLabel: 'GitHub',
    githubValue: 'github.com/jaeyeong94',
    linkedinLabel: 'LinkedIn',
    linkedinValue: 'linkedin.com/in/jae-yeong-you',
    testimonials: 'References and testimonials available upon request.',
  },
  footer: {
    credit: 'Ted Ryu · Jaeyeong You',
  },
};

export default dict;
