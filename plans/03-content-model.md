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
export type ExperienceId = 'kalron' | 'masblue' | 'onto' | 'rootstone' | 'dio' | 'dssolve'
  | 'miso' | 'flfi-okx' | 'flfi' | 'aligo' | 'studio-bloom' | 'ninefive' | '4depth';
export type ProjectId = 'randibot' | 'momentir' | 'nursevillage' | 'flfi-exchange'
  | 'flfi-lending' | 'ontoh-vision' | 'rootstone-trading';
export type ProjectStatus = 'live' | 'internal';
export type SkillCategoryId = 'backend' | 'frontend' | 'db' | 'infra' | 'ai' | 'blockchain';
export type AvailabilityStatus = 'open' | 'limited' | 'closed';
export type WritingId = 'this-site' | 'multi-tenant-saas' | 'agent-orchestration' | 'blue-green';

export interface Experience {
  id: ExperienceId;
  type: EmploymentType;
  role: string;                   // 영어 고정
  start: DateString;
  end: DateString | 'present';
  stack: string[];
  url?: string;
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
    github: string;
    linkedin: string;
    dio: string;
    freelanceSite: string;
  };
  availability: AvailabilityStatus;
  keywords: string[];             // 메타 keywords 전용 (화면에는 나오지 않음)
  experiences: Experience[];
  projects: Project[];
  skills: SkillCategory[];
  writingIds: WritingId[];
}
```

- 회사명 · 요약 · 프로젝트 설명 같은 문장은 사전에 있다: `experience.items[id]` (`company` · `summary`. 불릿은 2026-11에 없앴다), `projects.items[id]` (`title` · `desc`, 케이스 스터디 3건은 홈 행 왼쪽 칸에 쓰는 `meta: string[]` 도 있다. 값은 케이스 스터디의 기간 · 컨텍스트에서 옮겼다), `writing.items[slug]` (`title` · `summary` · `date`).
- 2026-11 홈 재설계로 사전 구성이 바뀌었다
  - 지움: `nav` (내비게이션 라벨은 각 섹션의 `sectionTitle` 을 쓴다, `src/lib/sections.ts` 의 `homeSections`), `about` · `manifesto` · `reading` · `interests`, `hero` 의 `tagline` · `ctaProjects` · `ctaContact` · `availabilityBadge`, 섹션마다 있던 `eyebrow` (글 페이지가 쓰는 `writing.eyebrow` 는 남김), `projects` 의 `description` · 그룹 라벨, `skills` 의 `description` · `signaturesTitle` · `othersTitle`, `contact` 의 `eyebrow` · `headline` · `emailLabel`
  - 추가: `hero.headline` · `contractLabel` · `workLabel/Value` · `scopeLabel/Value`, `now` (리드 · 상담 흐름 `steps[]` · `flowNote` · `flowStack`), `approach` (`thesis` · `principles[]`), `common.sectionNavigation`
  - `now.steps[]` 는 `{ key, label, mine, when?, note? }`. `mine: true` 인 단계만 amber로 칠한다(소유자가 직접 만든 부분). `when` 은 그 단계 위에 그리는 조건 줄이다
  - `common.showOlder` 는 `{count}` 를 받는다 (ko "이전 경력 보기 · {count}개"). 수치 가드는 이 계산값만 허용한다
  - `hero.availability` 값은 계약 칸 하나만 말한다 (ko "프리랜서 계약 가능"). 근무 방식은 `hero.workValue` 로 나눴다
- `resume.ts` 의 `interests` · `books` · `tools` 와 `InterestId` 는 화면에서 지우며 함께 지웠다 (2026-11)
- 2026-11 stage 0에서 출처 없는 수치를 지우며 다음을 삭제했다: `profile.careerStart` · `domains` · `DomainId`, `totalCareerMonths` · `yearsFromMonths` · `formatYearMonth`, 사전의 `experience.items.*.metric` · `projects.items.*.proof` · `skills.signatures[].years`, `hero` 의 masthead · proof · Now · keywords 키, `about` 의 통계 · 도메인 연차 · 성과 키. 경력 불릿의 `(측정: …)` 도구 표기도 4개 언어에서 지웠다. 새 수치는 넣지 않았다
- 같은 stage 0에서 경력 불릿과 케이스 스터디의 수치 절을 4개 언어에서 지웠다. 케이스 스터디의 `결과` 하이라이트와 수치 문단도 지웠고, 이어서 일부 성과 문장(fact-sheet E49–E54)과 `결과` 섹션을 세 케이스 스터디 모두에서 지웠다(섹션은 문제 · 구현 두 개). 같은 팀 관계(`teamKey` · `common.sameTeamLabel`)도 근거가 없어 지웠다. 지운 원문과 유입 커밋은 비공개 `docs/fact-sheet.md` E에 있고, 사실이 확인된 것만 되살린다
- `skills.others` 는 `infra` 에 Terraform · RabbitMQ, `data` 에 Pinecone 이 추가됐다 (대표 스택 제목에서 내린 항목)
- 케이스 스터디: `src/content/projects/index.ts` 의 `projectCaseStudies` (`randibot` · `momentir` · `flfi-lending`). 항목마다 `updatedAt` 과 `content: Record<Locale, { eyebrow, summary, highlights[], sections[] }>`. 하이라이트의 `note` 는 선택 항목이다.
- 글: `src/content/writing/index.ts` 의 `writingPosts: Record<WritingId, { Component, meta: { slug, date }, listed? }>`. 본문은 `posts/{slug}.tsx` (ko 전용, [02](./02-i18n-strategy.md) 참조).
- `listed: false` 인 글(현재 4편 모두)은 페이지와 OG 이미지를 생성하지 않고 목록 · 홈 JSON-LD · sitemap에서도 빠진다. 목록에 있는 글이 0편이면 홈의 Writing 섹션 · 내비게이션 · 커맨드 팔레트 항목도 숨기고, 글 라우트는 `_writing` private folder에 둔다 ([02](./02-i18n-strategy.md#글writing-본문-언어)). 본문 파일과 사전 항목은 남는다(사전은 모든 페이지의 RSC payload에 실리므로 제목 · 요약에 수치를 두지 않는다). 생성 · 목록 순서는 `listedWritingIds` (`resume.writingIds` 에서 unlisted를 빼고 `meta.date` 최신순)

## 시간 기준 (BUILD_MONTH)

"현재"는 방문 시점이 아니라 빌드 시점이다.

- `next.config.ts` 의 `env.BUILD_TIME = new Date().toISOString()` 이 서버 · 클라이언트 번들에 같은 값으로 인라인된다
- `src/lib/date.ts`: `BUILD_MONTH = (BUILD_TIME || 현재 ISO).slice(0, 7)` (UTC 연-월)
- UTC 연-월만 읽으므로 SSR과 hydration 결과가 방문자 타임존과 관계없이 같다
- 사용처: `careerMonths` 의 기본 `now` (경력 행 기간과 레일 연차 모두 끝 월 포함), `Experience` 의 `present` 종료 `<time dateTime>`
- Footer `©` 연도는 서버 컴포넌트의 `new Date()`, 홈 2개 URL의 sitemap `lastModified` 는 `BUILD_TIME` 을 직접 읽는다. 둘 다 결국 빌드 시점 값이다
- 그래서 재직 기간 · 경력 연차 · ©는 재빌드해야 바뀐다. 월 1회 schedule 빌드가 이를 갱신한다 ([07](./07-ci-cd.md))

## 경력 연차 (`careerMonths`)

레일 역할 줄의 "경력 N년+" 는 `resume.ts` 의 `careerMonths(resume.experiences)` 를 12로 나눠 내림한 값이다.

- 경력 구간을 월 단위로 합집합한다. 겹치는 달은 한 번만 센다
- 끝 월을 포함한다 (`2020-01 ~ 2020-01` 은 1개월). `present` 는 `BUILD_MONTH` 까지
- 경력 사이 공백은 세지 않는다
- 테스트: `tests/career.test.ts` (고정 입력), `tests/export.test.ts` · `tests/e2e/smoke.spec.ts` 의 연차 가드는 같은 함수로 만든 문자열만 허용하고 다른 "N년+ / N+ years" 는 막는다
- 시각 회귀 기준 스냅샷 `ko-home-hero-darwin.png` (홈 1440×900 첫 화면) 에도 이 값이 찍힌다. 2026-11 빌드는 140개월(11년+)이고, Kalron이 `present` 인 동안 2027-03 빌드부터 12년+가 되어 `pnpm test:e2e:visual` 이 코드 변경 없이 실패한다. 그때 새 스크린샷을 열어 연차 숫자만 바뀐 것을 확인하고 `--update-snapshots` 로 갱신한다

## 실제 데이터 매핑 (원본 → ID)

### Experiences (`resume.experiences` 배열 순서)

UI는 시작일 역순 한 줄 목록이다 (2026-11 재설계로 고용형태 그룹을 없애고, 형태는 행의 역할 옆에 붙인다). 화면 행과 인쇄 목록이 같은 정렬을 쓴다.

| ID | 회사 (ko 사전) | 기간 | 타입 | 비고 |
|----|------|------|------|------|
| `kalron` | Kalron | 2026-05 ~ present | fulltime | |
| `dio` | DIO 플랫폼 프리랜서 | 2023-11 ~ 2025-09 | freelance | Randibot MVP(2024-02 ~ 04) 포함 |
| `masblue` | Masblue (masblue.studio) | 2026-02 ~ present | freelance | |
| `rootstone` | Rootstone | 2023-11 ~ 2026-10 | freelance | |
| `onto` | 주식회사 온토 (Ontoh Vision) | 2026-01 ~ 2026-04 | freelance | |
| `dssolve` | 주식회사 디에스솔브 | 2024-09 ~ 2024-12 | freelance | Randibot 후속 개발 직계약 |
| `miso` | Miso Inc. | 2023-06 ~ 2023-09 | fulltime | |
| `flfi-okx` | 주식회사 플피 (FLFI) | 2023-09 ~ 2023-11 | fulltime | 재입사. OKX Broker 거래소 |
| `flfi` | 주식회사 플피 (FLFI) | 2021-04 ~ 2023-04 | fulltime | 플랫폼 · 배포 · CDN · Web3 |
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
| `flfi-exchange` | FLFI 파생 거래소 | — | internal | |
| `flfi-lending` | FLFI 핀테크 플랫폼 | — | internal | O |
| `ontoh-vision` | Ontoh Vision | — | internal | |
| `rootstone-trading` | Rootstone Trading | — | internal | |

### SubProjects (비공개 / 경력 내부)

> 원본 자료 메모. `SubProject` 타입은 없다. 이 중 일부는 `status: internal` 인 Project로, 나머지는 DIO 행 요약의 프로젝트 목록에만 이름이 나온다.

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
- **Infra/DevOps**: AWS, Docker, Terraform, GitHub Actions, Nginx, RabbitMQ (Kubernetes는 소유자 결정으로 사이트 어디에도 쓰지 않는다: stack · 스킬 · OG · 메타 · JSON-LD. `tests/export.test.ts` 가 export된 HTML · RSC 페이로드 · sitemap과 `src/` (비공개 글 본문 제외)에서 Kubernetes · EKS · Karpenter · ArgoCD · Helm · K8s를 막는다)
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
| **대표 작업 행** | `projectCaseStudies` 에 있는 프로젝트만 (`resume.projects` 순서: Momentir · Randibot · FLFI 핀테크 플랫폼). 행 전체가 `/{locale}/projects/{id}/` 링크 |
| **운영 중 표시** | 그 행의 `status: 'live'` 일 때만 초록 점 + "운영 중". 서비스 종료 상태(`discontinued`)는 종료를 확인한 프로젝트가 없어 타입에서 뺐다 |
| **화면에 안 나오는 프로젝트** | Nursevillage · FLFI 파생 거래소 · Ontoh Vision · Rootstone Trading 은 데이터만 있다 (DIO · FLFI · 온토 · Rootstone 경력 행 요약이 다룬다) |
| **Experience 내부에만 노출** | 위 Project 목록에 없는 하위 업무 |
| Experience 요약에서 언급되더라도 | Projects 카드로 이미 등장한 제품은 **제목 수준으로만 간단 언급** |

## 체크리스트

- [ ] `resume.ts` 타입 정의 및 데이터 입력
- [ ] i18n 키 규칙: `experience.items.{id}.*`, `projects.items.{id}.{title,desc}`, `writing.items.{slug}.*`
- [ ] 날짜 문자열 파서/포매터 유틸 + 경력별 개월 계산(`careerMonths`, 끝 월 포함, `BUILD_MONTH` 시점)
- [ ] `present` 케이스 처리
- [ ] 오래된 Experience 는 `legacy: true` (기본 숨김 + 토글). 비공개 항목은 저장소에 넣지 않음 (`docs/` 에만)
- [ ] 경력/프로젝트 중복 노출 규칙 적용
