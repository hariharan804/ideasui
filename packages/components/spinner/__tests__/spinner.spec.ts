import { expect, test } from '@playwright/test';

test('Spinner visual regression', async ({ page }) => {
  await page.goto('/iframe.html?id=components-spinner--default');
  await page.waitForLoadState('networkidle');
  await expect(page.locator('#storybook-root')).toHaveScreenshot('spinner-default.png', {
    animations: 'disabled',
  });
});
