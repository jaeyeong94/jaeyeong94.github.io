# 04 · Design System

## 디자인 원칙

> "Resume 를 읽기에 과하지 않되, 비어있지 않고 볼륨감과 입체감이 있어야 한다."

1. **가독성 우선** — 폰트 크기, 라인 하이트, 컬러 대비(WCAG AA+) 보장
2. **절제된 장식** — 장식은 섹션 경계와 여백에 집중, 본문은 깨끗하게
3. **볼륨감** — 그라데이션 오브(blur), 섹션 배경 subtle layer, 카드 elevation
4. **입체감** — 스크롤 기반 fade/slide, hover lift, sticky 섹션 헤더
5. **인쇄 호환** — `@media print` 에서 장식 제거, 흑백 안정

## 컬러 팔레트

토큰은 `src/styles/globals.css` 에 OKLCH 성분(`L C H`)만 담고, 같은 파일의 `@theme` 가 `--color-*: oklch(var(--x))` 로 감싼다 (`bg` · `bg-subtle` · `surface` · `border` · `fg` · `fg-muted` · `fg-subtle` · `accent-1/2`). `bg-bg/80` 같은 알파 변형은 Tailwind v4가 `color-mix(in oklab, … 80%, transparent)` 로 만든다.

| 토큰 | Light (`:root`) | Dark |
|------|------|------|
| `--bg` | `99% 0.004 85` | `10% 0.01 280` |
| `--bg-subtle` | `96% 0.008 85` | `13% 0.014 280` |
| `--surface` | `100% 0 0` | `16% 0.017 280` |
| `--border` | `91% 0.012 85` | `24% 0.018 280` |
| `--text` | `18% 0.015 260` | `96% 0.005 85` |
| `--text-muted` | `42% 0.015 260` | `72% 0.015 85` |
| `--text-subtle` | `53% 0.012 260` | `60% 0.02 280` |
| `--accent-1` | `50% 0.2 270` | `78% 0.22 285` |
| `--accent-2` | `66% 0.17 195` | `86% 0.16 190` |
| `--accent-ring` | `60% 0.17 260` | `72% 0.2 280` |

- Dark 값은 `:root[data-theme='dark']` 와 `@media (prefers-color-scheme: dark) { :root:not([data-theme='light']) }` 두 곳에 같은 값으로 있다. 하나를 바꾸면 둘 다 바꾼다
- 테마: `ThemeToggle` (light / dark / system), `localStorage['ted-ryu-theme']`. `ThemeScript` 가 첫 페인트 전에 `data-theme` 를 적용한다. storage 접근은 모두 try/catch
- `--text-subtle` 대비 (2026-11 조정, WCAG 상대 휘도로 계산):
  - Light `53% 0.012 260` (≈ `#686c73`): bg 5.14 · bg-subtle 4.68 · surface 5.27 (이전 `58%`: 4.16 / 3.78 / 4.26)
  - Dark `60% 0.02 280` (≈ `#7d7f8c`): bg 5.19 · bg-subtle 5.06 · surface 4.90 (이전 `52%`: 3.73 / 3.64 / 3.52)
  - `text-fg-subtle/80` 같은 알파 변형은 3.2 ~ 3.6 으로 AA 미달이라 텍스트에 쓰지 않는다

## 타이포그래피

| 용도 | 폰트 | 크기 | 굵기 |
|------|------|------|------|
| H1 (Hero) | sans | `text-5xl md:text-6xl lg:text-7xl` | 700 |
| H2 (Section) | sans | `text-3xl md:text-4xl` | 700 |
| H3 (Card Title) | sans | `1.125rem` | 600 |
| Body | sans | `1rem` | 400 |
| Caption | sans | `0.875rem` | 400 |
| Mono (기술 태그) | mono | `0.75rem` | 500 |

웹폰트는 로드하지 않는다 (`next/font` · `@font-face` 없음). 아래 스택에서 기기에 설치된 첫 폰트가 쓰인다.

- `sans` (`globals.css` `@theme` 의 `--font-sans`): Pretendard → Inter → -apple-system → BlinkMacSystemFont → Apple SD Gothic Neo → Noto Sans KR → Noto Sans SC → Noto Sans JP → sans-serif
- `mono`: JetBrains Mono → ui-monospace → SFMono-Regular → monospace
- ja · zh 덮어쓰기 (`globals.css`, `body:lang(ja), [lang]:lang(ja)` / `zh`): 기본 스택은 한국어 폰트가 먼저라 가나 · 한자가 한국어 글리프로 나온다. 그래서 라틴 부분(Pretendard · Inter · -apple-system · BlinkMacSystemFont)은 그대로 두고 CJK 폰트를 Apple SD Gothic Neo 앞에 넣는다
  - ja: Hiragino Sans → Hiragino Kaku Gothic ProN → Noto Sans JP → Yu Gothic → Apple SD Gothic Neo → Noto Sans KR
  - zh: PingFang SC → Noto Sans SC → Microsoft YaHei → Apple SD Gothic Neo → Noto Sans KR
  - `[lang]` 셀렉터라 다른 locale 페이지의 `日本語` · `简体中文` 항목(LocaleSwitcher)에도 적용된다
  - 라틴 부분은 `@theme` 의 `--font-sans` 를 복사한 것이다. 그쪽을 바꾸면 여기도 바꾼다

