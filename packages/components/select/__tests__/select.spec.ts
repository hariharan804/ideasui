import { expect, test } from '@playwright/test';

test('Select visual regression', async ({ page }) => {
  await page.goto('/iframe.html?id=components-select--default');
  await page.waitForLoadState('networkidle');
  await expect(page.locator('#storybook-root')).toHaveScreenshot('select-default.png', {
    animations: 'disabled',
  });
});
