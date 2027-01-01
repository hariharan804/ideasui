import { expect, test } from '@playwright/test';

test('Grid visual regression', async ({ page }) => {
  await page.goto('/iframe.html?id=primitives-grid--equal-columns');
  await page.waitForLoadState('networkidle');
  await expect(page.locator('#storybook-root')).toHaveScreenshot('grid-equal-columns.png', {
    animations: 'disabled',
  });
});
