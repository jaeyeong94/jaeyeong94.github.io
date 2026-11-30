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
  await expect(page.getByRole('heading', { level: 1, name: en.hero.headline })).toBeVisible();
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

test('renders the rail and the evidence sections on the Korean homepage', async ({ page }) => {
  await page.goto('/ko/');

  const rail = page.getByRole('banner');
  const sectionNav = page.getByRole('navigation', { name: ko.common.sectionNavigation });
  await expect(page.getByText(ko.common.skipToContent)).toBeVisible();
  await expect(rail.getByRole('heading', { level: 1, name: ko.hero.headline })).toBeVisible();
  await expect(rail.getByText(`${ko.hero.role} · ${careerYearsText.ko}`)).toBeVisible();
  await expect(rail.getByText(ko.hero.availability[resume.availability])).toBeVisible();
  await expect(rail.getByRole('link', { name: ko.contact.sectionTitle })).toHaveAttribute(
    'href',
    '#contact',
  );
  await expect(rail.getByRole('button', { name: ko.common.commandPaletteOpen })).toBeVisible();
  await expect(sectionNav.getByRole('link', { name: ko.now.sectionTitle })).toHaveAttribute(
    'aria-current',
    'location',
  );

  const now = page.locator('#now');
  await expect(now.getByText(ko.now.lede)).toBeVisible();
  await expect(now.getByText(ko.now.flowTitle)).toBeVisible();
  // The highlighter's legend, then a spoken mark on each step Ted built and on no other.
  await expect(now.getByText(ko.now.built, { exact: true })).toBeVisible();
  await expect(now.getByText(`· ${ko.now.built}`, { exact: true })).toHaveCount(
    ko.now.steps.filter((step) => step.mine).length,
  );
  await expect(now.locator('li .hl')).toHaveCount(ko.now.steps.filter((step) => step.mine).length);
  for (const slug of Object.keys(projectCaseStudies) as ProjectCaseStudyId[]) {
    await expect(
      page.locator('#work').getByRole('link', { name: ko.projects.items[slug].title, exact: true }),
    ).toHaveAttribute('href', `/ko/projects/${slug}/`);
  }
  await expect(page.locator('#work').getByText(ko.projects.status.live).first()).toBeVisible();
  await expect(page.locator('#approach').getByText(ko.approach.thesis)).toBeVisible();
  await expect(page.getByRole('heading', { name: ko.contact.sectionTitle })).toBeVisible();
  for (const removed of ['#about', '#reading', '#interests']) {
    await expect(page.locator(removed), removed).toHaveCount(0);
  }

  await expect(page.locator('meta[property="og:type"]')).toHaveAttribute('content', 'website');
  await expect(page.locator('meta[property="og:image"]')).toHaveAttribute(
    'content',
    `${site}/ko/og.png`,
  );
  await expect(page.locator('meta[name="twitter:image"]')).toHaveAttribute(
    'content',
    `${site}/ko/og.png`,
  );
  await expect(page.locator('link[rel="manifest"]')).toHaveAttribute(
    'href',
    '/manifest.webmanifest',
  );
  const jsonLdEntries = await page.locator('script[type="application/ld+json"]').allTextContents();
  expect(
    jsonLdEntries.some(
      (entry) =>
        entry.includes('"@type":"CollectionPage"') && entry.includes('/ko/projects/flfi-lending/'),
    ),
  ).toBe(true);
  expect(
    jsonLdEntries.some(
      (entry) => entry.includes('"@type":"Person"') && entry.includes(`"image":"${site}/og.png"`),
    ),
  ).toBe(true);
  await expect(
    page.locator('#career').getByText(ko.experience.items.masblue.summary).last(),
  ).toBeVisible();
});

test('marks the section in view in the rail', async ({ page }) => {
  await page.goto('/ko/');

  const sectionNav = page.getByRole('navigation', { name: ko.common.sectionNavigation });
  await sectionNav.getByRole('link', { name: ko.experience.sectionTitle }).click();
  await expect(sectionNav.getByRole('link', { name: ko.experience.sectionTitle })).toHaveAttribute(
    'aria-current',
    'location',
  );
  await expect(sectionNav.locator('[aria-current]')).toHaveCount(1);
});

test.describe('on a phone', () => {
  test.use({ viewport: { width: 390, height: 844 } });

  test('swaps the rail navigation for the top bar menu', async ({ page }) => {
    await page.goto('/ko/');

    await expect(page.getByRole('navigation', { name: ko.common.sectionNavigation })).toBeHidden();
    await expect(page.getByRole('heading', { level: 1, name: ko.hero.headline })).toBeVisible();
    const menu = page.getByRole('button', { name: ko.common.openMenu });
    await menu.click();
    const mobileNav = page.getByRole('navigation', { name: ko.common.mobileNavigation });
    await expect(mobileNav.getByRole('link', { name: ko.approach.sectionTitle })).toBeVisible();
    await mobileNav.getByRole('link', { name: ko.approach.sectionTitle }).click();
    await expect(mobileNav).toBeHidden();
    // The pencil notes stack vertically; nothing may scroll sideways.
    expect(
      await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth),
    ).toBe(true);
  });
});

