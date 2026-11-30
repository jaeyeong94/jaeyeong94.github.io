import dynamic from 'next/dynamic';
import { notFound } from 'next/navigation';
import { isLocale } from '@/lib/i18n';
import { absoluteUrl, writingLocale } from '@/lib/seo';
import { getDictionary } from '@/content/i18n';
import { projectCaseStudies } from '@/content/projects';
import { listedWritingIds } from '@/content/writing';
import { Nav } from '@/components/layout/Nav';
import { Rail } from '@/components/layout/Rail';
import { Footer } from '@/components/layout/Footer';
import { Now } from '@/components/sections/Now';
import { Projects } from '@/components/sections/Projects';
import { Skills } from '@/components/sections/Skills';
import { Writing } from '@/components/sections/Writing';
import { Approach } from '@/components/sections/Approach';
import { Contact } from '@/components/sections/Contact';
import { JsonLdCollectionPage, JsonLdItemList } from '@/components/ui/JsonLd';
import { MarkerFilter } from '@/components/ui/Pencil';

const Experience = dynamic(
  () => import('@/components/sections/Experience').then((mod) => mod.Experience),
);

export default async function LocalePage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const dict = getDictionary(locale);
  const caseStudyItems = Object.keys(projectCaseStudies).map((slug) => {
    const item = dict.projects.items[slug as keyof typeof dict.projects.items];
    return {
      name: item.title,
      description: item.desc,
      url: absoluteUrl(`/${locale}/projects/${slug}/`),
      type: 'Article' as const,
    };
  });
  const hasWriting = listedWritingIds.length > 0;
  const writingItems = listedWritingIds.map((slug) => {
    const item = dict.writing.items[slug];
    return {
      name: item.title,
      description: item.summary,
      // Writing bodies are Korean-only; reference the canonical /ko/ URL.
      url: absoluteUrl(`/${writingLocale}/writing/${slug}/`),
      type: 'BlogPosting' as const,
    };
  });

  return (
    <>
      <JsonLdCollectionPage
        locale={locale}
        name={dict.meta.title}
        description={dict.meta.description}
        lists={[
          { name: dict.projects.sectionTitle, items: caseStudyItems },
          ...(hasWriting ? [{ name: dict.writing.sectionTitle, items: writingItems }] : []),
        ]}
      />
      <JsonLdItemList name={dict.projects.sectionTitle} items={caseStudyItems} />
      {hasWriting && <JsonLdItemList name={dict.writing.sectionTitle} items={writingItems} />}
      <Nav locale={locale} dict={dict} showWriting={hasWriting} home />
      <div className="mx-auto max-w-7xl px-5 md:px-8 lg:grid lg:grid-cols-[20rem_minmax(0,1fr)] lg:gap-14 xl:grid-cols-[25rem_minmax(0,1fr)] xl:gap-20">
        <Rail locale={locale} dict={dict} showWriting={hasWriting} />
        <div className="min-w-0">
          <main
            id="main-content"
            className="flex flex-col gap-24 pb-24 pt-12 lg:pt-18 print:gap-4 print:pb-0 print:pt-4"
          >
            <MarkerFilter />
            <Now dict={dict} />
            <Projects dict={dict} locale={locale} />
            <Experience locale={locale} dict={dict} />
            <Skills dict={dict} />
            {hasWriting && <Writing dict={dict} locale={locale} />}
            <Approach dict={dict} />
            <Contact dict={dict} />
          </main>
          <Footer dict={dict} />
        </div>
      </div>
    </>
  );
}
