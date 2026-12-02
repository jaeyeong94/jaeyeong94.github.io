'use client';

import { useId, useState } from 'react';
import type { Dictionary } from '@/content/i18n';
import type { Locale } from '@/lib/i18n';
import { resume, careerMonths, type Experience as ExpType } from '@/content/resume';
import { formatDuration, BUILD_MONTH } from '@/lib/date';
import { cn } from '@/lib/utils';
import { Joined } from '@/components/ui/Joined';

interface Props {
  locale: Locale;
  dict: Dictionary;
}

// Newest first. Sorted once; the screen rows and the print list share the order.
const experiences = [...resume.experiences].sort((a, b) =>
  a.start < b.start ? 1 : a.start > b.start ? -1 : 0,
);
const legacyCount = experiences.filter((e) => e.legacy).length;
// Freelance work is the evidence a client reads in full; employment is a compact column beside it.
const freelance = experiences.filter((e) => e.type === 'freelance');
const employed = experiences.filter((e) => e.type !== 'freelance');

export function Experience({ locale, dict }: Props) {
  const [showLegacy, setShowLegacy] = useState(false);
  const listId = useId();
  const employedShown = showLegacy ? employed : employed.filter((e) => !e.legacy);

  return (
    <section id="career" aria-labelledby="career-heading" className="@container scroll-mt-24">
      <h2 id="career-heading" className="section-title">
        {dict.experience.sectionTitle}
      </h2>

      <div data-print-experience-list className="mt-3 resume-print-only">
        <ol className="space-y-3">
          {experiences.map((exp) => (
            <PrintExperienceRow key={exp.id} exp={exp} locale={locale} dict={dict} />
          ))}
        </ol>
      </div>

      <div className="resume-print-hidden mt-6 grid gap-12 @2xl:grid-cols-[minmax(0,1fr)_14rem] @2xl:gap-10">
        <div>
          <h3 className="border-b border-border pb-2 text-sm font-medium text-fg-muted">
            {dict.employment.freelance}
          </h3>
          <ol reversed className="grid">
            {freelance.map((exp) => (
              <ExperienceRow key={exp.id} exp={exp} locale={locale} dict={dict} />
            ))}
          </ol>
        </div>

        <div>
          <h3 className="border-b border-border pb-2 text-sm font-medium text-fg-muted">
            {dict.employment.fulltime}
          </h3>
          <ol id={listId} reversed className="grid">
            {employedShown.map((exp) => (
              <CompactExperienceRow key={exp.id} exp={exp} locale={locale} dict={dict} />
            ))}
          </ol>
          {legacyCount > 0 ? (
            <button
              type="button"
              onClick={() => setShowLegacy((v) => !v)}
              aria-expanded={showLegacy}
              aria-controls={listId}
              className="mt-3 inline-flex h-11 items-center rounded-control border border-border-strong bg-surface px-4 text-sm font-medium hover:border-fg"
            >
              {showLegacy
                ? dict.common.hideOlder
                : dict.common.showOlder.replace('{count}', String(legacyCount))}
            </button>
          ) : null}
        </div>
      </div>
    </section>
  );
}

// Two stacked lines for the print column; one line (dates · duration) in the screen rows.
function Period({
  exp,
  locale,
  dict,
  inline = false,
}: {
  exp: ExpType;
  locale: Locale;
  dict: Dictionary;
  inline?: boolean;
}) {
  const endIso = exp.end === 'present' ? BUILD_MONTH : exp.end;
  const months = careerMonths([exp]);
  const dotted = (value: string) => value.replace('-', '.');

  // The duration stays its own element so the figure guard in tests/export.test.ts reads it as a
  // per-role duration, not a claim.
  const duration = (
    <span className={cn(!inline && 'block whitespace-nowrap')}>
      {formatDuration(months, locale, dict.common.years, dict.common.months)}
    </span>
  );

  return (
    <>
      <span className={cn(!inline && 'block', 'font-mono whitespace-nowrap tabular-nums')}>
        <time dateTime={exp.start}>{dotted(exp.start)}</time>
        {' – '}
        <time dateTime={endIso}>
          {exp.end === 'present' ? dict.common.present : dotted(exp.end)}
        </time>
      </span>
      {inline ? (
        <>
          {' '}
          <span className="whitespace-nowrap">· {duration}</span>
        </>
      ) : (
        duration
      )}
    </>
  );
}

