import { expect, test } from '@playwright/test';

test('Link visual regression', async ({ page }) => {
  await page.goto('/iframe.html?id=components-link--default');
  await page.waitForLoadState('networkidle');
  await expect(page.locator('#storybook-root')).toHaveScreenshot('link-default.png', {
    animations: 'disabled',
  });
});
