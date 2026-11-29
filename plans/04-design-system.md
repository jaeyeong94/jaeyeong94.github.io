# 04 · Design System

## 디자인 원칙

> 2026-11 홈 재설계(시안 D 고정 레일 + 시안 F 단계 패널). 의뢰처가 훑어 읽는 이력서다.

1. **근거 먼저** — 정체성 · 조건 · 문의는 왼쪽 레일에 붙어 있고, 오른쪽 열은 흐름 · 사례 · 경력 같은 근거만 스크롤한다
2. **색은 뜻이 있을 때만** — amber는 "소유자가 직접 만든 부분"(상담 흐름의 `직접 만듦` 단계)에만, 초록은 "운영 중"에만 쓴다. 그 밖은 무채색
3. **장식 없음** — 그라데이션 · 글로우 · hover lift · 스크롤 진입 애니메이션 없음. 면 · 선 · 여백으로 위계를 만든다
4. **인쇄 호환** — `@media print` 에서 레일 조건 · 경력 · 기술만 남기고 light 팔레트로 출력

## 컬러 팔레트

토큰은 `src/styles/globals.css` 의 `:root` 에 sRGB 값으로 있고, 같은 파일의 `@theme` 가 `--color-*: var(--x)` 로 Tailwind 색 이름에 묶는다. 컴포넌트는 `bg-bg` · `bg-bg-subtle` · `bg-surface` · `border-border` · `border-border-strong` · `text-fg` · `text-fg-muted` · `text-fg-subtle` · `text-mine` · `bg-mine-tint` · `border-mine-line` · `text-live` · `bg-live-dot` 를 쓴다. `bg-bg/90` 같은 알파 변형은 Tailwind v4가 `color-mix(in oklab, …)` 로 만든다.

| 토큰 | Light (`:root`) | Dark | 쓰임 |
|------|------|------|------|
| `--bg` | `#fafafa` | `#0b0c10` | 페이지 |
| `--surface` | `#ffffff` | `#111318` | 카드(단계 패널 · 문의), 행 hover |
| `--bg-subtle` | `#f4f4f5` | `#181b22` | raised: 태그 · `기존` 칩 · 도구 hover |
| `--border` | `rgb(23 23 23 / 0.09)` | `rgb(236 238 243 / 0.09)` | 구분선 |
| `--border-strong` | `rgb(23 23 23 / 0.16)` | `rgb(236 238 243 / 0.16)` | 보조 버튼 테두리, 레일 내비 선 |
| `--text` | `#171717` | `#eceef3` | 본문 · 제목, primary 버튼 면, 포커스 링 |
| `--text-muted` | `#525252` | `#a5abb8` | 보조 문장 |
| `--text-subtle` | `#6b6b6b` | `#878e9c` | 라벨 · 메타 |
| `--mine` | `#b45309` | `#f0b24a` | `직접 만듦` 칩 글자 |
| `--mine-line` | `#d97706` | `#f0b24a` | `직접 만듦` 행의 2px inset 막대 · 칩 테두리 |
| `--mine-tint` | `rgb(245 158 11 / 0.1)` | `rgb(240 178 74 / 0.1)` | `직접 만듦` 행 면 (평면, 그라데이션 없음) |
| `--live` | `#15803d` | `#4cc38a` | "운영 중" · "프리랜서 계약 가능" 글자 |
| `--live-dot` | `#16a34a` | `#4cc38a` | 그 앞의 점 |

- Dark 값은 `:root[data-theme='dark']` 와 `@media (prefers-color-scheme: dark) { :root:not([data-theme='light']) }` 두 곳에 같은 값으로 있다 (`color-scheme: dark` 포함). 하나를 바꾸면 둘 다 바꾼다. 인쇄 블록에는 light 값이 한 벌 더 있다
- 테마: `ThemeToggle` (system → light → dark), `localStorage['ted-ryu-theme']`. `ThemeScript` 가 첫 페인트 전에 `data-theme` 를 적용한다. storage 접근은 모두 try/catch
- `body` 의 radial-gradient 배경과 `accent-1/2` · `accent-ring` 토큰은 2026-11 재설계에서 지웠다
- 대비 (WCAG 상대 휘도, 실제 면 기준 계산 + 렌더 측정): 모든 글자가 4.5:1 이상
  - Light: subtle `#6b6b6b` 은 bg 5.11 · raised 4.85 · amber 행 4.94. mine `#b45309` 는 amber 행 위 4.65. live `#15803d` 는 bg 4.81 · surface 5.02
  - Dark: subtle `#878e9c` 은 bg 5.94 · raised 5.23 · amber 행 4.75. mine `#f0b24a` 는 amber 행 8.31
  - `직접 만듦` 칩은 행 tint 위에 tint를 한 번 더 깔면 light에서 4.34로 떨어져서, 칩은 면 없이 `mine-line` 50% 테두리만 둔다. "운영 중" 칩도 같은 이유로 tint 대신 `border` 테두리를 쓴다
  - 측정: `ui-hierarchy` 의 `measure_render.mjs` (light, 1440 · 390) `contrast_failures` 0. dark는 같은 방식의 Playwright 측정으로 0

