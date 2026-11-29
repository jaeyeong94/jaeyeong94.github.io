# 05 · Components

## 레이아웃

### `LocaleLayout` (`src/app/(site)/[locale]/layout.tsx`)
- 루트 레이아웃. `<html lang={locale}>` 를 서버에서 렌더링
- locale별 메타데이터(title · description · canonical · hreflang · OG/Twitter, [09](./09-seo-analytics.md))
- `<ThemeScript>` · JSON-LD(Person · WebSite) · skip link · children
- 헤더와 footer는 그리지 않는다. 홈은 레일, 안쪽 페이지는 `Nav` 상단 바를 페이지가 직접 그린다 (2026-11, banner 랜드마크가 겹치지 않게)
- 웹폰트 로딩 없음 (시스템 폰트, [04](./04-design-system.md))

### `RedirectLayout` + `<LocaleRedirect>` (`src/app/(redirect)/`)
- `/` 전용 루트 레이아웃 (`lang="ko"`). 페이지는 브라우저 언어로 `/{locale}/` 에 `location.replace`, ko · en 이 목록에 없으면 `/en/` ([02](./02-i18n-strategy.md))

### `homeSections` (`src/lib/sections.ts`)
- 홈 섹션 `{ id, label }` 목록, 페이지 순서: now · work · career · stack · (writing: `showWriting` 일 때만) · approach · contact
- 라벨은 각 섹션의 `sectionTitle`. 레일 내비(contact 제외) · 상단 바 메뉴 · 커맨드 팔레트가 모두 이것을 쓴다

### `<Rail>` (`components/layout/Rail.tsx`, 서버)
- 홈의 `<header>`. Props: `locale`, `dict`, `showWriting`
- 이름(lg 이상 · 인쇄) · `h1` `hero.headline` · 역할 줄(`hero.role` · `hero.careerYears`) · 조건 `<dl>` (계약: `resume.availability` 에 따라 `hero.availability[…]`, open이면 초록 점 · 근무 · 맡는 일) · 인쇄 전용 연락처 줄 · `<RailNav>` · primary 문의 버튼(→ `#contact`) · 링크 줄(heyted.dev · GitHub · LinkedIn, 새 탭) · 도구 줄(lg 이상: `LocaleSwitcher` · `ThemeToggle` · `CommandPalette` · `PrintButton`)
- lg 이상 `sticky top-0`, `max-h-dvh overflow-y-auto`. 홈의 ⌘K · 인쇄는 여기 한 번만 렌더링한다 (⌘K 단축키 리스너가 둘이 되지 않게)

