import { expect, test } from '@playwright/test';

test('ProgressBar visual regression', async ({ page }) => {
  await page.goto('/iframe.html?id=feedback-progressbar--default');
  await page.waitForLoadState('networkidle');
  await expect(page.locator('#storybook-root')).toHaveScreenshot('progress-bar-default.png', {
    animations: 'disabled',
  });
});
