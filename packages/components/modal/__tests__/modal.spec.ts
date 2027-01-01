import { expect, test } from '@playwright/test';

test('Modal visual regression', async ({ page }) => {
  await page.goto('/iframe.html?id=components-modal--default');
  await page.waitForLoadState('networkidle');
  await expect(page.locator('#storybook-root')).toHaveScreenshot('modal-default.png', {
    animations: 'disabled',
  });
});
