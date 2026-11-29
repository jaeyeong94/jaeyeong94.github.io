# 05 · Components

## 레이아웃

### `LocaleLayout` (`src/app/(site)/[locale]/layout.tsx`)
- 루트 레이아웃. `<html lang={locale}>` 를 서버에서 렌더링
- locale별 메타데이터(title · description · canonical · hreflang · OG/Twitter, [09](./09-seo-analytics.md))
- `<ThemeScript>` · JSON-LD(Person · WebSite) · skip link · `<Nav>` · children · `<Footer>`
- 웹폰트 로딩 없음 (시스템 폰트, [04](./04-design-system.md))

### `RedirectLayout` + `<LocaleRedirect>` (`src/app/(redirect)/`)
- `/` 전용 루트 레이아웃 (`lang="ko"`). 페이지는 브라우저 언어로 `/{locale}/` 에 `location.replace` ([02](./02-i18n-strategy.md))

### `<Nav>`
- Props: `locale`, `dict`
- 상단 sticky, `scrollY > 8` 이면 하단 border + 배경 blur
- 앵커: #about, #experience, #projects, #skills, #writing, #manifesto, #contact
- 인라인 메뉴는 `xl`(1280px)부터 (`hidden xl:block`). 그 아래는 햄버거 버튼(`xl:hidden`)
- JS가 없으면 햄버거가 동작하지 않으므로, `@media (scripting: none) and (max-width: 1279.98px)` 에서 모바일 nav(`header > nav[hidden]`)를 펼쳐 보여 준다 (`globals.css`)
- 햄버거: `aria-expanded` · `aria-controls`. 모바일 메뉴는 헤더 아래 목록으로 항상 DOM에 있고 `hidden` 속성으로 토글. Escape로 닫고 버튼에 포커스, 링크 클릭 시 닫힘
- 우측: `<PrintButton>` · `<LocaleSwitcher>` · `<CommandPalette>` · `<ThemeToggle>` (+ 햄버거)

### `<LocaleSwitcher>`
- Props: `currentLocale`
- Disclosure 패턴: `<button aria-expanded aria-controls={useId()}>` + 일반 `<ul>`. 목록은 항상 DOM에 있고 `hidden` 으로 토글하므로 `aria-controls` 가 늘 실제 요소를 가리킨다. `role=listbox/option` · `aria-haspopup` 없음
- 각 링크: `lang` · `hrefLang`, 현재 locale은 `aria-current="page"`. 포커스 링은 inset (`ring-2 ring-inset ring-accent-1`)
- 닫힘: Escape(버튼으로 포커스 복귀), 위젯 밖으로 포커스 이동(`relatedTarget` 이 있을 때만, Safari는 클릭한 링크에 포커스를 주지 않음), 바깥 mousedown, 링크 클릭
- 이동: `usePathname()` 첫 세그먼트를 새 locale로 교체 (hash 유지 안 함)

### `<CommandPalette>` / `<CommandPaletteDialog>`
- ⌘K / Ctrl+K (버튼은 `md` 이상에서 표시) 로 여는 섹션 이동 팔레트. Dialog(`@radix-ui/react-dialog` + `cmdk`)는 `next/dynamic` 으로 지연 로드하고 hover/focus 때 미리 불러온다

### `<ThemeToggle>` / `<ThemeScript>`
- light / dark / system. `localStorage['ted-ryu-theme']`, 읽기 · 쓰기 모두 try/catch (storage가 막혀도 system으로 동작)
- `ThemeScript` 는 hydration 전에 `data-theme` 를 붙이는 인라인 스크립트

### `<PrintButton>`
- `window.print()` (PDF는 브라우저 인쇄만, D7)

### `<Footer>`
- `© {빌드 연도} {dict.footer.credit}`

## 섹션 (홈 렌더링 순서)

### `<Hero>`
- 마스트헤드(라벨 · 연도 · 위치) · H1 이름 · availability · 역할/태그라인 · proof 통계 · Now 블록 · 키워드 · CTA · 퀵링크(heyted.dev · GitHub · LinkedIn)
- 첫 화면(1280×800) 안의 블록은 `<Reveal>` 없이 렌더링. 키워드 · CTA · 퀵링크만 Reveal
- 인쇄 전용 연락처 줄(`.resume-print-only`)

### `<About>` (#about)
- impact 문장 · 통계 3개(경력 N년 자동 계산 등) · 도메인별 연차(`resume.domains`) · 성과 목록

