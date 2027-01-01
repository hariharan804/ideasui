import { expect, test } from '@playwright/test';

test('RangeCalendar visual regression', async ({ page }) => {
  await page.goto('/iframe.html?id=data-display-rangecalendar--default');
  await page.waitForLoadState('networkidle');
  await expect(page.locator('#storybook-root')).toHaveScreenshot('range-calendar-default.png', {
    animations: 'disabled',
  });
});
