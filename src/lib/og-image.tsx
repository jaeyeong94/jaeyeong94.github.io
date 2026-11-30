import { ImageResponse } from 'next/og';
import { getDictionary } from '@/content/i18n';
import { careerMonths, resume } from '@/content/resume';
import type { Locale } from '@/lib/i18n';
import { siteUrl } from '@/lib/seo';

const ogImageSize = {
  width: 1200,
  height: 630,
} as const;

// The site's dark tokens (globals.css); satori cannot read CSS variables.
const color = {
  bg: '#161513',
  surface: '#1c1a18',
  border: 'rgba(239, 233, 222, 0.09)',
  text: '#efe9de',
  muted: '#aaa398',
  subtle: '#999185',
  mine: '#76511f',
  live: '#8fbf7f',
  liveDot: '#7fae6e',
} as const;

export interface OgFlow {
  title: string;
  live: string;
  built: string;
  /** A step with `when` opens the next group, as on the home page. */
  steps: readonly { label: string; mine: boolean; when?: string }[];
}

interface CreateOgImageParams {
  eyebrow: string;
  title: string;
  summary: string;
  meta: string;
  /** Home cards only: the Kalron flow, drawn the way the home page draws it. */
  flow?: OgFlow;
}

// Home card: the rail's identity and headline next to the flow panel.
export function createHomeOgImage(locale: Locale) {
  const { hero, now, projects } = getDictionary(locale);
  const careerYears = Math.floor(careerMonths(resume.experiences) / 12);

  return createOgImage({
    eyebrow: `${hero.name} · ${hero.altName}`,
    title: hero.headline,
    summary: `${hero.role} · ${hero.careerYears.replace('{years}', String(careerYears))}`,
    meta: hero.availability[resume.availability],
    flow: { title: now.flowTitle, live: projects.status.live, built: now.built, steps: now.steps },
  });
}

export function createOgImage({ eyebrow, title, summary, meta, flow }: CreateOgImageParams) {
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          alignItems: 'center',
          gap: 56,
          padding: 64,
          background: color.bg,
          color: color.text,
          // Korean wraps at word boundaries, as on the site (word-break: keep-all).
          wordBreak: 'keep-all',
        }}
      >
        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-between',
            flex: 1,
            height: '100%',
          }}
        >
          <div style={{ display: 'flex', flexDirection: 'column' }}>
            <div style={{ display: 'flex', fontSize: 24, color: color.subtle }}>{eyebrow}</div>
            <div
              style={{
                display: 'flex',
                marginTop: 20,
                fontSize: flow ? 52 : 64,
                lineHeight: 1.25,
                fontWeight: 500,
                letterSpacing: '-0.02em',
              }}
            >
              {title}
            </div>
            <div
              style={{
                display: 'flex',
                marginTop: 20,
                fontSize: flow ? 24 : 28,
                lineHeight: 1.45,
                color: color.muted,
              }}
            >
              {summary}
            </div>
          </div>
          <div style={{ display: 'flex', gap: 24, fontSize: 20, color: color.subtle }}>
            <div style={{ display: 'flex' }}>{meta}</div>
            <div style={{ display: 'flex', color: color.muted }}>{new URL(siteUrl).host}</div>
          </div>
        </div>

        {flow ? <FlowPanel flow={flow} /> : null}
      </div>
    ),
    ogImageSize,
  );
}

function FlowPanel({ flow }: { flow: OgFlow }) {
  // The last group is the separate check: set apart by a rule, not drawn as the next step.
  const check = flow.steps.findLastIndex((step) => step.when);
  return (
    <div
      style={{
        display: 'flex',
        flexDirection: 'column',
        width: 420,
        borderRadius: 16,
        border: `1px solid ${color.border}`,
        background: color.surface,
        overflow: 'hidden',
      }}
    >
      <div
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          padding: '16px 20px',
          borderBottom: `1px solid ${color.border}`,
          fontSize: 18,
        }}
      >
        <div style={{ display: 'flex' }}>{flow.title}</div>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8, color: color.live }}>
          <div style={{ width: 8, height: 8, borderRadius: 4, background: color.liveDot }} />
          {flow.live}
        </div>
      </div>
      <div style={{ display: 'flex', flexDirection: 'column', padding: '8px 0' }}>
        {flow.steps.map((step, index) => (
          <div key={step.label} style={{ display: 'flex', flexDirection: 'column' }}>
            {step.when ? (
              <div
                style={{
                  display: 'flex',
                  padding: '6px 20px 0',
                  fontSize: 15,
                  color: color.subtle,
                  ...(index === check
                    ? { marginTop: 12, paddingTop: 12, borderTop: `1px solid ${color.border}` }
                    : null),
                }}
              >
                {step.when}
              </div>
            ) : null}
            <div style={{ display: 'flex', alignItems: 'center', height: 40, padding: '0 20px' }}>
              <Marked mine={step.mine} fontSize={20}>
                {step.label}
              </Marked>
            </div>
          </div>
        ))}
      </div>
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          padding: '14px 20px',
          borderTop: `1px solid ${color.border}`,
        }}
      >
        <Marked mine fontSize={16}>
          {flow.built}
        </Marked>
      </div>
    </div>
  );
}

// The site's highlighter, without the ragged edge satori cannot draw.
function Marked({ mine, fontSize, children }: { mine: boolean; fontSize: number; children: string }) {
  return (
    <div
      style={{
        display: 'flex',
        fontSize,
        padding: '2px 6px',
        margin: '0 -6px',
        borderRadius: 6,
        background: mine ? color.mine : 'transparent',
      }}
    >
      {children}
    </div>
  );
}
