import { expect, test } from '@playwright/test';

test('Tooltip visual regression', async ({ page }) => {
  await page.goto('/iframe.html?id=components-tooltip--default');
  await page.waitForLoadState('networkidle');
  await expect(page.locator('#storybook-root')).toHaveScreenshot('tooltip-default.png', {
    animations: 'disabled',
  });
});
