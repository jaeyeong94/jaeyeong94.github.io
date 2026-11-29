import { expect, test, type Page } from '@playwright/test';
import en from '../../src/content/i18n/en';
import ko from '../../src/content/i18n/ko';
import { projectCaseStudies, type ProjectCaseStudyId } from '../../src/content/projects';
import { careerMonths, resume, type ExperienceId } from '../../src/content/resume';
import { locales } from '../../src/lib/i18n';

// Copy comes from the dictionaries so editing a string does not break these tests.
// Same fallback as src/lib/seo.ts.
const site = process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, '') || 'https://jaeyeong.me';

// Career totals such as "13년+" or "11+ years" were unsourced and are gone; per-role
// durations stay. The one exception is the Hero's total, computed from resume.experiences.
const careerYearsClaim = /\d+\s*(?:년|years?|yrs?)\s*\+|\d+\+\s*(?:년|years?|yrs?)/i;
const careerYears = Math.floor(careerMonths(resume.experiences) / 12);
const careerYearsText = {
  ko: ko.hero.careerYears.replace('{years}', String(careerYears)),
  en: en.hero.careerYears.replace('{years}', String(careerYears)),
};

function stackOf(id: ExperienceId) {
  const experience = resume.experiences.find((item) => item.id === id);
  if (!experience) throw new Error(`Unknown experience: ${id}`);
  return experience.stack.join(' · ');
}

async function expectCaseStudy(page: Page, slug: ProjectCaseStudyId) {
  const title = en.projects.items[slug].title;

  await page.goto(`/en/projects/${slug}/`);

  await expect(page.getByRole('heading', { name: title, exact: true })).toBeVisible();
  await expect(page.locator('link[rel="canonical"]')).toHaveAttribute(
    'href',
    `${site}/en/projects/${slug}/`,
  );
  for (const highlight of projectCaseStudies[slug].content.en.highlights) {
    await expect(page.getByText(highlight.value).first()).toBeVisible();
  }

  const jsonLdEntries = await page.locator('script[type="application/ld+json"]').allTextContents();
  expect(
    jsonLdEntries.some(
      (entry) =>
        entry.includes('"@type":"Article"') &&
        entry.includes(`"headline":${JSON.stringify(title)}`) &&
        entry.includes(`/en/projects/${slug}/og.png`),
    ),
  ).toBe(true);
}

test('redirects root requests using the browser locale', async ({ page }) => {
  await page.goto('/');

  await page.waitForURL('**/en/');
  await expect(page.locator('html')).toHaveAttribute('lang', 'en');
  await expect(page.getByRole('link', { name: en.meta.brandName })).toBeVisible();
  await expect(page.getByRole('button', { name: en.common.commandPaletteOpen })).toBeVisible();
});

test.describe('with a Japanese-only browser', () => {
  test.use({ locale: 'ja-JP' });

  test('redirects root requests to the English page', async ({ page }) => {
    await page.goto('/');

    await page.waitForURL('**/en/');
    await expect(page.locator('html')).toHaveAttribute('lang', 'en');
  });
});