## 스페이싱

- 섹션 상하 패딩: `.section-pad` = `py-20 md:py-24`
- 컨테이너: `.section-frame` = `max-w-360`(90rem) `px-6 md:px-10 lg:px-14`
- 둘 다 `@utility` 로 정의한다. v3의 `@layer components` 와 달리 utilities 레이어에서 정렬되지만, 같은 요소에 겹치는 속성을 쓰는 유틸리티는 없다
- 섹션 간 간격: scroll-mt-24 로 앵커 오프셋

## 레이아웃

- **단일 페이지 스크롤** (랜딩형) + sticky nav
- Hero 는 고정 높이 없이 `pb-16 pt-24 md:pb-20 md:pt-28`, 이후 섹션도 자연 높이
- 경력 섹션은 상단 요약 목록 + 행마다 좌측 기간 레일 · 가운데 회사/요약 · 우측 불릿 (lg 이상 3열, md 2열), 모바일은 단일 컬럼

## 장식 요소

별도 UI 원자 컴포넌트(Card · Chip · GradientOrb)는 없다 (2026-11 삭제). 카드와 칩은 각 섹션에서 Tailwind 클래스로 직접 쓴다 (예: `rounded-2xl border border-border bg-surface`, `rounded-full border px-2.5 py-1 font-mono text-[0.65rem]`). 배경의 볼륨감은 `body` 의 `radial-gradient` (accent-1/2 저알파) 가 맡는다.

## 모션

스크롤 진입 애니메이션은 없다. 2026-11 stage 0에서 `<Reveal>` · `useReveal` · `.reveal` / `.reveal-stagger` 규칙을 삭제했다. 모든 섹션이 hydration 전 정적 HTML 그대로 보이고, 인쇄에서 따로 펼칠 것도 없다.

- 남은 모션은 hover 전환(색 · translate)과 커맨드 팔레트 열림/닫힘 애니메이션뿐이다
- `prefers-reduced-motion: reduce` 에서는 smooth scroll과 커맨드 팔레트 애니메이션을 끈다

## 반응형 브레이크포인트

Tailwind 기본값 사용 (sm 640, md 768, lg 1024, xl 1280).

- Nav: `< 1280` (xl 미만) 햄버거, `≥ 1280` 인라인 메뉴. en 라벨이 768 · 1024px에서 헤더 콘텐츠 폭을 넘쳤기 때문 (ko · zh · ja도 같은 기준)
- `< 768`: 경력 행 단일 컬럼
- `768 ~ 1024`: 경력 행 2열 (기간 레일 + 본문, 불릿은 본문 아래)
- `> 1024`: 최대 레이아웃, 여백 확장

## 인쇄 스타일

`globals.css` 의 `@media print` 요약:

- `:root`, `:root[data-theme='dark']`, `:root:not([data-theme='light'])` 에 light 토큰 10개 전부와 `color-scheme: light` 를 다시 선언한다. 마지막 셀렉터는 `prefers-color-scheme: dark` 블록과 특이도가 같고 파일 뒤쪽에 있어서 이긴다. 그래서 다크 테마에서 인쇄해도 light 팔레트로 나온다
- `@page { margin: 12mm }`, `body` 흰 배경 · 검정 글자 · `10.5pt`, 배경 그라데이션 제거
- `.no-print` · `.resume-print-hidden` · `.resume-print-trim` 숨김, `.resume-print-only` 표시
- 링크는 색 상속 · 밑줄 없음 (href 덧붙이지 않음)
- 화면에서 지운 항목(연차 · 통계 · metric · 측정 도구 표기)은 인쇄에도 없다. 화면의 "자세히 보기" 안 불릿은 인쇄에서 모두 펼친다
- 섹션 여백 · Experience 그리드 · Projects 2열 등 인쇄 전용 압축 규칙
- 실제 출력 확인: `pnpm qa:print` (README)

## 접근성

- 인터랙티브 요소는 `focus-visible:ring-2 ring-accent-1` (메뉴 항목은 `ring-inset`). `--accent-ring` 은 `.skip-link` 의 outline 에만 쓴다
- 이미지 `alt` 필수
- 섹션마다 `<section aria-labelledby>` + 제목 id
- LocaleSwitcher · 모바일 메뉴는 disclosure 패턴 (`aria-expanded` + `aria-controls`, Escape로 닫고 버튼에 포커스). 세부는 05

