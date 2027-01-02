import { expect, test } from '@playwright/test';

test('Sidebar visual regression', async ({ page }) => {
  await page.goto('/iframe.html?id=components-sidebar--default');
  await page.waitForLoadState('networkidle');
  await expect(page.locator('#storybook-root')).toHaveScreenshot('sidebar-default.png', {
    animations: 'disabled',
  });
});
