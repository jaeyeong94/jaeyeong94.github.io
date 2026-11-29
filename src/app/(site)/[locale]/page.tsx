import dynamic from 'next/dynamic';
import { notFound } from 'next/navigation';
import { isLocale } from '@/lib/i18n';
import { absoluteUrl, writingLocale } from '@/lib/seo';
import { getDictionary } from '@/content/i18n';
import { projectCaseStudies } from '@/content/projects';
import { listedWritingIds } from '@/content/writing';
import { Hero } from '@/components/sections/Hero';
import { About } from '@/components/sections/About';
import { Manifesto } from '@/components/sections/Manifesto';
import { Projects } from '@/components/sections/Projects';
import { Skills } from '@/components/sections/Skills';
import { Writing } from '@/components/sections/Writing';
import { Reading } from '@/components/sections/Reading';
import { Interests } from '@/components/sections/Interests';
import { Contact } from '@/components/sections/Contact';
import { JsonLdCollectionPage, JsonLdItemList } from '@/components/ui/JsonLd';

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
  // Sections after Writing close the numbering gap while it is hidden.
  const after = (n: number) => String(hasWriting ? n : n - 1).padStart(2, '0');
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
      <main id="main-content">
        <Hero locale={locale} dict={dict} />
        <About locale={locale} dict={dict} />
        <Experience locale={locale} dict={dict} />
        <Projects dict={dict} locale={locale} />
        <Skills dict={dict} />
        {hasWriting && <Writing dict={dict} locale={locale} />}
        <Manifesto dict={dict} number={after(6)} />
        <Reading dict={dict} number={after(7)} />
        <Interests dict={dict} number={after(8)} />
        <Contact dict={dict} number={after(9)} />
      </main>
    </>
  );
}
