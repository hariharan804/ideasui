import { expect, test } from '@playwright/test';

test('Stack visual regression', async ({ page }) => {
  await page.goto('/iframe.html?id=primitives-stack--vertical');
  await page.waitForLoadState('networkidle');
  await expect(page.locator('#storybook-root')).toHaveScreenshot('stack-vertical.png', {
    animations: 'disabled',
  });
});
