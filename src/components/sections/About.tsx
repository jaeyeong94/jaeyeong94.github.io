import type { Dictionary } from '@/content/i18n';
import type { Locale } from '@/lib/i18n';

interface Props {
  locale: Locale;
  dict: Dictionary;
}

export function About({ dict }: Props) {
  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="section-frame section-pad relative scroll-mt-24"
    >
      <div className="flex items-center gap-4">
        <span className="font-mono text-sm text-fg-subtle">01</span>
        <span className="h-px flex-1 bg-border" />
        <span className="text-[0.65rem] font-medium uppercase tracking-[0.35em] text-fg-subtle">
          {dict.about.eyebrow}
        </span>
      </div>

      <h2 id="about-heading" className="sr-only">
        {dict.about.sectionTitle}
      </h2>

      <p className="mt-10 max-w-3xl text-lg leading-relaxed text-fg md:text-xl/7 lg:mt-14 lg:text-2xl/8">
        {dict.about.impact}
      </p>

      {/* Philosophy */}
      <div className="resume-print-hidden mt-16 grid grid-cols-1 gap-8 border-t border-border pt-10 md:grid-cols-12 md:gap-12">
        <p className="text-[0.65rem] font-medium uppercase tracking-[0.35em] text-fg-subtle md:col-span-3">
          ≀ {dict.about.philosophyTitle}
        </p>
        <div className="max-w-readable space-y-5 md:col-span-9">
          {[dict.about.philosophy1, dict.about.philosophy2, dict.about.philosophy3].map((item) => (
            <p key={item} className="text-base leading-relaxed text-fg-muted md:text-lg/7">
              {item}
            </p>
          ))}
        </div>
      </div>
    </section>
  );
}
