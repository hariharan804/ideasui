import { expect, test } from '@playwright/test';

test('Calendar visual regression', async ({ page }) => {
  await page.goto('/iframe.html?id=data-display-calendar--default');
  await page.waitForLoadState('networkidle');
  await expect(page).toHaveScreenshot('calendar-default.png', {
    animations: 'disabled',
  });
});
