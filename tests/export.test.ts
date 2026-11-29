import { existsSync, readdirSync, readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { describe, expect, it } from 'vitest';
import en from '../src/content/i18n/en';
import ko from '../src/content/i18n/ko';
import { projectCaseStudies } from '../src/content/projects';
import { careerMonths, resume } from '../src/content/resume';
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

function collectMetadata(html: string) {
  return {
    title: extract(html, /<title>([^<]+)<\/title>/, 'title'),
    description: extract(html, /<meta name="description" content="([^"]+)"/, 'description'),
    canonical: extract(html, /<link rel="canonical" href="([^"]+)"/, 'canonical'),
    ogTitle: extract(html, /<meta property="og:title" content="([^"]+)"/, 'og:title'),
    ogDescription: extract(
      html,
      /<meta property="og:description" content="([^"]+)"/,
      'og:description',
    ),
    ogType: extract(html, /<meta property="og:type" content="([^"]+)"/, 'og:type'),
    articlePublishedTime: extract(
      html,
      /<meta property="article:published_time" content="([^"]+)"/,
      'article:published_time',
    ),
    twitterCard: extract(html, /<meta name="twitter:card" content="([^"]+)"/, 'twitter:card'),
  };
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

// Stage 0 removed every unverified figure from experience bullets and case studies; a number may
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
  '3개 봇', // Kalron: the three LINE bots (F33)
];

function homeClaimText(markup: string, locale: Locale) {
  return [...confirmedHomeFigures, careerYearsText(locale)].reduce(
    (text, phrase) => text.replaceAll(phrase, ''),
    claimText(markup),
  );
}

// Posts also carry numbered headings ("2. i18n"), and a few figures that
// describe this repository or are idiom rather than career claims. Exact phrases, so any other
// figure in a post still fails.
const postFigureExemptions = [
  '4개 언어', // the site's locales when the post was written (summary and body)
  '4-locale',
  '4개의 TypeScript', // the dictionary files when the post was written
  '나머지 3개 locale',
  '0에서 구축', // "from scratch"
];

function postClaimText(markup: string) {
  return postFigureExemptions
    .reduce((text, phrase) => text.replaceAll(phrase, ''), claimText(markup))
    .replace(/^[ \t]*\d+\. /gm, '');
}