## 버튼 · 컨트롤

- **primary** (`@utility btn-primary`): light는 잉크 면 + 흰 글자, dark는 off-white 면 + 어두운 글자 (`bg: --text`, `color: --surface`). 48px 높이, radius 10px. 한 영역에 하나만: 레일의 "프로젝트 문의", 문의 카드의 "이메일 주소 보기"
- **보조**: 테두리 버튼 (`border-border-strong` + `bg-surface`, 48px) — 경력의 "이전 경력 보기 · N개"
- **tool** (`@utility tool`): 44×44 이상 투명 버튼, radius 10px, hover에 `bg-subtle`. 테마 · 언어 · ⌘K · 인쇄 · 메뉴
- radius: 컨트롤 10px (`rounded-control`, `@theme --radius-control`), 카드 16px (`rounded-2xl`), 태그 · 칩 6px
- 언어 전환은 드롭다운이 아니라 다른 locale로 가는 링크 하나다 (`LocaleSwitcher`, 보이는 글자 "English" / "한국어"). locale이 둘뿐이고, 레일 아래쪽에서 열리는 메뉴는 화면 밖으로 잘린다

## 타이포그래피

한 뷰포트에 글자 크기 역할 7개 이하, 굵기는 400 · 500 · 600만 (`b` · `strong` 은 base에서 600으로 고정). 대문자 + 자간 라벨은 쓰지 않고, 문장형 대소문자. 한국어는 `:lang(ko) { word-break: keep-all }`.

| 역할 | 크기 | 굵기 | 쓰임 |
|------|------|------|------|
| 헤드라인 (`h1`) | 36px (lg) / 30px | 600, `-0.02em` | 레일 헤드라인, 케이스 스터디 제목 |
| 섹션 제목 (`h2`, `@utility section-title`) | 22px / 1.4 | 600 | 모든 섹션 |
| 리드 · 항목 제목 (`h3`) | 18px | 400 / 600 | 섹션 리드 문장(md 이상), 대표 작업 · 경력 행 제목 |
| 본문 | 16px / 1.65 | 400 · 500 · 600 | 문장, 기술 · 원칙 제목(600) |
| 보조 | 14px | 400 · 500 | 조건 표, 레일 내비, 링크 줄, 기술 설명 |
| 메타 | 13px | 400 | 칩 · 조건 줄(sans), 번호 · 날짜 · 태그 · 스택(mono) |

- 측정값 (`measure_render.mjs`, ko): 데스크톱 13 · 14 · 16 · 18 · 22 · 36 (6개), 모바일 13 · 14 · 16 · 22 · 30 (5개). 굵기 400 · 500 · 600
- 섹션 제목(22px)은 그 아래 항목 제목(18px · 16px)보다 항상 크다

웹폰트는 로드하지 않는다 (`next/font` · `@font-face` 없음). 아래 스택에서 기기에 설치된 첫 폰트가 쓰인다.

- `sans` (`globals.css` `@theme` 의 `--font-sans`): Pretendard → Inter → -apple-system → BlinkMacSystemFont → Apple SD Gothic Neo → Noto Sans KR → Noto Sans SC → Noto Sans JP → sans-serif
- `mono`: JetBrains Mono → ui-monospace → SFMono-Regular → Menlo → Consolas → Liberation Mono → monospace. Chrome은 `ui-monospace` 와 `SFMono-Regular` 를 찾지 못해서, Menlo · Consolas 가 없으면 Courier로 떨어졌다 (2026-11 재설계 때 추가)
- 한글이 섞인 13px 라벨(칩 · 조건 줄)은 mono 대신 sans를 쓴다. mono의 공백 폭이 한글 사이를 벌린다
- zh · ja 페이지를 지우면서 `:lang(ja)` · `:lang(zh)` 폰트 덮어쓰기도 지웠다 (2026-11, [02](./02-i18n-strategy.md))

## 스페이싱

