# 05 · Components

## 레이아웃

### `LocaleLayout` (`src/app/(site)/[locale]/layout.tsx`)
- 루트 레이아웃. `<html lang={locale}>` 를 서버에서 렌더링
- locale별 메타데이터(title · description · canonical · hreflang · OG/Twitter, [09](./09-seo-analytics.md))
- `<ThemeScript>` · JSON-LD(Person · WebSite) · skip link · `<Nav>` · children · `<Footer>`
- 웹폰트 로딩 없음 (시스템 폰트, [04](./04-design-system.md))

### `RedirectLayout` + `<LocaleRedirect>` (`src/app/(redirect)/`)
- `/` 전용 루트 레이아웃 (`lang="ko"`). 페이지는 브라우저 언어로 `/{locale}/` 에 `location.replace`, ko · en 이 목록에 없으면 `/en/` ([02](./02-i18n-strategy.md))

### `<Nav>`
- Props: `locale`, `dict`, `showWriting` (레이아웃이 `listedWritingIds.length > 0` 으로 넘김)
- 상단 sticky, `scrollY > 8` 이면 하단 border + 배경 blur
- 앵커: #about, #experience, #projects, #skills, (#writing: `showWriting` 일 때만), #manifesto, #contact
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
- 항목은 Nav와 같다. `showWriting` 이 false면 글 항목이 없다

### `<ThemeToggle>` / `<ThemeScript>`
- light / dark / system. `localStorage['ted-ryu-theme']`, 읽기 · 쓰기 모두 try/catch (storage가 막혀도 system으로 동작)
- `ThemeScript` 는 hydration 전에 `data-theme` 를 붙이는 인라인 스크립트

### `<PrintButton>`
- `window.print()` (PDF는 브라우저 인쇄만, D7)

### `<Footer>`
- `© {빌드 연도} {dict.footer.credit}`

## 섹션 (홈 렌더링 순서)

