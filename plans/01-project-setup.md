# 01 · Project Setup

## 결정 사항

| 항목 | 선택 | 이유 |
|------|------|------|
| 프레임워크 | Next.js 16 (App Router) | 유지보수 편의, Server Components, 정적 export 지원 |
| 패키지 매니저 | pnpm | 디스크 효율, 빠른 설치 |
| 빌드 모드 | `output: 'export'` (SSG) | GitHub Pages 정적 호스팅 |
| 언어 | TypeScript strict | 타입 안정성 |
| 스타일 | TailwindCSS **v4** (`@tailwindcss/postcss`) | 설정은 `src/styles/globals.css` 의 `@theme` (설정 파일 없음). 2026-11 v3.4에서 이전 |
| 아이콘 | lucide-react | 가볍고 일관된 디자인 |
| 폰트 | 시스템 폰트 스택 ([04](./04-design-system.md) 참조) | 웹폰트를 로드하지 않음 |
| 애니메이션 | **CSS @keyframes + IntersectionObserver 커스텀 훅** | 외부 의존성 0, 번들 절감 |
| 린트 | ESLint + Prettier | Next 기본 config |

## 디렉토리 구조

```
jaeyeong94.github.io/
├─ src/
│  ├─ app/
│  │  ├─ (redirect)/                ← 루트 레이아웃 1: `/` 전용
│  │  │  ├─ layout.tsx              ← <html lang="ko">, 기본 메타 + /og.png
│  │  │  ├─ page.tsx                ← 브라우저 언어 감지 후 /{locale}/ 로 replace (noindex)
│  │  │  └─ og.png/route.ts         ← out/og.png
│  │  ├─ (site)/[locale]/           ← 루트 레이아웃 2: ko · en
│  │  │  ├─ layout.tsx              ← <html lang={locale}>, 메타 · hreflang · skip link (헤더는 페이지마다)
│  │  │  ├─ page.tsx                ← 홈 (Nav 상단 바 · Rail · 섹션 · Footer)
│  │  │  ├─ projects/[slug]/
│  │  │  │  ├─ page.tsx             ← 케이스 스터디
│  │  │  │  └─ og.png/route.ts
│  │  │  └─ writing/[slug]/
│  │  │     ├─ page.tsx             ← 글 (본문 ko 전용)
│  │  │     └─ og.png/route.ts
│  │  ├─ global-not-found.tsx       ← out/404.html (experimental.globalNotFound), 옛 /zh/ · /ja/ → /en/
│  │  ├─ manifest.ts
│  │  ├─ robots.ts
│  │  └─ sitemap.ts
│  ├─ components/
│  │  ├─ layout/                    ← Rail(+RailNav) · Nav · LocaleSwitcher · LocaleRedirect · Footer ·
│  │  │                                ThemeToggle · ThemeScript · PrintButton · CommandPalette(+Dialog)
│  │  ├─ sections/                  ← Now · Projects · Experience · Skills · Writing · Approach · Contact
│  │  ├─ ui/                        ← JsonLd · ObfuscatedEmail
│  │  └─ writing/PostLayout.tsx
│  ├─ content/
│  │  ├─ resume.ts                  ← 언어 중립 구조 데이터 (ID 기반)
│  │  ├─ i18n/{index,ko,en}.ts
│  │  ├─ projects/index.ts          ← 케이스 스터디 본문 (locale별)
│  │  └─ writing/{index.ts,posts/*.tsx}
│  ├─ lib/                          ← date · i18n · og-image · sections · seo · utils
│  └─ styles/globals.css
├─ public/                          ← CNAME · favicon.svg · favicon-32x32.png · apple-touch-icon.png · icon-192/512.png
├─ scripts/                         ← check-bundle-budget · check-i18n-literals · qa-print-pdf (.mjs)
├─ tests/
│  ├─ export.test.ts                ← vitest, out/ 기준 export 검증
│  └─ e2e/                          ← Playwright smoke.spec.ts · visual.spec.ts(+ snapshots)
├─ plans/                           ← 이 폴더
├─ docs/                            ← 원본 자료 (gitignore, 비공개)
├─ .github/
│  ├─ workflows/nextjs.yml
│  └─ dependabot.yml
├─ next.config.ts · tsconfig.json · postcss.config.mjs · eslint.config.mjs
├─ playwright.config.ts · vitest.config.mts
├─ package.json · pnpm-lock.yaml · .prettierrc · .gitignore
├─ README.md
└─ CLAUDE.md                        ← 로컬 전용 에이전트 지침 (gitignore, 커밋하지 않음)
```

삭제된 항목 (2026-11 홈 재설계): `sections/{Hero,About,Manifesto,Reading,Interests}.tsx` (Hero는 `layout/Rail.tsx`, Manifesto는 `sections/Approach.tsx` 가 대신함). 그 전 (2026-11): `components/ui/{Card,Chip,GradientOrb,SectionHeading}.tsx` (참조 없음), `app/(site)/[locale]/not-found.tsx` (404는 `global-not-found.tsx` 가 담당), `scripts/stabilize-metadata-images.mjs` 와 `postbuild` (OG 이미지가 `og.png` route handler로 바뀜), `public/og-image.png`, `public/.nojekyll` ([07](./07-ci-cd.md) 참조).

## next.config.ts 핵심 설정

```ts
const nextConfig: NextConfig = {
  experimental: { globalNotFound: true },          // app/global-not-found.tsx → 404.html
  output: 'export',
  trailingSlash: true,                              // GitHub Pages 호환
  images: { unoptimized: true },                    // static export 필수
  env: { BUILD_TIME: new Date().toISOString() },    // 빌드 시점 기준 시간 (03 참조)
};
export default withBundleAnalyzer(nextConfig);      // ANALYZE=true 일 때만 활성
// 커스텀 도메인(jaeyeong.me, public/CNAME) 루트에 배포하므로 basePath 불필요
```

## package.json scripts

목록은 `package.json`, 검증 순서는 `README.md` 를 기준으로 한다. `postbuild` 는 없다.

## 설치 순서

```bash
# 1. Next.js 스캐폴딩 (pnpm). Tailwind v4 + @tailwindcss/postcss 가 기본으로 들어온다
pnpm create next-app@latest . --ts --app --src-dir --eslint --import-alias "@/*" --use-pnpm --no-turbo
# postcss.config.mjs 의 플러그인은 '@tailwindcss/postcss' 하나 (autoprefixer 불필요)

# 2. 런타임 의존성 (애니메이션 라이브러리 없음 — CSS + IntersectionObserver)
pnpm add lucide-react clsx tailwind-merge

# 3. dev 의존성
pnpm add -D prettier prettier-plugin-tailwindcss
```

`prettier-plugin-tailwindcss` 는 v4에서 설정 파일 대신 CSS를 읽으므로 `.prettierrc` 에 `"tailwindStylesheet": "./src/styles/globals.css"` 를 둔다.

## 체크리스트

- [ ] Next.js 프로젝트 생성
- [ ] ~~`.nojekyll` 파일 추가~~ (불필요: Pages Source가 GitHub Actions)
- [ ] `output: 'export'` 설정
- [ ] ~~Pretendard 웹폰트 `@next/font` 로딩~~ (웹폰트 미사용)
- [ ] `tsconfig.json` strict 모드
- [ ] `.gitignore` 에 `node_modules`, `.next`, `out/` 추가
- [ ] 최초 `pnpm build` 로 `out/` 생성 확인
