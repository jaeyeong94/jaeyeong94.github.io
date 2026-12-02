import Link from 'next/link';
import type { ReactNode } from 'react';
import type { Dictionary } from '@/content/i18n';
import { hasProjectCaseStudy, projectCaseStudies } from '@/content/projects';
import { resume } from '@/content/resume';
import type { Locale } from '@/lib/i18n';
import { Built, Lasso } from '@/components/ui/Pencil';
import { cn } from '@/lib/utils';

interface Props {
  dict: Dictionary;
  locale: Locale;
}

// The case studies, in resume.projects order; each row opens its case-study page.
export function Projects({ dict, locale }: Props) {
  const cases = resume.projects.flatMap((project) =>
    hasProjectCaseStudy(project.id) ? [{ ...project, id: project.id }] : [],
  );
  const { sketches } = dict.projects;

  return (
    <section id="work" aria-labelledby="work-heading" className="resume-print-hidden scroll-mt-24">
      <h2 id="work-heading" className="section-title">
        {dict.projects.sectionTitle}
      </h2>
      <ul className="mt-4 grid">
        {cases.map((project) => {
          const item = dict.projects.items[project.id];
          return (
            <li
              key={project.id}
              className="relative -mx-4 grid gap-2 rounded-xl px-4 py-5 hover:bg-bg-subtle md:-mx-6 md:grid-cols-[8.5rem_minmax(0,1fr)] md:gap-6 md:p-6"
            >
              <p className="text-[0.8125rem] leading-[1.7] text-fg-subtle">
                {project.status === 'live' ? (
                  <span className="mb-1 flex items-center gap-2 text-sm text-live">
                    <span aria-hidden className="size-2 rounded-full bg-live-dot" />
                    {dict.projects.status.live}
                  </span>
                ) : null}
                {item.meta.map((line, i) => (
                  // Mono is for dates only; a later date starts a new period, so it gets a gap above.
                  <span
                    key={line}
                    className={
                      /^\d{4}\./.test(line)
                        ? cn('block whitespace-nowrap font-mono tabular-nums', i > 0 && 'mt-2')
                        : 'block'
                    }
                  >
                    {line}
                  </span>
                ))}
              </p>
              <div>
                <h3 className="text-lg font-semibold leading-[1.45]">
                  {/* The ::after box makes the whole row, sketch included, the link's hit area. */}
                  <Link
                    href={`/${locale}/projects/${project.id}/`}
                    className="after:absolute after:inset-0 after:rounded-xl hover:underline hover:underline-offset-4"
                  >
                    {item.title}
                  </Link>
                </h3>
                <p className="mt-1 text-fg-muted">{projectCaseStudies[project.id].content[locale].summary}</p>
                <p className="mt-2 text-[0.8125rem] leading-[1.7] text-fg-subtle">{project.stack.join(' · ')}</p>
              </div>
              {project.id === 'momentir' ? <MomentirSketch sketches={sketches} /> : null}
              {project.id === 'randibot' ? <RandibotSketch sketches={sketches} /> : null}
            </li>
          );
        })}
      </ul>
    </section>
  );
}

type Sketches = Dictionary['projects']['sketches'];

// pointer-events-none: clicks fall through to the row link underneath.
const sketchClass = 'paper pointer-events-none rounded-xl px-4 pb-4 pt-4 sm:px-6 sm:pt-5 md:col-span-2';
const noteClass = 'text-sm text-fg-muted';

// One label/value line, on the hero terms' 4.5rem label column so the three lines share one edge.
function StoryLine({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div className="grid grid-cols-[4.5rem_minmax(0,1fr)] items-baseline gap-3">
      <dt className="text-sm text-fg-subtle">{label}</dt>
      <dd className="leading-[1.65]">{children}</dd>
    </div>
  );
}

// The drawing shows how; the words around it say what was wrong and what changed, so a visitor gets
// the story without decoding the drawing. The legend keys the highlighter on the drawing's labels.
function CaseFigure({
  sketches,
  story,
  children,
}: {
  sketches: Sketches;
  story: { problem: string; solution: string; result: string };
  children: ReactNode;
}) {
  const { labels, legend } = sketches;
  return (
    <figure className={sketchClass}>
      <dl className="grid gap-2">
        <StoryLine label={labels.problem}>{story.problem}</StoryLine>
        <StoryLine label={labels.solution}>{story.solution}</StoryLine>
      </dl>
      <div className="mt-6">{children}</div>
      <figcaption className="mt-6 grid items-baseline gap-x-6 gap-y-2 border-t border-border pt-4 @min-[36rem]:grid-cols-[minmax(0,1fr)_auto]">
        <dl>
          <StoryLine label={labels.result}>{story.result}</StoryLine>
        </dl>
        <span className="hl ms-1 me-1 justify-self-start text-sm">{legend}</span>
      </figcaption>
    </figure>
  );
}