### `<Hero>`
- H1 이름(+ altName) · availability(프리랜서 우선) · 역할/태그라인 · CTA · 퀵링크(heyted.dev · GitHub · LinkedIn)
- 역할 줄 끝에 경력 연차(`hero.careerYears` 의 `{years}` 를 `careerMonths` 로 계산한 내림 연수로 채움, ko "경력 11년+" · en "11+ years of experience"). 화면 · 인쇄 모두 나온다 ([03](./03-content-model.md#경력-연차-careermonths))
- 인쇄 전용 연락처 줄(`.resume-print-only`)
- 2026-11 stage 0에서 마스트헤드 · proof 통계(경력 연차 · 0→1 건수 · 인프라) · Now 블록 · 키워드 줄을 삭제했다. 이 블록들의 수치는 화면 · 인쇄 · 메타(OG 이미지 포함) 어디에도 남지 않는다. 경력 연차는 이후 계산값으로 역할 줄에만 다시 넣었다

### `<About>` (#about)
- impact 문장(인쇄에도 나옴) · "일에 대한 태도" 문단 3개(화면 전용)
- 통계 · 도메인별 연차 · 성과 카드 · 인쇄 요약 줄은 stage 0에서 삭제

### `<Experience>` (#experience)
- `next/dynamic` 으로 로드하는 client 컴포넌트
- 경력은 한 번만 시작일 역순으로 정렬하고, 요약 목록 · 그룹 행 · 인쇄 목록이 모두 그 순서를 쓴다
- 상단 `<CareerTimeline>`: 모든 폭에서 같은 요약 목록(회사 · `YYYY.MM – YYYY.MM` 또는 `YYYY.MM – 현재`, 줄바꿈 없음) + 범례. md 이상에서는 루트 폭을 `max-w-2xl` 로 묶어 범례도 함께 움직인다. 연도 축 가로 막대(gantt) · 툴팁 · `TimelineScroller` 는 삭제했다
- 고용형태 그룹(`h3`) > `<ol reversed>` 경력 행: 왼쪽 기간(`<time>` `YYYY.MM – YYYY.MM`, 각 `<time>` 은 줄바꿈 없음, 아래 블록 줄에 `N년 N개월`), `h4` 회사 · 역할 · 요약, 오른쪽 불릿
- 화면은 첫 불릿만 보이고 나머지는 네이티브 `<details>`("자세히 보기", `common.readMore`) 안에 둔다. 인쇄 목록은 불릿 전체를 출력
- 같은 팀 표시(FLFI ↔ Rootstone)는 근거가 없어 stage 0에서 삭제했다 (`teamKey` · `sameTeamLabel` 없음)
- `legacy: true` 경력은 "이전 경력 보기" 토글(`aria-expanded`)로 표시. 인쇄 시에는 전체 경력을 시작일 역순으로 출력

### `<Projects>` (#projects)
- 제목 계층: `h2` 섹션 > `h3` 그룹(en 기준 "Live products" · "Private work", 장식 글리프 ❖/✕는 `aria-hidden`) > `h4` 카드 제목
- live 그룹: 3열 그리드 카드(status 배지 · 호스트 · 설명 · 스택 · 케이스 스터디/사이트 링크). proof 박스는 stage 0에서 삭제
- internal 그룹: 점선 카드(`status: internal`, 배지 ko "비공개" · en "Private")
- 케이스 스터디가 있으면 `h4` 안의 `<Link>` 와 버튼으로 `/{locale}/projects/{id}/` 연결
- `featured` 는 쓰지 않는다

### `<Skills>` (#skills)
- 대표 스택 목록(`dict.skills.signatures`: `h3` 제목 · 설명) + "그 외 익숙한 도구" `<dl>` (`dict.skills.others`: backend · frontend · data · infra)
- 항목별 연차 표시는 stage 0에서 삭제. 근거가 약한 Terraform · RabbitMQ · Pinecone은 대표 스택 제목에서 "그 외" 줄로 옮겼다
- `resume.skills` 6개 카테고리는 화면에 직접 나오지 않고 JSON-LD Person `knowsAbout` 에만 쓰인다

### `<Writing>` (#writing)
- 글 목록(`<ol>`, `<time>` · `h3` 제목 · 요약) → `/{locale}/writing/{slug}/`
- `listedWritingIds` 를 쓴다: `listed: false` 글은 빠지고(페이지도 생성하지 않음) `meta.date` 최신순
- 목록에 있는 글이 0편이면(2026-11 현재) 홈 페이지가 섹션을 렌더링하지 않는다. 섹션 번호(`05`)가 비지 않도록 뒤 섹션(Manifesto · Reading · Interests · Contact)은 `number` prop으로 한 칸씩 당겨진 번호를 받는다

### `<Manifesto>` (#manifesto)
- "작업 방식" 원칙 목록(`h3` 항목)

### `<Reading>` (#reading)
- `resume.books` · `resume.tools`

### `<Interests>` (#interests)
- 4개 관심사(`h3` + 설명)

### `<Contact>` (#contact)
- `<address>`: 이메일(`<ObfuscatedEmail>`) · 위치 · 프리랜서 사이트 · GitHub · LinkedIn, 한 줄 CTA

## 상세 페이지

- 프로젝트 케이스 스터디 (`projects/[slug]/page.tsx`): 헤더(eyebrow · h1 · 요약 · 스택) + highlights `<dl>`(note가 없으면 생략, sm 이상 2열이고 홀수 개면 마지막 칸이 두 열을 차지) + 섹션(`h2`, 문제 · 구현). 수치 `결과` 하이라이트와 `결과` 섹션은 stage 0에서 삭제했다. JSON-LD Article · BreadcrumbList
- 글 (`writing/[slug]/page.tsx` → `posts/{slug}.tsx` → `<PostLayout>`): 헤더는 페이지 locale, 본문 `lang="ko"`, 비 ko 페이지에 "한국어로 작성됨" 안내. JSON-LD BlogPosting(ko 페이지만) · BreadcrumbList. 목록에 있는 글이 0편인 동안은 폴더가 `_writing` 이라 생성되지 않는다 ([02](./02-i18n-strategy.md#글writing-본문-언어))
- 404 (`global-not-found.tsx`): ko 사전의 안내 + 홈 링크. 본문 앞 인라인 스크립트가 옛 `/zh/…` · `/ja/…` 주소를 `/en/…` 으로 `location.replace` 한다 ([02](./02-i18n-strategy.md#지운-locale-zh--ja))

## UI · 유틸

### `<ObfuscatedEmail>`
- Props: `user`, `domain`, `revealLabel`
- 처음에는 `user [at] domain` 버튼(스크린리더에는 `@`). 클릭하면 `mailto:` 링크로 바뀐다

### `JsonLd*` (`components/ui/JsonLd.tsx`)
- Person · WebSite · CollectionPage · ItemList · BreadcrumbList · Article · BlogPosting

### 날짜
- 별도 컴포넌트 없음. `src/lib/date.ts` 의 `formatDuration` + `<time dateTime>`

삭제됨 (2026-11, 참조 없음): `SectionHeading` · `Card` · `Chip` · `GradientOrb`, stage 0 이후 `Reveal` · `useReveal` · `TimelineScroller` (스크롤 진입 애니메이션은 없다, [04](./04-design-system.md)). 계획에 있던 `Timeline` · `LocalizedDate` · `Philosophy` 는 만들지 않았다 (`CareerTimeline` · `lib/date` · `Manifesto` 가 대신함).

## 체크리스트

- [ ] 레이아웃 (Nav · LocaleSwitcher · CommandPalette · ThemeToggle · PrintButton · Footer)
- [ ] 섹션 10종 (Hero · About · Experience · Projects · Skills · Writing · Manifesto · Reading · Interests · Contact)
- [ ] 상세 페이지 2종 (프로젝트 케이스 스터디 · 글)
- [ ] UI/유틸 (ObfuscatedEmail · JsonLd)
- [ ] prop 타입 strict
