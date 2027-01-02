import { expect, test } from '@playwright/test';

test('DateRangePicker visual regression', async ({ page }) => {
  await page.goto('/iframe.html?id=forms-daterangepicker--default');
  await page.waitForLoadState('networkidle');
  await expect(page.locator('#storybook-root')).toHaveScreenshot('date-range-picker-default.png', {
    animations: 'disabled',
  });
});

const VARIANT_CASES = [
  { name: 'with-presets', id: 'forms-daterangepicker--with-presets' },
  { name: 'apply-cancel', id: 'forms-daterangepicker--apply-cancel' },
] as const;

for (const variant of VARIANT_CASES) {
  test(`DateRangePicker ${variant.name} visual regression`, async ({ page }) => {
    await page.goto(`/iframe.html?id=${variant.id}`);
    await page.waitForLoadState('networkidle');
    await expect(page.locator('#storybook-root')).toHaveScreenshot(
      `date-range-picker-${variant.name}.png`,
      {
        animations: 'disabled',
      },
    );
  });
}
