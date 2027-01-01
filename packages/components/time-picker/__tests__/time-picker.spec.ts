import { expect, test } from '@playwright/test';

test('TimePicker visual regression', async ({ page }) => {
  await page.goto('/iframe.html?id=forms-timepicker--default');
  await page.waitForLoadState('networkidle');
  await expect(page.locator('#storybook-root')).toHaveScreenshot('time-picker-default.png', {
    animations: 'disabled',
  });
});
