# 02 · i18n Strategy

## 요구사항

- 지원 언어: 한국어(ko) · 영어(en). 중국어(zh) · 일본어(ja) 페이지는 2026-11에 지웠다 (아래 [지운 locale](#지운-locale-zh--ja))
- 기본 언어: **ko**
- URL 구조: `/ko/`, `/en/`
- Static export(SSG) 호환

## 라이브러리 선택

**결론: next-intl 도입하지 않고 경량 자체 구현**

### 이유

- next-intl은 middleware 기반 자동 redirect 기능이 필요할 때 강점. Static export 환경에서는 제약이 있음
- 이력서 사이트는 단일 페이지 수준 규모라 번들 오버헤드 최소화가 더 유리
- 타입 안전성은 TypeScript literal union + `keyof` 로 확보 가능

### 구조

```ts
// src/lib/i18n.ts
export const locales = ['ko', 'en'] as const;
export type Locale = typeof locales[number];
export const defaultLocale: Locale = 'ko';

export const localeLabels: Record<Locale, string> = {
  ko: '한국어',
  en: 'English',
};
```

```ts
// src/content/i18n/ko.ts (예시)
export default {
  hero: {
    name: '유재영',
    headline: 'AI가 답하고 사람이 넘겨받는 지점까지 설계합니다',
    role: '백엔드 개발자 · Kalron 테크리드',
    careerYears: '경력 {years}년+',
  },
  now: { sectionTitle: '지금 하는 일', lede: '…' },
  // 내비게이션 라벨은 따로 두지 않고 각 섹션의 sectionTitle 을 쓴다 (lib/sections.ts)
  // ...
} as const;

export type Dictionary = typeof import('./ko').default;
```

`en.ts` 는 `const dict: Dictionary = { … }` 로 `ko.ts` 의 타입을 강제해 키 누락을 컴파일 타임에 잡는다.

## 라우팅

공통 `app/layout.tsx` 는 없다. route group 두 개가 각자 루트 레이아웃을 가진다.

```
src/app/
├─ (redirect)/
│  ├─ layout.tsx               ← <html lang="ko">
│  └─ page.tsx                 ← / : 브라우저 언어 감지 후 redirect
├─ (site)/[locale]/
│  ├─ layout.tsx               ← <html lang={locale}>, generateStaticParams(ko · en), 메타
│  ├─ page.tsx
│  ├─ projects/[slug]/page.tsx
│  └─ _writing/[slug]/page.tsx  ← 글. 목록에 있는 글이 0편인 동안은 private folder(라우트 아님)
└─ global-not-found.tsx        ← 404 (ko 사전) + 옛 /zh/ · /ja/ 주소를 /en/ 으로
```

- `[locale]` 은 레이아웃의 `generateStaticParams` 로 `ko/en` 만 생성한다. 그 밖의 값은 `isLocale` 가드에서 `notFound()`.
- `<html lang>` 은 각 루트 레이아웃이 서버에서 바로 렌더링한다. 클라이언트 스크립트로 바꾸지 않는다.
- 한국어 줄바꿈: `globals.css` 의 `:lang(ko) { word-break: keep-all; overflow-wrap: break-word; }` 한 곳이 ko 페이지와 다른 locale 글 본문(`lang="ko"`)을 어절 단위로 끊는다. 컴포넌트에 `break-keep` 을 따로 달지 않는다

### 루트 / 리디렉트 (브라우저 언어 감지)

`output: 'export'` 라 서버 redirect가 불가능하므로 클라이언트에서 처리한다 (`components/layout/LocaleRedirect.tsx`).

- `navigator.languages` 를 순서대로 보고, 하이픈 앞 기본 언어(`ko-KR` → `ko`)가 지원 locale이면 `location.replace('/{locale}/')`. 목록에서 먼저 나온 ko · en 이 이긴다
- 일치가 없으면 `en` (zh · ja 브라우저 포함). JS가 없으면 `<noscript><meta http-equiv="refresh" content="0; url=/ko/">`
- 루트 페이지는 `robots: { index: false, follow: true }`

SEO 보조: hreflang `<link rel="alternate">` 는 `[locale]/layout` 과 프로젝트 상세의 `metadata.alternates.languages` (ko · en + `x-default` = `/ko/…`) 에서 생성한다. 글 상세에는 없다 (아래 참조).

## LocaleSwitcher UX

- Nav 우측 disclosure 버튼 + 목록 (현재 locale 표시 + 전체 목록). 모든 뷰포트에서 헤더에 있고 햄버거 메뉴에는 넣지 않는다
- `usePathname()` 의 첫 세그먼트만 새 locale로 바꾼다. hash(`#experience`)는 유지하지 않는다
- 구현 세부는 [05](./05-components.md) 참조

## 글(Writing) 본문 언어

글 본문은 한국어로만 쓴다. 기준값은 `writingLocale = 'ko'` (`src/lib/seo.ts`).

> 2026-11 현재 4편 모두 `listed: false` 다. 소유자가 다시 쓸 때까지 페이지 · 목록 · 내비게이션 · sitemap · JSON-LD 어디에도 나오지 않는다. `output: 'export'` 는 빈 `generateStaticParams` 를 빌드 오류로 막으므로, 그동안 글 라우트 폴더를 `_writing` (Next private folder)으로 두어 라우팅에서 뺀다. 글을 다시 목록에 넣을 때 폴더 이름을 `writing` 으로 되돌린다. 아래는 글이 목록에 있을 때의 규칙이다.

- 목록에 있는 글(`listedWritingIds`)은 `/{ko,en}/writing/{slug}/` 2개 변형을 모두 생성한다 (404 없음). `listed: false` 글은 어느 locale에도 생성하지 않는다
- 헤더(eyebrow · 제목 · 요약 · 읽는 시간)는 페이지 locale, 본문 컨테이너는 `lang="ko"`
- `ko` 가 아닌 페이지는 요약 아래에 `dict.writing.writtenInKorean` 안내문을 보여준다
- canonical · `og:url` 은 두 변형 모두 `/ko/writing/{slug}/`. `alternates` 에 canonical만 두므로 hreflang이 없고 `og:locale:alternate` 도 없다. `og:locale` 은 OG 제목·설명이 그 언어라서 페이지 locale을 쓴다
- sitemap에는 `/ko/writing/{slug}/` 만 넣는다
- BlogPosting JSON-LD는 canonical인 `/ko/` 페이지에만 넣는다 (`inLanguage: 'ko'`, `url` · `mainEntityOfPage` = canonical). 비 ko 변형에는 BreadcrumbList만 있다
- 홈의 CollectionPage · ItemList 도 글 항목 URL을 `/ko/writing/{slug}/` 로 가리킨다

## Fallback 정책 (현재 구현)

| 대상 | 동작 |
|------|------|
| UI 사전 | 런타임 fallback 없음. `Dictionary` 타입이라 키가 빠지면 `pnpm typecheck` 가 실패한다 |
| 프로젝트 케이스 스터디 | `content: Record<Locale, …>` 로 ko · en 본문 필수. fallback 없음 |
| 글 본문 | 번역하지 않고 ko 본문을 공유 (위 절) |
| 루트 `/` | 브라우저 언어 → 일치가 없으면 `/en/`, JS가 없으면 `/ko/` |
| 404 | `global-not-found.tsx` 하나, ko 사전으로 렌더링. 옛 `/zh/` · `/ja/` 주소는 `/en/` 으로 보낸다 (아래 절) |

## 지운 locale (zh · ja)

2026-11에 zh · ja 사전, 케이스 스터디 본문, OG · hreflang · JSON-LD 매핑, `:lang(ja)` · `:lang(zh)` 폰트 규칙을 지웠다. `out/zh` · `out/ja` 는 만들지 않는다.

- 옛 주소는 검색 결과와 공유 링크에 남아 있다. GitHub Pages는 없는 경로에 `out/404.html` 을 상태 404로 돌려주므로, `global-not-found.tsx` 의 인라인 스크립트가 경로 앞의 `/zh` · `/ja` 를 `/en/` 으로 바꿔 `location.replace` 한다. 나머지 경로 · query · hash는 그대로 둔다 (`/ja/projects/momentir/#x` → `/en/projects/momentir/#x`)
- 상태 코드는 404 그대로라 크롤러에는 없는 페이지로 보인다. sitemap · hreflang에는 ko · en 만 있다. 정적 스텁 페이지는 만들지 않는다
- en에 없는 경로(`/ja/없는-글/`)는 `/en/없는-글/` 의 404에서 멈춘다. 그 주소는 `/zh` · `/ja` 로 시작하지 않아 다시 보내지 않는다
- e2e: `tests/e2e/smoke.spec.ts` 의 `sends old zh and ja links…`. 로컬 `serve` 도 없는 경로에 `out/404.html` 을 404로 돌려줘서 같은 흐름을 탄다

## 번역 작업 원칙

1. `ko.ts` 가 **SoT(single source of truth)** — 먼저 작성
2. `en` 은 Claude가 초기 번역 → 사용자 검수
3. 고유명사(회사명, 프로젝트명)는 원어 유지 (예: "주식회사 플피" → "FLFI")
4. 날짜는 locale에 맞춰 포매팅 (`Intl.DateTimeFormat`)
5. 숫자 단위는 현지화 (1년 1개월 → 1 yr 1 mo)

## 체크리스트

- [ ] `Locale` 타입 정의
- [ ] ko · en 딕셔너리 파일 작성 및 타입 제약
- [ ] `[locale]` 동적 세그먼트 구축
- [ ] `generateStaticParams` 등록
- [ ] 루트 리디렉트 페이지
- [ ] `LocaleSwitcher` 컴포넌트
- [ ] `<html lang>` 동적 설정
