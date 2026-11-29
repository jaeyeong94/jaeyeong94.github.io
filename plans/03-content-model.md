# 03 · Content Model

원본 자료(LinkedIn · dio.so · Wanted)에서 공통 구조를 추출한 데이터 스키마.

## 설계 원칙

- **ID 기반**: 모든 Experience/Project는 고유 slug ID를 가짐 → 번역 파일이 ID를 참조
- **Locale-free structural data**: 날짜, URL, 기술 태그는 언어 중립 (resume.ts)
- **Locale-specific text**: 회사 소개, 역할 설명, 성과 문장은 딕셔너리 (i18n/*.ts)

## 타입 정의

`src/content/resume.ts` (2026-11 기준, 요약).

```ts
export type DateString = `${number}-${number}`;  // "2023-11"
export type EmploymentType = 'fulltime' | 'freelance' | 'contract';
export type ExperienceId = 'masblue' | 'onto' | 'rootstone' | 'dio' | 'dssolve' | 'miso'
  | 'flfi' | 'aligo' | 'studio-bloom' | 'ninefive' | '4depth';
export type ProjectId = 'randibot' | 'momentir' | 'nursevillage' | 'flfi-exchange'
  | 'flfi-lending' | 'ontoh-vision' | 'rootstone-trading';
export type ProjectStatus = 'live' | 'discontinued' | 'internal';
export type SkillCategoryId = 'backend' | 'frontend' | 'db' | 'infra' | 'ai' | 'blockchain';
export type InterestId = 'infra' | 'ai' | 'blockchain' | 'network';
export type AvailabilityStatus = 'open' | 'limited' | 'closed';
export type DomainId = 'fullstack' | 'fintech' | 'blockchain' | 'saas' | 'ai';
export type WritingId = 'this-site' | 'multi-tenant-saas' | 'agent-orchestration' | 'blue-green';

export interface Experience {
  id: ExperienceId;
  type: EmploymentType;
  role: string;                   // 영어 고정
  start: DateString;
  end: DateString | 'present';
  stack: string[];
  url?: string;
  teamKey?: string;               // 같은 팀 경력을 타임라인에서 연결 ('flfi-rootstone')
  legacy?: boolean;               // 기본 숨김, "이전 경력 보기" 토글로 표시
}

export interface Project {
  id: ProjectId;
  stack: string[];
  url?: string;
  status: ProjectStatus;
  featured?: boolean;             // 데이터에만 있고 UI는 읽지 않음
}

export interface SkillCategory {
  id: SkillCategoryId;
  items: string[];
}

export interface ResumeData {
  profile: {
    emailUser: string;            // ObfuscatedEmail 로 렌더링
    emailDomain: string;
    careerStart: DateString;      // '2012-12', 경력 연차 자동 계산 기준
    github: string;
    linkedin: string;
    dio: string;
    freelanceSite: string;
  };
  availability: AvailabilityStatus;
  domains: Array<{ id: DomainId; years: number }>;
  keywords: string[];             // Hero 키워드 + 메타 keywords
  experiences: Experience[];
  projects: Project[];
  skills: SkillCategory[];
  interests: InterestId[];
  writingIds: WritingId[];
  books: Array<{ title: string; author: string }>;   // Reading 섹션
  tools: string[];
}
```

- 회사명 · 요약 · 불릿 · 프로젝트 설명 같은 문장은 사전에 있다: `experience.items[id]` (`company` · `summary` · `metric` · `bullets` …), `projects.items[id]` (`title` · `desc` · `proof`), `writing.items[slug]` (`title` · `summary` · `date`).
- 케이스 스터디: `src/content/projects/index.ts` 의 `projectCaseStudies` (`randibot` · `momentir` · `flfi-lending`). 항목마다 `updatedAt` 과 `content: Record<Locale, { eyebrow, summary, highlights[], sections[] }>`.
- 글: `src/content/writing/index.ts` 의 `writingPosts: Record<WritingId, { Component, meta: { slug, date, readTimeMin } }>`. 본문은 `posts/{slug}.tsx` (ko 전용, [02](./02-i18n-strategy.md) 참조).

## 시간 기준 (BUILD_DATE / BUILD_MONTH)

"현재"는 방문 시점이 아니라 빌드 시점이다.

- `next.config.ts` 의 `env.BUILD_TIME = new Date().toISOString()` 이 서버 · 클라이언트 번들에 같은 값으로 인라인된다
- `src/lib/date.ts`: `BUILD_MONTH = (BUILD_TIME || 현재 ISO).slice(0, 7)` (UTC 연-월), `BUILD_DATE = parseDate(BUILD_MONTH)` (그 달 1일, 로컬 시간)
- UTC 연-월만 읽으므로 SSR과 hydration 결과가 방문자 타임존과 관계없이 같다
- 사용처: `monthsBetween` · `totalCareerMonths` 의 기본 `now`, `CareerTimeline` 의 `now`, `Experience` 의 `present` 종료 `<time dateTime>`
- Hero 마스트헤드 연도와 Footer `©` 연도는 서버 컴포넌트의 `new Date()`, 홈 4개 URL의 sitemap `lastModified` 는 `BUILD_TIME` 을 직접 읽는다. 셋 다 결국 빌드 시점 값이다
- 그래서 경력 연차 · 재직 기간 · ©는 재빌드해야 바뀐다. 월 1회 schedule 빌드가 이를 갱신한다 ([07](./07-ci-cd.md))

## 실제 데이터 매핑 (원본 → ID)

### Experiences (`resume.experiences` 배열 순서)

UI는 이 순서를 유지한 채 `type` 별(freelance → fulltime → contract)로 묶는다.

| ID | 회사 (ko 사전) | 기간 | 타입 | 비고 |
|----|------|------|------|------|
| `dio` | DIO 플랫폼 프리랜서 | 2023-11 ~ present | freelance | |
| `masblue` | Masblue (masblue.studio) | 2026-02 ~ present | freelance | |
| `rootstone` | Rootstone | 2023-11 ~ present | freelance | `teamKey: flfi-rootstone` |
| `onto` | 주식회사 온토 (Ontoh Vision) | 2026-01 ~ 2026-04 | freelance | |
| `dssolve` | 주식회사 디에스솔브 | 2024-02 ~ 2024-09 | freelance | |
| `miso` | Miso Inc. | 2023-06 ~ 2023-09 | fulltime | |
| `flfi` | 주식회사 플피 (FLFI) | 2021-04 ~ 2023-11 | fulltime | `teamKey: flfi-rootstone` |
| `aligo` | (주)알리는사람들 (ALIGO) | 2019-08 ~ 2021-04 | fulltime | |
| `studio-bloom` | 주식회사 스튜디오블룸 | 2017-02 ~ 2019-04 | fulltime | `legacy` |
| `ninefive` | 나인파이브주식회사 | 2016-09 ~ 2016-11 | fulltime | `legacy` |
| `4depth` | (주)포뎁스 | 2012-12 ~ 2014-10 | fulltime | `legacy` |

### Projects (`resume.projects`)

| ID | 제품 (ko 사전) | URL | status | 케이스 스터디 |
|----|------|-----|------|------|
| `momentir` | Momentir | momentir.com | live | O |
| `randibot` | Randibot | randibot.com | live | O |
| `nursevillage` | Nursevillage | nursevillage.com | live | |
| `flfi-exchange` | FLFI 파생 거래소 | — | discontinued | |
| `flfi-lending` | FLFI 핀테크 플랫폼 | — | internal | O |
| `ontoh-vision` | Ontoh Vision | — | internal | |
| `rootstone-trading` | Rootstone Trading | — | internal | |

### SubProjects (비공개 / 경력 내부)

> 원본 자료 메모. `SubProject` 타입은 없다. 이 중 일부는 `status: internal | discontinued` 인 Project로, 나머지는 Experience 불릿(사전)으로만 들어가 있다.

- 암호화폐 거래소 백엔드 (Node.js · PostgreSQL · Redis · WebSocket · AWS)
- P2P 대출 플랫폼 (React · Spring Boot · MySQL · AWS)
- SaaS 0→1 (Next.js · NestJS · PostgreSQL · Vercel)
- AI 챗봇/RAG (Python · LangChain · OpenAI · Pinecone · FastAPI)
- 블록체인 DApp (Solidity · Web3.js · Hardhat · IPFS)
- 트레이딩 봇/모니터링 (Python · Node.js · Redis · InfluxDB · Grafana)
- FLFI: Lambda@Edge 이미지 CDN · 이더리움 DApp · FCM 푸시
- Ontoh Vision: CCTV(RTSP) → AI 이벤트 감지 → Cloudflare R2 워크플로우

### Skills (6개 카테고리)

- **Backend**: Node.js, NestJS, Express, TypeScript, Python(FastAPI/Django), Go, Java/Spring Boot, PHP
- **Frontend**: React, Next.js, Vue.js, Nuxt.js, Svelte/SvelteKit, TailwindCSS, React Native, Flutter
- **Database**: PostgreSQL, MySQL, MongoDB, Redis, Elasticsearch, InfluxDB
- **Infra/DevOps**: AWS, Docker, Kubernetes, Terraform, GitHub Actions, Nginx, RabbitMQ
- **AI/LLM**: OpenAI API, LangChain, RAG, Vector DB (Pinecone)
- **Blockchain**: Ethereum, Solidity, Solana, Web3.js, Ethers.js, Hardhat

> Mobile(React Native, Flutter)은 Frontend 카테고리에 병합. 경험 밀도를 고려한 결정.
> 실제 항목은 `resume.skills` 가 기준이다. 이 목록은 JSON-LD `knowsAbout` 에만 쓰이고, Skills 섹션 화면은 사전의 `skills.signatures` · `skills.others` 를 렌더링한다.

> 아래 Certifications · Education 은 `resume.ts` 에도 UI에도 없다 (의도적 미노출). 이 문서에 둘지는 소유자가 결정한다.

### Certifications

- Toss 스터디클럽 1기 (2023-04)
- 정보처리기능사 (2009-08)
- 컴퓨터그래픽스운용기능사 (2010-06)
- GTQ 1급, ITQ Master

### Education

- 한국방송통신대학교 컴퓨터과학과 (2023-06 ~ 재학중)
- 천안상업고등학교 컴퓨터 소프트웨어 (2010-03 ~ 2012-03)

## 경력 ↔ 프로젝트 중복 노출 규칙

동일 프로젝트가 Experience와 Projects 양쪽에 과하게 등장하지 않도록 다음 규칙 적용:

| 규칙 | 대상 |
|------|------|
| **Projects 상단 그룹 카드** | `status: 'live'` (공개 URL이 있는 제품) — 현재 Momentir, Randibot, Nursevillage |
| **Projects 하단 그룹 카드** | `status: 'internal' \| 'discontinued'` (공개 URL 없음) |
| **케이스 스터디 링크** | `projectCaseStudies` 에 있으면 카드에서 `/{locale}/projects/{id}/` 로 연결 |
| **Experience 내부에만 노출** | 위 Project 목록에 없는 하위 업무 |
| Experience 불릿에서 언급되더라도 | Projects 카드로 이미 등장한 제품은 **제목 수준으로만 간단 언급** |

## 체크리스트

- [ ] `resume.ts` 타입 정의 및 데이터 입력
- [ ] i18n 키 규칙: `experience.items.{id}.*`, `projects.items.{id}.{title,desc,proof}`, `writing.items.{slug}.*`
- [ ] 날짜 문자열 파서/포매터 유틸 + 경력 개월 자동 계산(`careerStart` 기준, `BUILD_DATE` 시점)
- [ ] `present` 케이스 처리
- [ ] 오래된 Experience 는 `legacy: true` (기본 숨김 + 토글). 비공개 항목은 저장소에 넣지 않음 (`docs/` 에만)
- [ ] 경력/프로젝트 중복 노출 규칙 적용
