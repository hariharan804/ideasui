import { expect, test } from '@playwright/test';

test('DatePicker visual regression', async ({ page }) => {
  await page.goto('/iframe.html?id=forms-datepicker--default');
  await page.waitForLoadState('networkidle');
  await expect(page).toHaveScreenshot('date-picker-default.png', {
    animations: 'disabled',
  });
});
