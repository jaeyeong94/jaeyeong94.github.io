import type { ReactNode } from 'react';
import type { Dictionary } from '@/content/i18n';
import { Built, Lasso } from '@/components/ui/Pencil';
import { StoryLine } from '@/components/ui/StoryLine';

interface Props {
  dict: Dictionary;
}

type Step = Dictionary['now']['steps'][number];

export function Now({ dict }: Props) {
  const now = dict.now;
  const labels = dict.common.story;
  // A step with `when` opens the next group: the bot's steps, the handoff to people, the separate check.
  const [bot, people, check] = now.steps.reduce<Step[][]>((groups, step) => {
    if (step.when || groups.length === 0) groups.push([]);
    groups[groups.length - 1].push(step);
    return groups;
  }, []);
  const label = (step: Step, note?: ReactNode) =>
    step.mine ? (
      <Built label={step.label} built={now.built}>
        {note}
      </Built>
    ) : (
      <>
        {step.label}
        {note}
      </>
    );

  return (
    <section id="now" aria-labelledby="now-heading" className="scroll-mt-24">
      <h2 id="now-heading" className="section-title">
        {now.sectionTitle}
      </h2>
      <p className="mt-3 leading-[1.7] text-pretty md:text-lg md:leading-[1.7]">{now.lede}</p>

      <figure
        aria-labelledby="now-flow-title"
        className="paper resume-print-hidden mt-6 rounded-2xl p-5 sm:px-6 sm:py-6"
      >
        <div className="flex flex-wrap items-start justify-between gap-x-6 gap-y-2">
          <div>
            <p id="now-flow-title" className="font-semibold">
              {now.flowTitle}
            </p>
            <p className="mt-1 text-sm text-fg-muted">{now.flowWhat}</p>
          </div>
          <p className="flex items-center gap-5 text-sm">
            <span className="hl">{now.built}</span>
            <span className="inline-flex items-center gap-2 text-live">
              <span aria-hidden className="size-2 rounded-full bg-live-dot" />
              {dict.projects.status.live}
            </span>
          </p>
        </div>

        {/* What was wrong and what was built, in words, before the drawing shows how. */}
        <dl className="mt-5 grid gap-2">
          <StoryLine label={labels.problem}>{now.story.problem}</StoryLine>
          <StoryLine label={labels.solution}>{now.story.solution}</StoryLine>
        </dl>

        {/* Topology stays loose on purpose: the curve leaves the bot group as a whole, and nothing
            is drawn between the people's steps. */}
        <div className="flow">
          <div className="flow-bot flex flex-col">
            <Lasso loop="a">
              <ol className="seq">
                {bot.map((step) => (
                  <li key={step.key}>{label(step)}</li>
                ))}
              </ol>
            </Lasso>
          </div>
          <div className="handoff">
            <svg className="handoff-wide" width="176" height="226" aria-hidden focusable="false">
              {/* Ends just inside the people group, clear of its first label in either locale. */}
              <path className="pen" d="M3 99C58 101 100 56 205 49" />
              <path className="pen" d="M194 42.5 205.5 49 194.5 56.5" />
            </svg>
            <svg className="handoff-narrow" width="80" height="92" aria-hidden focusable="false">
              <path className="pen" d="M70 3C74 36 10 44 12 86" />
              <path className="pen" d="M5.5 76 12 87.5 18.5 76.5" />
            </svg>
            <p className="text-sm text-fg-muted">{people[0].when}</p>
          </div>
          <div className="flex flex-col">
            <Lasso loop="b">
              <ol start={bot.length + 1} className="flex flex-col items-center gap-4 text-center">
                {people.map((step) => (
                  <li key={step.key}>
                    {label(
                      step,
                      step.note ? (
                        <small className="mt-1 block text-[0.8125rem] leading-normal text-fg-muted">
                          {step.note}
                        </small>
                      ) : null,
                    )}
                  </li>
                ))}
              </ol>
            </Lasso>
          </div>
          <div className="col-span-full mt-7 flex flex-col items-center justify-self-center">
            <p className="mb-2 text-sm text-fg-muted">{check[0].when}</p>
            <Lasso loop="c" dashed className="px-8 py-4">
              <ol start={bot.length + people.length + 1}>
                {check.map((step) => (
                  <li key={step.key}>{label(step)}</li>
                ))}
              </ol>
            </Lasso>
          </div>
        </div>

        <figcaption className="mt-7 grid items-baseline gap-x-6 gap-y-2 border-t border-border pt-4 @min-[36rem]:grid-cols-[minmax(0,1fr)_auto]">
          <dl>
            <StoryLine label={labels.result}>{now.story.result}</StoryLine>
          </dl>
          <span className="text-[0.8125rem] text-fg-subtle">{now.flowStack}</span>
        </figcaption>
      </figure>
    </section>
  );
}