test('renders localized navigation affordances on the Korean homepage', async ({ page }) => {
  await page.goto('/ko/');

  const about = page.locator('#about');
  await expect(page.getByText(ko.common.skipToContent)).toBeVisible();
  await expect(page.getByRole('button', { name: ko.common.commandPaletteOpen })).toBeVisible();
  await expect(page.getByRole('heading', { name: ko.writing.sectionTitle, exact: true })).toBeVisible();
  await expect(page.getByText(ko.hero.role)).toBeVisible();
  await expect(page.getByText(careerYearsText.ko)).toBeVisible();
  await expect(about.getByText(ko.about.impact)).toBeVisible();
  await expect(about.getByText(ko.about.philosophy2).first()).toBeVisible();
  await expect(page.getByRole('link', { name: ko.hero.ctaProjects })).toBeVisible();
  await expect(page.getByRole('link', { name: ko.nav.manifesto })).toBeVisible();
  // Scoped: the Kalron bullet in the print-only list also contains this phrase.
  await expect(page.locator('#projects').getByText(ko.projects.status.live).first()).toBeVisible();
  await expect(page.locator('meta[property="og:type"]')).toHaveAttribute('content', 'website');
  await expect(page.locator('meta[property="og:image"]')).toHaveAttribute('content', `${site}/og.png`);
  await expect(page.locator('meta[name="twitter:image"]')).toHaveAttribute(
    'content',
    `${site}/og.png`,
  );
  await expect(page.locator('link[rel="manifest"]')).toHaveAttribute('href', '/manifest.webmanifest');
  const jsonLdEntries = await page.locator('script[type="application/ld+json"]').allTextContents();
  expect(
    jsonLdEntries.some(
      (entry) =>
        entry.includes('"@type":"CollectionPage"') &&
        entry.includes('/ko/projects/flfi-lending/'),
    ),
  ).toBe(true);
  expect(
    jsonLdEntries.some(
      (entry) => entry.includes('"@type":"Person"') && entry.includes(`"image":"${site}/og.png"`),
    ),
  ).toBe(true);
  await expect(
    page.locator('#experience').getByText(ko.experience.items.masblue.summary).last(),
  ).toBeVisible();
});

test('renders a print-friendly resume view on the Korean homepage', async ({ page }) => {
  await page.goto('/ko/');
  await page.emulateMedia({ media: 'print' });

  const experience = page.locator('#experience');
  const { items } = ko.experience;
  await expect(
    page.locator('.resume-print-only').locator(`a[href="${resume.profile.github}"]`),
  ).toBeVisible();
  await expect(experience.getByText(items.masblue.summary).first()).toBeVisible();
  await expect(
    experience.locator('li').filter({ hasText: items.dio.bullets[1] }).first(),
  ).toBeVisible();
  await expect(experience.getByText(items.ninefive.company).first()).toBeVisible();
  await expect(experience.getByText(items.miso.bullets[0]).first()).toBeVisible();
  await expect(experience.getByText(stackOf('dio')).first()).toBeVisible();
  await expect(experience.getByText(stackOf('miso')).first()).toBeVisible();
  // Print expands collapsed bullets, so it must not bring back claims the screen dropped.
  const printedText = await page.locator('body').innerText();
  expect(printedText).toContain(careerYearsText.ko);
  expect(printedText.replaceAll(careerYearsText.ko, '')).not.toMatch(careerYearsClaim);
  expect(printedText).not.toContain('(측정');
  await expect(page.getByRole('link', { name: ko.hero.ctaProjects })).toBeHidden();
  await expect(page.getByRole('heading', { name: ko.contact.sectionTitle })).toBeHidden();
  await expect(page.getByRole('heading', { name: ko.manifesto.sectionTitle })).toBeHidden();

  for (const locale of locales) {
    await page.goto(`/${locale}/`);
    const text = await page.locator('body').innerText();
    expect(text, locale).toContain(careerYearsText[locale]);
    expect(text.replaceAll(careerYearsText[locale], ''), locale).not.toMatch(careerYearsClaim);
  }
});

test('orders experience rows by start date, newest first, within each group', async ({ page }) => {
  await page.goto('/ko/');

  const groups = page.locator('#experience ol[reversed]');
  const expectNewestFirst = async () => {
    await expect(groups.first()).toBeVisible();
    for (const group of await groups.all()) {
      const starts = await group
        .locator('article')
        .evaluateAll((rows) => rows.map((row) => row.querySelector('time')?.getAttribute('datetime')));
      expect(starts.length).toBeGreaterThan(0);
      expect(starts.every(Boolean)).toBe(true);
      expect(starts).toEqual([...starts].sort().reverse());
    }
  };

  await expectNewestFirst();
  await page.getByRole('button', { name: ko.common.showOlder }).click();
  await expect(page.getByRole('button', { name: ko.common.hideOlder })).toBeVisible();
  await expectNewestFirst();
});

