import { expect, test } from '@playwright/test';

test('Skeleton visual regression', async ({ page }) => {
  await page.goto('/iframe.html?id=components-skeleton--default');
  await page.waitForLoadState('networkidle');
  await expect(page.locator('#storybook-root')).toHaveScreenshot('skeleton-default.png', {
    animations: 'disabled',
  });
});
