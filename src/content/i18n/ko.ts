const dict = {
  meta: {
    brandName: 'Ted Ryu',
    title: '유재영 · Ted Ryu — 백엔드 개발자',
    siteName: 'Ted Ryu · 포트폴리오',
    description:
      'Kalron에서 테크리드를 맡고 있는 백엔드 개발자. SaaS와 AI 오케스트레이션 백엔드를 만들어 왔습니다.',
  },
  common: {
    contactShort: '문의',
    // Labels of a figure's story lines: problem and solution above the drawing, result below.
    story: { problem: '문제', solution: '해결', result: '결과' },
    present: '현재',
    years: '년',
    months: '개월',
    showOlder: '이전 경력 보기 · {count}개',
    hideOlder: '접기',
    theme: '테마',
    themeLight: '라이트',
    themeDark: '다크',
    themeSystem: '시스템',
    skipToContent: '본문으로 건너뛰기',
    openMenu: '메뉴 열기',
    closeMenu: '메뉴 닫기',
    primaryNavigation: '주요 메뉴',
    mobileNavigation: '모바일 메뉴',
    sectionNavigation: '섹션',
    notFoundTitle: '페이지를 찾을 수 없습니다',
    notFoundDescription: '요청한 주소가 없거나 이동되었습니다.',
    backHome: '홈으로 이동',
    revealEmail: '이메일 주소 보기',
    printPage: '인쇄 / PDF',
    commandPaletteOpen: '섹션 검색 열기',
    commandPaletteTitle: '섹션 이동',
    commandPaletteSearch: '섹션 검색...',
    commandPaletteEmpty: '일치하는 섹션이 없습니다',
    commandPaletteHeading: '이동',
  },
  employment: {
    fulltime: '정규직',
    freelance: '프리랜서',
    contract: '계약직',
  },
  hero: {
    name: '유재영',
    altName: 'Ted Ryu',
    headline: 'AI가 답하고 사람이 넘겨받는 지점까지 설계합니다',
    role: '백엔드 개발자 · Kalron 테크리드',
    careerYears: '경력 {years}년+',
    contractLabel: '계약',
    availability: {
      open: '프리랜서 계약 가능',
      limited: '한정 프로젝트만 가능',
      closed: '현재 신규 문의 비공개',
    },
    workLabel: '근무',
    workValue: '원격 위주, 필요하면 미팅 참석',
    scopeLabel: '맡는 일',
    scopeValue: '백엔드 설계·구현, AWS 배포·운영, LLM 기능 연동',
  },
  now: {
    sectionTitle: '지금 하는 일',
    lede:
      'Kalron에서 LINE 상담 챗봇 개발을 이끌고 있고, 프리랜서로는 Masblue의 보험 백오피스 에이전트 흐름을 만들고 있습니다.',
    flowTitle: 'Kalron · LINE 상담 흐름',
    flowWhat: '일본 스포츠 유니폼 주문 문의를 받는 LINE 챗봇',
    // From the chatbot repo's own record (its design decision on the answer engine, the sport
    // launches); no internal figures.
    story: {
      problem: '운영 중인 봇은 야구 하나였고, 봇이 답할지 상담원에게 넘길지 정하는 기준이 세 군데 따로 있어 손으로 맞춰야 했음',
      solution: '자동 응답 엔진을 새로 짜 봇이 답과 함께 사람이 필요한지도 판단하게 하고, 상담원 쪽에 부재 위임·상담 요약·답변 점검을 붙임',
      result: '야구에 이어 배구·축구·농구까지, 네 종목을 한 시스템으로 운영',
    },
    built: '직접 만듦',
    // `when` is the condition line drawn above a step. `mine` follows the repo history: the answer
    // engine is Ted's rebuild, the handoff path was already there.
    steps: [
      { key: 'inquiry', label: 'LINE 문의', mine: false },
      { key: 'auto-reply', label: '자동 응답', mine: true },
      { key: 'send', label: '답변 전송', mine: false },
      { key: 'handoff', label: '상담원 인계', mine: false, when: '봇이 답하기 어렵거나 고객이 원할 때' },
      { key: 'absence', label: '부재 위임', mine: true, note: '담당자가 자리를 비울 때' },
      { key: 'summary', label: '상담 요약', mine: true },
      { key: 'evaluation', label: '답변 점검', mine: true, when: '고객 응대와 따로' },
    ],
    flowStack: 'NestJS · LINE API · Claude',
  },
  approach: {
    sectionTitle: '일하는 방식',
    thesis:
      'AI로 속도를 높이되, 구조와 가드레일, 최종 검증은 사람이 책임져야 한다고 믿습니다.',
    principles: [
      {
        key: 'structure',
        title: '구조부터 정합니다',
        note: '에이전트와 자동화도 프롬프트보다 경계, 가드레일, 감사 기록을 먼저 설계합니다.',
      },
      {
        key: 'judgment',
        title: '사람이 판단할 자리를 남깁니다',
        note: '시스템이 반복할 일과 사람이 끝까지 판단할 일을 나눕니다.',
      },
      {
        key: 'rollback',
        title: '되돌릴 수 있게 배포합니다',
        note: '당황하지 않고 롤백할 수 있는 배포 체계를 먼저 갖춥니다.',
      },
    ],
  },
  experience: {
    sectionTitle: '경력',
    items: {
      kalron: {
        company: 'Kalron',
        summary: '일본 스포츠 유니폼 주문용 LINE 챗봇과 사내 디자인 업무 시스템 개발 리드',
      },
      masblue: {
        company: 'Masblue (masblue.studio)',
        summary: '보험 백오피스를 에이전트 오케스트레이션 흐름으로 재구성',
      },
      onto: {
        company: '주식회사 온토 (Ontoh Vision)',
        summary: '온사이트 추론과 R2 업로드를 잇는 비전 파이프라인 설계',
      },
      rootstone: {
        company: 'Rootstone',
        summary: 'FLFI 팀과 이어서 트레이딩 리포트와 차익거래·마켓 메이킹 엔진 운영',
      },
      dio: {
        company: 'DIO 플랫폼 프리랜서',
        summary:
          '우연히(매칭 앱) · 링커(미팅 웹) · Momentir(AI CRM) · 히든젬(수집가 커뮤니티 앱) · 널스빌리지(간호사 커뮤니티 앱) · Randibot(SaaS MVP)',
      },
      dssolve: {
        company: '주식회사 디에스솔브',
        summary: 'Randibot 후속 개발을 직계약으로 진행',
      },
      miso: {
        company: 'Miso Inc.',
        summary: '레거시 이전을 포함한 Cognito 인증 체계 구축',
      },
      'flfi-okx': {
        company: '주식회사 플피 (FLFI) · 재입사',
        summary: '크립토 파생상품 거래소 구축',
      },
      flfi: {
        company: '주식회사 플피 (FLFI)',
        summary: '핀테크 플랫폼 백엔드 리드 · 무중단 Blue-Green 배포 · 이미지 CDN · Web3 DApp',
      },
      aligo: {
        company: '(주)알리는사람들 (ALIGO)',
        summary: '비즈메시징 API와 발송 큐 인프라 운영',
      },
      'studio-bloom': {
        company: '주식회사 스튜디오블룸',
        summary: 'P2P 대출 솔루션과 핀테크 정산 연동 개발',
      },
      ninefive: {
        company: '나인파이브주식회사',
        summary: '프로모션 인터랙션과 접근성 기준을 함께 구현',
      },
      '4depth': {
        company: '(주)포뎁스',
        summary: '공공 웹사이트 퍼블리싱과 웹접근성 대응',
      },
    },
  },
  projects: {
    sectionTitle: '대표 작업',
    viewSite: '사이트 열기',
    viewCaseStudy: '상세 보기',
    backToProjects: '프로젝트로 돌아가기',
    status: {
      live: '운영 중',
      internal: '비공개',
    },
    // Case sketches under the Momentir and Randibot rows. Every label is lifted from that case study.
    sketches: {
      // The highlighter's legend in both case sketches: the core design, not "built by Ted" as in the
      // Kalron panel.
      legend: '핵심 설계',
      // Each sketch reads as a story around its drawing: problem and solution above, result below.
      // The lines restate the case study's own facts; none adds a claim it does not make.
      momentir: {
        problem: '보험 설계사가 상담 노트와 다음 일정을 따로 입력해, 중요한 후속 조치가 자주 빠짐',
        solution: '상담 노트를 LLM이 요약하고, 고객 일정을 정리해 스케줄러에 자동 등록',
        result: '다음 일정을 따로 입력하지 않아도 스케줄러에 남음',
        pipeline: 'LLM 파이프라인',
        steps: ['고객 노트', '핵심 맥락 요약', '고객 일정 정리', '일정 스케줄러 자동 등록'],
      },
      randibot: {
        problem: '기관마다 양식과 운영 방식이 달라, 새 고객마다 코드를 고치면 제품화가 느려짐',
        solution: '기관별 차이는 워크스페이스 설정으로 옮기고, 데이터·권한·운영 화면은 워크스페이스마다 분리',
        result: '운영자가 설정만 바꿔 새 기관을 온보딩하고, 백엔드 배포 없이 수집 규칙을 조정',
        sources: ['RCMS', 'K-Startup'],
        settings: '워크스페이스 설정',
        settingsNote: '수집 규칙 · 후처리 옵션',
        noDeploy: '백엔드 배포 없이',
        jobs: '단계별 잡',
        // `note` is drawn under its step as a loop back.
        steps: [{ label: '수집' }, { label: '변환', note: '재실행' }, { label: '저장' }],
        tenancy: 'tenancyId = workspaceId',
        workspace: '워크스페이스',
        boundary: ['데이터 적재', '권한', '운영 화면'],
      },
    },
    items: {
      randibot: {
        title: 'Randibot',
        desc:
          'RCMS · K-Startup 연구비 관리 SaaS. 국책 사업 예산집행 데이터를 자동 수집 · 변환 · 저장하는 ETL 파이프라인과 멀티테넌트 백엔드.',
        // Home row meta lines, from the case study's timeline.
        meta: ['2024.02 – 2024.04', 'DIO', '2024.09 – 2024.12', '디에스솔브'],
      },
      momentir: {
        title: 'Momentir',
        desc:
          'AI 기반 보험 GA 고객관리 SaaS. LLM으로 고객 노트를 요약하고 일정을 자동 등록.',
        meta: ['DIO 프리랜서 프로젝트'],
      },
      nursevillage: {
        title: 'Nursevillage',
        desc:
          '간호사 커뮤니티 iOS/Android 앱. DIO 프로젝트로 개발.',
      },
      'flfi-exchange': {
        title: 'FLFI 파생 거래소',
        desc: 'OKX Broker API 기반 크립토 파생상품 거래소. 실시간 시세 · 주문 체결 · 포지션 관리.',
      },
      'flfi-lending': {
        title: 'FLFI 핀테크 플랫폼',
        desc:
          'NestJS + Vue 3 + AWS 기반 서비스 아키텍처 전체 설계 · 무중단 Blue-Green · 이미지 CDN · Web3 DApp.',
        meta: ['2021.04 – 2023.04', 'Tech Lead'],
      },
      'ontoh-vision': {
        title: 'Ontoh Vision',
        desc: 'CCTV(RTSP) 스트림 → AI 이벤트 감지 → Cloudflare R2 저장 워크플로우.',
      },
      'rootstone-trading': {
        title: 'Rootstone Trading',
        desc: 'Electron 데스크톱 기반 크립토 차익거래 · 마켓 메이킹 포트폴리오 시스템.',
      },
    },
  },
  skills: {
    sectionTitle: '기술',
    signatures: [
      {
        key: 'backend-ts',
        title: 'Node.js · NestJS · TypeScript',
        note: 'SaaS·핀테크 백엔드의 주력, RESTful부터 이벤트 기반·멀티테넌시까지',
      },
      {
        key: 'ai',
        title: 'LLM · RAG',
        note: 'OpenAI·Claude API와 LangChain으로 RAG·에이전트 플로우 구축',
      },
      {
        key: 'cloud',
        title: 'AWS',
        note: 'EC2·ALB·Auto Scaling으로 무중단 Blue-Green 배포',
      },
      {
        key: 'data',
        title: 'PostgreSQL · Redis',
        note: '스키마 설계·인덱싱·캐싱·이벤트 큐로 읽기/쓰기 경로 분리',
      },
      {
        key: 'blockchain',
        title: 'web3.js · Solidity · Ethers.js',
        note: 'DApp 프론트와 온체인 이벤트 연동, 메타마스크 로그인·서명',
      },
    ],
    others: {
      backend: 'Express · Python(FastAPI) · Go · Spring Boot · PHP',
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
    sectionTitle: '글',
    eyebrow: 'Writing',
    backToList: '목록으로',
    writtenInKorean: '이 글은 한국어로 작성되었습니다.',
    items: {
      'this-site': {
        title: '이 사이트를 만든 이야기',
        summary: 'Next.js · i18n · GitHub Pages로 만든 이력서 사이트의 설계 회고.',
        date: '2026-04',
      },
      'multi-tenant-saas': {
        title: '0→1 멀티테넌트 SaaS 설계 노트',
        summary: 'tenancyId = workspaceId 패턴, Postgres RLS 고민, Stripe 구독 연결까지.',
        date: '2026-05',
      },
      'agent-orchestration': {
        title: 'LLM 에이전트 오케스트레이션: HIL·감사·롤백',
        summary: '보험 도메인을 LLM 에이전트로 분해하면서 얻은 관측성·실패 설계 패턴.',
        date: '2026-06',
      },
      'blue-green': {
        title: '무중단 Blue-Green',
        summary: 'Auto Scaling 그룹 두 벌과 ALB 전환으로 하는 Blue-Green 배포와 롤백.',
        date: '2026-07',
      },
    },
  },
  contact: {
    sectionTitle: '프로젝트 문의',
    cta: '만들려는 것과 일정, 계약 형태를 적어 보내 주세요. 가능한 범위와 시작 시점을 알려 드립니다.',
    locationLabel: '위치',
    locationValue: 'Seoul, Korea',
    freelanceLabel: '프리랜서 소개',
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
export type Dictionary = typeof dict;
