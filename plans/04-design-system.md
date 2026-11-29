# 04 · Design System

## 디자인 원칙

> "Resume 를 읽기에 과하지 않되, 비어있지 않고 볼륨감과 입체감이 있어야 한다."

1. **가독성 우선** — 폰트 크기, 라인 하이트, 컬러 대비(WCAG AA+) 보장
2. **절제된 장식** — 장식은 섹션 경계와 여백에 집중, 본문은 깨끗하게
3. **볼륨감** — 그라데이션 오브(blur), 섹션 배경 subtle layer, 카드 elevation
4. **입체감** — 스크롤 기반 fade/slide, hover lift, sticky 섹션 헤더
5. **인쇄 호환** — `@media print` 에서 장식 제거, 흑백 안정

## 컬러 팔레트

토큰은 `src/styles/globals.css` 에 OKLCH 성분(`L C H`)만 담고, Tailwind가 `oklch(var(--x) / <alpha-value>)` 로 감싼다 (`bg` · `bg-subtle` · `surface` · `border` · `fg` · `fg-muted` · `fg-subtle` · `accent-1/2`).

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

- `sans` (`tailwind.config.ts`): Pretendard → Inter → -apple-system → BlinkMacSystemFont → Apple SD Gothic Neo → Noto Sans KR → Noto Sans SC → Noto Sans JP → sans-serif
- `mono`: JetBrains Mono → ui-monospace → SFMono-Regular → monospace
- ja · zh 덮어쓰기 (`globals.css`, `body:lang(ja), [lang]:lang(ja)` / `zh`): 기본 스택은 한국어 폰트가 먼저라 가나 · 한자가 한국어 글리프로 나온다. 그래서 라틴 부분(Pretendard · Inter · -apple-system · BlinkMacSystemFont)은 그대로 두고 CJK 폰트를 Apple SD Gothic Neo 앞에 넣는다
  - ja: Hiragino Sans → Hiragino Kaku Gothic ProN → Noto Sans JP → Yu Gothic → Apple SD Gothic Neo → Noto Sans KR
  - zh: PingFang SC → Noto Sans SC → Microsoft YaHei → Apple SD Gothic Neo → Noto Sans KR
  - `[lang]` 셀렉터라 다른 locale 페이지의 `日本語` · `简体中文` 항목(LocaleSwitcher)에도 적용된다
  - 라틴 부분은 `tailwind.config.ts` 를 복사한 것이다. 그쪽을 바꾸면 여기도 바꾼다

## 스페이싱

- 섹션 상하 패딩: `.section-pad` = `py-20 md:py-24`
- 컨테이너: `.section-frame` = `max-w-[90rem] px-6 md:px-10 lg:px-14`
- 섹션 간 간격: scroll-mt-24 로 앵커 오프셋

## 레이아웃

- **단일 페이지 스크롤** (랜딩형) + sticky nav
- Hero 는 고정 높이 없이 `pb-16 pt-24 md:pb-20 md:pt-28`, 이후 섹션도 자연 높이
- 경력 섹션은 좌측 타임라인 dot + 우측 카드 (md 이상), 모바일은 단일 컬럼

## 장식 요소

별도 UI 원자 컴포넌트(Card · Chip · GradientOrb)는 없다 (2026-11 삭제). 카드와 칩은 각 섹션에서 Tailwind 클래스로 직접 쓴다 (예: `rounded-2xl border border-border bg-surface`, `rounded-full border px-2.5 py-1 font-mono text-[0.65rem]`). 배경의 볼륨감은 `body` 의 `radial-gradient` (accent-1/2 저알파) 가 맡는다.

## 모션 (CSS + IntersectionObserver)

외부 의존성 없이 경량으로 처리.

```css
/* globals.css, @layer utilities */
.reveal { opacity: 0; transform: translateY(24px);
  transition: opacity .45s ease, transform .45s cubic-bezier(0.16, 1, 0.3, 1); }
.reveal[data-visible='true'] { opacity: 1; transform: none; }
.reveal-stagger > * { transition-delay: calc(var(--i, 0) * 60ms); }
/* useReveal은 JS 없이 돌지 않으므로 JS가 없으면 바로 보이게 */
@media (scripting: none) { .reveal { opacity: 1; transform: none; } }

@media (prefers-reduced-motion: reduce) {
  .reveal { opacity: 1; transform: none; transition: none; }
}
```

- `src/hooks/useReveal.ts`: IntersectionObserver(`threshold: 0.1`, `rootMargin: '-5% 0px'`)가 처음 교차할 때 `data-visible="true"` 를 붙이고 disconnect. `<Reveal as=…>` 가 이 훅을 감싼다
- 기본 패턴: 섹션 진입 시 24px 슬라이드업 + fade. 스태거는 `--i` 로 60ms 간격
- Hero의 첫 화면 블록(마스트헤드 · H1 · availability · 역할/태그라인 · proof · Now)은 `<Reveal>` 을 쓰지 않는다. hydration 전에도 정적 HTML 그대로 보이게 하기 위해서다. 키워드 · CTA · 퀵링크는 Reveal 유지
- 인쇄 시 `.reveal` 은 강제로 보인다 (아래)

## 반응형 브레이크포인트

Tailwind 기본값 사용 (sm 640, md 768, lg 1024, xl 1280).

- Nav: `< 1280` (xl 미만) 햄버거, `≥ 1280` 인라인 메뉴. en 라벨이 768 · 1024px에서 헤더 콘텐츠 폭을 넘쳤기 때문 (ko · zh · ja도 같은 기준)
- `< 768`: 타임라인 단일 컬럼, hero 1단
- `768 ~ 1024`: 타임라인 2단 (dot + card), hero 2단
- `> 1024`: 최대 레이아웃, 여백 확장

## 인쇄 스타일

`globals.css` 의 `@media print` 요약:

- `:root`, `:root[data-theme='dark']`, `:root:not([data-theme='light'])` 에 light 토큰 10개 전부와 `color-scheme: light` 를 다시 선언한다. 마지막 셀렉터는 `prefers-color-scheme: dark` 블록과 특이도가 같고 파일 뒤쪽에 있어서 이긴다. 그래서 다크 테마에서 인쇄해도 light 팔레트로 나온다
- `@page { margin: 12mm }`, `body` 흰 배경 · 검정 글자 · `10.5pt`, 배경 그라데이션 제거
- `.no-print` · `.resume-print-hidden` · `.resume-print-trim` 숨김, `.resume-print-only` 표시
- `.reveal` 강제 표시, 링크는 색 상속 · 밑줄 없음 (href 덧붙이지 않음)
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

## 체크리스트

- [ ] sans / mono 시스템 폰트 스택 + ja · zh `:lang()` 덮어쓰기
- [ ] CSS variables 정의
- [ ] Tailwind theme extend (accent-1/2, 스페이싱)
- [ ] useReveal 훅 + `.reveal` 유틸 클래스
- [ ] prefers-reduced-motion 대응
- [ ] 인쇄 스타일 (이력서 PDF 저장용 최적화)
- [ ] 시맨틱 태그(time/article/address) 적용 확인
