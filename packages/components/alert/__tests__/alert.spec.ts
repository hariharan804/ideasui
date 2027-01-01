import { expect, test } from '@playwright/test';

test('Alert visual regression', async ({ page }) => {
  await page.goto('/iframe.html?id=feedback-alert--default');
  await page.waitForLoadState('networkidle');
  await expect(page.locator('#storybook-root')).toHaveScreenshot('alert-default.png', {
    animations: 'disabled',
  });
});