// Slugs the Korean home page lists, in list order. The export must hold exactly these posts.
function listedWritingSlugs() {
  const markup = renderedMarkup(readExportedHtml('ko/index.html'));
  const list = extract(markup, /<section id="writing"[\s\S]*?(<ol[\s\S]*?<\/ol>)/, 'writing list');
  return [...list.matchAll(/href="\/ko\/writing\/([^/"]+)\/"/g)].map((m) => m[1]);
}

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

  it('renders localized navigation affordances on the Korean homepage', () => {
    const html = readExportedHtml('ko/index.html');
    const markup = renderedMarkup(html);
    const { items } = ko.experience;

    for (const text of [
      ko.common.skipToContent,
      ko.hero.role,
      ko.hero.tagline,
      ko.experience.timelineLabel,
      ko.about.impact,
      ko.hero.ctaProjects,
      ko.nav.manifesto,
      ko.projects.status.live,
      items.masblue.summary,
      ko.contact.githubValue,
      items.ninefive.company,
      items.miso.bullets[0],
    ]) {
      expect(markup, text).toContain(escapeHtml(text));
    }
    expect(markup).toContain(`aria-label="${escapeHtml(ko.common.commandPaletteOpen)}"`);
    expect(html).toContain('"@type":"CollectionPage"');
    expect(html).toContain(`"name":${JSON.stringify(ko.projects.sectionTitle)}`);
    expect(html).toContain(`"name":${JSON.stringify(ko.writing.sectionTitle)}`);
    expect(html).toContain('/ko/projects/flfi-lending/');
    expect(html.indexOf('id="skills"')).toBeLessThan(html.indexOf('id="writing"'));
    expect(html.indexOf('id="writing"')).toBeLessThan(html.indexOf('id="manifesto"'));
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

  it('renders no unverified figure on the home page, case studies or listed posts', () => {
    const posts = listedWritingSlugs();
    expect(posts.length).toBeGreaterThan(0);
    for (const locale of locales) {
      // The writing list repeats post titles and summaries, which the post pages below cover.
      const home = mainOf(`${locale}/index.html`).replace(
        /<section id="writing"[\s\S]*?<\/section>/,
        '',
      );
      const pages = [
        [`${locale} home`, homeClaimText(home, locale)],
        ...Object.keys(projectCaseStudies).map((slug) => [
          `${locale} ${slug}`,
          claimText(mainOf(`${locale}/projects/${slug}/index.html`)),
        ]),
        ...posts.map((slug) => [
          `${locale} writing/${slug}`,
          postClaimText(mainOf(`${locale}/writing/${slug}/index.html`)),
        ]),
      ];
      expect(home).toContain('id="experience"');
      for (const [label, text] of pages) {
        expect(text, label).not.toMatch(quantitativeClaim);
      }
    }
  });

  it('lists writing posts newest first and leaves out unlisted ones', () => {
    const markup = renderedMarkup(readExportedHtml('ko/index.html'));
    const list = extract(markup, /<section id="writing"[\s\S]*?(<ol[\s\S]*?<\/ol>)/, 'writing list');
    const slugs = listedWritingSlugs();
    const dates = [...list.matchAll(/<time dateTime="([^"]+)"/g)].map((m) => m[1]);
    const listed = Object.keys(ko.writing.items).filter((slug) => slug !== 'blue-green');

    expect([...slugs].sort()).toEqual([...listed].sort());
    expect(dates).toHaveLength(slugs.length);
    expect(dates).toEqual([...dates].sort().reverse());
  });

  it('exports no page for the unlisted blue-green post', () => {
    for (const locale of locales) {
      expect(existsSync(resolve(outDir, `${locale}/writing/blue-green`)), locale).toBe(false);
      expect(readExportedHtml(`${locale}/index.html`), locale).not.toContain(
        '/writing/blue-green/',
      );
      expect(readdirSync(resolve(outDir, `${locale}/writing`)).sort(), locale).toEqual(
        listedWritingSlugs().sort(),
      );
      // Every page's RSC payload carries the whole dictionary, unlisted entries included.
      const { title, summary } = dictionaries[locale].writing.items['blue-green'];
      expect(`${title}\n${summary}`, locale).not.toMatch(quantitativeClaim);
    }
    expect(readExportedHtml('sitemap.xml')).not.toContain('blue-green');
  });

  it('emits refreshed homepage metadata for the English locale', () => {
    const html = readExportedHtml('en/index.html');
    const description = escapeHtml(en.meta.description);

    expect(html).toContain(`<meta name="description" content="${description}"/>`);
    expect(html).toContain(`<meta property="og:description" content="${description}"/>`);
    expect(html).toContain('<meta property="og:type" content="website"/>');
    expect(html).toContain(`<meta property="og:image" content="${site}/og.png"/>`);
    expect(html).toContain(`<meta name="twitter:image" content="${site}/og.png"/>`);
    expect(html).toContain('<link rel="manifest" href="/manifest.webmanifest"/>');
    expect(html).toContain('/apple-touch-icon.png');
  });

  it('emits localized metadata for English writing detail pages', () => {
    const html = readExportedHtml('en/writing/this-site/index.html');
    const title = escapeHtml(en.writing.items['this-site'].title);
    const summary = escapeHtml(en.writing.items['this-site'].summary);

    expect(collectMetadata(html)).toEqual({
      articlePublishedTime: '2026-04-15',
      canonical: `${site}/ko/writing/this-site/`,
      description: summary,
      ogDescription: summary,
      ogTitle: title,
      ogType: 'article',
      title,
      twitterCard: 'summary_large_image',
    });
    expect(html).toContain(
      `<meta property="og:image" content="${site}/en/writing/this-site/og.png"/>`,
    );
    expect(html).toContain(
      `<meta name="twitter:image" content="${site}/en/writing/this-site/og.png"/>`,
    );
    expect(html).toContain(`<meta property="og:image:alt" content="${title}"/>`);
  });

  it('declares Korean-only writing bodies as Korean, not as translations', () => {
    const html = readExportedHtml('en/writing/this-site/index.html');
    const koHtml = readExportedHtml('ko/writing/this-site/index.html');

    expect(extractHtmlLang(html)).toBe('en');
    expect(html).toMatch(/<div lang="ko" class="mt-12 /);
    // Match rendered text only; the RSC payload carries the whole dictionary.
    expect(html).toContain(`>${escapeHtml(en.writing.writtenInKorean)}</p>`);
    expect(html).toContain(
      `<meta property="og:url" content="${site}/ko/writing/this-site/"/>`,
    );
    expect(html).not.toContain('<link rel="alternate" hrefLang=');
    expect(html).not.toContain('og:locale:alternate');
    // Only the canonical /ko/ page carries the BlogPosting entity.
    expect(html).not.toContain('"@type":"BlogPosting"');
    expect(koHtml).toMatch(/"@type":"BlogPosting"[^<]*"inLanguage":"ko"/);
    expect(koHtml).toContain(`"image":"${site}/ko/writing/this-site/og.png"`);

    expect(extract(koHtml, /<link rel="canonical" href="([^"]+)"/, 'canonical')).toBe(
      `${site}/ko/writing/this-site/`,
    );
    expect(koHtml).not.toContain(`>${escapeHtml(ko.writing.writtenInKorean)}</p>`);
  });

  it('lists only the Korean URL of each writing post in the sitemap', () => {
    const sitemap = readExportedHtml('sitemap.xml');

    expect(sitemap).toContain(`<loc>${site}/ko/writing/this-site/</loc>`);
    expect(sitemap).not.toMatch(/\/en\/writing\//);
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
