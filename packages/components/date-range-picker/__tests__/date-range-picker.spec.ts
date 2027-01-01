import { expect, test } from '@playwright/test';

test('DateRangePicker visual regression', async ({ page }) => {
  await page.goto('/iframe.html?id=forms-daterangepicker--default');
  await page.waitForLoadState('networkidle');
  await expect(page.locator('#storybook-root')).toHaveScreenshot('date-range-picker-default.png', {
    animations: 'disabled',
  });
});
