import { expect, test } from '@playwright/test';

test('TimePicker visual regression', async ({ page }) => {
  await page.goto('/iframe.html?id=forms-timepicker--default');
  await page.waitForLoadState('networkidle');
  await expect(page.locator('#storybook-root')).toHaveScreenshot('time-picker-default.png', {
    animations: 'disabled',
  });
});

const VARIANT_CASES = [
  { name: 'twenty-four-hour', id: 'forms-timepicker--twenty-four-hour' },
  { name: 'invalid', id: 'forms-timepicker--invalid' },
] as const;

for (const variant of VARIANT_CASES) {
  test(`TimePicker ${variant.name} visual regression`, async ({ page }) => {
    await page.goto(`/iframe.html?id=${variant.id}`);
    await page.waitForLoadState('networkidle');
    await expect(page.locator('#storybook-root')).toHaveScreenshot(
      `time-picker-${variant.name}.png`,
      {
        animations: 'disabled',
      },
    );
  });
}
