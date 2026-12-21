import type { Dictionary } from '@/content/i18n';
import type { Locale } from '@/lib/i18n';
import { careerMonths, resume } from '@/content/resume';
import { homeSections } from '@/lib/sections';
import { cn } from '@/lib/utils';
import { RailNav } from './RailNav';
import { LocaleSwitcher } from './LocaleSwitcher';
import { ThemeToggle } from './ThemeToggle';
import { CommandPalette } from './CommandPalette';
import { PrintButton } from './PrintButton';

interface Props {
  locale: Locale;
  dict: Dictionary;
  showWriting: boolean;
}

// Home page header. From lg up it is the sticky left rail (identity, terms, the ask); below lg it
// is a plain block above the evidence and the top bar (Nav) takes over navigation.
export function Rail({ locale, dict, showWriting }: Props) {
  const { hero } = dict;
  const careerYears = Math.floor(careerMonths(resume.experiences) / 12);
  const isOpen = resume.availability === 'open';
  const sections = homeSections(dict, showWriting).filter(({ id }) => id !== 'contact');
  const links = [
    { href: resume.profile.freelanceSite, label: dict.contact.freelanceValue },
    { href: resume.profile.github, label: dict.contact.githubLabel },
    { href: resume.profile.linkedin, label: dict.contact.linkedinLabel },
  ];
  const printContacts = [
    {
      label: `${resume.profile.emailUser}@${resume.profile.emailDomain}`,
      href: `mailto:${resume.profile.emailUser}@${resume.profile.emailDomain}`,
    },
    { label: dict.contact.locationValue },
    ...[resume.profile.freelanceSite, resume.profile.github, resume.profile.linkedin].map((href) => ({
      label: href.replace(/^https?:\/\//, '').replace(/\/$/, ''),
      href,
    })),
  ];

  return (
    // overflow-y-auto keeps a tall rail (en copy on a short screen) reachable; -mx-1/px-1 keep focus
    // rings inside that scroll box.
    <header className="pb-2 pt-12 lg:sticky lg:top-0 lg:-mx-1 lg:max-h-dvh lg:self-start lg:overflow-y-auto lg:px-1 lg:pb-8 lg:pt-18 print:pt-0">
      {/* Below lg the top bar shows the name. */}
      <p className="hidden font-semibold lg:block print:block">
        {hero.name}
        <span className="ml-2 font-normal text-fg-subtle">{hero.altName}</span>
      </p>
      <h1 className="font-serif text-[1.875rem] font-medium leading-[1.32] tracking-[-0.01em] text-balance lg:mt-6 lg:text-4xl lg:leading-[1.32] print:mt-3 print:text-[16pt]">
        {hero.headline}
      </h1>
      <p className="mt-4 text-fg-muted">
        {hero.role} ·{' '}
        <span className="whitespace-nowrap">{hero.careerYears.replace('{years}', String(careerYears))}</span>
      </p>

      <dl className="mt-6 grid gap-3 text-sm leading-[1.65] print:mt-3">
        {[
          {
            label: hero.contractLabel,
            value: (
              <span
                className={cn('inline-flex items-center gap-2 font-medium', isOpen ? 'text-live' : 'text-fg-muted')}
              >
                <span
                  aria-hidden
                  className={cn('size-2 shrink-0 rounded-full', isOpen ? 'bg-live-dot' : 'bg-fg-subtle')}
                />
                {hero.availability[resume.availability]}
              </span>
            ),
          },
          { label: hero.workLabel, value: hero.workValue },
          { label: hero.scopeLabel, value: hero.scopeValue },
        ].map(({ label, value }) => (
          <div key={label} className="grid grid-cols-[4.5rem_minmax(0,1fr)] gap-3">
            <dt className="text-fg-subtle">{label}</dt>
            <dd className="text-pretty">{value}</dd>
          </div>
        ))}
      </dl>

      <ul className="resume-print-only mt-4 border-y border-border py-2 text-[0.68rem]">
        {printContacts.map((item) => (
          <li key={item.label} className="mr-4 inline-block">
            {item.href ? <a href={item.href}>{item.label}</a> : item.label}
          </li>
        ))}
      </ul>

      <RailNav items={sections} label={dict.common.sectionNavigation} />

      <div className="no-print mt-7">
        <a href="#contact" className="btn-primary">
          {dict.contact.sectionTitle}
        </a>
      </div>

      <div className="no-print mt-4 flex flex-wrap items-center gap-x-5 text-sm">
        {links.map(({ href, label }) => (
          <a
            key={href}
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-11 items-center gap-1 text-fg-muted hover:text-fg"
          >
            {label}
            <span aria-hidden>↗</span>
          </a>
        ))}
        {/* Below lg the top bar carries theme and locale; ⌘K and print only make sense on desktop. */}
        <div className="-ml-2.5 hidden basis-full items-center gap-1 lg:flex">
          <LocaleSwitcher currentLocale={locale} />
          <ThemeToggle
            labels={{
              theme: dict.common.theme,
              light: dict.common.themeLight,
              dark: dict.common.themeDark,
              system: dict.common.themeSystem,
            }}
          />
          <CommandPalette locale={locale} dict={dict} showWriting={showWriting} />
          <PrintButton label={dict.common.printPage} />
        </div>
      </div>
    </header>
  );
}
