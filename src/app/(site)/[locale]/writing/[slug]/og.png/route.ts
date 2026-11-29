import { getDictionary } from '@/content/i18n';
import { resume } from '@/content/resume';
import { isWritingSlug, writingPosts } from '@/content/writing';
import { locales, isLocale } from '@/lib/i18n';
import { createOgImage } from '@/lib/og-image';

export const dynamic = 'force-static';

export function generateStaticParams() {
  return locales.flatMap((locale) => resume.writingIds.map((slug) => ({ locale, slug })));
}

export async function GET(
  _request: Request,
  { params }: { params: Promise<{ locale: string; slug: string }> },
) {
  const { locale, slug } = await params;
  if (!isLocale(locale) || !isWritingSlug(slug)) {
    return new Response(null, { status: 404 });
  }

  const dict = getDictionary(locale);
  const item = dict.writing.items[slug];
  const post = writingPosts[slug];

  return createOgImage({
    eyebrow: dict.writing.eyebrow,
    title: item.title,
    summary: item.summary,
    meta: `Writing · ${post.meta.date}`,
    siteName: dict.meta.siteName,
  });
}