### `<RailNav>` (client)
- Props: `items`, `label` (`common.sectionNavigation`). `<nav aria-label>` 안의 앵커 목록, lg 이상에서만 보임
- IntersectionObserver 스크롤 스파이(`rootMargin -30% 0px -60% 0px`), 현재 항목 `aria-current="location"`. 표시선 width/색 transition은 reduced-motion에서 끔 ([04](./04-design-system.md#모션))

### `<Nav>` (상단 바)
- Props: `locale`, `dict`, `showWriting`, `home?`
- 안쪽 페이지(케이스 스터디 · 글): `<header>` sticky 상단 바. 이름 링크 · 인라인 메뉴(xl 이상) · 인쇄 · ⌘K(md 이상) · 언어 · 테마 · 메뉴 버튼(xl 미만)
- 홈(`home`): `<div>` 이고 lg 미만에서만 보인다. 이름 링크 · 언어 · 테마 · 메뉴 버튼만 (⌘K · 인쇄는 레일에 있다)
- 항목은 `homeSections` 를 `/{locale}/#{id}` 로 바꾼 것
- 메뉴: `aria-expanded` · `aria-controls`. 목록 `<nav data-mobile-nav>` 는 항상 DOM에 있고 `hidden` 으로 토글. Escape로 닫고 버튼에 포커스, 링크 클릭 시 닫힘. JS가 없으면 xl 미만에서 `globals.css` 규칙이 펼쳐 보여 준다
- 불투명 `bg-bg` (반투명 + blur는 아래 콘텐츠에 따라 글자 대비가 흔들려서 뺐다)

### `<LocaleSwitcher>`
- Props: `currentLocale`. 다른 locale마다 링크 하나 (`tool` 스타일, 글자 `localeLabels[loc]`, `lang` · `hrefLang`)
- 이동: `usePathname()` 첫 세그먼트를 새 locale로 교체 (hash 유지 안 함)
- 2026-11 재설계 전에는 disclosure 메뉴였다. locale이 둘이고 레일 아래쪽에서 열린 메뉴가 화면 밖으로 잘려서 링크로 바꿨다

### `<CommandPalette>` / `<CommandPaletteDialog>`
- ⌘K / Ctrl+K 로 여는 섹션 이동 팔레트. Dialog(`@radix-ui/react-dialog` + `cmdk`)는 `next/dynamic` 으로 지연 로드하고 hover/focus 때 미리 불러온다
- 항목은 `homeSections`. `showWriting` 이 false면 글 항목이 없다
- 버튼은 `tool` 스타일. 어디에 보일지는 부모가 정한다 (홈: 레일 lg 이상, 안쪽 페이지: 상단 바 md 이상)

### `<ThemeToggle>` / `<ThemeScript>`
- light / dark / system. `localStorage['ted-ryu-theme']`, 읽기 · 쓰기 모두 try/catch (storage가 막혀도 system으로 동작)
- `ThemeScript` 는 hydration 전에 `data-theme` 를 붙이는 인라인 스크립트
- 홈에는 인스턴스가 둘(상단 바 · 레일)이고 CSS로 하나만 보인다. 둘 다 같은 store를 구독한다

### `<PrintButton>`
- `window.print()` (PDF는 브라우저 인쇄만, D7). 아이콘 버튼, 라벨은 `aria-label` · `title`

### `<Footer>`
- `© {빌드 연도} {dict.footer.credit}`. Props `className`: 글자 줄의 폭 틀 (안쪽 페이지 `section-frame`, 홈은 열이 이미 정함)

## 섹션 (홈 렌더링 순서)

홈 `page.tsx`: `<Nav home>` → 셸(`<Rail>` | 열: `<main>` + `<Footer>`). `main` 은 `flex-col gap-24`.

### `<Now>` (#now, "지금 하는 일")
- 리드(`now.lede`, 인쇄에도 나옴) + 상담 흐름 `figure` (`now.steps`, 인쇄에서 숨김)
- 단계 번호는 순서로 계산, `mine` 인 단계만 amber 면 + `직접 만듦` 칩 ([04](./04-design-system.md#상담-흐름-단계-패널-지금-하는-일))

### `<Projects>` (#work, "대표 작업")
- `resume.projects` 중 케이스 스터디가 있는 것만(Momentir · Randibot · FLFI 핀테크 플랫폼) 행으로
- 왼쪽 메타: `live` 면 초록 점 + "운영 중", 그리고 `projects.items[id].meta` 줄들. 오른쪽: `h3` 제목 링크(→ `/{locale}/projects/{id}/`, `::after` 로 행 전체가 클릭 영역) · 케이스 스터디 `summary` · 스택 태그
- 인쇄에서 숨김

### `<Experience>` (#career, "경력")
- `next/dynamic` 으로 로드하는 client 컴포넌트
- 경력은 모듈에서 한 번 시작일 역순으로 정렬하고, 화면 행 · 인쇄 목록이 그 순서를 쓴다. 고용형태 그룹은 없다 (2026-11)
- 행: 왼쪽 기간(`<time>` `YYYY.MM – YYYY.MM` 한 줄 + `N년 N개월` 한 줄) · `h3` 회사(`url` 이 있으면 새 탭 링크 + ↗) + 역할 · 고용형태 · 요약 한 줄 · 스택 태그. `<ol reversed>` 안의 `<article>`
- `legacy: true` 경력은 "이전 경력 보기 · N개" 토글(`aria-expanded` · `aria-controls`, N은 `legacy` 개수)로 표시. 펼치면 "접기"
- 인쇄 전용 목록(`data-print-experience-list`)은 `legacy` 포함 전체를 같은 순서로
- 같은 팀 표시(FLFI ↔ Rootstone)는 근거가 없어 stage 0에서 삭제했다

### `<Skills>` (#stack, "기술")
- 대표 스택 5개 행(`dict.skills.signatures`: `h3` 제목 · 설명) + "그 외" `<dl>` (`dict.skills.others`: Backend · Frontend · Data · Infra, 인쇄에서 숨김)
- `resume.skills` 6개 카테고리는 화면에 나오지 않고 JSON-LD Person `knowsAbout` 에만 쓰인다

### `<Writing>` (#writing)
- 글 목록(`<ol>`, `<time>` · `h3` 제목 링크 · 요약) → `/{locale}/writing/{slug}/`. 대표 작업 행과 같은 모양
- `listedWritingIds` 를 쓴다. 목록에 있는 글이 0편이면(2026-11 현재) 홈 페이지가 섹션 · 내비 항목을 렌더링하지 않는다. 섹션 번호는 2026-11 재설계에서 없앴다

### `<Approach>` (#approach, "일하는 방식")
- `approach.thesis` 리드 + 원칙 3개 `<ol>` (번호는 `aria-hidden`, `h3` 제목 · 설명). 인쇄에서 숨김
- 이전 `Manifesto` (원칙 2개 + 실천 3개)를 대신한다

### `<Contact>` (#contact, "프로젝트 문의")
- surface 카드: 리드(`contact.cta`) · primary `ObfuscatedEmail` · `<address>` 안 `<dl>` 채널(프리랜서 소개 · GitHub · LinkedIn · 위치). 인쇄에서 숨김 (인쇄 연락처는 레일에 있다)

### 지운 섹션 (2026-11 홈 재설계)
- `Hero` → `Rail`, `Manifesto` → `Approach`
- `About` (impact 문장 · 태도 문단 3개), `Reading` ("요즘 참고": 책 · 도구), `Interests` ("관심사" 4개): 컴포넌트 · 사전 키 · `resume` 데이터 · 내비 항목 · 테스트를 모두 지웠다

## 상세 페이지

- 프로젝트 케이스 스터디 (`projects/[slug]/page.tsx`): `Nav` 상단 바 · "프로젝트로 돌아가기"(→ `/{locale}/#work`) · 헤더(eyebrow · h1 · 요약 · 스택 태그) + highlights `<dl>`(note가 없으면 생략, sm 이상 2열이고 홀수 개면 마지막 칸이 두 열을 차지) + 섹션(`h2`, 문제 · 구현). 수치 `결과` 하이라이트와 `결과` 섹션은 stage 0에서 삭제했다. JSON-LD Article · BreadcrumbList
- 글 (`writing/[slug]/page.tsx` → `posts/{slug}.tsx` → `<PostLayout>`, `Nav` 상단 바 · `Footer` 는 페이지가 그림): 헤더는 페이지 locale, 본문 `lang="ko"`, 비 ko 페이지에 "한국어로 작성됨" 안내. JSON-LD BlogPosting(ko 페이지만) · BreadcrumbList. 목록에 있는 글이 0편인 동안은 폴더가 `_writing` 이라 생성되지 않는다 ([02](./02-i18n-strategy.md#글writing-본문-언어))
- 404 (`global-not-found.tsx`): ko 사전의 안내 + 홈 링크. 본문 앞 인라인 스크립트가 옛 `/zh/…` · `/ja/…` 주소를 `/en/…` 으로 `location.replace` 한다 ([02](./02-i18n-strategy.md#지운-locale-zh--ja))

## UI · 유틸

### `<ObfuscatedEmail>`
- Props: `user`, `domain`, `revealLabel`, `className`
- 처음에는 `revealLabel` ("이메일 주소 보기") 버튼. 클릭하면 같은 스타일의 `mailto:` 링크로 바뀌고 포커스가 그 링크로 간다. 주소 문자열은 클릭 전 HTML에 없다

### `JsonLd*` (`components/ui/JsonLd.tsx`)
- Person · WebSite · CollectionPage · ItemList · BreadcrumbList · Article · BlogPosting

### 날짜
- 별도 컴포넌트 없음. `src/lib/date.ts` 의 `formatDuration` + `<time dateTime>`

삭제됨 (2026-11, 참조 없음): `SectionHeading` · `Card` · `Chip` · `GradientOrb`, stage 0 이후 `Reveal` · `useReveal` · `TimelineScroller` (스크롤 진입 애니메이션은 없다, [04](./04-design-system.md)). 계획에 있던 `Timeline` · `LocalizedDate` · `Philosophy` 는 만들지 않았다 (`lib/date` · `Approach` 가 대신함. `CareerTimeline` 도 2026-11에 삭제).

## 체크리스트

- [ ] 레이아웃 (Rail · RailNav · Nav · LocaleSwitcher · CommandPalette · ThemeToggle · PrintButton · Footer)
- [ ] 섹션 7종 (Now · Projects · Experience · Skills · Writing · Approach · Contact)
- [ ] 상세 페이지 2종 (프로젝트 케이스 스터디 · 글)
- [ ] UI/유틸 (ObfuscatedEmail · JsonLd)
- [ ] prop 타입 strict
