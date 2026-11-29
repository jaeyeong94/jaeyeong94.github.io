import type { Dictionary } from '@/content/i18n';

interface Props {
  dict: Dictionary;
}

export function Skills({ dict }: Props) {
  const others = dict.skills.others;
  const labels = dict.skills.othersLabels;

  return (
    <section
      id="skills"
      aria-labelledby="skills-heading"
      className="section-frame section-pad relative scroll-mt-24"
    >
      <div>
        <div className="resume-print-hidden flex items-center gap-4">
          <span className="resume-print-hidden font-mono text-sm text-fg-subtle">04</span>
          <span className="h-px flex-1 bg-border" />
          <span className="text-[0.65rem] font-medium uppercase tracking-[0.35em] text-fg-subtle">
            {dict.skills.eyebrow}
          </span>
        </div>
        <div className="resume-print-only">
          <div className="grid grid-cols-[2rem_minmax(0,1fr)_auto] items-center gap-4">
            <span className="font-mono text-sm text-fg-subtle">03</span>
            <span className="h-px bg-border" />
            <span className="justify-self-end text-[0.65rem] font-medium uppercase tracking-[0.35em] text-fg-subtle">
              {dict.skills.eyebrow}
            </span>
          </div>
        </div>
        <h2
          id="skills-heading"
          className="mt-5 text-3xl font-bold tracking-tight text-fg md:text-4xl"
        >
          {dict.skills.sectionTitle}
        </h2>
        <p className="resume-print-hidden mt-3 max-w-2xl text-sm text-fg-muted md:text-base">
          {dict.skills.description}
        </p>
      </div>

      <div className="mt-12">
        <p className="mb-5 text-[0.65rem] font-medium uppercase tracking-[0.35em] text-fg-subtle">
          ❖ {dict.skills.signaturesTitle}
        </p>
        <ol className="divide-y divide-border border-y border-border">
          {dict.skills.signatures.map((s, i) => (
            <li key={s.key}>
              <div className="resume-skill-row grid grid-cols-[2rem_1fr] items-baseline gap-x-5 gap-y-2 py-5 md:grid-cols-[2.5rem_minmax(0,18rem)_1fr] md:gap-x-8">
                <span className="font-mono text-xs text-fg-subtle">
                  {String(i + 1).padStart(2, '0')}
                </span>
                <h3 className="text-base font-semibold text-fg md:text-lg">{s.title}</h3>
                <p className="col-span-2 text-sm leading-relaxed text-fg-muted md:col-span-1">
                  {s.note}
                </p>
              </div>
            </li>
          ))}
        </ol>
      </div>

      <div className="resume-print-hidden mt-12">
        <p className="mb-5 text-[0.65rem] font-medium uppercase tracking-[0.35em] text-fg-subtle">
          + {dict.skills.othersTitle}
        </p>
        <dl className="grid gap-y-3 md:grid-cols-[8rem_1fr] md:gap-x-6">
          {(['backend', 'frontend', 'data', 'infra'] as const).map((key) => (
            <div key={key} className="contents">
              <dt className="text-xs font-semibold uppercase tracking-widest text-fg-subtle">
                {labels[key]}
              </dt>
              <dd className="mb-3 border-b border-border pb-3 font-mono text-sm text-fg-muted md:mb-0">
                {others[key]}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
