import { expect, test } from '@playwright/test';

test('DatePicker visual regression', async ({ page }) => {
  await page.goto('/iframe.html?id=forms-datepicker--default');
  await page.waitForLoadState('networkidle');
  await expect(page.locator('#storybook-root')).toHaveScreenshot('date-picker-default.png', {
    animations: 'disabled',
  });
});

const VARIANT_CASES = [
  { name: 'with-presets', id: 'forms-datepicker--with-presets' },
  { name: 'invalid', id: 'forms-datepicker--invalid' },
] as const;

for (const variant of VARIANT_CASES) {
  test(`DatePicker ${variant.name} visual regression`, async ({ page }) => {
    await page.goto(`/iframe.html?id=${variant.id}`);
    await page.waitForLoadState('networkidle');
    await expect(page.locator('#storybook-root')).toHaveScreenshot(
      `date-picker-${variant.name}.png`,
      {
        animations: 'disabled',
      },
    );
  });
}
