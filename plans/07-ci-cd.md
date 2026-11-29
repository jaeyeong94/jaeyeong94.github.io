# 07 · CI/CD — GitHub Pages

## 현재 상태 (2026-11)

기준 파일은 `.github/workflows/nextjs.yml` · `.github/dependabot.yml` 이다. 아래 "초기 계획" 두 절은 기록용이다.

- **트리거**: `push`(main) · `pull_request`(main) · `schedule`(`0 3 1 * *`, 매월 1일 03:00 UTC) · `workflow_dispatch`
  - schedule은 빌드 시점 값(© · 재직 기간 · 홈 4개 URL의 sitemap `lastModified`)을 갱신하려고 둔다 ([03](./03-content-model.md) 시간 기준)
  - GitHub는 공개 저장소에서 60일 동안 저장소 활동이 없으면 scheduled workflow를 자동으로 끈다. 오래 커밋이 없으면 월간 재빌드가 조용히 멈출 수 있으니 Actions 탭에서 다시 켠다
- **build job** (Node 24): checkout → `pnpm/action-setup@v6` (버전은 `packageManager` 의 `pnpm@9.15.0`) → `setup-node@v7` (`cache: pnpm`) → `pnpm install --frozen-lockfile` → `pnpm lint && pnpm typecheck && pnpm check:i18n` → `pnpm build` (`NEXT_PUBLIC_SITE_URL=https://jaeyeong.me`) → `pnpm check:bundle` → `pnpm test:smoke` → Playwright chromium 설치 → `pnpm test:e2e:smoke` → `upload-pages-artifact@v5` (`./out`)
- **PR 실행**: 위 품질 게이트까지만 돈다. artifact 업로드 step과 deploy job은 `if: github.event_name != 'pull_request'` 라 PR에서는 배포하지 않는다. 시각 회귀(`test:e2e:visual`)는 CI에서 돌지 않는다 (macOS 로컬 전용)
- **deploy job**: `needs: build`, `environment: github-pages`, `actions/deploy-pages@v5`
- **권한**: 워크플로우 기본 `contents: read` (build job이 상속). deploy job만 job 단위로 `pages: write` · `id-token: write` 를 선언한다 (job 단위 선언은 기본값을 대체)
- **동시성**: 그룹 `${{ github.workflow }}-${{ github.ref }}`, `cancel-in-progress` 는 PR에서만 true
  - PR은 `refs/pull/N/merge` 별 그룹이라 새 push가 이전 PR 실행을 취소한다
  - main의 push · schedule · dispatch는 한 그룹을 공유한다. 실행 중인 배포는 취소하지 않고 직렬로 돈다 (대기 중인 실행은 GitHub 기본 동작대로 더 새 실행으로 교체된다)
- **제거한 것**: `actions/configure-pages` (출력값을 쓰는 곳이 없음), `touch out/.nojekyll` step (아래 3번)
- **Dependabot**: npm 월 1회 (minor + patch는 `minor-and-patch` 그룹 PR 하나, major는 개별 PR, `@types/node` major는 무시하고 `node-version`과 함께 올린다) · github-actions 월 1회. 이 PR들도 품질 게이트만 돌고 배포하지 않는다
- **주의**: `pnpm/action-setup@v6` 은 내장 pnpm으로 시작해 `packageManager` 버전으로 self-update 한다. 문제가 생기면 `@v5` 로 되돌린다

## 초기 계획: 당시 워크플로우 문제점

- `.github/workflows/nextjs.yml` 은 npm/yarn 만 감지 → **pnpm 미지원**
- `next.config` 자동 주입(basePath)이 필요 없음 (user site)
- `actions/configure-pages@v5` 의 `static_site_generator: next` 는 편리하지만 자동 주입되는 basePath가 user site에선 불필요

## 초기 계획: 수정 방향

pnpm 지원을 위해 전용 워크플로우로 재작성.

```yaml
name: Deploy Next.js site to Pages

on:
  push:
    branches: ["main"]
  workflow_dispatch:

permissions:
  contents: read
  pages: write
  id-token: write

concurrency:
  group: "pages"
  cancel-in-progress: false

jobs:
  build:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4

      - uses: pnpm/action-setup@v4
        with:
          version: 9

      - uses: actions/setup-node@v4
        with:
          node-version: "20"
          cache: "pnpm"

      - uses: actions/configure-pages@v5

      - name: Install
        run: pnpm install --frozen-lockfile

      - name: Build
        env:
          NEXT_PUBLIC_SITE_URL: https://jaeyeong94.github.io
        run: pnpm build

      - name: Ensure .nojekyll
        run: touch out/.nojekyll

      - uses: actions/upload-pages-artifact@v3
        with:
          path: ./out

  deploy:
    needs: build
    runs-on: ubuntu-latest
    environment:
      name: github-pages
      url: ${{ steps.deployment.outputs.page_url }}
    steps:
      - id: deployment
        uses: actions/deploy-pages@v4
```

## 체크 포인트

### 1) basePath

`jaeyeong94.github.io` 는 **user/organization site** 이고, 지금은 커스텀 도메인 루트(`jaeyeong.me`)에 배포하므로 basePath 불필요.  
만약 project site(`jaeyeong94.github.io/some-repo`)였다면 `basePath: '/some-repo'`, `assetPrefix` 도 필요.

### 2) `trailingSlash: true`

GitHub Pages는 디렉토리 → `index.html` 매핑이므로 `trailingSlash: true` 권장.

### 3) `.nojekyll`

GitHub Pages는 기본적으로 Jekyll 처리. Next.js `_next/` 같은 언더스코어 디렉토리를 서빙하려면 `.nojekyll` 이 필수. `public/.nojekyll` 로 커밋하거나 워크플로우에서 `touch`.

> 갱신: 이 저장소는 Pages Source가 GitHub Actions(`build_type: workflow`)라 Jekyll이 돌지 않는다. `.nojekyll` 은 브랜치 배포에서만 의미가 있고, `upload-pages-artifact@v4+` 는 dotfile을 artifact에서 기본 제외한다. 그래서 워크플로우의 `touch out/.nojekyll` 단계는 제거했다.

### 4) 커스텀 도메인 (적용됨)

`public/CNAME` = `jaeyeong.me`. `jaeyeong94.github.io` 는 이 도메인으로 301 리디렉트된다. 빌드의 `NEXT_PUBLIC_SITE_URL` 도 같은 값 (canonical · sitemap · OG 절대 URL).

### 5) PR 프리뷰

Pages 는 브랜치별 프리뷰 미지원. 현재 PR은 품질 게이트만 돌고 프리뷰는 없다. 필요하면 Cloudflare Pages / Vercel 프리뷰를 별도로 연결한다.

## Actions 활성화 조건

GitHub 저장소 설정:
- `Settings → Pages → Build and deployment → Source: **GitHub Actions**`
- 최초 1회 수동 설정 필요

## 체크리스트

- [ ] 워크플로우 pnpm 지원으로 교체
- [ ] ~~`public/.nojekyll` 커밋~~ (불필요, 3번 참조. 2026-11 삭제)
- [ ] `trailingSlash: true` 설정
- [ ] `output: 'export'` 검증
- [ ] Pages Source를 GitHub Actions 로 전환 (수동)
- [ ] 배포 후 https://jaeyeong.me 접속 확인 (`jaeyeong94.github.io` → 301)
