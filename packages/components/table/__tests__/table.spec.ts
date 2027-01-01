import { expect, test } from '@playwright/test';

test('Table visual regression', async ({ page }) => {
  await page.goto('/iframe.html?id=components-table--default');
  await page.waitForLoadState('networkidle');
  await expect(page.locator('#storybook-root')).toHaveScreenshot('table-default.png', {
    animations: 'disabled',
  });
});
