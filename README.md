# jaeyeong94.github.io

[`jaeyeong.me`](https://jaeyeong.me)의 소스 저장소입니다.  
Next.js 16 기반의 정적 export 포트폴리오이며, 온라인 이력서 · 케이스스터디 · 글 아카이브를 함께 운영합니다. 글은 지금 모두 비공개입니다 (다시 쓰는 중).

## 현재 구성

- **URL**: [https://jaeyeong.me](https://jaeyeong.me)
- **Stack**: Next.js 16 · React 19 · TypeScript · Tailwind CSS 4 · pnpm
- **배포**: GitHub Actions → GitHub Pages
- **언어**: `ko` · `en` (옛 `/zh/` · `/ja/` 주소는 404 페이지가 `/en/` 으로 보낸다)
- **특징**:
  - 하드코딩 문자열 없는 locale 사전 기반 i18n
  - 프로젝트/글 상세 SEO 메타데이터 + JSON-LD
  - 상세 페이지별 Open Graph / Twitter 이미지 정적 생성
  - 글 본문은 한국어 전용 (다른 locale은 헤더만 번역, canonical은 `/ko/`)
  - 브라우저 print 기반 PDF 이력서 출력
  - export smoke test + Playwright E2E + 선택적 시각 회귀 테스트

## 로컬 개발

Node 24 (CI와 같은 버전), pnpm 9.15 (`packageManager`).

```bash
pnpm install
pnpm dev
```

## 검증 명령

CI(`.github/workflows/nextjs.yml`)와 같은 순서입니다.

```bash
pnpm lint && pnpm typecheck && pnpm check:i18n
NEXT_PUBLIC_SITE_URL=https://jaeyeong.me pnpm build
pnpm check:bundle
pnpm test:smoke
pnpm test:e2e:smoke
```

로컬 전용:

```bash
pnpm test:e2e:visual
pnpm qa:print
```

참고:

- `postbuild` 단계는 없습니다. OG 이미지는 `og.png` route handler가 `pnpm build` 중에 `out/**/og.png` 로 직접 출력합니다.
- `pnpm test` 는 `pnpm build && pnpm test:smoke` 입니다. `test:smoke`(vitest)와 `check:bundle` 은 기존 `out/` 을 검사하므로 먼저 빌드해야 합니다.
- `test:e2e:*` 와 `qa:print` 는 `pnpm preview:out` (`out/` 을 `127.0.0.1:4173` 에서 서빙)을 띄웁니다. 로컬 Playwright는 4173에 이미 떠 있는 서버를 재사용하므로(`reuseExistingServer`), 다른 `out/` 을 서빙 중인 프로세스가 없어야 합니다.
- `pnpm test:e2e:visual` 은 macOS에서만 돌고 다른 OS에서는 skip 됩니다. 기준 스냅샷은 `tests/e2e/visual.spec.ts-snapshots/ko-home-hero-darwin.png` 하나이며 CI에서는 실행하지 않습니다.
- `pnpm qa:print` 는 `ko` / `en` 홈을 실제 PDF로 생성해 `test-results/print/` 에 저장합니다.

## 디렉터리

- `src/app/`: App Router 라우트
- `src/components/`: 섹션/레이아웃/UI 컴포넌트
- `src/content/`: i18n 사전, 프로젝트/글 콘텐츠, 이력 데이터
- `src/lib/`: SEO, 날짜, OG 이미지 헬퍼
- `tests/`: export smoke, 경력 연차 계산 단위 테스트, E2E, 시각 회귀 테스트
- `plans/`: 구현 메모 및 계획
