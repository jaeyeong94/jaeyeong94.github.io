import Link from 'next/link';
import { ArrowLeft, ArrowUpRight, CalendarDays } from 'lucide-react';
import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import { JsonLdArticle, JsonLdBreadcrumbList } from '@/components/ui/JsonLd';
import { Nav } from '@/components/layout/Nav';
import { Footer } from '@/components/layout/Footer';
import { getDictionary } from '@/content/i18n';
import { projectCaseStudies, isProjectCaseStudySlug } from '@/content/projects';
import { resume } from '@/content/resume';
import { listedWritingIds } from '@/content/writing';
import { locales, isLocale } from '@/lib/i18n';
import {
  absoluteUrl,
  getOgImage,
  openGraphLocaleMap,
  personName,
  publisherName,
  siteUrl,
} from '@/lib/seo';

export function generateStaticParams() {
  return locales.flatMap((locale) =>
    Object.keys(projectCaseStudies).map((slug) => ({ locale, slug })),
  );
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}): Promise<Metadata> {
  const { locale, slug } = await params;
  if (!isLocale(locale) || !isProjectCaseStudySlug(slug)) return {};

  const dict = getDictionary(locale);
  const content = projectCaseStudies[slug].content[locale];
  const item = dict.projects.items[slug];
  const url = absoluteUrl(`/${locale}/projects/${slug}/`);
  const languageAlternates = Object.fromEntries(
    locales.map((lang) => [lang, absoluteUrl(`/${lang}/projects/${slug}/`)]),
  );
  const project = resume.projects.find((projectItem) => projectItem.id === slug);
  if (!project) return {};
  const ogImage = getOgImage(item.title, `/${locale}/projects/${slug}/og.png`);

  return {
    metadataBase: new URL(siteUrl),
    title: `${item.title} — ${dict.projects.viewCaseStudy}`,
    description: content.summary,
    keywords: [item.title, dict.projects.viewCaseStudy, ...project.stack, ...resume.keywords],
    authors: [{ name: personName }],
    creator: personName,
    publisher: publisherName,
    alternates: {
      canonical: url,
      languages: {
        ...languageAlternates,
        'x-default': absoluteUrl(`/ko/projects/${slug}/`),
      },
    },
    openGraph: {
      title: item.title,
      description: content.summary,
      url,
      siteName: dict.meta.siteName,
      locale: openGraphLocaleMap[locale],
      alternateLocale: locales
        .filter((lang) => lang !== locale)
        .map((lang) => openGraphLocaleMap[lang]),
      type: 'article',
      publishedTime: projectCaseStudies[slug].updatedAt,
      modifiedTime: projectCaseStudies[slug].updatedAt,
      authors: [personName],
      images: ogImage,
    },
    twitter: {
      card: 'summary_large_image',
      title: item.title,
      description: content.summary,
      images: ogImage,
    },
  };
}

export default async function ProjectCaseStudyPage({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}) {
  const { locale, slug } = await params;
  if (!isLocale(locale) || !isProjectCaseStudySlug(slug)) notFound();

  const dict = getDictionary(locale);
  const project = resume.projects.find((item) => item.id === slug);
  if (!project) notFound();

  const content = projectCaseStudies[slug].content[locale];
  const item = dict.projects.items[slug];

  return (
    <>
      <JsonLdArticle
        locale={locale}
        path={`/${locale}/projects/${slug}/`}
        title={item.title}
        description={content.summary}
        datePublished={projectCaseStudies[slug].updatedAt}
        dateModified={projectCaseStudies[slug].updatedAt}
        siteName={dict.meta.siteName}
        keywords={[item.title, ...project.stack, ...resume.keywords]}
        articleSection={content.eyebrow}
      />
      <JsonLdBreadcrumbList
        items={[
          { name: dict.meta.brandName, url: absoluteUrl(`/${locale}/`) },
          { name: item.title, url: absoluteUrl(`/${locale}/projects/${slug}/`) },
        ]}
      />
      <Nav locale={locale} dict={dict} showWriting={listedWritingIds.length > 0} />
      <main id="main-content" className="section-frame py-16 md:py-20">
        <div className="mx-auto max-w-6xl">
          <Link
            href={`/${locale}/#work`}
            className="inline-flex min-h-11 items-center gap-1.5 text-sm text-fg-muted hover:text-fg"
          >
            <ArrowLeft className="size-4" aria-hidden />
            {dict.projects.backToProjects}
          </Link>

          <header className="mt-8 grid gap-8 border-b border-border pb-10 lg:grid-cols-[minmax(0,1fr)_minmax(19rem,24rem)] lg:items-start">
            <div className="max-w-4xl">
              <p className="text-sm text-fg-subtle">{content.eyebrow}</p>
              <h1 className="mt-3 font-serif text-[1.875rem] font-medium leading-[1.32] tracking-[-0.01em] md:text-4xl md:leading-[1.32]">
                {item.title}
              </h1>
              <p className="mt-5 max-w-3xl leading-[1.7] text-fg-muted md:text-lg md:leading-[1.7]">
                {content.summary}
              </p>
              <ul className="mt-6 flex flex-wrap gap-1.5">
                {project.stack.map((stack) => (
                  <li key={stack} className="tag">
                    {stack}
                  </li>
                ))}
              </ul>
            </div>

            <aside className="rounded-2xl border border-border bg-surface p-5">
              <div className="flex flex-wrap items-center gap-2">
                <span className="inline-flex items-center gap-2 font-mono text-[0.8125rem] tabular-nums text-fg-subtle">
                  <CalendarDays className="size-3.5" aria-hidden />
                  <time dateTime={projectCaseStudies[slug].updatedAt}>
                    {projectCaseStudies[slug].updatedAt}
                  </time>
                </span>
                {project.url ? (
                  <a
                    href={project.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="ml-auto inline-flex h-11 items-center gap-1.5 rounded-control border border-border-strong px-4 text-sm font-medium hover:border-fg"
                  >
                    {dict.projects.viewSite}
                    <ArrowUpRight className="size-3.5" aria-hidden />
                  </a>
                ) : null}
              </div>
              <dl className="mt-5 grid gap-3 sm:grid-cols-2 sm:[&>:last-child:nth-child(odd)]:col-span-2">
                {content.highlights.map((highlight) => (
                  <div
                    key={highlight.label}
                    className="rounded-xl bg-bg-subtle p-4"
                  >
                    <dt className="text-sm text-fg-subtle">
                      {highlight.label}
                    </dt>
                    <dd className="mt-2 text-base font-semibold leading-snug text-fg">
                      {highlight.value}
                    </dd>
                    {highlight.note ? (
                      <p className="mt-2 text-sm leading-relaxed text-fg-muted">{highlight.note}</p>
                    ) : null}
                  </div>
                ))}
              </dl>
            </aside>
          </header>

          <div className="mt-14 max-w-readable space-y-10">
            {content.sections.map((section) => (
              <section key={section.title} className="border-t border-border pt-8 first:border-t-0 first:pt-0">
                <h2 className="section-title">
                  {section.title}
                </h2>
                <div className="mt-4 space-y-4 leading-[1.8] text-fg-muted">
                  {section.paragraphs.map((paragraph) => (
                    <p key={paragraph}>{paragraph}</p>
                  ))}
                </div>
              </section>
            ))}
          </div>
        </div>
      </main>
      <Footer dict={dict} className="section-frame" />
    </>
  );
}
