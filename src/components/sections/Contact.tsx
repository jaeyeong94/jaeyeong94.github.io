import type { Dictionary } from '@/content/i18n';
import { resume } from '@/content/resume';
import { ObfuscatedEmail } from '@/components/ui/ObfuscatedEmail';

interface Props {
  dict: Dictionary;
}

export function Contact({ dict }: Props) {
  const c = dict.contact;
  const channels = [
    { label: c.freelanceLabel, value: c.freelanceValue, href: resume.profile.freelanceSite },
    { label: c.githubLabel, value: c.githubValue, href: resume.profile.github },
    { label: c.linkedinLabel, value: c.linkedinValue, href: resume.profile.linkedin },
    { label: c.locationLabel, value: c.locationValue },
  ];

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="resume-print-hidden scroll-mt-24"
    >
      <h2 id="contact-heading" className="section-title">
        {c.sectionTitle}
      </h2>
      <div className="mt-4 rounded-2xl border border-border bg-surface p-5 md:grid md:grid-cols-[minmax(0,1fr)_15rem] md:items-center md:gap-8 md:p-7">
        <div>
          <p className="leading-[1.7] text-pretty md:text-lg md:leading-[1.7]">{c.cta}</p>
          <div className="mt-7">
            <ObfuscatedEmail
              user={resume.profile.emailUser}
              domain={resume.profile.emailDomain}
              revealLabel={dict.common.revealEmail}
              className="btn-primary"
            />
          </div>
          <address className="mt-5 not-italic">
            {/* Below md every row is 44px, so each link is a full touch target and the rows stay even. */}
            <dl className="grid gap-2 text-sm max-md:gap-0">
              {channels.map(({ label, value, href }) => (
                <div
                  key={label}
                  className="grid grid-cols-[6.5rem_minmax(0,1fr)] gap-3 max-md:min-h-11 max-md:items-center"
                >
                  <dt className="text-fg-subtle">{label}</dt>
                  <dd>
                    {href ? (
                      <a
                        href={href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="underline decoration-border-strong underline-offset-4 hover:decoration-fg max-md:inline-flex max-md:min-h-11 max-md:items-center"
                      >
                        {value}
                      </a>
                    ) : (
                      value
                    )}
                  </dd>
                </div>
              ))}
            </dl>
          </address>
        </div>
        <div aria-hidden className="hidden pencil-art md:block" />
      </div>
    </section>
  );
}
