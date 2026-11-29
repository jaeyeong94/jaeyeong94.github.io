import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import { locales, isLocale } from '@/lib/i18n';
import { resume } from '@/content/resume';
import { getDictionary } from '@/content/i18n';
import { JsonLdBlogPosting, JsonLdBreadcrumbList } from '@/components/ui/JsonLd';
import { Nav } from '@/components/layout/Nav';
import { Footer } from '@/components/layout/Footer';
import { isWritingSlug, listedWritingIds, writingPosts } from '@/content/writing';
import {
  absoluteUrl,
  getOgImage,
  openGraphLocaleMap,
  personName,
  publisherName,
  siteUrl,
  writingLocale,
} from '@/lib/seo';

export function generateStaticParams() {
  const params: Array<{ locale: string; slug: string }> = [];
  for (const locale of locales) {
    for (const slug of listedWritingIds) {
      params.push({ locale, slug });
    }
  }
  return params;
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}): Promise<Metadata> {
  const { locale, slug } = await params;
  if (!isLocale(locale) || !isWritingSlug(slug)) return {};

  const dict = getDictionary(locale);
  const item = dict.writing.items[slug];
  const post = writingPosts[slug];
  // Every locale variant shares the Korean body, so it canonicalizes to the Korean URL.
  const url = absoluteUrl(`/${writingLocale}/writing/${slug}/`);
  const ogImage = getOgImage(item.title, `/${locale}/writing/${slug}/og.png`);
  return {
    metadataBase: new URL(siteUrl),
    title: item.title,
    description: item.summary,
    keywords: [item.title, ...resume.keywords],
    authors: [{ name: personName }],
    creator: personName,
    publisher: publisherName,
    alternates: { canonical: url },
    openGraph: {
      title: item.title,
      description: item.summary,
      url,
      siteName: dict.meta.siteName,
      locale: openGraphLocaleMap[locale],
      type: 'article',
      publishedTime: post.meta.date,
      authors: [personName],
      images: ogImage,
    },
    twitter: {
      card: 'summary_large_image',
      title: item.title,
      description: item.summary,
      images: ogImage,
    },
  };
}

export default async function WritingPostPage({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}) {
  const { locale, slug } = await params;
  if (!isLocale(locale)) notFound();
  if (!isWritingSlug(slug)) notFound();
  const { Component } = writingPosts[slug];
  const dict = getDictionary(locale);
  const item = dict.writing.items[slug];
  return (
    <>
      {/* Only the canonical Korean page describes the article; other locales canonicalize to it. */}
      {locale === writingLocale && (
        <JsonLdBlogPosting
          locale={locale}
          slug={slug}
          title={item.title}
          description={item.summary}
          datePublished={writingPosts[slug].meta.date}
          siteName={dict.meta.siteName}
          keywords={[item.title, ...resume.keywords]}
        />
      )}
      <JsonLdBreadcrumbList
        items={[
          { name: dict.meta.brandName, url: absoluteUrl(`/${locale}/`) },
          { name: item.title, url: absoluteUrl(`/${locale}/writing/${slug}/`) },
        ]}
      />
      <Nav locale={locale} dict={dict} showWriting={listedWritingIds.length > 0} />
      <main id="main-content">
        <Component locale={locale} />
      </main>
      <Footer dict={dict} className="section-frame" />
    </>
  );
}
