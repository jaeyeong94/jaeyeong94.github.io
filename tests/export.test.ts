import { existsSync, readdirSync, readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { describe, expect, it } from 'vitest';
import en from '../src/content/i18n/en';
import ko from '../src/content/i18n/ko';
import { projectCaseStudies } from '../src/content/projects';
import { careerMonths, resume } from '../src/content/resume';
import { listedWritingIds } from '../src/content/writing';
import { locales, type Locale } from '../src/lib/i18n';

const outDir = resolve(process.cwd(), 'out');
const dictionaries = { ko, en };
// Same fallback as src/lib/seo.ts.
const site = process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, '') || 'https://jaeyeong.me';
// Route suffixes that exist in every locale: the home page and each project case study.
const localizedRoutes = ['', ...Object.keys(projectCaseStudies).map((slug) => `projects/${slug}/`)];

function readExportedHtml(relativePath: string) {
  const fullPath = resolve(outDir, relativePath);
  if (!existsSync(fullPath)) {
    throw new Error(`Static export not found: ${relativePath}. Run "pnpm build" first.`);
  }
  return readFileSync(fullPath, 'utf8');
}

function extract(html: string, pattern: RegExp, label: string) {
  const match = html.match(pattern);
  if (!match) {
    throw new Error(`Unable to find ${label}`);
  }
  return match[1];
}

function extractHtmlLang(html: string) {
  return extract(html, /<html[^>]*lang="([^"]+)"/, 'html lang');
}

// React escapes these characters in text and attribute values.
function escapeHtml(text: string) {
  return text
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#x27;');
}

// The RSC payload in <script> repeats the whole dictionary, so copy checks must skip scripts
// or a section that failed to render would still pass.
function renderedMarkup(html: string) {
  return html.replace(/<script\b[^>]*>[\s\S]*?<\/script>/g, '');
}

// Career totals such as "13년+" or "11+ years" were unsourced and are gone; per-role
// durations ("2년 7개월") carry no "+" and stay.
const careerYearsClaim = /\d+\s*(?:년|years?|yrs?)\s*\+|\d+\+\s*(?:년|years?|yrs?)/i;

// The one allowed career total: the Hero's, computed from resume.experiences (union of months,
// end month counted, gaps excluded). Derived here the same way, so assumes the export was built
// in the current UTC month.
function careerYearsText(locale: Locale) {
  const years = Math.floor(careerMonths(resume.experiences) / 12);
  return dictionaries[locale].hero.careerYears.replace('{years}', String(years));
}

// Stage 0 removed every unverified figure from the experience rows and case studies; a number may
// come back only once the fact sheet confirms it. Each alternative is one kind of figure.
const quantitativeClaim = new RegExp(
  [
    String.raw`(?<![\w.])\d[\d,.]*[ ]?(?:%|％|ms\b|rps\b|[kmg]i?b\b|[x×](?![a-z]))`, // 80%, 45ms, 3,000 RPS, 100kB, 3×
    String.raw`(?<![\w.])\d[\d,.]*(?:\+|[km]\b)`, // 500+, 120K, 5M
    String.raw`\bp(?:50|75|9\d)\b`, // p95 latency
    String.raw`\d[^\n→]{0,8}→[ ]?[^\n\d]{0,3}\d`, // 20분 → 4분, 주 1회 → 일 3회
    String.raw`~[ ]?\d|\bn[ ]?=[ ]?\d`, // ~30%, (n=12)
    String.raw`\bzero\b(?![ -]downtime)`, // zero code changes (not "zero-downtime")
    String.raw`[$₩€¥][ ]?\d`, // money
    // ko units, optionally after 만/천: 50건, 12만명
    String.raw`(?<![\w.])\d[\d,.]*[ ]?(?:만|천)?[ ]?(?:개월|년간|시간|건|명|회|개|대|곳|배|초|분|일|주|원|만)`,
    String.raw`(?<![\w.])\d[\d,.]*\p{sc=Hangul}`, // 5워크스페이스
    // en units and counted nouns: 24h, 0s, 8 weeks, 6-person, 50 pilot cases, 1,200 ETL runs
    String.raw`(?<![\w.])\d[\d,.]*[ -]?(?:s|secs?|seconds?|mins?|minutes?|h|hrs?|hours?|days?|weeks?|months?|years?)\b`,
    String.raw`(?<![\w.])\d[\d,.]*[ -][a-z]`,
  ].join('|'),
  'iu',
);

