import { expect, test } from '@playwright/test';

test('TimeClock visual regression', async ({ page }) => {
  await page.goto('/iframe.html?id=forms-timeclock--default');
  await page.waitForLoadState('networkidle');
  await expect(page.locator('#storybook-root')).toHaveScreenshot('time-clock-default.png', {
    animations: 'disabled',
  });
});
