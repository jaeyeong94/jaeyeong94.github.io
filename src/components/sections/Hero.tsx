import Link from 'next/link';
import { ArrowRight, ArrowUpRight, Globe } from 'lucide-react';
import { Github, Linkedin } from '@/components/ui/BrandIcons';
import type { Dictionary } from '@/content/i18n';
import type { Locale } from '@/lib/i18n';
import { careerMonths, resume } from '@/content/resume';
import { cn } from '@/lib/utils';

interface Props {
  locale: Locale;
  dict: Dictionary;
}

export function Hero({ locale, dict }: Props) {
  const availability = resume.availability;
  const careerYears = Math.floor(careerMonths(resume.experiences) / 12);
  const printContacts = [
    {
      label: `${resume.profile.emailUser}@${resume.profile.emailDomain}`,
      href: `mailto:${resume.profile.emailUser}@${resume.profile.emailDomain}`,
    },
    {
      label: dict.contact.locationValue,
    },
    {
      label: formatContactUrl(resume.profile.freelanceSite),
      href: resume.profile.freelanceSite,
    },
    {
      label: formatContactUrl(resume.profile.github),
      href: resume.profile.github,
    },
    {
      label: formatContactUrl(resume.profile.linkedin),
      href: resume.profile.linkedin,
    },
  ];

  return (
    <section className="relative isolate overflow-hidden">
      <div className="section-frame pb-16 pt-24 md:pb-20 md:pt-28">
        {/* Name block */}
        <div>
          <h1 className="leading-none tracking-tight">
            <span className="block text-5xl font-bold md:text-6xl lg:text-7xl">
              {dict.hero.name}
            </span>
            <span className="mt-2 block text-2xl font-medium text-fg-muted md:text-3xl lg:text-4xl">
              {dict.hero.altName}
            </span>
          </h1>
        </div>

        {/* Availability — editorial byline */}
        <div className="mt-6 flex items-center gap-3 text-sm" role="status">
          <span className="font-mono text-[0.65rem] font-medium uppercase tracking-[0.35em] text-accent-1">
            {dict.hero.availabilityBadge[availability]}
          </span>
          <span aria-hidden className="h-px w-8 bg-accent-1/40" />
          <span className="text-fg">{dict.hero.availability[availability]}</span>
        </div>

        {/* Role + tagline */}
        <p className="mt-6 max-w-2xl text-base leading-relaxed text-fg md:mt-8 md:text-lg/7">
          <span className="block">
            {dict.hero.role} · {dict.hero.careerYears.replace('{years}', String(careerYears))}
          </span>
          <span className="mt-1.5 block text-fg-muted">{dict.hero.tagline}</span>
        </p>

        <div className="resume-print-only mt-6 border-y border-border py-3">
          <ul className="flex flex-wrap gap-x-4 gap-y-2 font-mono text-[0.68rem] text-fg">
            {printContacts.map((item) => (
              <li key={item.label}>
                {item.href ? (
                  <a href={item.href} className="underline-offset-2">
                    {item.label}
                  </a>
                ) : (
                  <span>{item.label}</span>
                )}
              </li>
            ))}
          </ul>
        </div>

        {/* CTA */}
        <div className="resume-print-hidden mt-10 flex flex-wrap items-center gap-3">
          <Link
            href={`/${locale}/#projects`}
            className={cn(
              'group inline-flex items-center gap-2 rounded-full bg-fg px-6 py-3 text-sm font-medium text-bg',
              'transition-transform hover:-translate-y-0.5',
            )}
          >
            {dict.hero.ctaProjects}
            <ArrowRight
              className="size-4 transition-transform group-hover:translate-x-1"
              aria-hidden
            />
          </Link>
          <Link
            href={`/${locale}/#contact`}
            className={cn(
              'inline-flex items-center gap-2 rounded-full border border-border px-6 py-3 text-sm font-medium text-fg',
              'transition-colors hover:border-accent-1 hover:text-accent-1',
            )}
          >
            {dict.hero.ctaContact}
          </Link>
        </div>

        <div className="resume-print-hidden mt-4 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-fg-muted">
          <QuickLink href={resume.profile.freelanceSite} label="heyted.dev">
            <Globe className="size-4" aria-hidden />
          </QuickLink>
          <QuickLink href={resume.profile.github} label="GitHub">
            <Github className="size-4" aria-hidden />
          </QuickLink>
          <QuickLink href={resume.profile.linkedin} label="LinkedIn">
            <Linkedin className="size-4" aria-hidden />
          </QuickLink>
        </div>
      </div>
    </section>
  );
}

function formatContactUrl(url: string) {
  return url.replace(/^https?:\/\//, '').replace(/\/$/, '');
}

function QuickLink({
  href,
  label,
  children,
}: {
  href: string;
  label: string;
  children: React.ReactNode;
}) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="inline-flex items-center gap-1.5 rounded-xs text-fg-muted transition-colors hover:text-fg focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-accent-1"
    >
      {children}
      <span>{label}</span>
      <ArrowUpRight className="size-3.5" aria-hidden />
    </a>
  );
}
