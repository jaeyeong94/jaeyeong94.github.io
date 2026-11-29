# 00 · Overview

## 목표

Ted Ryu(유재영)의 공개용 온라인 이력서 · 포트폴리오 사이트를 Next.js로 구축하고 GitHub Pages에 CI/CD 배포한다.

## 성공 기준

- [ ] `https://jaeyeong.me` 에서 사이트가 정상 렌더링됨 (`jaeyeong94.github.io` 는 301 리디렉트)
- [ ] 한국어 · 영어 2개 언어 전환 동작
- [ ] LinkedIn · dio.so · Wanted 자료의 핵심 경력/프로젝트가 반영됨
- [ ] 모바일/태블릿/데스크톱 반응형 동작
- [ ] Lighthouse 성능 90+ · 접근성 95+ · SEO 95+
- [ ] GitHub Actions push 시 자동 빌드/배포
- [ ] 검색엔진 인덱싱을 위한 `robots.txt`, `sitemap.xml`, OpenGraph/Twitter 메타
- [ ] 이메일 · 전화번호 스팸 방지 처리

## 비 목표 (out of scope)

- CMS (글은 `src/content/writing/posts/*.tsx` 코드로 관리)
- 댓글 / 방명록
- 애널리틱스 (미도입, [09](./09-seo-analytics.md) 참조)

## 작업 단계 (문서 링크)

1. [01-project-setup.md](./01-project-setup.md) — Next.js · pnpm · Tailwind 초기화
2. [02-i18n-strategy.md](./02-i18n-strategy.md) — 다국어 라우팅/번들 설계
3. [03-content-model.md](./03-content-model.md) — 데이터 스키마 (Experience/Project/Skill)
4. [04-design-system.md](./04-design-system.md) — 타이포 · 컬러 · 스페이싱 · 모션
5. [05-components.md](./05-components.md) — 컴포넌트 트리
6. [06-sections.md](./06-sections.md) — 각 섹션의 콘텐츠 전략
7. [07-ci-cd.md](./07-ci-cd.md) — GitHub Actions + Pages
8. [08-translations.md](./08-translations.md) — ko · en 번역 작업 플로우
9. [09-seo-analytics.md](./09-seo-analytics.md) — 메타/OG/sitemap/robots/GA
10. [10-launch-checklist.md](./10-launch-checklist.md) — 출시 전 최종 점검

## 원본 자료

- `docs/linkedin.md` — LinkedIn 프로필 URL
- `docs/wanted.pdf` — Wanted 이력서 (가장 상세)
- `docs/dio.pdf` — dio.so 프리랜서 프로필 (최신 프로젝트 포함)

## 결정 로그 (Decision Log)

| # | 결정 | 근거 |
|---|------|------|
| D1 | TailwindCSS **v4** (2026-11 v3.4에서 이전) | v3.4로 시작했고, Dependabot이 v4를 올린 시점에 화면을 그대로 둔 채 이전 ([04](./04-design-system.md#tailwind-v4-호환-메모)) |
| D2 | **framer-motion 미사용** · CSS + IntersectionObserver | 번들 경량, "과한 디자인 금지" 원칙 |
| D3 | 루트 `/` = **브라우저 언어 감지** 후 `/{locale}/` redirect | 자연스러운 글로벌 UX |
| D4 | **대표 작업** = 케이스 스터디 3건(Momentir · Randibot · FLFI)만, 그 외는 경력 행 안 (2026-11 홈 재설계) | 중복 노출 방지, 근거가 있는 사례만 |
| D5 | Skills **6개 카테고리** (Mobile→Frontend 병합) | 경험 밀도에 맞춘 구성 |
| D6 | ~~About = 간결 impact + Philosophy 서브섹션~~ → 2026-11 홈 재설계로 About · 요즘 참고 · 관심사를 지우고 "지금 하는 일" · "일하는 방식"이 대신한다 ([06](./06-sections.md)) | 긴 자기소개보다 근거(흐름 · 사례 · 경력)를 먼저 |
| D7 | PDF = **브라우저 인쇄만** (`@media print`) | 관리 비용 0 |
| D8 | 전화번호 **UI 비노출** / 이메일 난독화 / 위치(도시+국가)만 공개 | 개인정보 보호 |
| D9 | OG 이미지 = `og.png/route.ts` route handler(`force-static`, `next/og`)가 빌드 때 `out/**/og.png` 로 출력 | GitHub Pages는 확장자로 Content-Type을 정함 → `.png` 로 끝나야 `image/png` 로 서빙. 파일 규약(`opengraph-image.tsx`)은 확장자 없는 파일을 출력 |
| D10 | 홈 = **고정 레일 + 근거 열** (시안 D + F 단계 패널). lg 이상에서 왼쪽 레일에 정체성 · 조건 · 문의, 오른쪽이 스크롤 ([04](./04-design-system.md#레이아웃)) | 의뢰처가 조건과 문의를 늘 보면서 근거를 읽는다 |

