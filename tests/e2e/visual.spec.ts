import { expect, test } from '@playwright/test';

// First screen of the home page: the rail and the top of "지금 하는 일".
test('matches the Korean homepage first-screen snapshot', async ({ page }) => {
  test.skip(process.platform !== 'darwin', 'Visual baseline is currently maintained on macOS.');

  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto('/ko/');
  await page.waitForLoadState('networkidle');

  await expect(page).toHaveScreenshot('ko-home-hero.png', {
    animations: 'disabled',
    caret: 'hide',
  });
});
