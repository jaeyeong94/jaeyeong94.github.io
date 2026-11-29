import Link from 'next/link';
import type { Dictionary } from '@/content/i18n';
import { hasProjectCaseStudy, projectCaseStudies } from '@/content/projects';
import { resume } from '@/content/resume';
import type { Locale } from '@/lib/i18n';

interface Props {
  dict: Dictionary;
  locale: Locale;
}

// The case studies, in resume.projects order; each row opens its case-study page.
export function Projects({ dict, locale }: Props) {
  const cases = resume.projects.flatMap((project) =>
    hasProjectCaseStudy(project.id) ? [{ ...project, id: project.id }] : [],
  );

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
              className="relative -mx-4 grid gap-2 rounded-xl px-4 py-5 hover:bg-surface md:-mx-6 md:grid-cols-[8.5rem_minmax(0,1fr)] md:gap-6 md:p-6"
            >
              <p className="font-mono text-[0.8125rem] leading-[1.7] text-fg-subtle">
                {project.status === 'live' ? (
                  <span className="flex items-center gap-2 font-sans text-sm text-live">
                    <span aria-hidden className="size-2 rounded-full bg-live-dot" />
                    {dict.projects.status.live}
                  </span>
                ) : null}
                {item.meta.map((line) => (
                  <span key={line} className="block">
                    {line}
                  </span>
                ))}
              </p>
              <div>
                <h3 className="text-lg font-semibold leading-[1.45]">
                  {/* The ::after box makes the whole row the link's hit area. */}
                  <Link
                    href={`/${locale}/projects/${project.id}/`}
                    className="after:absolute after:inset-0 after:rounded-xl hover:underline hover:underline-offset-4"
                  >
                    {item.title}
                  </Link>
                </h3>
                <p className="mt-1.5 text-fg-muted">{projectCaseStudies[project.id].content[locale].summary}</p>
                <ul className="mt-3 flex flex-wrap gap-1.5">
                  {project.stack.map((stack) => (
                    <li key={stack} className="tag">
                      {stack}
                    </li>
                  ))}
                </ul>
              </div>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
