import type { Dictionary } from '@/content/i18n';
import { cn } from '@/lib/utils';

interface Props {
  dict: Dictionary;
}

export function Now({ dict }: Props) {
  const now = dict.now;

  return (
    <section id="now" aria-labelledby="now-heading" className="scroll-mt-24">
      <h2 id="now-heading" className="section-title">
        {now.sectionTitle}
      </h2>
      <p className="mt-3 leading-[1.7] md:text-lg md:leading-[1.7]">{now.lede}</p>

      <figure
        aria-labelledby="now-flow-title"
        className="resume-print-hidden mt-6 overflow-hidden rounded-2xl border border-border bg-surface"
      >
        <div className="flex items-center justify-between gap-4 border-b border-border px-5 py-4">
          <p id="now-flow-title" className="text-sm font-medium">
            {now.flowTitle}
          </p>
          <span className="inline-flex items-center gap-1.5 whitespace-nowrap rounded-md border border-border px-2 py-1.5 text-[0.8125rem] leading-none text-live">
            <span aria-hidden className="size-2 rounded-full bg-live-dot" />
            {dict.projects.status.live}
          </span>
        </div>
        <ol className="py-2">
          {now.steps.map((step, index) => (
            <li key={step.key}>
              {step.when ? (
                <p className="py-1.5 pl-[4.5rem] pr-5 text-[0.8125rem] text-fg-subtle">
                  <span aria-hidden>└ </span>
                  {step.when}
                </p>
              ) : null}
              <div
                className={cn(
                  'grid grid-cols-[2.5rem_minmax(0,1fr)_auto] items-center gap-3 px-5 py-2.5',
                  step.mine && 'bg-mine-tint shadow-[inset_2px_0_0_var(--mine-line)]',
                )}
              >
                <span className="font-mono text-[0.8125rem] text-fg-subtle">
                  {String(index + 1).padStart(2, '0')}
                </span>
                <span>
                  {step.label}
                  {step.note ? <span className="text-sm text-fg-subtle"> · {step.note}</span> : null}
                </span>
                <span
                  className={cn(
                    'whitespace-nowrap rounded-md border px-2 py-1.5 text-[0.8125rem] leading-none',
                    step.mine ? 'border-mine-line/50 text-mine' : 'border-transparent bg-bg-subtle text-fg-subtle',
                  )}
                >
                  {step.mine ? now.built : now.existing}
                </span>
              </div>
            </li>
          ))}
        </ol>
        <figcaption className="flex flex-wrap justify-between gap-x-4 gap-y-2 border-t border-border px-5 py-3.5 text-sm text-fg-muted">
          <span>{now.flowNote}</span>
          <span className="font-mono text-[0.8125rem] text-fg-subtle">{now.flowStack}</span>
        </figcaption>
      </figure>
    </section>
  );
}
