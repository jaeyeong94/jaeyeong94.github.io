# 09 · SEO & Analytics

## 메타데이터 전략

각 페이지의 `generateMetadata` (또는 `metadata`) 가 만든다. 절대 URL 기준은 `siteUrl = NEXT_PUBLIC_SITE_URL || 'https://jaeyeong.me'` (`src/lib/seo.ts`), `metadataBase` 도 같은 값이다.

| 페이지 | canonical | hreflang | OG/Twitter 이미지 |
|------|------|------|------|
| `/` (redirect) | 없음, `robots: noindex, follow` | 없음 | `/og.png` |
| `/{locale}/` | 자기 자신 | ko · en + `x-default` = `/ko/` | `/og.png` |
| `/{locale}/projects/{slug}/` | 자기 자신 | ko · en + `x-default` = `/ko/projects/{slug}/` | `/{locale}/projects/{slug}/og.png` |
| `/{locale}/writing/{slug}/` | 두 변형 모두 `/ko/writing/{slug}/` | 없음 (canonical만) | `/{locale}/writing/{slug}/og.png` |
| unlisted 글 (`listed: false`, 현재 4편 모두) | 페이지 없음 (생성하지 않음) | 없음 | 없음 |
| 옛 `/zh/…` · `/ja/…` (2026-11 삭제) | 페이지 없음. 404 페이지가 `/en/…` 으로 보낸다 ([02](./02-i18n-strategy.md)) | 없음 | 없음 |

- `og:locale` 은 페이지 locale (`ko_KR` · `en_US`). 홈과 프로젝트 상세에는 `og:locale:alternate` 가 있고 글 상세에는 없다
- 글 상세의 `og:url` 은 canonical(`/ko/`)과 같다. 그래서 og:url을 따라가는 스크레이퍼(예: Facebook)는 `/en/` 링크를 공유해도 한국어 페이지 미리보기를 보여줄 수 있다
- Next는 하위 세그먼트의 `openGraph` · `twitter` 객체를 병합하지 않고 통째로 바꾼다. 그래서 이미지를 4곳(locale 레이아웃 · redirect 레이아웃 · 프로젝트 상세 · 글 상세)에서 각각 지정한다
- 이미지 메타는 `getOgImage(alt, path)` → `{ url, width: 1200, height: 630, type: 'image/png', alt }`. 같은 객체를 `openGraph.images` 와 `twitter.images` 에 넣는다 (`twitter:card = summary_large_image`)

## 구조화 데이터 (JSON-LD)

`src/components/ui/JsonLd.tsx`.

- 모든 locale 페이지: `Person` (name `Jaeyeong You`, alternateName `유재영` · `Ted Ryu`, `sameAs` GitHub · LinkedIn · dio, `image` `/og.png`, `knowsAbout` = `resume.skills`) · `WebSite`
- 홈: `CollectionPage` + `ItemList` (케이스 스터디, 목록에 있는 글이 있으면 글도). 글 항목은 `listedWritingIds` (unlisted 제외, 최신순), URL은 canonical `/ko/writing/{slug}/`, 모든 URL은 `absoluteUrl()` (`NEXT_PUBLIC_SITE_URL`). 2026-11 현재 글이 0편이라 글 ItemList가 없다
- 프로젝트 상세: `Article` (image `<path>og.png`) + `BreadcrumbList`
- 글 상세: `BlogPosting` 은 canonical인 `/ko/` 페이지에만 (`inLanguage: 'ko'`, `url` · `mainEntityOfPage` = canonical, image `/ko/writing/{slug}/og.png`). 모든 locale 변형에 `BreadcrumbList` (locale 내비게이션 경로)

## robots.txt · sitemap.xml

`src/app/robots.ts` · `src/app/sitemap.ts` (둘 다 `force-static`).

- robots: `allow: /`, `host` = siteUrl, `sitemap` = `/sitemap.xml` 절대 URL
- sitemap 8개 URL (2026-11 현재, 글 0편):

