import { expect, test } from '@playwright/test';

test('Card visual regression', async ({ page }) => {
  await page.goto('/iframe.html?id=components-card--default');
  await page.waitForLoadState('networkidle');
  await expect(page.locator('#storybook-root')).toHaveScreenshot('card-default.png', {
    animations: 'disabled',
  });
});
