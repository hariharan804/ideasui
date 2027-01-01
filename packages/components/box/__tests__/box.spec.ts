import { expect, test } from '@playwright/test';

test('Box visual regression', async ({ page }) => {
  await page.goto('/iframe.html?id=primitives-box--default');
  await page.waitForLoadState('networkidle');
  await expect(page.locator('#storybook-root')).toHaveScreenshot('box-default.png', {
    animations: 'disabled',
  });
});