- 홈 셸: `max-w-7xl`(1280px), 좌우 32px (`md:px-8`) · 모바일 20px (`px-5`)
- 레일 폭 400px (xl) · 320px (lg), 열 간격 80px (xl) · 56px (lg)
- 섹션 사이 96px (`main` 의 `gap-24`), 섹션 제목 → 내용 16px
- 대표 작업 · 경력 행: 왼쪽 메타 칸 136px + 24px 간격, 행 패딩 24px (hover 면이 행 밖으로 24px 나가도록 음수 margin)
- `.section-frame` (`max-w-360 px-6 md:px-10 lg:px-14`) 은 케이스 스터디 · 글 · 404 같은 안쪽 페이지에만 쓴다. `.section-pad` 는 지웠다

## 레이아웃

**홈 (lg 이상)**: 2열 그리드. 왼쪽 레일(`<header>`, `Rail`)은 `position: sticky; top: 0` 이고, 오른쪽 열이 `<main>` 과 `<footer>` 를 담고 스크롤한다.

- 레일 순서: 이름 → `h1` 헤드라인 → 역할 줄(경력 연차 포함) → 조건 `<dl>` (계약 · 근무 · 맡는 일) → 섹션 내비(`RailNav`) → primary "프로젝트 문의" → 링크 줄(heyted.dev · GitHub · LinkedIn) + 도구 줄(언어 · 테마 · ⌘K · 인쇄)
- 레일은 `max-height: 100dvh` + `overflow-y: auto`. 1440×900에서 ko · en 모두 스크롤 없이 들어가고, 더 낮은 화면에서는 레일만 따로 스크롤된다 (포커스 링이 잘리지 않게 좌우 4px 패딩)
- 오른쪽 열 순서: 지금 하는 일 → 대표 작업 → 경력 → 기술 → (글) → 일하는 방식 → 프로젝트 문의 → footer

**홈 (lg 미만)**: 한 열. 위에 sticky 상단 바(`Nav home`, 이름 · 언어 · 테마 · 메뉴), 그 아래 레일이 보통 블록(이름은 상단 바에 있으므로 숨김, 섹션 내비 · 도구 줄 숨김), 그 아래 섹션들.

**안쪽 페이지** (케이스 스터디 · 글): `Nav` 상단 바(`<header>`) + `<main>` + `Footer`. 레일은 홈에만 있다. 레이아웃(`[locale]/layout.tsx`)은 헤더를 그리지 않고 페이지마다 자기 헤더를 그린다. 홈의 상단 바는 `<div>` 라 banner 랜드마크는 레일 하나뿐이다.

## 상담 흐름 단계 패널 (지금 하는 일)

- `figure` (surface 카드, radius 16px) > 머리(제목 + "운영 중" 칩) · `<ol>` 단계 7개 · `figcaption` (메모 + 스택)
- 단계 행: 번호(mono 13px) · 라벨(+ 보조 메모) · 칩(`기존` = raised 면 / `직접 만듦` = amber 테두리)
- `직접 만듦` 행만 `bg-mine-tint` + `inset 2px 0 0 var(--mine-line)`. 평면 tint, 그라데이션 없음
- 조건 줄(`└ 자동 응답이 어려울 때`, `└ 따로 도는 점검`)은 해당 단계 `<li>` 안 위쪽에 둔다. `└` 는 `aria-hidden`
- 세로로 쌓이므로 390px에서도 가로 스크롤이 없다. 인쇄에서는 숨긴다

## 장식 요소

별도 UI 원자 컴포넌트(Card · Chip · GradientOrb)는 없다. 반복되는 모양은 `globals.css` 의 `@utility` 넷이다: `tool` · `btn-primary` · `tag` · `section-title`. 나머지는 Tailwind 클래스로 직접 쓴다.

## 모션

새 모션은 레일 내비 표시선 하나다: 현재 섹션 링크 앞의 선이 24px → 56px로 늘고 색이 진해진다 (`transition: width, background-color 200ms cubic-bezier(0.22, 1, 0.36, 1)`). `prefers-reduced-motion: reduce` 에서는 transition을 끈다.

- hover는 색 · 면만 바뀌고 transition이 없다. hover lift · translate 없음
- 기존 것으로 남은 것: 앵커 이동의 smooth scroll, 커맨드 팔레트 열림/닫힘 페이드. 둘 다 `prefers-reduced-motion: reduce` 에서 꺼진다
- 스크롤 진입 애니메이션은 없다 (2026-11 stage 0에서 `<Reveal>` 등 삭제)

### 스크롤 스파이 (`RailNav`)

