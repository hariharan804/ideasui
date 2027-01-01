import { expect, test } from '@playwright/test';

test('Tabs visual regression', async ({ page }) => {
  await page.goto('/iframe.html?id=components-tabs--default');
  await page.waitForLoadState('networkidle');
  await expect(page.locator('#storybook-root')).toHaveScreenshot('tabs-default.png', {
    animations: 'disabled',
  });
});
