'use client';

import { useState } from 'react';
import type { Dictionary } from '@/content/i18n';
import type { Locale } from '@/lib/i18n';
import {
  resume,
  monthsBetween,
  type Experience as ExpType,
  type EmploymentType,
} from '@/content/resume';
import { CareerTimeline } from './CareerTimeline';
import { formatDuration, BUILD_MONTH } from '@/lib/date';
import { ChevronDown } from 'lucide-react';

interface Props {
  locale: Locale;
  dict: Dictionary;
}

type Group = { type: EmploymentType; items: ExpType[] };

export function Experience({ locale, dict }: Props) {
  const [showLegacy, setShowLegacy] = useState(false);

  const printExperiences = [...resume.experiences].sort((a, b) =>
    a.start < b.start ? 1 : a.start > b.start ? -1 : 0,
  );
  const filtered = printExperiences.filter((e) => (showLegacy ? true : !e.legacy));

  const freelance = filtered.filter((e) => e.type === 'freelance');
  const fulltime = filtered.filter((e) => e.type === 'fulltime');
  const contract = filtered.filter((e) => e.type === 'contract');

  const groups: Group[] = [];
  if (freelance.length) groups.push({ type: 'freelance', items: freelance });
  if (fulltime.length) groups.push({ type: 'fulltime', items: fulltime });
  if (contract.length) groups.push({ type: 'contract', items: contract });

  return (
    <section
      id="experience"
      aria-labelledby="experience-heading"
      className="section-frame section-pad relative scroll-mt-24"
    >
      <div>
        <div className="flex items-center gap-4">
          <span className="font-mono text-sm text-fg-subtle">02</span>
          <span className="h-px flex-1 bg-border" />
          <span className="text-[0.65rem] font-medium uppercase tracking-[0.35em] text-fg-subtle">
            {dict.experience.eyebrow}
          </span>
        </div>
        <h2
          id="experience-heading"
          className="mt-5 text-3xl font-bold tracking-tight text-fg md:text-4xl"
        >
          {dict.experience.sectionTitle}
        </h2>
      </div>

      <div className="resume-print-hidden mt-10">
        <CareerTimeline dict={dict} experiences={filtered} />
      </div>

      <div data-print-experience-list className="resume-print-only mt-10">
        <ol className="space-y-4">
          {printExperiences.map((exp) => (
            <PrintExperienceRow key={exp.id} exp={exp} locale={locale} dict={dict} />
          ))}
        </ol>
      </div>

      <div className="mt-14 space-y-16 resume-print-hidden">
        {groups.map((g, gi) => (
          <div key={g.type}>
            <div className="mb-6 flex items-baseline gap-4">
              <span className="font-mono text-sm text-fg-subtle">
                {String(gi + 1).padStart(2, '0')}
              </span>
              <h3 className="text-sm font-semibold uppercase tracking-[0.25em] text-fg">
                {dict.employment[g.type]}
              </h3>
              <span className="h-px flex-1 bg-border" />
              <span className="font-mono text-xs text-fg-subtle">{g.items.length}</span>
            </div>
            <ol reversed className="space-y-10">
              {g.items.map((exp) => (
                <ExperienceRow key={exp.id} exp={exp} locale={locale} dict={dict} />
              ))}
            </ol>
          </div>
        ))}
      </div>

      <div className="resume-print-hidden mt-14 flex justify-center">
        <button
          type="button"
          onClick={() => setShowLegacy((v) => !v)}
          className="inline-flex items-center gap-2 rounded-full border border-border bg-bg-subtle/50 px-5 py-2.5 text-sm text-fg-muted transition-colors hover:text-fg"
          aria-expanded={showLegacy}
        >
          {showLegacy ? dict.common.hideOlder : dict.common.showOlder}
          <ChevronDown
            className={`size-4 transition-transform ${showLegacy ? 'rotate-180' : ''}`}
            aria-hidden
          />
        </button>
      </div>
    </section>
  );
}

