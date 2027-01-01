import { expect, test } from '@playwright/test';

test('EmptyState visual regression', async ({ page }) => {
  await page.goto('/iframe.html?id=data-display-emptystate--default');
  await page.waitForLoadState('networkidle');
  await expect(page.locator('#storybook-root')).toHaveScreenshot('empty-state-default.png', {
    animations: 'disabled',
  });
});