| 대상 | URL | priority | changeFrequency | lastModified |
|------|------|------|------|------|
| 홈 2개 | `/{locale}/` | ko 1.0, en 0.8 | monthly | `BUILD_TIME` |
| 글 (현재 0개) | `/ko/writing/{slug}/` 만, unlisted 제외 (`listedWritingIds`) | 0.7 | yearly | 글 `meta.date` |
| 케이스 스터디 6개 | `/{locale}/projects/{slug}/` (3개 × 2 locale) | 0.75 | monthly | `updatedAt` |

- ko 이외 글 URL은 생성은 되지만(404 아님) sitemap에서 뺀다. canonical이 `/ko/` 라서다
- unlisted 글은 페이지 · OG 이미지를 생성하지 않고 sitemap · 홈 글 목록 · JSON-LD에서도 빠진다. 소유자가 글을 다시 쓰면 `listed: false` 를 지우고, 글 라우트 폴더 `_writing` 을 `writing` 으로 되돌린다 (빈 `generateStaticParams` 는 `output: 'export'` 빌드 오류라서 0편일 때만 private folder로 둔다). `tests/export.test.ts` 가 목록에 있는 글 수와 폴더 이름이 어긋나면 실패한다

## OG 이미지

**결정**: `og.png/route.ts` GET route handler로 빌드 때 PNG를 만든다.

- 위치: `app/(redirect)/og.png/route.ts` · `app/(site)/[locale]/projects/[slug]/og.png/route.ts` · `app/(site)/[locale]/writing/[slug]/og.png/route.ts` (글 0편인 동안은 `_writing` 이라 생성하지 않음)
- 각 handler는 `dynamic = 'force-static'`, 상세 2종은 `generateStaticParams` 를 가진다. 모두 `createOgImage()` (`src/lib/og-image.tsx`, `next/og` `ImageResponse`, 1200×630)를 반환한다
- static export가 각각을 `out/og.png`, `out/{locale}/projects/{slug}/og.png`, `out/{locale}/writing/{slug}/og.png` 파일로 쓴다 (2026-11 현재 7개: 홈 1 + 케이스 스터디 3 × 2 locale)
- GitHub Pages는 파일 확장자로 Content-Type을 정하므로 `.png` 로 끝나야 `image/png` 로 서빙된다. 예전 `opengraph-image.tsx` / `twitter-image.tsx` 파일 규약은 확장자 없는 파일을 출력해 `postbuild` 복사 스크립트가 필요했다. 그 규약 파일 · 스크립트 · `public/og-image.png` 는 2026-11에 삭제했다
- 검증: `tests/export.test.ts` 가 export된 모든 HTML의 `og:image` · `twitter:image` 경로가 `.png` 로 끝나고 `out/` 에 있으며 PNG 시그니처인지 확인한다

## 분석

**결정**: 애널리틱스를 넣지 않는다. 현재 분석 스크립트 · 쿠키 · 추적 태그가 없다.

나중에 넣는다면 쿠키 없는 Plausible / Umami 가 후보다 (GA4는 쿠키 배너가 필요).

## 성능 목표

- Lighthouse 성능 ≥ 90 (모바일 기준)
- CLS < 0.1
- LCP < 2.5s
- 이미지: `public/` WebP 또는 AVIF, `<Image unoptimized>` (static export)
- 폰트: 웹폰트 없음 (시스템 폰트 스택)
- JS 예산: `pnpm check:bundle` (gzip, `index.html` 190 KiB · `en/index.html` 205 KiB · 상세 페이지 `en/projects/momentir/index.html` 200 KiB. 상세 페이지 예산은 글 페이지가 export되지 않는 동안 케이스 스터디로 잰다)

## 체크리스트

- [ ] locale별 meta/title/description
- [ ] hreflang alternates 연결
- [ ] JSON-LD Person
- [ ] `robots.ts` · `sitemap.ts`
- [ ] 1200×630 OG 이미지
- [ ] Lighthouse 초기 벤치마크
