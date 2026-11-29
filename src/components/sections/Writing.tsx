import Link from 'next/link';
import type { Dictionary } from '@/content/i18n';
import type { Locale } from '@/lib/i18n';
import { listedWritingIds } from '@/content/writing';

interface Props {
  dict: Dictionary;
  locale: Locale;
}

export function Writing({ dict, locale }: Props) {
  const posts = listedWritingIds.map((id) => ({ id, ...dict.writing.items[id] }));
  return (
    <section id="writing" aria-labelledby="writing-heading" className="resume-print-hidden scroll-mt-24">
      <h2 id="writing-heading" className="section-title">
        {dict.writing.sectionTitle}
      </h2>
      <ol className="mt-4 grid">
        {posts.map((p) => (
          <li
            key={p.id}
            className="relative -mx-4 grid gap-2 rounded-xl px-4 py-5 hover:bg-surface md:-mx-6 md:grid-cols-[8.5rem_minmax(0,1fr)] md:gap-6 md:p-6"
          >
            <time dateTime={p.date} className="font-mono text-[0.8125rem] text-fg-subtle">
              {p.date}
            </time>
            <div>
              <h3 className="text-lg font-semibold leading-[1.45]">
                <Link href={`/${locale}/writing/${p.id}/`} className="after:absolute after:inset-0 after:rounded-xl">
                  {p.title}
                </Link>
              </h3>
              <p className="mt-1.5 text-fg-muted">{p.summary}</p>
            </div>
          </li>
        ))}
      </ol>
    </section>
  );
}