### `<Experience>` (#experience)
- `next/dynamic` 으로 로드하는 client 컴포넌트
- 상단 `<CareerTimeline>`: 연도 축 가로 막대 타임라인(툴팁, legacy 경력 묶음, `TimelineScroller` 가로 스크롤). `now = BUILD_DATE`
- 고용형태 그룹(`h3`) > `<ol reversed>` 경력 행(`h4` 회사, `<time>` 기간, 요약 · metric · 불릿)
- `teamKey` 가 같은 경력(FLFI ↔ Rootstone)을 연결선으로 표시
- `legacy: true` 경력은 "이전 경력 보기" 토글(`aria-expanded`)로 표시. 인쇄 시에는 전체 경력을 시작일 역순으로 출력

### `<Projects>` (#projects)
- 제목 계층: `h2` 섹션 > `h3` 그룹(en 기준 "Live products" · "Closed & internal work", 장식 글리프 ❖/✕는 `aria-hidden`) > `h4` 카드 제목
- live 그룹: 3열 그리드 카드(status 배지 · 호스트 · 설명 · proof · 스택 · 케이스 스터디/사이트 링크)
- internal 그룹: 점선 카드(`status: internal | discontinued`)
- 케이스 스터디가 있으면 `h4` 안의 `<Link>` 와 버튼으로 `/{locale}/projects/{id}/` 연결
- `featured` 는 쓰지 않는다

### `<Skills>` (#skills)
- 대표 스택 목록(`dict.skills.signatures`: `h3` 제목 · 설명 · 연차) + "그 외 익숙한 도구" `<dl>` (`dict.skills.others`: backend · frontend · data · infra)
- `resume.skills` 6개 카테고리는 화면에 직접 나오지 않고 JSON-LD Person `knowsAbout` 에만 쓰인다

### `<Writing>` (#writing)
- 글 목록(`<ol>`, `<time>` · `h3` 제목 · 요약) → `/{locale}/writing/{slug}/`

### `<Manifesto>` (#manifesto)
- "작업 방식" 원칙 목록(`h3` 항목)

### `<Reading>` (#reading)
- `resume.books` · `resume.tools`

### `<Interests>` (#interests)
- 4개 관심사(`h3` + 설명)

### `<Contact>` (#contact)
- `<address>`: 이메일(`<ObfuscatedEmail>`) · 위치 · 프리랜서 사이트 · GitHub · LinkedIn, 한 줄 CTA

## 상세 페이지

- 프로젝트 케이스 스터디 (`projects/[slug]/page.tsx`): 헤더(eyebrow · h1 · 요약 · 스택) + highlights `<dl>` + 섹션(`h2`). JSON-LD Article · BreadcrumbList
- 글 (`writing/[slug]/page.tsx` → `posts/{slug}.tsx` → `<PostLayout>`): 헤더는 페이지 locale, 본문 `lang="ko"`, 비 ko 페이지에 "한국어로 작성됨" 안내. JSON-LD BlogPosting(ko 페이지만) · BreadcrumbList

## UI · 유틸

### `<Reveal>` + `useReveal()`
- `as`: `div | section | article | li`, `stagger`
- IntersectionObserver로 진입 감지 후 `data-visible="true"`. reduced-motion · JS 없음 · 인쇄에서는 CSS가 바로 보이게 한다 ([04](./04-design-system.md))

### `<ObfuscatedEmail>`
- Props: `user`, `domain`, `revealLabel`
- 처음에는 `user [at] domain` 버튼(스크린리더에는 `@`). 클릭하면 `mailto:` 링크로 바뀐다

### `JsonLd*` (`components/ui/JsonLd.tsx`)
- Person · WebSite · CollectionPage · ItemList · BreadcrumbList · Article · BlogPosting

### 날짜
- 별도 컴포넌트 없음. `src/lib/date.ts` 의 `formatYearMonth` · `formatDuration` + `<time dateTime>`

삭제됨 (2026-11, 참조 없음): `SectionHeading` · `Card` · `Chip` · `GradientOrb`. 계획에 있던 `Timeline` · `LocalizedDate` · `Philosophy` 는 만들지 않았다 (`CareerTimeline` · `lib/date` · `Manifesto` 가 대신함).

## 체크리스트

- [ ] 레이아웃 (Nav · LocaleSwitcher · CommandPalette · ThemeToggle · PrintButton · Footer)
- [ ] 섹션 10종 (Hero · About · Experience · Projects · Skills · Writing · Manifesto · Reading · Interests · Contact)
- [ ] 상세 페이지 2종 (프로젝트 케이스 스터디 · 글)
- [ ] UI/유틸 (Reveal · useReveal · ObfuscatedEmail · JsonLd)
- [ ] prop 타입 strict
