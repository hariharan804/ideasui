import { expect, test } from '@playwright/test';

test('Breadcrumb visual regression', async ({ page }) => {
  await page.goto('/iframe.html?id=components-breadcrumb--default');
  await page.waitForLoadState('networkidle');
  await expect(page.locator('#storybook-root')).toHaveScreenshot('breadcrumb-default.png', {
    animations: 'disabled',
  });
});
