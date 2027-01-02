import { expect, test } from '@playwright/test';

test('Popover visual regression', async ({ page }) => {
  await page.goto('/iframe.html?id=components-popover--default');
  await page.waitForLoadState('networkidle');
  await expect(page.locator('#storybook-root')).toHaveScreenshot('popover-default.png', {
    animations: 'disabled',
  });
});
