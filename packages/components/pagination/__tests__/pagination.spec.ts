import { expect, test } from '@playwright/test';

test('Pagination visual regression', async ({ page }) => {
  await page.goto('/iframe.html?id=components-pagination--default');
  await page.waitForLoadState('networkidle');
  await expect(page).toHaveScreenshot('pagination-default.png', {
    animations: 'disabled',
  });
});
