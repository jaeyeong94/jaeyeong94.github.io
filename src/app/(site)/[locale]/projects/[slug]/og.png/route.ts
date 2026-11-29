import { getDictionary } from '@/content/i18n';
import { projectCaseStudies, isProjectCaseStudySlug } from '@/content/projects';
import { resume } from '@/content/resume';
import { locales, isLocale } from '@/lib/i18n';
import { createOgImage } from '@/lib/og-image';

export const dynamic = 'force-static';

export function generateStaticParams() {
  return locales.flatMap((locale) =>
    Object.keys(projectCaseStudies).map((slug) => ({ locale, slug })),
  );
}

export async function GET(
  _request: Request,
  { params }: { params: Promise<{ locale: string; slug: string }> },
) {
  const { locale, slug } = await params;
  if (!isLocale(locale) || !isProjectCaseStudySlug(slug)) {
    return new Response(null, { status: 404 });
  }

  const dict = getDictionary(locale);
  const item = dict.projects.items[slug];
  const content = projectCaseStudies[slug].content[locale];
  const project = resume.projects.find((projectItem) => projectItem.id === slug);

  return createOgImage({
    eyebrow: content.eyebrow,
    title: item.title,
    summary: content.summary,
    meta: project ? `Case Study · ${project.stack.slice(0, 3).join(' · ')}` : 'Case Study',
    siteName: dict.meta.siteName,
  });
}
