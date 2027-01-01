import { expect, test } from '@playwright/test';

test('TimeClockPicker visual regression', async ({ page }) => {
  await page.goto('/iframe.html?id=forms-timeclockpicker--default');
  await page.waitForLoadState('networkidle');
  await expect(page.locator('#storybook-root')).toHaveScreenshot('time-clock-picker-default.png', {
    animations: 'disabled',
  });
});
