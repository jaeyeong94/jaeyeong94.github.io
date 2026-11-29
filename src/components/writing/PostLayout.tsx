import Link from 'next/link';
import { ArrowLeft, CalendarDays } from 'lucide-react';
import type { Locale } from '@/lib/i18n';
import type { Dictionary } from '@/content/i18n';
import { writingLocale } from '@/lib/seo';

interface Props {
  locale: Locale;
  dict: Dictionary;
  title: string;
  summary: string;
  date: string;
  children: React.ReactNode;
}

export function PostLayout({ locale, dict, title, summary, date, children }: Props) {
  return (
    <article className="section-frame relative scroll-mt-24 py-24 md:py-28">
      <div className="mx-auto max-w-6xl">
        <div className="grid gap-8 border-b border-border pb-10 lg:grid-cols-[minmax(0,1fr)_18rem] lg:items-start">
          <div className="max-w-4xl">
            <Link
              href={`/${locale}/#writing`}
              className="inline-flex min-h-11 items-center gap-1.5 text-sm text-fg-muted hover:text-fg"
            >
              <ArrowLeft className="size-3.5" aria-hidden />
              {dict.writing.backToList}
            </Link>
            <header className="mt-8">
              <p className="text-sm text-fg-subtle">
                {dict.writing.eyebrow}
              </p>
              <h1 className="mt-3 text-[1.875rem] font-semibold leading-[1.3] text-fg md:text-4xl md:leading-[1.3]">
                {title}
              </h1>
              <p className="mt-5 max-w-3xl text-base leading-relaxed text-fg-muted md:text-lg/7">
                {summary}
              </p>
              {locale !== writingLocale ? (
                <p className="mt-4 text-sm text-fg-subtle">{dict.writing.writtenInKorean}</p>
              ) : null}
            </header>
          </div>
          <aside className="rounded-[1.75rem] border border-border bg-surface p-5">
            <div className="flex items-start gap-3 rounded-2xl border border-border bg-bg-subtle/40 px-4 py-3">
              <CalendarDays className="mt-0.5 size-4 shrink-0 text-fg-subtle" aria-hidden />
              <time dateTime={date} className="text-sm font-medium text-fg">
                {date}
              </time>
            </div>
          </aside>
        </div>
        <div
          lang={writingLocale}
          className="mt-12 max-w-readable space-y-6 text-base leading-[1.75] text-fg md:text-[1.05rem]"
        >
          {children}
        </div>
      </div>
    </article>
  );
}
