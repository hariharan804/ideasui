import { expect, test } from '@playwright/test';

test('Modal visual regression', async ({ page }) => {
  await page.goto('/iframe.html?id=components-modal--default');
  await page.waitForLoadState('networkidle');
  await expect(page).toHaveScreenshot('modal-default.png', {
    animations: 'disabled',
  });
});
