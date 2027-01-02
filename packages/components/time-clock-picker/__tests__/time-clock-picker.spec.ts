import { expect, test } from '@playwright/test';

test('TimeClockPicker visual regression', async ({ page }) => {
  await page.goto('/iframe.html?id=forms-timeclockpicker--default');
  await page.waitForLoadState('networkidle');
  await expect(page.locator('#storybook-root')).toHaveScreenshot('time-clock-picker-default.png', {
    animations: 'disabled',
  });
});

const VARIANT_CASES = [
  { name: 'twenty-four-hour', id: 'forms-timeclockpicker--twenty-four-hour' },
  { name: 'apply-cancel', id: 'forms-timeclockpicker--apply-cancel' },
] as const;

for (const variant of VARIANT_CASES) {
  test(`TimeClockPicker ${variant.name} visual regression`, async ({ page }) => {
    await page.goto(`/iframe.html?id=${variant.id}`);
    await page.waitForLoadState('networkidle');
    await expect(page.locator('#storybook-root')).toHaveScreenshot(
      `time-clock-picker-${variant.name}.png`,
      {
        animations: 'disabled',
      },
    );
  });
}