// Text a reader sees, one element per line, minus what is not a claim: dates, versions, the
// qualitative "0→1", and per-role durations, which render as their own element ("2년 7개월").
function claimText(markup: string) {
  return markup
    .replace(/<(script|style)\b[^>]*>[\s\S]*?<\/\1>/g, '')
    .replace(/<!--[\s\S]*?-->/g, '')
    .replace(/<[^>]+>/g, '\n')
    .replace(/&#x([\da-f]+);/gi, (_, hex: string) => String.fromCodePoint(parseInt(hex, 16)))
    .replace(/&#(\d+);/g, (_, dec: string) => String.fromCodePoint(Number(dec)))
    .replace(/&amp;/g, '&')
    .replace(/\b\d{4}[.-]\d{2}(?:[.-]\d{2})?\b|\b\d{2}-\d{2} — (?:\d{2}-\d{2}\b)?/g, '')
    .replace(/\b(?:Vue|PHP|Next\.js|Node\.js|OAuth|React|Tailwind|Python|Java) ?v?\d+(?:\.\d+)*/gi, '')
    .replace(/0→1/g, '')
    .replace(/^ *(?:\d+ ?(?:년|yr) ?)?(?:\d+ ?(?:개월|mo))? *$/gm, '');
}

// Figures the owner has confirmed (private fact sheet, section F). Exact phrases, so any other
// figure on the home page still fails.
const confirmedHomeFigures = [
  '봇 3개', // Kalron: the three LINE bots (F33)
];

// The legacy toggle counts rows in resume.experiences ("이전 경력 보기 · 3개"); derived the same way.
function legacyToggleText(locale: Locale) {
  const count = resume.experiences.filter((e) => e.legacy).length;
  return dictionaries[locale].common.showOlder.replace('{count}', String(count));
}

function homeClaimText(markup: string, locale: Locale) {
  return [...confirmedHomeFigures, careerYearsText(locale), legacyToggleText(locale)].reduce(
    (text, phrase) => text.replaceAll(phrase, ''),
    claimText(markup),
  );
}

// Owner decision (fact sheet F30): no page, meta tag, JSON-LD, skill, stack or og.png names
// Kubernetes or its tooling. Acronyms are case-sensitive so hashed chunk names cannot match.
const kubernetesClaim = /[Kk]ubernetes|[Kk]arpenter|Argo ?CD|\bK8s\b|\bEKS\b|\bHelm\b/;

function mainOf(relativePath: string) {
  return extract(readExportedHtml(relativePath), /(<main[\s\S]*?<\/main>)/, `${relativePath} main`);
}

// Tags and React's <!-- --> text separators removed, so "13<!-- -->년+" or "13<span>년+" still match.
function textOf(html: string) {
  return html.replace(/<!--[\s\S]*?-->/g, '').replace(/<[^>]+>/g, '');
}

function expectCaseStudyBody(html: string, slug: keyof typeof projectCaseStudies) {
  const markup = renderedMarkup(html);

  expect(markup).toContain(`>${escapeHtml(en.projects.items[slug].title)}</h1>`);
  for (const { value } of projectCaseStudies[slug].content.en.highlights) {
    expect(markup, value).toContain(escapeHtml(value));
  }
}

describe('static export smoke', () => {
  it('renders locale pages with a server-side html lang attribute', () => {
    const html = readExportedHtml('en/index.html');

    expect(extractHtmlLang(html)).toBe('en');
  });

  it('exports only the ko and en locales', () => {
    expect(locales).toEqual(['ko', 'en']);
    for (const removed of ['zh', 'ja']) {
      expect(existsSync(resolve(outDir, removed)), removed).toBe(false);
      expect(readExportedHtml('sitemap.xml'), removed).not.toContain(`/${removed}/`);
    }
  });

  it('marks the redirect root page as noindex', () => {
    const html = readExportedHtml('index.html');

    expect(html).toContain('<meta name="robots" content="noindex, follow"/>');
  });

  it('renders the rail and the evidence sections on the Korean homepage', () => {
    const html = readExportedHtml('ko/index.html');
    const markup = renderedMarkup(html);
    const { items } = ko.experience;

    for (const text of [
      ko.common.skipToContent,
      ko.hero.headline,
      ko.hero.role,
      ko.hero.availability[resume.availability],
      ko.hero.workValue,
      ko.hero.scopeValue,
      ko.now.lede,
      ko.now.flowTitle,
      ko.now.flowWhat,
      ko.now.story.problem,
      ko.now.story.solution,
      ko.now.story.result,
      ko.approach.thesis,
      ko.projects.status.live,
      items.masblue.summary,
      ko.contact.cta,
      ko.contact.githubValue,
      items.ninefive.company,
      items.miso.summary,
    ]) {
      expect(markup, text).toContain(escapeHtml(text));
    }
    for (const { title } of ko.approach.principles) {
      expect(markup, title).toContain(escapeHtml(title));
    }
    // In the Kalron panel the highlighter marks what Ted built: its legend once, and a spoken mark on
    // each built step. In the case sketches it marks the core design: its legend in each caption, and a
    // spoken mark on the four labels (LLM pipeline, settings, staged jobs, tenancy).
    expect(markup.split(`>${ko.now.built}<`)).toHaveLength(2);
    expect(markup.split(`> · ${ko.now.built}<`)).toHaveLength(
      ko.now.steps.filter((step) => step.mine).length + 1,
    );
    expect(markup.split(`>${ko.projects.sketches.legend}<`)).toHaveLength(2 + 1);
    expect(markup.split(`> · ${ko.projects.sketches.legend}<`)).toHaveLength(4 + 1);
    // Every Kalron step renders (a stray `when` would drop a group), and both sketches render with
    // their problem, solution and result lines.
    for (const { label } of ko.now.steps) expect(markup, label).toContain(escapeHtml(label));
    const { momentir, randibot } = ko.projects.sketches;
    for (const label of [
      ...momentir.steps,
      ...randibot.steps.map((step) => step.label),
      ...[momentir, randibot].flatMap(({ problem, solution, result }) => [problem, solution, result]),
    ]) {
      expect(markup, label).toContain(escapeHtml(label));
    }
    expect(markup).toContain(`aria-label="${escapeHtml(ko.common.commandPaletteOpen)}"`);
    expect(markup).toContain(`aria-label="${escapeHtml(ko.common.sectionNavigation)}"`);
    expect(html).toContain('"@type":"CollectionPage"');
    expect(html).toContain(`"name":${JSON.stringify(ko.projects.sectionTitle)}`);
    for (const slug of Object.keys(projectCaseStudies)) {
      expect(markup, slug).toContain(`href="/ko/projects/${slug}/"`);
    }
    const order = ['now', 'work', 'career', 'stack', 'approach', 'contact'].map((id) =>
      markup.indexOf(`<section id="${id}"`),
    );
    expect(order.every((index) => index > 0)).toBe(true);
    expect(order).toEqual([...order].sort((a, b) => a - b));
  });

  it('drops the About, Reading and Interests sections', () => {
    for (const locale of locales) {
      const markup = renderedMarkup(readExportedHtml(`${locale}/index.html`));
      for (const id of ['about', 'reading', 'interests', 'manifesto', 'experience', 'projects']) {
        expect(markup, `${locale} #${id}`).not.toContain(`id="${id}"`);
        expect(markup, `${locale} #${id}`).not.toContain(`#${id}"`);
      }
    }
  });

  it('renders the computed career total and no other years claim on the home page', () => {
    for (const locale of locales) {
      const html = readExportedHtml(`${locale}/index.html`);
      const careerTotal = careerYearsText(locale);
      expect(textOf(renderedMarkup(html)), locale).toContain(careerTotal);
      // The exemption is that exact string: the same copy with any other number still fails.
      expect(careerTotal.replace(/\d+/, '13'), locale).toMatch(careerYearsClaim);
      // Scripts kept on purpose: the RSC payload carries the whole dictionary, hidden copy included.
      expect(textOf(html).replaceAll(careerTotal, ''), locale).not.toMatch(careerYearsClaim);
    }
    expect(readExportedHtml('ko/index.html')).not.toContain('(측정');
  });

  it('renders no unverified figure on the home page or case studies', () => {
    for (const locale of locales) {
      // The rail (the home page's <header>) sits outside <main>, so check from it to the end of main.
      const home = extract(
        readExportedHtml(`${locale}/index.html`),
        /(<header[\s\S]*?<\/main>)/,
        `${locale} home rail and main`,
      );
      const pages = [
        [`${locale} home`, homeClaimText(home, locale)],
        ...Object.keys(projectCaseStudies).map((slug) => [
          `${locale} ${slug}`,
          claimText(mainOf(`${locale}/projects/${slug}/index.html`)),
        ]),
      ];
      expect(home).toContain('id="career"');
      for (const [label, text] of pages) {
        expect(text, label).not.toMatch(quantitativeClaim);
      }
    }
  });

  // Every post is unlisted until the owner rewrites it (src/content/writing/index.ts).
  it('exports no writing page, section, nav entry, JSON-LD or sitemap URL', () => {
    for (const locale of locales) {
      const html = readExportedHtml(`${locale}/index.html`);
      const markup = renderedMarkup(html);
      const { writing } = dictionaries[locale];

      expect(existsSync(resolve(outDir, `${locale}/writing`)), locale).toBe(false);
      expect(markup, locale).not.toContain('id="writing"');
      expect(markup, locale).not.toContain('#writing');
      expect(markup, locale).not.toContain('/writing/');
      expect(html, locale).not.toContain(`"name":${JSON.stringify(writing.sectionTitle)}`);
      // Every page's RSC payload carries the whole dictionary, unlisted entries included.
      for (const { title, summary } of Object.values(writing.items)) {
        expect(claimText(`${title}\n${summary}`), title).not.toMatch(quantitativeClaim);
      }
    }
    expect(readExportedHtml('sitemap.xml')).not.toContain('/writing/');
  });

  it('names no Kubernetes tooling in any exported page or in the source behind og.png', () => {
    // Raw HTML, not textOf(): meta keywords live in attributes, and the RSC payload in scripts.
    const exported = readdirSync(outDir, { recursive: true, encoding: 'utf8' }).filter((file) =>
      /\.(?:html|txt|xml|webmanifest)$/.test(file),
    );
    expect(exported).toContain('ko/index.html');
    for (const file of exported) {
      expect(readExportedHtml(file), file).not.toMatch(kubernetesClaim);
    }
    // og.png text is drawn, not exported as text. Unlisted post bodies are not exported; once a
    // post is listed again, its page falls under the scan above.
    const srcDir = resolve(process.cwd(), 'src');
    const sources = readdirSync(srcDir, { recursive: true, encoding: 'utf8' }).filter(
      (file) => /\.(?:tsx?|css)$/.test(file) && !file.startsWith('content/writing/posts/'),
    );
    expect(sources).toContain('content/resume.ts');
    for (const file of sources) {
      expect(readFileSync(resolve(srcDir, file), 'utf8'), file).not.toMatch(kubernetesClaim);
    }
  });

  it('keeps the writing route folder in step with the listed posts', () => {
    // output: 'export' rejects an empty generateStaticParams, so the route hides in _writing
    // while no post is listed (src/content/writing/index.ts).
    const routeDir = (name: string) =>
      existsSync(resolve(process.cwd(), `src/app/(site)/[locale]/${name}`));
    const listed = listedWritingIds.length > 0;

    expect(routeDir('writing'), 'rename _writing to writing when a post is listed').toBe(listed);
    expect(routeDir('_writing'), 'rename writing to _writing when no post is listed').toBe(!listed);
  });

  it('emits refreshed homepage metadata for the English locale', () => {
    const html = readExportedHtml('en/index.html');
    const description = escapeHtml(en.meta.description);

    expect(html).toContain(`<meta name="description" content="${description}"/>`);
    expect(html).toContain(`<meta property="og:description" content="${description}"/>`);
    expect(html).toContain('<meta property="og:type" content="website"/>');
    expect(html).toContain(`<meta property="og:image" content="${site}/en/og.png"/>`);
    expect(html).toContain(`<meta name="twitter:image" content="${site}/en/og.png"/>`);
    expect(existsSync(resolve(outDir, 'en/og.png'))).toBe(true);
    expect(html).toContain('<link rel="manifest" href="/manifest.webmanifest"/>');
    expect(html).toContain('/apple-touch-icon.png');
  });

  it('exports the Momentir case study page', () => {
    const html = readExportedHtml('en/projects/momentir/index.html');
    const title = escapeHtml(en.projects.items.momentir.title);

    expectCaseStudyBody(html, 'momentir');
    expect(html).toContain(
      `<meta property="og:image" content="${site}/en/projects/momentir/og.png"/>`,
    );
    expect(html).toContain(
      `<meta name="twitter:image" content="${site}/en/projects/momentir/og.png"/>`,
    );
    expect(html).toContain(`<meta property="og:image:alt" content="${title}"/>`);
    expect(html).toContain(`"image":"${site}/en/projects/momentir/og.png"`);
  });

  it('exports the FLFI fintech platform case study page', () => {
    expectCaseStudyBody(readExportedHtml('en/projects/flfi-lending/index.html'), 'flfi-lending');
  });

  // Canonical, og:url and hreflang must agree on every localized page.
  for (const route of localizedRoutes) {
    for (const locale of locales) {
      it(`emits consistent locale metadata for /${locale}/${route}`, () => {
        const html = readExportedHtml(`${locale}/${route}index.html`);
        const urlFor = (lang: string) => `${site}/${lang}/${route}`;
        const alternates = [
          ...html.matchAll(/<link rel="alternate" hreflang="([^"]+)" href="([^"]+)"/gi),
        ].map((match) => [match[1], match[2]]);
        const expectedAlternates = [
          ...locales.map((lang) => [lang, urlFor(lang)]),
          ['x-default', urlFor('ko')],
        ];

        expect(extractHtmlLang(html)).toBe(locale);
        expect(extract(html, /<link rel="canonical" href="([^"]+)"/, 'canonical')).toBe(
          urlFor(locale),
        );
        expect(extract(html, /<meta property="og:url" content="([^"]+)"/, 'og:url')).toBe(
          urlFor(locale),
        );
        expect(alternates).toHaveLength(expectedAlternates.length);
        expect(alternates).toEqual(expect.arrayContaining(expectedAlternates));
      });
    }
  }

  it('lists every localized page in the sitemap and links it from robots.txt', () => {
    const sitemap = readExportedHtml('sitemap.xml');

    for (const route of localizedRoutes) {
      for (const locale of locales) {
        expect(sitemap).toContain(`<loc>${site}/${locale}/${route}</loc>`);
      }
    }
    expect(readExportedHtml('robots.txt').split('\n')).toContain(`Sitemap: ${site}/sitemap.xml`);
  });

  it('points every og:image and twitter:image at an exported .png file', () => {
    // GitHub Pages derives Content-Type from the extension, so extensionless images break previews.
    const htmlFiles = readdirSync(outDir, { recursive: true, encoding: 'utf8' }).filter((file) =>
      file.endsWith('.html'),
    );
    const imageUrls = htmlFiles.flatMap((file) =>
      [
        ...readExportedHtml(file).matchAll(
          /<meta (?:property="og:image"|name="twitter:image") content="([^"]+)"/g,
        ),
      ].map((match) => match[1]),
    );

    expect(imageUrls.length).toBeGreaterThan(0);
    for (const imageUrl of imageUrls) {
      const { pathname } = new URL(imageUrl);
      const file = resolve(outDir, `.${pathname}`);
      expect(pathname).toMatch(/\.png$/);
      expect(existsSync(file), pathname).toBe(true);
      expect(readFileSync(file).subarray(1, 4).toString(), pathname).toBe('PNG');
    }
  });

  it('exports manifest and favicon assets', () => {
    expect(existsSync(resolve(outDir, 'manifest.webmanifest'))).toBe(true);
    expect(existsSync(resolve(outDir, 'favicon.svg'))).toBe(true);
    expect(existsSync(resolve(outDir, 'favicon-32x32.png'))).toBe(true);
    expect(existsSync(resolve(outDir, 'apple-touch-icon.png'))).toBe(true);
    expect(existsSync(resolve(outDir, 'icon-192.png'))).toBe(true);
    expect(existsSync(resolve(outDir, 'icon-512.png'))).toBe(true);
  });
});
