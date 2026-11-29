import { existsSync, readdirSync, readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { describe, expect, it } from 'vitest';
import en from '../src/content/i18n/en';
import ko from '../src/content/i18n/ko';
import { projectCaseStudies } from '../src/content/projects';
import { locales } from '../src/lib/i18n';

const outDir = resolve(process.cwd(), 'out');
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
      ko.hero.mastheadLabel,
      ko.experience.timelineLabel,
      ko.about.outcomesTitle,
      ko.about.outcomes[0].value,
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
    expect(sitemap).not.toMatch(/\/(en|zh|ja)\/writing\//);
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
