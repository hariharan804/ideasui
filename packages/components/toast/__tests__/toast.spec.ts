import { expect, test } from '@playwright/test';

test('Toast visual regression', async ({ page }) => {
  await page.goto('/iframe.html?id=overlays-toast--default');
  await page.waitForLoadState('networkidle');
  await expect(page.locator('#storybook-root')).toHaveScreenshot('toast-default.png', {
    animations: 'disabled',
  });
});
