import { expect, test } from '@playwright/test';

test('Drawer visual regression', async ({ page }) => {
  await page.goto('/iframe.html?id=overlays-drawer--default');
  await page.waitForLoadState('networkidle');
  await expect(page.locator('#storybook-root')).toHaveScreenshot('drawer-default.png', {
    animations: 'disabled',
  });
});
