import { expect, test } from '@playwright/test';

test('RangeCalendar visual regression', async ({ page }) => {
  await page.goto('/iframe.html?id=data-display-rangecalendar--default');
  await page.waitForLoadState('networkidle');
  await expect(page.locator('#storybook-root')).toHaveScreenshot('range-calendar-default.png', {
    animations: 'disabled',
  });
});

const VARIANT_CASES = [
  { name: 'single-month', id: 'data-display-rangecalendar--single-month' },
  { name: 'visible-paging', id: 'data-display-rangecalendar--visible-paging' },
] as const;

for (const variant of VARIANT_CASES) {
  test(`RangeCalendar ${variant.name} visual regression`, async ({ page }) => {
    await page.goto(`/iframe.html?id=${variant.id}`);
    await page.waitForLoadState('networkidle');
    await expect(page.locator('#storybook-root')).toHaveScreenshot(
      `range-calendar-${variant.name}.png`,
      {
        animations: 'disabled',
      },
    );
  });
}
