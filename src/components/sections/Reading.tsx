import type { Dictionary } from '@/content/i18n';
import { resume } from '@/content/resume';

interface Props {
  dict: Dictionary;
  number: string;
}

export function Reading({ dict, number }: Props) {
  return (
    <section
      id="reading"
      aria-labelledby="reading-heading"
      className="resume-print-hidden section-frame section-pad relative scroll-mt-24"
    >
      <div className="flex items-center gap-4">
        <span className="font-mono text-sm text-fg-subtle">{number}</span>
        <span className="h-px flex-1 bg-border" />
        <span className="text-[0.65rem] font-medium uppercase tracking-[0.35em] text-fg-subtle">
          {dict.reading.eyebrow}
        </span>
      </div>

      <h2 id="reading-heading" className="sr-only">
        {dict.reading.sectionTitle}
      </h2>

      <div className="mt-10 grid grid-cols-1 gap-12 md:grid-cols-2">
        <div>
          <p className="text-[0.65rem] font-medium uppercase tracking-[0.35em] text-fg-subtle">
            {dict.reading.booksTitle}
          </p>
          <ul className="mt-4 space-y-3">
            {resume.books.map((b) => (
              <li key={b.title} className="border-l border-border pl-4">
                <p className="text-base font-semibold text-fg">{b.title}</p>
                <p className="mt-0.5 text-xs text-fg-subtle">— {b.author}</p>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <p className="text-[0.65rem] font-medium uppercase tracking-[0.35em] text-fg-subtle">
            {dict.reading.toolsTitle}
          </p>
          <p className="mt-4 font-mono text-sm leading-loose text-fg-muted">
            {resume.tools.map((t, i) => (
              <span key={t}>
                {t}
                {i < resume.tools.length - 1 && (
                  <>
                    <span className="ml-2 text-fg-subtle">·</span>{' '}
                  </>
                )}
              </span>
            ))}
          </p>
        </div>
      </div>
    </section>
  );
}
