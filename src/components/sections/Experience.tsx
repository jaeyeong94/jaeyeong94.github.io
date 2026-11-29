'use client';

import { useId, useState } from 'react';
import type { Dictionary } from '@/content/i18n';
import type { Locale } from '@/lib/i18n';
import { resume, careerMonths, type Experience as ExpType } from '@/content/resume';
import { formatDuration, BUILD_MONTH } from '@/lib/date';

interface Props {
  locale: Locale;
  dict: Dictionary;
}

// Newest first. Sorted once; the screen rows and the print list share the order.
const experiences = [...resume.experiences].sort((a, b) =>
  a.start < b.start ? 1 : a.start > b.start ? -1 : 0,
);
const legacyCount = experiences.filter((e) => e.legacy).length;

export function Experience({ locale, dict }: Props) {
  const [showLegacy, setShowLegacy] = useState(false);
  const listId = useId();
  const shown = showLegacy ? experiences : experiences.filter((e) => !e.legacy);

  return (
    <section id="career" aria-labelledby="career-heading" className="scroll-mt-24">
      <h2 id="career-heading" className="section-title">
        {dict.experience.sectionTitle}
      </h2>

      <div data-print-experience-list className="resume-print-only mt-3">
        <ol className="space-y-3">
          {experiences.map((exp) => (
            <PrintExperienceRow key={exp.id} exp={exp} locale={locale} dict={dict} />
          ))}
        </ol>
      </div>

      <ol id={listId} reversed className="resume-print-hidden mt-4 grid">
        {shown.map((exp) => (
          <ExperienceRow key={exp.id} exp={exp} locale={locale} dict={dict} />
        ))}
      </ol>

      {legacyCount > 0 ? (
        <div className="resume-print-hidden mt-4">
          <button
            type="button"
            onClick={() => setShowLegacy((v) => !v)}
            aria-expanded={showLegacy}
            aria-controls={listId}
            className="inline-flex h-12 items-center rounded-control border border-border-strong bg-surface px-[1.375rem] font-medium hover:border-fg"
          >
            {showLegacy
              ? dict.common.hideOlder
              : dict.common.showOlder.replace('{count}', String(legacyCount))}
          </button>
        </div>
      ) : null}
    </section>
  );
}

function Period({ exp, locale, dict }: { exp: ExpType; locale: Locale; dict: Dictionary }) {
  const endIso = exp.end === 'present' ? BUILD_MONTH : exp.end;
  const months = careerMonths([exp]);
  const dotted = (value: string) => value.replace('-', '.');

  return (
    <>
      <span className="block whitespace-nowrap">
        <time dateTime={exp.start}>{dotted(exp.start)}</time>
        {' – '}
        <time dateTime={endIso}>{exp.end === 'present' ? dict.common.present : dotted(exp.end)}</time>
      </span>
      <span className="block whitespace-nowrap">
        {formatDuration(months, locale, dict.common.years, dict.common.months)}
      </span>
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
      <p className="font-mono text-[0.68rem] tabular-nums text-fg-subtle">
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
          <p className="mt-1 font-mono text-[0.64rem] text-fg-subtle">{exp.stack.join(' · ')}</p>
        )}
      </div>
    </li>
  );
}

function ExperienceRow({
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
      <article className="-mx-4 grid gap-2 px-4 py-5 md:-mx-6 md:grid-cols-[8.5rem_minmax(0,1fr)] md:gap-6 md:p-6">
        <p className="font-mono text-[0.8125rem] leading-[1.7] tabular-nums text-fg-subtle">
          <Period exp={exp} locale={locale} dict={dict} />
        </p>
        <div>
          <h3 className="text-lg font-semibold leading-[1.45]">
            {exp.url ? (
              <a
                href={exp.url}
                target="_blank"
                rel="noopener noreferrer"
                title={new URL(exp.url).host.replace(/^www\./, '')}
                className="relative hover:underline hover:underline-offset-4 after:absolute after:inset-x-0 after:-inset-y-3"
              >
                {item.company}
                <span aria-hidden className="ml-1 text-sm font-normal text-fg-subtle">
                  ↗
                </span>
              </a>
            ) : (
              item.company
            )}
            <span className="ml-2 text-sm font-normal text-fg-subtle">
              {exp.role} · {dict.employment[exp.type]}
            </span>
          </h3>
          <p className="mt-1.5 text-fg-muted">{item.summary}</p>
          {exp.stack.length > 0 && (
            <ul className="mt-3 flex flex-wrap gap-1.5">
              {exp.stack.map((stack) => (
                <li key={stack} className="tag">
                  {stack}
                </li>
              ))}
            </ul>
          )}
        </div>
      </article>
    </li>
  );
}
