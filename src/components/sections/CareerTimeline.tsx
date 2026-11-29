import type { Experience } from '@/content/resume';
import type { Dictionary } from '@/content/i18n';
import { cn } from '@/lib/utils';

interface Props {
  dict: Dictionary;
  experiences: Experience[];
}

export function CareerTimeline({ dict, experiences }: Props) {
  return (
    <div className="md:max-w-2xl">
      <div className="mb-3 flex flex-wrap items-center justify-between gap-3">
        <p className="text-sm text-fg-muted">⌯ {dict.experience.timelineLabel}</p>
        <div className="flex flex-wrap items-center gap-4 text-xs text-fg-subtle">
          <LegendDot variant="fulltime" label={dict.employment.fulltime} />
          <LegendDot variant="freelance" label={dict.employment.freelance} />
          <LegendDot variant="current" label={dict.common.present} />
        </div>
      </div>

      <ol className="space-y-2">
        {experiences.map((exp) => {
          const isRemote = exp.type === 'freelance';
          const isPresent = exp.end === 'present';
          const fullName = dict.experience.items[exp.id].company;
          return (
            <li
              key={exp.id}
              className={cn(
                'flex items-center gap-3 rounded-lg border px-3 py-2',
                isPresent
                  ? 'border-fg bg-fg text-bg'
                  : isRemote
                    ? 'border-dashed border-accent-2/50 bg-accent-2/10'
                    : 'border-border bg-accent-1/10',
              )}
            >
              <span
                aria-hidden
                className={cn(
                  'font-mono text-xs',
                  isPresent
                    ? 'text-bg/80'
                    : isRemote
                      ? 'text-accent-2'
                      : 'text-accent-1',
                )}
              >
                {isRemote ? '◇' : '◆'}
              </span>
              <span
                className={cn(
                  'flex-1 truncate text-sm font-medium',
                  isPresent ? 'text-bg' : 'text-fg',
                )}
              >
                {fullName}
              </span>
              <span
                className={cn(
                  'whitespace-nowrap font-mono text-[0.65rem] tabular-nums',
                  isPresent ? 'text-bg/80' : 'text-fg-subtle',
                )}
              >
                {exp.start.replace('-', '.')} –{' '}
                {isPresent ? dict.common.present : exp.end.replace('-', '.')}
              </span>
            </li>
          );
        })}
      </ol>
    </div>
  );
}

function LegendDot({
  variant,
  label,
}: {
  variant: 'fulltime' | 'freelance' | 'current';
  label: string;
}) {
  return (
    <span className="inline-flex items-center gap-1.5">
      <span
        aria-hidden
        className={cn(
          'inline-flex size-3 items-center justify-center rounded-sm text-[8px]',
          variant === 'freelance' &&
            'border border-dashed border-accent-2/60 bg-accent-2/30 text-accent-2',
          variant === 'fulltime' && 'bg-accent-1/40 text-accent-1',
          variant === 'current' &&
            'bg-fg text-bg shadow-[0_0_0_1px_oklch(var(--accent-1))]',
        )}
      >
        {variant === 'freelance' ? '◇' : variant === 'current' ? '→' : '◆'}
      </span>
      <span>{label}</span>
    </span>
  );
}
