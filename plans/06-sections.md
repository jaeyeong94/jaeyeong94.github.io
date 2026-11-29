# 06 · Sections — Content Strategy

각 섹션이 전달해야 할 메시지와 우선순위.

홈 렌더링 순서: Hero → About → Experience → Projects → Skills → Writing → Manifesto → Reading → Interests → Contact (컴포넌트 구조는 [05](./05-components.md)). Writing은 목록에 있는 글이 있을 때만 나온다 (2026-11 현재 0편이라 숨김).

## Hero

**목표**: 3초 안에 "누구이고, 뭘 하는 사람인가"를 인지시킨다.

- 포지셔닝: **백엔드 중심**. 주 독자는 국내 프리랜서 의뢰처이고, ko가 기준이다 (en은 구조만 맞춘다)
- H1: **유재영 · Ted Ryu** (`hero.name` · `hero.altName`)
- availability 줄: 프리랜서 계약 가능 여부와 근무 방식을 먼저 보여 준다 (`resume.availability`, ko "프리랜서 계약 가능 · 원격 위주"). 정규직 이직 문구는 넣지 않는다. 인쇄에도 나온다
- 역할 (ko): "FLFI에서 핀테크 플랫폼 테크리드를 맡았던 백엔드 개발자" (FLFI 역할 `Tech Lead · Backend` 가 근거)
- 태그라인 (ko): "SaaS와 AI 오케스트레이션 백엔드를 만들어 왔습니다."
- CTA: `주요 작업 보기` → #projects, `연락하기` → #contact, 퀵링크 heyted.dev · GitHub · LinkedIn
- 경력 연차: 역할 줄 끝에 "경력 11년+" (en "11+ years of experience"). 빌드할 때 경력 원장에서 계산한다 (겹치는 달은 한 번, 끝 월 포함, 공백 제외, [03](./03-content-model.md#경력-연차-careermonths)). 그 밖의 건수 · 수치는 넣지 않는다. 마스트헤드 · proof 통계 · Now · 키워드 줄은 stage 0에서 삭제했다

## About

**목표**: 숫자 없이 어떤 일을 해 왔는지 전달한다.

- 상단: `about.impact` 한 문단 (화면 · 인쇄 모두)
- 하단: "일에 대한 태도" (`about.philosophy1~3`, 화면 전용)
- 통계 · 도메인 연차 · 성과 카드는 stage 0에서 삭제했다. 출처가 확인된 수치만 나중에 다시 들인다

## Experience

**표시 순서**: 시작일 최신 → 과거 (고용형태 그룹 안에서도 같은 순서)

각 경력 행은 **기간(날짜 줄 + 재직 기간 줄) · 회사명 · 역할 · 요약 · 불릿 · 스택**. 화면은 첫 불릿만 펼치고 나머지는 "자세히 보기" 안에 둔다. 인쇄는 전부 출력한다.

- 불릿의 `(측정: …)` 도구 표기와 metric 줄, 불릿 문장 안의 수치 절은 stage 0에서 삭제했다. 사실 확인된 수치만 되살린다 (`tests/export.test.ts` 가드가 막는다)
- 상단 요약 목록(회사 · `YYYY.MM – YYYY.MM|현재`)이 gantt 타임라인을 대신한다. md 이상에서는 폭을 `max-w-2xl` 로 제한한다
- 같은 팀 표시(FLFI ↔ Rootstone)는 근거가 없어 삭제했다
- FLFI는 두 번 재직했으므로 행이 둘이다: `flfi` (2021-04 ~ 2023-04, 플랫폼 · 배포 · CDN · Web3), `flfi-okx` (2023-09 ~ 2023-11, OKX Broker 거래소). 미소(2023-06 ~ 09)와는 2023-09 한 달이 겹치고, 경력 연차는 그 달을 한 번만 센다
- Randibot MVP(2024-02 ~ 04)는 DIO 행의 불릿이고, 디에스솔브 행(2024-09 ~ 12)은 그 후속 직계약이다

PAR 포맷으로 다듬을 불릿 (측정 근거가 확인된 것만 수치를 단다):

- 거래소 백엔드 (Rootstone) — 대규모 트래픽, 실시간 매칭, 지갑/출금
- Ontoh Vision — CCTV(RTSP) → AI → Cloudflare R2 워크플로우
- FLFI Tech Lead — 팀 리딩 · NestJS + Vue 3 · EC2 + ALB + Auto Scaling Blue-Green(설계 · 구축 · 운영) · Lambda@Edge CDN
- Aligo — PHP 비즈메시징 발송 서버, 알림톡/카카오톡 API 개발 (스택은 PHP뿐)
- Momentir — LLM 기반 노트 요약 + 일정 자동 등록 플로우 (설계사 승인 단계는 없다)
- Randibot — RCMS/K-Startup 스크래핑 ETL 파이프라인 · 멀티테넌시
- FLFI Exchange — OKX Broker API 파생상품 거래소

*"show older experiences"* 토글로 감추는 항목: 2019년 이전 프론트엔드 경력 (4depth, 나인파이브, Studio Bloom).

## Projects

두 그룹으로 나눈다. 제목 계층은 `h2` 섹션 > `h3` 그룹 > `h4` 카드.

- **live** (`status: 'live'`, 공개 URL): Momentir · Randibot · Nursevillage
- **비공개** (`status: 'internal'`, 공개 URL 없음): FLFI 파생 거래소 · FLFI 핀테크 플랫폼 · Ontoh Vision · Rootstone Trading. FLFI 거래소의 종료 여부는 확인하지 못해 "서비스 종료" 상태를 두지 않는다
- 케이스 스터디 상세 페이지: Randibot · Momentir · FLFI 핀테크 플랫폼 (`/{locale}/projects/{id}/`)
- 스택 표기는 `resume.ts` 가 기준이다 (아래 제품별 메모와 다를 수 있음)

live 제품 메모:

### Randibot (randibot.com)
- RCMS · K-Startup 연구비 관리 SaaS
- 스택: Next.js · NestJS · PostgreSQL · Multi-tenancy
- 역할: 백엔드 설계 & MVP 개발
- 한줄: "국책 사업 예산집행 관련 데이터를 자동 수집 · 변환 · 저장하는 ETL 파이프라인과 멀티테넌트 SaaS 백엔드"

### Momentir (momentir.com)
- AI 기반 보험 GA 고객관리 SaaS
- 스택: Framer · LLM(OpenAI) · Toss PG · RESTful API
- 역할: 백엔드 및 AI 플로우 설계
- 한줄: "LLM 기반 고객 노트 요약과 일정 자동 등록 플로우를 갖춘 CRM" (측정 근거가 없는 "운영 공수 절감"은 지웠다)

### Nursevillage (nursevillage.com)
- 간호사 커뮤니티 플랫폼 (iOS/Android), DIO 프로젝트
- 스택: Next.js · React Native
- 한줄: "간호사 커뮤니티 iOS/Android 앱. DIO 프로젝트로 개발." (위치 기반 피드 · 컬렉션 통계는 다른 프로젝트의 서술이라 지웠다)

## Skills

대표 스택 목록(제목 · 한 줄 설명) + "그 외 익숙한 도구" 4줄(backend · frontend · data · infra). 모두 사전(`skills.signatures` · `skills.others`)에서 온다. 연차는 표시하지 않는다.

- `resume.skills` 의 6개 카테고리(Backend · Frontend(+Mobile) · Database · Infra/DevOps · AI/LLM · Blockchain)는 JSON-LD `knowsAbout` 용

## Writing

글 목록(최신순). 본문은 한국어 전용이고 다른 locale은 제목 · 요약만 번역한다 ([02](./02-i18n-strategy.md)).

- 2026-11 현재 4편 모두 unlisted: 소유자가 직접 다시 쓸 때까지 페이지를 생성하지 않고 목록 · 내비게이션 · 커맨드 팔레트 · JSON-LD · sitemap에서도 빠진다. 공개 글이 0편이라 섹션 자체를 숨긴다 ([09](./09-seo-analytics.md))
- `blue-green` 은 ALB · Auto Scaling 그룹 두 벌 전환 방식으로 다시 쓴다. 헬스체크 · DB 마이그레이션 · 롤백 절차를 소유자에게 받은 뒤에 쓴다

## Manifesto

"작업 방식" 원칙 목록 (Nav 앵커 #manifesto).

## Reading

"요즘 참고": 읽고 있는 책(`resume.books`)과 도구(`resume.tools`).

## Interests

4개 항목:

1. **인프라 안정성** — SDLC · CI/CD · 무중단 배포 · 관측성
2. **AI/LLM 응용** — RAG 파이프라인 · Vector DB · Agent 워크플로우
3. **블록체인** — DApp · 스마트 컨트랙트 · Web3 프론트엔드
4. **네트워크·보안** — WebSocket/RTSP 실시간 · 인증/권한 설계

## Contact

`<address>` 블록 안에 다음 항목:

- **위치**: Seoul, Korea (ko · en 같은 표기)
- **이메일**: `fksak80[at]gmail.com` — `<ObfuscatedEmail>` 로 렌더, 클릭 시 `mailto:` 실행
- **LinkedIn**: linkedin.com/in/ted-ryu
- **GitHub**: github.com/jaeyeong94
- **프리랜서 사이트**: heyted.dev
- **dio.so**: Contact에는 표시하지 않음 (JSON-LD `sameAs` 에만)

**비노출**: 전화번호 (저장소에 두지 않음, `docs/` 에만)

한 줄 CTA (ko): "새로운 기회나 협업을 환영합니다. 부담없이 연락주세요."

추천사 · 레퍼런스 제공 문구는 넣지 않는다 (소유자 결정).

## 체크리스트

- [ ] Hero 카피 ko · en 버전
- [ ] About 간결본(2~3문장) 번역
- [ ] Philosophy 내러티브(200~300자) 번역
- [ ] Experience 불릿 수치 사실 확인 후 PAR 재작성
- [ ] Project 한줄 설명 번역
- [ ] Skills 대표 스택 · 그 외 도구 번역
- [ ] Contact CTA 번역 + 위치 표기 현지화 (Seoul/首尔/ソウル)
