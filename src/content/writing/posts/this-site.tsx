import type { Locale } from '@/lib/i18n';
import { PostLayout } from '@/components/writing/PostLayout';
import { getDictionary } from '@/content/i18n';

export const meta = {
  slug: 'this-site',
  date: '2026-04-15',
};

export default function ThisSitePost({ locale }: { locale: Locale }) {
  const dict = getDictionary(locale);

  return (
    <PostLayout
      locale={locale}
      dict={dict}
      title={dict.writing.items['this-site'].title}
      summary={dict.writing.items['this-site'].summary}
      date={meta.date}
    >
      <p>
        며칠 만에 Next.js로 이력서 사이트를 처음부터 다시 만들었습니다. GitHub Pages에 올리는 정적
        export로, 4개 언어(ko / en / zh / ja) 로 동일한 콘텐츠를 노출하는 것이 목표였습니다. 완성된 사이트가 아니라 <em>만드는 과정</em>에서 내린 설계
        결정을 정리합니다.
      </p>

      <h2 className="mt-10 text-xl font-semibold text-fg md:text-2xl">1. SSR이 아니라 SSG로</h2>
      <p>
        GitHub Pages는 정적 파일만 호스팅하므로 선택지는 하나뿐입니다. <code>output: &apos;export&apos;</code> 로
        빌드 시점에 모든 라우트를 HTML로 pre-render 합니다. 라우트마다 완성된 HTML이 나오므로 SEO, 초기
        로드 속도, 크롤러 호환성 모두 유리합니다. 동적 기능은 <em>클라이언트 하이드레이션</em> 이후
        React가 가져가고, 첫 로드는 오롯이 HTML/CSS로 해결합니다.
      </p>

      <h2 className="mt-10 text-xl font-semibold text-fg md:text-2xl">
        2. i18n — 경량 자체 구현
      </h2>
      <p>
        <code>next-intl</code> 같은 프레임워크를 도입하지 않았습니다. 이력서 사이트는 번역 키 수가 수백
        단위고, 번들 오버헤드를 줄이는 게 우선이었기 때문입니다. 대신 4개의 TypeScript 딕셔너리 파일을
        두고 <code>ko.ts</code> 를 <strong>SoT(Source of Truth)</strong>로 선언합니다. 나머지 3개
        locale은 <code>Dictionary = typeof ko</code> 타입을 타입 주석으로 강제합니다.
      </p>
      <p>
        이렇게 하면 키 하나를 바꾸거나 추가했을 때 다른 세 파일도 반드시 따라와야 빌드가 통과합니다.
        번역 누락을 컴파일 타임에 막아주는 장치인 셈입니다.
      </p>

      <h2 className="mt-10 text-xl font-semibold text-fg md:text-2xl">3. shadcn이 아니라 Radix</h2>
      <p>
        Command Palette(⌘K) 가 필요했습니다. 처음엔 shadcn init로 통합하려 했지만,
        <code> base-nova</code> 프리셋이 Tailwind v4를 전제로 하고 우리 OKLCH 팔레트와 충돌하면서
        포기했습니다. 대신 <code>@radix-ui/react-dialog</code>,
        <code> cmdk</code> 만 직접 설치하고, 스타일링은 전부 기존 토큰(<code>accent-1</code>,{' '}
        <code>border</code>)으로 했습니다.
      </p>
      <p>
        라이브러리의 <em>테마 시스템</em>을 가져오는 것과 <em>프리미티브</em>만 가져오는 것은
        전혀 다른 비용입니다. 이미 디자인 언어가 서 있다면 후자가 압도적으로 유리합니다.
      </p>

      <h2 className="mt-10 text-xl font-semibold text-fg md:text-2xl">마치며</h2>
      <p>
        &ldquo;이력서 사이트&rdquo; 가 반드시 화려해야 할 이유는 없습니다. 오히려 필요한 정보 단위가
        정확히 어디 있고, 어떤 신호를 읽을 수 있는지가 훨씬 중요합니다. 이번 사이트는 그
        기준을 스스로에게 걸고 반복적으로 정제한 결과입니다. 코드는{' '}
        <a
          href="https://github.com/jaeyeong94/jaeyeong94.github.io"
          target="_blank"
          rel="noopener noreferrer"
          className="text-accent-1 underline-offset-4 hover:underline"
        >
          GitHub
        </a>{' '}
        에 공개되어 있습니다.
      </p>
    </PostLayout>
  );
}