function MomentirSketch({ sketches }: { sketches: Sketches }) {
  const s = sketches.momentir;
  return (
    <CaseFigure sketches={sketches} story={s}>
      {/* ml-[5.25rem]: in the wide layout the drawing starts on the story's value column. */}
      <div className="case-pipe flex flex-col @min-[36rem]:ml-[5.25rem]">
        <p className="mb-2 ml-3 text-sm">
          <Built label={s.pipeline} built={sketches.legend} />
        </p>
        <Lasso loop="d" className="px-7 py-5">
          <ol className="seq">
            {s.steps.map((step) => (
              <li key={step}>{step}</li>
            ))}
          </ol>
        </Lasso>
      </div>
    </CaseFigure>
  );
}

function RandibotSketch({ sketches }: { sketches: Sketches }) {
  const { randibot: s, legend } = sketches;
  return (
    <CaseFigure sketches={sketches} story={s}>
      {/* DOM order follows the wide layout: settings and its note sit above the sources row. */}
      <div className="rb">
        <Lasso loop="b" className="rb-set px-3 py-3 sm:px-6">
          <p>
            <Built label={s.settings} built={legend} />
          </p>
          <p className="text-[0.8125rem] leading-normal text-fg-muted">{s.settingsNote}</p>
        </Lasso>
        <p className={`rb-v min-h-12 py-1 leading-snug ${noteClass}`}>
          <span aria-hidden className="arrow-d" />
          <span>{s.noDeploy}</span>
        </p>
        <ul className="rb-src grid justify-items-center gap-3">
          {s.sources.map((source) => (
            <li key={source}>{source}</li>
          ))}
        </ul>
        <span aria-hidden className="rb-a1 flex h-12 items-center justify-center">
          <span className="arrow-d" />
        </span>
        <div className="rb-pipe flex flex-col items-center">
          <p className="mb-2 text-sm">
            <Built label={s.jobs} built={legend} />
          </p>
          <Lasso loop="a" className="px-5 pb-10 pt-4">
            {/* gap-y-8: a wrapped line clears the rerun note under the step above it. */}
            <ol className="seq seq-row gap-y-8">
              {s.steps.map((step) => (
                <li key={step.label}>
                  <span className="relative">
                    {step.label}
                    {step.note ? (
                      <span className="absolute left-1/2 top-full mt-1 flex -translate-x-3.5 items-start gap-2 whitespace-nowrap text-[0.8125rem] leading-tight text-fg-muted">
                        <svg width="28" height="14" aria-hidden focusable="false" className="shrink-0">
                          <path className="pen" d="M22 1.5c.7 4.6-1.4 8.3-6.4 8.5S6.2 9.7 6 2M3 5l3-3.2 3 3.4" />
                        </svg>
                        {step.note}
                      </span>
                    ) : null}
                  </span>
                </li>
              ))}
            </ol>
          </Lasso>
        </div>
        <span aria-hidden className="rb-a2 flex h-12 items-center justify-center">
          <span className="arrow-d" />
        </span>
        <div className="rb-ws">
          <p className="mb-2 text-sm">
            <Built label={s.tenancy} built={legend} />
          </p>
          {/* max-w-52: in the wide row the boxes hug their words, so the loop never crowds the label. */}
          <ul className="grid grid-cols-2 gap-2 @min-[40rem]:max-w-52 @min-[40rem]:grid-cols-1">
            {/* The second box only shows "one per workspace", so it is read once. */}
            {(['b', 'd'] as const).map((loop) => (
              <li key={loop} aria-hidden={loop === 'd' || undefined}>
                <Lasso loop={loop} className="h-full px-5 pb-3 pt-3">
                  <p className="text-[0.8125rem] text-fg-subtle">{s.workspace}</p>
                  <ul className="text-sm leading-normal">
                    {s.boundary.map((b) => (
                      <li key={b}>{b}</li>
                    ))}
                  </ul>
                </Lasso>
              </li>
            ))}
          </ul>
          <p aria-hidden className="pl-5 leading-none text-fg-subtle">
            ⋯
          </p>
        </div>
      </div>
    </CaseFigure>
  );
}
