import { expect, test, type Page } from '@playwright/test';
import en from '../../src/content/i18n/en';
import ko from '../../src/content/i18n/ko';
import { projectCaseStudies, type ProjectCaseStudyId } from '../../src/content/projects';
import { resume, type ExperienceId } from '../../src/content/resume';

// Copy comes from the dictionaries so editing a string does not break these tests.
// Same fallback as src/lib/seo.ts.
const site = process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, '') || 'https://jaeyeong.me';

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

test('renders localized navigation affordances on the Korean homepage', async ({ page }) => {
  await page.goto('/ko/');

  const about = page.locator('#about');
  await expect(page.getByText(ko.common.skipToContent)).toBeVisible();
  await expect(page.getByRole('button', { name: ko.common.commandPaletteOpen })).toBeVisible();
  await expect(page.getByRole('heading', { name: ko.writing.sectionTitle, exact: true })).toBeVisible();
  await expect(about.getByText(ko.about.outcomesTitle).last()).toBeVisible();
  await expect(about.getByText(ko.about.outcomes[0].value, { exact: true }).last()).toBeVisible();
  await expect(about.getByText(ko.about.philosophy2).first()).toBeVisible();
  await expect(page.getByRole('link', { name: ko.hero.ctaProjects })).toBeVisible();
  await expect(page.getByRole('link', { name: ko.nav.manifesto })).toBeVisible();
  await expect(page.getByText(ko.projects.status.live).first()).toBeVisible();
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
  await expect(page.getByText(ko.about.outcomesTitle)).toBeHidden();
  await expect(page.getByText(ko.hero.proofLabel)).toBeHidden();
  await expect(page.getByRole('link', { name: ko.hero.ctaProjects })).toBeHidden();
  await expect(page.getByRole('heading', { name: ko.contact.sectionTitle })).toBeHidden();
  await expect(page.getByRole('heading', { name: ko.manifesto.sectionTitle })).toBeHidden();
});

test('shows a full custom tooltip above the career timeline without clipping', async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 1200 });
  await page.goto('/ko/');

  const bar = page.locator('[data-bar-id="rootstone"]');
  const trigger = page.locator('[data-bar-id="rootstone"] [data-bar-trigger="true"]');
  await expect(bar).toBeVisible();
  await trigger.focus();

  const tooltip = page.locator('[data-tooltip-id="rootstone"]');
  await expect(tooltip).toBeVisible();
  await expect(tooltip).toContainText(ko.experience.items.rootstone.company);

  const barBox = await bar.boundingBox();
  expect(barBox).not.toBeNull();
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
