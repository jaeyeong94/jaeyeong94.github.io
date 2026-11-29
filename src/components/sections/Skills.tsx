import type { Dictionary } from '@/content/i18n';

interface Props {
  dict: Dictionary;
}

export function Skills({ dict }: Props) {
  const { signatures, others, othersLabels } = dict.skills;

  return (
    <section id="stack" aria-labelledby="stack-heading" className="scroll-mt-24">
      <h2 id="stack-heading" className="section-title">
        {dict.skills.sectionTitle}
      </h2>
      <ul className="mt-4 border-t border-border print:mt-2">
        {signatures.map((s) => (
          <li
            key={s.key}
            className="grid gap-0.5 border-b border-border py-3.5 md:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] md:gap-6 print:py-1.5"
          >
            <h3 className="font-semibold">{s.title}</h3>
            <p className="text-sm text-fg-muted md:pt-0.5">{s.note}</p>
          </li>
        ))}
      </ul>
      <dl className="resume-print-hidden mt-5 grid gap-1.5 text-sm text-fg-muted">
        {(['backend', 'frontend', 'data', 'infra'] as const).map((key) => (
          <div key={key}>
            <dt className="mr-2 inline font-medium text-fg">{othersLabels[key]}</dt>
            <dd className="inline">{others[key]}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