function Period({ exp, locale, dict }: { exp: ExpType; locale: Locale; dict: Dictionary }) {
  const endIso = exp.end === 'present' ? BUILD_MONTH : exp.end;
  const months = monthsBetween(exp.start, exp.end);
  const dotted = (value: string) => value.replace('-', '.');

  return (
    <>
      <span className="whitespace-nowrap">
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
    <li className="border-t border-border pt-4 first:border-t-0 first:pt-0">
      <div className="grid grid-cols-[5.5rem_1fr] gap-x-4 gap-y-1">
        <div>
          <p className="font-mono text-[0.68rem] tabular-nums text-fg-subtle">
            <Period exp={exp} locale={locale} dict={dict} />
          </p>
        </div>
        <div>
          <p className="text-sm font-semibold text-fg">{item.company}</p>
          <p className="text-[0.72rem] text-fg-muted">{exp.role}</p>
          <p className="mt-1 text-[0.82rem] leading-relaxed text-fg">{item.summary}</p>
          <div data-print-experience-details={exp.id} className="mt-2">
            {item.bullets.length > 0 && (
              <ul className="space-y-1.5 text-[0.76rem] leading-relaxed text-fg-muted">
                {item.bullets.map((bullet, index) => (
                  <li key={index}>{bullet}</li>
                ))}
              </ul>
            )}
            {exp.stack.length > 0 && (
              <p className="mt-2 font-mono text-[0.64rem] text-fg-subtle">
                {exp.stack.join(' · ')}
              </p>
            )}
          </div>
        </div>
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
      <article
        className={`resume-experience-row resume-print-keep ${exp.id === 'miso' || exp.id === 'aligo' ? 'resume-print-trim' : ''} group grid grid-cols-1 gap-x-8 gap-y-4 md:grid-cols-[9.5rem_1fr] lg:grid-cols-[9.5rem_1fr_minmax(0,32rem)]`}
      >
        {/* Left rail: period */}
        <div className="md:pt-1">
          <p className="font-mono text-sm tabular-nums text-fg-muted">
            <Period exp={exp} locale={locale} dict={dict} />
          </p>
        </div>

        {/* Middle: company + role */}
        <div className="resume-experience-main border-l border-border pl-6 md:pl-8">
          <h4 className="text-lg font-semibold text-fg md:text-xl">
            {exp.url ? (
              <a
                href={exp.url}
                target="_blank"
                rel="noopener noreferrer"
                title={new URL(exp.url).host.replace(/^www\./, '')}
                className="inline-flex items-baseline gap-1.5 rounded-xs text-fg transition-colors hover:text-accent-1 focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-accent-1 focus-visible:ring-offset-2 focus-visible:ring-offset-bg"
              >
                {item.company}
                <span aria-hidden className="text-sm text-fg-subtle">
                  ↗
                </span>
              </a>
            ) : (
              item.company
            )}
          </h4>
          <p className="mt-1 text-sm text-fg-muted">{exp.role}</p>
          <div className="resume-experience-summary mt-4 rounded-2xl border border-border bg-bg-subtle/40 px-4 py-4">
            <p className="text-sm font-medium leading-relaxed text-fg">{item.summary}</p>
          </div>
          <div className="resume-print-hidden mt-4 lg:hidden">
            <Bullets exp={exp} dict={dict} />
          </div>
        </div>

        {/* Right: bullets + stack on large screens */}
        <div className="resume-print-hidden hidden lg:block">
          <Bullets exp={exp} dict={dict} />
        </div>
      </article>
    </li>
  );
}

// Screen shows the first bullet; the rest sit behind a native disclosure. Print lists them all.
function Bullets({ exp, dict }: { exp: ExpType; dict: Dictionary }) {
  const [first, ...rest] = dict.experience.items[exp.id].bullets;

  return (
    <>
      {first && (
        <ul className="space-y-2 text-sm leading-relaxed text-fg-muted">
          <Bullet text={first} />
        </ul>
      )}
      {rest.length > 0 && (
        <details className="mt-2">
          <summary className="cursor-pointer text-sm text-fg-subtle transition-colors hover:text-fg">
            {dict.common.readMore}
          </summary>
          <ul className="mt-2 space-y-2 text-sm leading-relaxed text-fg-muted">
            {rest.map((b, i) => (
              <Bullet key={i} text={b} />
            ))}
          </ul>
        </details>
      )}
      {exp.stack.length > 0 && (
        <p className="mt-4 font-mono text-xs text-fg-subtle">{exp.stack.join(' · ')}</p>
      )}
    </>
  );
}

function Bullet({ text }: { text: string }) {
  return (
    <li className="flex gap-3">
      <span aria-hidden className="mt-2 size-1 shrink-0 rounded-full bg-accent-1/60" />
      <span>{text}</span>
    </li>
  );
}
