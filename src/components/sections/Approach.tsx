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
      <p className="mt-3 leading-[1.7] text-pretty md:text-lg md:leading-[1.7]">{thesis}</p>
      <ul className="mt-6 grid gap-5">
        {principles.map((item) => (
          <li key={item.key}>
            <h3 className="font-medium">{item.title}</h3>
            <p className="text-pretty text-fg-muted">{item.note}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}