- IntersectionObserver, `rootMargin: '-30% 0px -60% 0px'`: 뷰포트 위에서 30–40% 띠를 지나는 섹션이 현재 섹션이다
- 띠가 섹션 사이 간격에 있으면 아무것도 바뀌지 않아 이전 표시가 남는다
- 현재 링크에 `aria-current="location"`. SSR · JS 없음에서는 첫 항목(지금 하는 일)이 표시된다

## 반응형 브레이크포인트

Tailwind 기본값 사용 (sm 640, md 768, lg 1024, xl 1280).

- `< 1024`: 홈 한 열 + 상단 바. 레일 섹션 내비 · 도구 줄 숨김
- `≥ 1024`: 홈 레일 + 근거 열 (레일 320px), `≥ 1280`: 레일 400px
- `< 768`: 대표 작업 · 경력 행의 메타 칸이 제목 위로 쌓인다, 기술 행이 한 열
- 안쪽 페이지 상단 바: `< 1280` 메뉴 버튼, `≥ 1280` 인라인 메뉴 (en 라벨 폭 때문, 이전과 같음). ⌘K · 인쇄는 `md` 이상

## 인쇄 스타일

`globals.css` 의 `@media print` 요약:

- `:root`, `:root[data-theme='dark']`, `:root:not([data-theme='light'])` 에 light 토큰 전부와 `color-scheme: light` 를 다시 선언한다. 마지막 셀렉터는 `prefers-color-scheme: dark` 블록과 특이도가 같고 파일 뒤쪽에 있어서 이긴다. 그래서 다크 테마에서 인쇄해도 light 팔레트로 나온다
- `@page { margin: 12mm }`, `body` 흰 배경 · 검정 글자 · `10.5pt`
- `.no-print` · `.resume-print-hidden` 숨김, `.resume-print-only` 표시
- A4 인쇄 폭은 lg 미만이라 홈이 한 열로 나온다. 상단 바 · 레일 내비 · 문의 버튼 · 링크 줄은 `no-print`
- 나오는 것: 레일(이름 · 헤드라인 · 역할 줄 · 조건 · 인쇄 전용 연락처 줄), 지금 하는 일 리드(단계 패널은 숨김), 경력 인쇄 목록(`legacy` 포함 전체), 기술 대표 스택
- 숨는 것: 대표 작업 · 기술 "그 외" · 일하는 방식 · 프로젝트 문의 · footer
- 섹션 간격 등은 `print:` 변형으로 컴포넌트에 둔다 (id 셀렉터 규칙은 지웠다)
- 링크는 색 상속 · 밑줄 없음
- 실제 출력 확인: `pnpm qa:print` (README)

## 접근성

- 포커스 링: base의 `:focus-visible { outline: 2px solid var(--text); outline-offset: 2px }` 하나. amber는 쓰지 않는다 (amber는 "직접 만듦" 전용)
- 터치 타깃: 레일 내비 · 링크 줄 · 도구 · 상단 바 · 메뉴 항목 · 팔레트 항목은 44px 이상, 버튼 48px
- 랜드마크: 홈은 레일 `<header>`(banner) 하나 + `<nav aria-label="섹션">` + `<main>` + `<footer>`. 상단 바는 `<div>` 이고 그 안의 메뉴 `<nav>` 는 열렸을 때만 보인다
- 상단 바 메뉴: disclosure 패턴 (`aria-expanded` + `aria-controls`, Escape로 닫고 버튼에 포커스). JS가 없으면 `nav[data-mobile-nav][hidden]` 을 xl 미만에서 펼친다
- 이메일 버튼: 보이는 글자("이메일 주소 보기")가 곧 접근 이름이다. 누르면 버튼이 `mailto:` 링크로 바뀌고 포커스가 그 링크로 간다
- 색만으로 뜻을 전하지 않는다: amber 행에는 `직접 만듦`, 초록 점에는 "운영 중" 글자가 붙는다
- 이미지 `alt` 필수, 섹션마다 `<section aria-labelledby>` + 제목 id

## 시맨틱 마크업 (이력서 특화)

- 경력 행은 `<ol reversed>` 안의 `<article>`, 대표 작업 · 단계 · 원칙은 `<ul>` / `<ol>`
- 모든 날짜는 `<time datetime="YYYY-MM">` 래핑
- 제목 계층: 레일 `h1` > 섹션 `h2` > 항목 `h3` (대표 작업 제목, 경력 회사, 기술 · 원칙 제목)
- 조건 · 기술 "그 외" · 문의 채널은 `<dl>`, 문의 채널은 `<address>` 안
- 대표 작업 행은 제목 링크의 `::after` 가 행 전체를 덮어 행 어디를 눌러도 케이스 스터디로 간다 (링크 이름은 제목만)