test('renders a print-friendly resume view on the Korean homepage', async ({ page }) => {
  await page.goto('/ko/');
  await page.emulateMedia({ media: 'print' });

  const experience = page.locator('#career');
  const { items } = ko.experience;
  await expect(
    page.locator('.resume-print-only').locator(`a[href="${resume.profile.github}"]`),
  ).toBeVisible();
  await expect(experience.getByText(items.masblue.summary).first()).toBeVisible();
  await expect(experience.getByText(items.dio.summary).first()).toBeVisible();
  await expect(experience.getByText(items.ninefive.company).first()).toBeVisible();
  await expect(experience.getByText(items.miso.summary).first()).toBeVisible();
  await expect(experience.getByText(stackOf('dio')).first()).toBeVisible();
  await expect(experience.getByText(stackOf('miso')).first()).toBeVisible();
  // Print renders every row, including the collapsed older group; it must not bring back dropped claims.
  const printedText = await page.locator('body').innerText();
  expect(printedText).toContain(careerYearsText.ko);
  expect(printedText.replaceAll(careerYearsText.ko, '')).not.toMatch(careerYearsClaim);
  expect(printedText).not.toContain('(측정');
  await expect(page.getByRole('link', { name: ko.contact.sectionTitle })).toBeHidden();
  await expect(page.getByRole('heading', { name: ko.contact.sectionTitle })).toBeHidden();
  await expect(page.getByRole('heading', { name: ko.approach.sectionTitle })).toBeHidden();
  await expect(page.getByRole('heading', { name: ko.hero.headline })).toBeVisible();

  for (const locale of locales) {
    await page.goto(`/${locale}/`);
    const text = await page.locator('body').innerText();
    expect(text, locale).toContain(careerYearsText[locale]);
    expect(text.replaceAll(careerYearsText[locale], ''), locale).not.toMatch(careerYearsClaim);
  }
});

test('orders experience rows by start date, newest first', async ({ page }) => {
  await page.goto('/ko/');

  // Two lists: freelance (in full) first, then employment (compact). Each is newest first.
  const lists = page.locator('#career ol[reversed]');
  const freelance = resume.experiences.filter((e) => e.type === 'freelance').length;
  const expectNewestFirst = async () => {
    await expect(lists.first().locator('article').first()).toBeVisible();
    const groups = await lists.evaluateAll((ols) =>
      ols.map((ol) =>
        [...ol.querySelectorAll('article')].map((row) =>
          row.querySelector('time')?.getAttribute('datetime'),
        ),
      ),
    );
    expect(groups).toHaveLength(2);
    expect(groups[0]).toHaveLength(freelance);
    for (const starts of groups) {
      expect(starts.every(Boolean)).toBe(true);
      expect(starts).toEqual([...starts].sort().reverse());
    }
    return groups.flat().length;
  };

  const legacy = resume.experiences.filter((e) => e.legacy).length;
  expect(await expectNewestFirst()).toBe(resume.experiences.length - legacy);
  const toggle = page.getByRole('button', {
    name: ko.common.showOlder.replace('{count}', String(legacy)),
  });
  await expect(toggle).toHaveAttribute('aria-expanded', 'false');
  await toggle.click();
  await expect(page.getByRole('button', { name: ko.common.hideOlder })).toHaveAttribute(
    'aria-expanded',
    'true',
  );
  expect(await expectNewestFirst()).toBe(resume.experiences.length);
});

// Every post is unlisted until the owner rewrites it (src/content/writing/index.ts).
test('hides writing while no post is listed', async ({ page }) => {
  for (const slug of Object.keys(ko.writing.items)) {
    expect((await page.request.get(`/ko/writing/${slug}/`)).status(), slug).toBe(404);
  }

  await page.goto('/ko/');
  await expect(page.locator('#writing')).toHaveCount(0);
  await expect(page.locator('a[href="/ko/#writing"]')).toHaveCount(0);
  await page.getByRole('button', { name: ko.common.commandPaletteOpen }).click();
  await expect(page.getByRole('option', { name: ko.now.sectionTitle, exact: true })).toBeVisible();
  await expect(
    page.getByRole('option', { name: ko.writing.sectionTitle, exact: true }),
  ).toHaveCount(0);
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
