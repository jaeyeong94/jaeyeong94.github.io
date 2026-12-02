import type { Dictionary } from '@/content/i18n';
import { Joined } from '@/components/ui/Joined';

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
      <ul className="mt-1 print:mt-2">
        {signatures.map((s) => (
          <li
            key={s.key}
            className="grid items-baseline gap-1 py-3 md:grid-cols-[14rem_minmax(0,1fr)] md:gap-6 md:py-4 print:py-1.5"
          >
            <h3 className="font-medium">{s.title}</h3>
            <p className="text-sm text-fg-muted">{s.note}</p>
          </li>
        ))}
      </ul>
      <dl className="resume-print-hidden mt-8 grid gap-2 text-sm text-fg-muted">
        {(['backend', 'frontend', 'data', 'infra'] as const).map((key) => (
          <div key={key}>
            <dt className="mr-2 inline font-medium text-fg">{othersLabels[key]}</dt>
            <dd className="inline">
              <Joined text={others[key]} />
            </dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