## Tailwind v4 호환 메모

브라우저 최소 버전: v4가 `@layer`·`@property`·`color-mix()`를 쓰므로 Safari 16.4 · Chrome 111 · Firefox 128 이상이다.

2026-11 v3.4 → v4.3 이전에서 화면이 바뀌지 않게 맞춘 것들. 4개 locale × 1440/390 × light/dark, 인쇄, 케이스스터디, 글, 404, 모바일 메뉴 · 커맨드 팔레트 · 언어 선택을 찍은 38장이 v3 빌드와 픽셀 단위로 같다.

- **line-height**: v3 `text-*` 는 길이(`1.25rem`), v4는 비율(`calc(1.25 / 0.875)`)을 준다. 비율은 상속되며 자식 글자 크기에 맞춰 줄어서 `text-sm` 안의 `text-[0.65rem]` 줄 높이가 20px에서 14.9px가 된다. `@theme` 의 `--text-{xs…4xl}--line-height` 를 v3 길이로 고정했다
- **leading + 반응형 text**: v3는 `md:text-lg` 가 `leading-relaxed` 를 덮어썼고 v4는 `leading-*` 가 남는다. v3 결과를 지키려고 `md:text-lg/7` · `md:text-xl/7` · `lg:text-2xl/8` 처럼 줄 높이를 함께 적는다
- **space-y**: v3 `space-y-*` 는 `> :not([hidden]) ~ :not([hidden])` (특이도 0,3,0)로 자식의 `mt-*` 를 덮었고, v4는 `:where()` 라 자식 `mt-*` 가 살아난다. 글 본문(`space-y-6`) 안 `h2` 의 `mt-10` 은 v3에서 한 번도 적용되지 않았으므로 지웠다
- **레이어**: v4는 네이티브 `@layer` 를 쓰고, 레이어 밖 CSS는 특이도와 상관없이 모든 유틸리티를 이긴다. v3에서 `@tailwind utilities` 뒤에 있던 일반 CSS(토큰 · html/body · `:lang` · reduced-motion · print)는 `@layer utilities` 안에 두어 v3처럼 특이도로 겨룬다 (body 그라데이션은 2026-11 재설계에서 지웠다)
- **`[hidden]`**: v4 preflight는 `display: none !important` 다. JS 없는 모바일 메뉴 노출 규칙은 `@layer base` 에 `!important` 로 둔다
- **`max-w-prose`**: v4는 `--container-prose` 를 보지 않고 65ch로 고정한다. 404 페이지는 `max-w-[38rem]` 을 쓴다
- **커서**: v4 preflight가 버튼 커서를 `default` 로 바꿔서 `@layer base` 에서 v3의 `pointer` 로 되돌린다
- **translate**: v4 `-translate-x-1/2` 는 `transform` 이 아니라 `translate` 속성이라 keyframes의 `transform` 과 합쳐진다. 커맨드 팔레트 keyframes에서 `translateX(-50%)` 를 뺐다
- **소스 스캔**: v4는 gitignore 되지 않은 파일을 모두 스캔해서 `plans/` 에 적힌 클래스까지 CSS에 넣는다. `@import 'tailwindcss' source('..')` 로 v3처럼 `src/` 만 본다
- 기본 border 색이 v4에서 `currentColor` 로 바뀌었지만, 모든 `border` 에 색 클래스가 있어 호환 규칙은 넣지 않았다
- `hover:` 는 v4에서 `@media (hover: hover)` 안에서만 걸린다. 터치 기기에서 탭한 뒤 hover 상태가 남지 않는다

## 체크리스트

- [ ] sans / mono 시스템 폰트 스택 (mono에 Menlo · Consolas 포함)
- [ ] 색 토큰 light · dark · print 세 벌이 같은 이름
- [ ] Tailwind `@theme` (색 토큰 · radius-control · 폰트 · max-w · v3 line-height)
- [ ] amber는 `직접 만듦` 단계에만, 초록은 운영 중 · 계약 가능에만
- [ ] 글자 대비 4.5:1 (light · dark, 1440 · 390)
- [ ] prefers-reduced-motion 대응 (레일 내비 표시선 · smooth scroll · 팔레트)
- [ ] 인쇄 스타일 (이력서 PDF 저장용 최적화)
- [ ] 시맨틱 태그(time/article/address) 적용 확인
