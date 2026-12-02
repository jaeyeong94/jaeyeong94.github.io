import type { Dictionary } from './ko';

const dict: Dictionary = {
  meta: {
    brandName: 'Ted Ryu',
    title: 'Ted Ryu — Backend Engineer',
    siteName: 'Ted Ryu · Portfolio',
    description:
      'Backend engineer and tech lead at Kalron. I have built SaaS and AI orchestration backends.',
  },
  common: {
    contactShort: 'Contact',
    story: { problem: 'Problem', solution: 'Solution', result: 'Result' },
    present: 'Present',
    years: 'yr',
    months: 'mo',
    showOlder: 'Show earlier roles · {count}',
    hideOlder: 'Hide',
    theme: 'Theme',
    themeLight: 'Light',
    themeDark: 'Dark',
    themeSystem: 'System',
    skipToContent: 'Skip to content',
    openMenu: 'Open menu',
    closeMenu: 'Close menu',
    primaryNavigation: 'Primary navigation',
    mobileNavigation: 'Mobile navigation',
    sectionNavigation: 'Sections',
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
    headline: 'I design AI features all the way to the human handoff',
    role: 'Backend engineer · Tech lead at Kalron',
    careerYears: '{years}+ years of experience',
    contractLabel: 'Contract',
    availability: {
      open: 'Available for freelance work',
      limited: 'Selective engagements only',
      closed: 'Not taking new inquiries',
    },
    workLabel: 'Work',
    workValue: 'Mostly remote; I join meetings when needed',
    scopeLabel: 'Scope',
    scopeValue: 'Backend design and build, AWS deployment and operations, LLM integration',
  },
  now: {
    sectionTitle: 'Current work',
    lede:
      "I lead development of Kalron's LINE support chatbot, and as a freelancer I'm building an AI agent flow for an insurance back office at Masblue.",
    flowTitle: 'Kalron · LINE support flow',
    flowWhat: 'A LINE chatbot for sports-uniform order inquiries in Japan',
    story: {
      problem:
        'Only the baseball bot was live, and the rule for answering or handing off lived in three places that had to be kept in sync by hand',
      solution:
        'Rebuilt the automatic-reply engine so the bot decides with each reply whether a person is needed, and added absence cover, conversation summaries and reply checks for support staff',
      result: 'Baseball, then volleyball, soccer and basketball: four sports on one system',
    },
    built: 'Built by me',
    steps: [
      { key: 'inquiry', label: 'LINE inquiry', mine: false },
      { key: 'auto-reply', label: 'Automatic reply', mine: true },
      { key: 'send', label: 'Reply sent', mine: false },
      { key: 'handoff', label: 'Handoff to a person', mine: false, when: "When the bot can't answer, or on request" },
      { key: 'absence', label: 'Absence cover', mine: true, note: 'when a staff member steps away' },
      { key: 'summary', label: 'Conversation summary', mine: true },
      { key: 'evaluation', label: 'Reply check', mine: true, when: 'Apart from live replies' },
    ],
    flowStack: 'NestJS · LINE API · Claude',
  },
  approach: {
    sectionTitle: 'How I work',
    thesis:
      'I move fast with AI, but I keep architecture, guardrails, and final verification in human hands.',
    principles: [
      {
        key: 'structure',
        title: 'I set the structure first',
        note: 'For agents and automation too, I design boundaries, guardrails and audit logs before prompts.',
      },
      {
        key: 'judgment',
        title: 'I leave room for human judgment',
        note: 'I separate what a system repeats from what a person must decide.',
      },
      {
        key: 'rollback',
        title: 'I deploy so changes can be undone',
        note: 'Before anything else, I set up deploys that can be rolled back without panic.',
      },
    ],
  },
  experience: {
    sectionTitle: 'Experience',
    items: {
      kalron: {
        company: 'Kalron',
        summary:
          'Leading development of a LINE chatbot for sports-uniform orders in Japan and an in-house design-work system',
      },
      masblue: {
        company: 'Masblue (masblue.studio)',
        summary: 'Reframing insurance back-office work into an agent orchestration flow',
      },
      onto: {
        company: 'Ontoh Vision',
        summary: 'Designed the vision pipeline from on-site inference to cloud delivery',
      },
      rootstone: {
        company: 'Rootstone',
        summary: 'Ran trading reports and arbitrage/market-making engines with the team from FLFI',
      },
      dio: {
        company: 'DIO Freelance Platform',
        summary:
          'Woo-Yeon-Hee (matching app) · Linker (meeting web) · Momentir (AI CRM) · Hidden Gem (collector community app) · Nursevillage (nurse community app) · Randibot (SaaS MVP)',
      },
      dssolve: {
        company: 'DS Solve, Inc.',
        summary: 'Continued Randibot development on a direct contract',
      },
      miso: {
        company: 'Miso Inc.',
        summary: 'Built Cognito auth with legacy-user migration',
      },
      'flfi-okx': {
        company: 'FLFI · rejoined',
        summary: 'Built a crypto derivatives exchange',
      },
      flfi: {
        company: 'FLFI',
        summary: 'Backend lead on a fintech platform · zero-downtime Blue-Green deploys · image CDN · Web3 DApp',
      },
      aligo: {
        company: 'ALIGO',
        summary: 'Operated business messaging APIs and queue infrastructure',
      },
      'studio-bloom': {
        company: 'Studio Bloom',
        summary: 'Built a P2P lending product and fintech reconciliation flow',
      },
      ninefive: {
        company: 'Ninefive',
        summary: 'Delivered promo interactions without dropping accessibility quality',
      },
      '4depth': {
        company: '4depth',
        summary: 'Built public-sector sites with accessibility-first frontends',
      },
    },
  },
  projects: {
    sectionTitle: 'Selected work',
    viewSite: 'Open site',
    viewCaseStudy: 'Case study',
    backToProjects: 'Back to projects',
    status: {
      live: 'Live',
      internal: 'Private',
    },
    sketches: {
      legend: 'Core design',
      momentir: {
        problem: 'Notes were free-form and follow-up scheduling was a separate flow, so follow-ups were easy to miss',
        solution: "An LLM summarizes the client notes, organizes the client's schedule and registers it in the scheduler",
        result: 'Next steps reach the scheduler without being typed in again',
        pipeline: 'LLM pipeline',
        steps: ['Client notes', 'Summarize key context', "Organize the client's schedule", 'Auto-schedule'],
      },
      randibot: {
        problem: 'Each institution ran its own way, and custom code for every new customer would have slowed the product down',
        solution: 'Institution differences moved into workspace settings; data, permissions and operations kept apart per workspace',
        result: 'Operators onboard a new institution by changing settings, and adjust collection rules without a backend deploy',
        sources: ['RCMS', 'K-Startup'],
        settings: 'Workspace settings',
        settingsNote: 'Collection rules · post-processing options',
        noDeploy: 'Without a backend deploy',
        jobs: 'Staged jobs',
        steps: [{ label: 'Collect' }, { label: 'Transform', note: 'Rerun' }, { label: 'Store' }],
        tenancy: 'tenancyId = workspaceId',
        workspace: 'Workspace',
        // The en case study's own words: data, permissions, and operations.
        boundary: ['Data', 'Permissions', 'Operations'],
      },
    },
    items: {
      randibot: {
        title: 'Randibot',
        desc:
          'RCMS · K-Startup research budget management SaaS. ETL pipeline and multi-tenant backend for public-funded project operations.',
        meta: ['2024.02 – 2024.04', 'DIO', '2024.09 – 2024.12', 'DS Solve'],
      },
      momentir: {
        title: 'Momentir',
        desc:
          'AI-powered CRM for insurance agents. Uses LLMs to summarize client notes and auto-schedule follow-ups.',
        meta: ['Freelance via DIO'],
      },
      nursevillage: {
        title: 'Nursevillage',
        desc:
          'iOS/Android community app for nurses. Built as a DIO project.',
      },
      'flfi-exchange': {
        title: 'FLFI Derivatives Exchange',
        desc:
          'Crypto derivatives exchange on OKX Broker API — real-time streaming, matching, and position management.',
      },
      'flfi-lending': {
        title: 'FLFI Fintech Platform',
        desc:
          'NestJS + Vue 3 + AWS end-to-end architecture, blue-green delivery, image CDN, and Web3 DApp.',
        meta: ['2021.04 – 2023.04', 'Tech Lead'],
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
    signatures: [
      {
        key: 'backend-ts',
        title: 'Node.js · NestJS · TypeScript',
        note: 'Primary stack for SaaS and fintech backends, from REST to event-driven and multi-tenant',
      },
      {
        key: 'ai',
        title: 'LLM · RAG',
        note: 'OpenAI and Claude APIs with LangChain for RAG and agent workflows',
      },
      {
        key: 'cloud',
        title: 'AWS',
        note: 'Zero-downtime blue-green deploys on EC2, ALB and Auto Scaling',
      },
      {
        key: 'data',
        title: 'PostgreSQL · Redis',
        note: 'Schema design, indexing, caching, and queues to separate read/write paths',
      },
      {
        key: 'blockchain',
        title: 'web3.js · Solidity · Ethers.js',
        note: 'DApp frontends with on-chain events, MetaMask login and tx signing',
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
          'A retrospective on designing a résumé site built with Next.js · i18n · GitHub Pages.',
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
          'Blue-green deploys and rollback with two Auto Scaling groups and an ALB switch.',
        date: '2026-07',
      },
    },
  },
  contact: {
    sectionTitle: 'Project inquiry',
    cta: "Tell me what you want to build, your timeline and the kind of contract. I'll reply with what I can take on and when I can start.",
    locationLabel: 'Location',
    locationValue: 'Seoul, Korea',
    freelanceLabel: 'Freelance profile',
    freelanceValue: 'heyted.dev',
    githubLabel: 'GitHub',
    githubValue: 'github.com/jaeyeong94',
    linkedinLabel: 'LinkedIn',
    linkedinValue: 'linkedin.com/in/ted-ryu',
  },
  footer: {
    credit: 'Ted Ryu · Jaeyeong You',
  },
};

export default dict;