test('emits article metadata and structured data for writing detail pages', async ({ page }) => {
  const title = en.writing.items['this-site'].title;

  await page.goto('/en/writing/this-site/');

  await expect(page.getByRole('heading', { name: title, exact: true })).toBeVisible();
  await expect(page.getByText(en.writing.writtenInKorean)).toBeVisible();
  await expect(page.locator('link[rel="canonical"]')).toHaveAttribute(
    'href',
    `${site}/ko/writing/this-site/`,
  );
  await expect(page.locator('link[rel="alternate"][hreflang]')).toHaveCount(0);
  await expect(page.locator('meta[property="og:type"]')).toHaveAttribute('content', 'article');
  await expect(page.locator('meta[property="og:image"]')).toHaveAttribute(
    'content',
    `${site}/en/writing/this-site/og.png`,
  );
  await expect(page.locator('meta[name="twitter:image"]')).toHaveAttribute(
    'content',
    `${site}/en/writing/this-site/og.png`,
  );
  const ogImage = await page.request.get('/en/writing/this-site/og.png');
  expect(ogImage.ok()).toBe(true);
  expect(ogImage.headers()['content-type']).toBe('image/png');

  const jsonLd = () => page.locator('script[type="application/ld+json"]').allTextContents();
  // Non-ko variants canonicalize to /ko/, which alone carries the BlogPosting entity.
  expect((await jsonLd()).some((entry) => entry.includes('"@type":"BlogPosting"'))).toBe(false);

  await page.goto('/ko/writing/this-site/');
  expect(
    (await jsonLd()).some(
      (entry) =>
        entry.includes('"@type":"BlogPosting"') &&
        entry.includes(`"headline":${JSON.stringify(ko.writing.items['this-site'].title)}`) &&
        entry.includes('"inLanguage":"ko"') &&
        entry.includes('/ko/writing/this-site/og.png'),
    ),
  ).toBe(true);
});

test('renders the Randibot case study page', async ({ page }) => {
  await expectCaseStudy(page, 'randibot');
  await expect(page.getByRole('link', { name: en.projects.viewSite })).toBeVisible();
});

test('renders the Momentir case study page', async ({ page }) => {
  await expectCaseStudy(page, 'momentir');
  await expect(page.locator('meta[property="og:image"]')).toHaveAttribute(
    'content',
    `${site}/en/projects/momentir/og.png`,
  );
  await expect(page.locator('meta[name="twitter:image"]')).toHaveAttribute(
    'content',
    `${site}/en/projects/momentir/og.png`,
  );
  await expect(page.getByRole('link', { name: en.projects.viewSite })).toBeVisible();
});

test('renders the FLFI fintech platform case study page', async ({ page }) => {
  await expectCaseStudy(page, 'flfi-lending');
});

test('serves the exported not-found page', async ({ page }) => {
  await page.goto('/404/');

  await expect(page.getByRole('heading', { name: ko.common.notFoundTitle })).toBeVisible();
  await expect(page.getByRole('link', { name: ko.common.backHome })).toBeVisible();
});

test('sends old zh and ja links to the English page at the same path', async ({ page }) => {
  // `serve` answers missing paths with out/404.html and status 404, as GitHub Pages does.
  // 'commit': the 404 page redirects while it is still loading.
  const response = await page.goto('/zh/', { waitUntil: 'commit' });
  expect(response?.status()).toBe(404);
  await page.waitForURL('**/en/');
  await expect(page.locator('html')).toHaveAttribute('lang', 'en');

  await page.goto('/ja/projects/momentir/?ref=share#main-content', { waitUntil: 'commit' });
  await page.waitForURL(
    (url) =>
      url.pathname === '/en/projects/momentir/' &&
      url.search === '?ref=share' &&
      url.hash === '#main-content',
  );
  await expect(
    page.getByRole('heading', { name: en.projects.items.momentir.title, exact: true }),
  ).toBeVisible();
});