## 시맨틱 마크업 (이력서 특화)

- 각 경력 · 프로젝트는 `<article>`
- 모든 날짜는 `<time datetime="YYYY-MM">` 래핑
- Experience 섹션은 `<ol reversed>` (시간 역순 의미론)
- 제목 계층: 섹션 `h2` > 그룹 `h3` > 항목 `h4` (Experience: 고용형태 그룹 > 회사, Projects: live · internal 그룹 > 카드)
- Skills: 시그니처 항목은 `<ol>` 안에 항목마다 `<h3>`, 나머지 도구는 `<dl>`
- Contact 블록은 `<address>` 태그
- 스크린리더 테스트: VoiceOver / NVDA 에서 경력 순서 자연스러움 확인

## Tailwind v4 호환 메모

브라우저 최소 버전: v4가 `@layer`·`@property`·`color-mix()`를 쓰므로 Safari 16.4 · Chrome 111 · Firefox 128 이상이다.

2026-11 v3.4 → v4.3 이전에서 화면이 바뀌지 않게 맞춘 것들. 4개 locale × 1440/390 × light/dark, 인쇄, 케이스스터디, 글, 404, 모바일 메뉴 · 커맨드 팔레트 · 언어 선택을 찍은 38장이 v3 빌드와 픽셀 단위로 같다.

- **line-height**: v3 `text-*` 는 길이(`1.25rem`), v4는 비율(`calc(1.25 / 0.875)`)을 준다. 비율은 상속되며 자식 글자 크기에 맞춰 줄어서 `text-sm` 안의 `text-[0.65rem]` 줄 높이가 20px에서 14.9px가 된다. `@theme` 의 `--text-{xs…4xl}--line-height` 를 v3 길이로 고정했다
- **leading + 반응형 text**: v3는 `md:text-lg` 가 `leading-relaxed` 를 덮어썼고 v4는 `leading-*` 가 남는다. v3 결과를 지키려고 `md:text-lg/7` · `md:text-xl/7` · `lg:text-2xl/8` 처럼 줄 높이를 함께 적는다
- **space-y**: v3 `space-y-*` 는 `> :not([hidden]) ~ :not([hidden])` (특이도 0,3,0)로 자식의 `mt-*` 를 덮었고, v4는 `:where()` 라 자식 `mt-*` 가 살아난다. 글 본문(`space-y-6`) 안 `h2` 의 `mt-10` 은 v3에서 한 번도 적용되지 않았으므로 지웠다
- **레이어**: v4는 네이티브 `@layer` 를 쓰고, 레이어 밖 CSS는 특이도와 상관없이 모든 유틸리티를 이긴다. v3에서 `@tailwind utilities` 뒤에 있던 일반 CSS(토큰 · html/body · `:lang` · reduced-motion · print)는 `@layer utilities` 안에 두어 v3처럼 특이도로 겨룬다. 그래서 인쇄 화면에서 body 그라데이션(0,2,1)이 print `body` 리셋(0,0,1)을 이기는 v3 동작도 그대로다
- **`[hidden]`**: v4 preflight는 `display: none !important` 다. JS 없는 모바일 메뉴 노출 규칙은 `@layer base` 에 `!important` 로 둔다
- **`max-w-prose`**: v4는 `--container-prose` 를 보지 않고 65ch로 고정한다. 404 페이지는 `max-w-[38rem]` 을 쓴다
- **커서**: v4 preflight가 버튼 커서를 `default` 로 바꿔서 `@layer base` 에서 v3의 `pointer` 로 되돌린다
- **translate**: v4 `-translate-x-1/2` 는 `transform` 이 아니라 `translate` 속성이라 keyframes의 `transform` 과 합쳐진다. 커맨드 팔레트 keyframes에서 `translateX(-50%)` 를 뺐다
- **소스 스캔**: v4는 gitignore 되지 않은 파일을 모두 스캔해서 `plans/` 에 적힌 클래스까지 CSS에 넣는다. `@import 'tailwindcss' source('..')` 로 v3처럼 `src/` 만 본다
- 기본 border 색이 v4에서 `currentColor` 로 바뀌었지만, 모든 `border` 에 색 클래스가 있어 호환 규칙은 넣지 않았다
- `hover:` 는 v4에서 `@media (hover: hover)` 안에서만 걸린다. 터치 기기에서 탭한 뒤 hover 상태가 남지 않는다

## 체크리스트

- [ ] sans / mono 시스템 폰트 스택 + ja · zh `:lang()` 덮어쓰기
- [ ] CSS variables 정의
- [ ] Tailwind `@theme` (색 토큰 · 폰트 · max-w · v3 line-height)
- [ ] prefers-reduced-motion 대응
- [ ] 인쇄 스타일 (이력서 PDF 저장용 최적화)
- [ ] 시맨틱 태그(time/article/address) 적용 확인