function PrintExperienceRow({
  exp,
  locale,
  dict,
}: {
  exp: ExpType;
  locale: Locale;
  dict: Dictionary;
}) {
  const item = dict.experience.items[exp.id];

  return (
    <li className="grid grid-cols-[7.5rem_1fr] gap-x-4 border-t border-border pt-3 first:border-t-0 first:pt-0">
      <p className="text-[0.68rem] text-fg-subtle">
        <Period exp={exp} locale={locale} dict={dict} />
      </p>
      <div>
        <p className="text-sm font-semibold">
          {item.company}
          <span className="ml-2 text-[0.72rem] font-normal text-fg-muted">
            {exp.role} · {dict.employment[exp.type]}
          </span>
        </p>
        <p className="mt-0.5 text-[0.82rem]">{item.summary}</p>
        {exp.stack.length > 0 && (
          <p className="mt-1 text-[0.64rem] text-fg-subtle">{exp.stack.join(' · ')}</p>
        )}
      </div>
    </li>
  );
}

function ExperienceRow({ exp, locale, dict }: { exp: ExpType; locale: Locale; dict: Dictionary }) {
  const item = dict.experience.items[exp.id];

  return (
    <li>
      <article className="grid gap-2 py-5">
        <p className="text-[0.8125rem] leading-[1.7] text-fg-subtle">
          <Period exp={exp} locale={locale} dict={dict} inline />
        </p>
        <div className="min-w-0">
          <h4 className="text-lg leading-[1.45] font-semibold">
            {exp.url ? (
              <a
                href={exp.url}
                target="_blank"
                rel="noopener noreferrer"
                title={new URL(exp.url).host.replace(/^www\./, '')}
                className="relative after:absolute after:inset-x-0 after:-inset-y-3 hover:underline hover:underline-offset-4"
              >
                {item.company}
                <span aria-hidden className="ml-1 text-sm font-normal text-fg-subtle">
                  ↗
                </span>
              </a>
            ) : (
              item.company
            )}{' '}
            {/* nowrap with a real space before it: on a phone the role moves down whole instead of
                splitting "Backend / Engineer". */}
            <span className="whitespace-nowrap text-sm font-normal text-fg-subtle">{exp.role}</span>
          </h4>
          <p className="mt-1 text-pretty text-fg-muted">
            <Joined text={item.summary} />
          </p>
          {exp.stack.length > 0 && (
            <p className="mt-2 text-[0.8125rem] leading-[1.7] text-fg-subtle">
              {exp.stack.join(' · ')}
            </p>
          )}
        </div>
      </article>
    </li>
  );
}

// Employment column: company, role and period only. Summaries and stacks stay in the print résumé.
function CompactExperienceRow({
  exp,
  locale,
  dict,
}: {
  exp: ExpType;
  locale: Locale;
  dict: Dictionary;
}) {
  const item = dict.experience.items[exp.id];

  return (
    <li>
      <article className="py-4">
        <h4 className="leading-[1.45] font-medium">
          {exp.url ? (
            <a
              href={exp.url}
              target="_blank"
              rel="noopener noreferrer"
              title={new URL(exp.url).host.replace(/^www\./, '')}
              className="relative after:absolute after:inset-x-0 after:-inset-y-3 hover:underline hover:underline-offset-4"
            >
              {item.company}
              <span aria-hidden className="ml-1 text-sm font-normal text-fg-subtle">
                ↗
              </span>
            </a>
          ) : (
            item.company
          )}
        </h4>
        <p className="text-sm text-fg-muted">{exp.role}</p>
        <p className="mt-1 text-[0.8125rem] leading-[1.7] text-fg-subtle">
          <Period exp={exp} locale={locale} dict={dict} inline />
        </p>
      </article>
    </li>
  );
}
