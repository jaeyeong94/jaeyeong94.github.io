# 08 · Translations

## 대상 언어

| Locale | 이름 | 폰트 우선 | 날짜 포맷 | 비고 |
|--------|------|-----------|-----------|------|
| ko | 한국어 | 기본 sans 스택 | `2023년 11월 — 현재` | SoT |
| en | English | 기본 sans 스택 | `Nov 2023 — Present` | 경어 중립 |

zh(简体中文) · ja(日本語)는 2026-11에 지웠다. 사전 · 케이스 스터디 본문 · 폰트 덮어쓰기가 함께 빠졌고, 옛 주소 처리는 [02](./02-i18n-strategy.md#지운-locale-zh--ja)에 있다. 다시 넣으려면 `locales` 에 추가하고 사전과 `projectCaseStudies` 의 본문을 채운다 (타입이 빠진 키를 잡는다).

## 번역 작업 플로우

1. **한국어 SoT 확정** — `ko.ts` 에 모든 키 채움
2. **타입 파생** — `type Dictionary = typeof koDict` 생성
3. **번역 draft** — Claude가 en 초벌 번역 (같은 키 구조 유지)
4. **검수** — 사용자가 en 뉘앙스 확인
5. **반복** — 이후 텍스트 변경 시 ko → en 순서

폰트는 웹폰트 없이 시스템 스택만 쓴다 ([04](./04-design-system.md)).

## 글(Writing) 번역 정책

- 본문(`src/content/writing/posts/{slug}.tsx`)은 한국어로만 쓰고 번역하지 않는다
- 번역 대상은 두 사전의 `writing.items[slug]` (`title` · `summary` · `date`)와 글 UI 라벨(`eyebrow` · `backToList` · `writtenInKorean`)뿐이다
- 비 ko 페이지는 헤더만 그 언어로 보이고, 본문은 `lang="ko"` 로 렌더링되며 `writtenInKorean` 안내문이 붙는다. canonical은 `/ko/` ([02](./02-i18n-strategy.md))
- 새 글 추가: `posts/{slug}.tsx` (본문 + `meta`) → `writing/index.ts` 의 `writingPosts` 등록 → `resume.ts` 의 `WritingId` · `writingIds` → 두 사전 `writing.items[slug]`

## 스타일 가이드

### 공통

- 회사명은 원어 유지, 괄호로 로마자 추가 (단 한번만)
  - ko: `주식회사 플피(FLFI)`
  - en: `FLFI`
- 기술명은 원문 유지 (`Next.js`, `NestJS` 등 번역하지 않음)
- 제품명(Randibot · Momentir · Nursevillage) 그대로

### 한국어 → 영어

- 기능 나열보다 **성과 중심 동사** 사용: `Led`, `Architected`, `Shipped`, `Optimized`
- 수치 그대로 유지 (p95 180ms 등)
- 경어 제거, 3인칭 표현 지양, 문장 주어 `I` 생략 후 동사 원형 시작
- 프로젝트 상태 `비공개` 는 `Private` 로 옮긴다 (`Internal` 은 사내 도구로 읽힌다)

## 번역 대상 카테고리

### 1) UI 라벨

nav, CTA 버튼, 섹션 제목, 날짜 라벨 (`present`, `~`, `·`)

### 2) 레일 카피

이름, 헤드라인(h1), 역할 줄, 조건(계약 · 근무 · 맡는 일), 문의 버튼

### 3) 지금 하는 일 · 일하는 방식

리드 문장, 상담 흐름 단계 라벨, 원칙 3개 (ko가 확정본, en은 그대로 옮긴다. 과장어 없이)

### 4) Experience

- 회사 한줄 소개 (선택)
- 역할 PAR 불릿 (각 2~4개)

### 5) Project

- 한줄 설명
- 스택 라벨 (언어명 자체는 번역 X)

### 6) Skill 카테고리 제목

Backend / Frontend / Mobile / Database / Infra & DevOps / AI & LLM / Blockchain

### 7) Interest 항목 제목 + 한줄 설명

### 8) Contact CTA

"함께 일하고 싶으신가요?" 등

### 9) Footer

"Built with Next.js" 등 crediting

## 샘플: 섹션 라벨

| key | ko | en |
|-----|-----|-----|
| now.sectionTitle | 지금 하는 일 | Current work |
| projects.sectionTitle | 대표 작업 | Selected work |
| experience.sectionTitle | 경력 | Experience |
| skills.sectionTitle | 기술 | Skills |
| approach.sectionTitle | 일하는 방식 | How I work |
| contact.sectionTitle | 프로젝트 문의 | Project inquiry |
| common.present | 현재 | Present |
| common.years | 년 | yr |
| common.months | 개월 | mo |

## 체크리스트

- [ ] `ko.ts` SoT 완성
- [ ] Dictionary 타입 export
- [ ] `en.ts` 1차 번역
- [ ] 날짜 포매터 ko · en 대응
- [ ] HTML `<html lang>` 속성 연결
- [ ] 폰트 fallback 테스트 (ko · en 렌더링 확인)
