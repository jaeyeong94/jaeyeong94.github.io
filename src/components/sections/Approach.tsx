import type { Dictionary } from '@/content/i18n';

interface Props {
  dict: Dictionary;
}

export function Approach({ dict }: Props) {
  const { sectionTitle, thesis, principles } = dict.approach;

  return (
    <section id="approach" aria-labelledby="approach-heading" className="resume-print-hidden scroll-mt-24">
      <h2 id="approach-heading" className="section-title">
        {sectionTitle}
      </h2>
      <p className="mt-3 leading-[1.7] md:text-lg md:leading-[1.7]">{thesis}</p>
      <ol className="mt-4 grid gap-5">
        {principles.map((item, index) => (
          <li key={item.key} className="grid grid-cols-[1.75rem_minmax(0,1fr)] gap-3">
            <span aria-hidden className="pt-[3px] font-mono text-[0.8125rem] text-fg-subtle">
              {String(index + 1).padStart(2, '0')}
            </span>
            <div>
              <h3 className="font-semibold">{item.title}</h3>
              <p className="text-fg-muted">{item.note}</p>
            </div>
          </li>
        ))}
      </ol>
    </section>
  );
}
