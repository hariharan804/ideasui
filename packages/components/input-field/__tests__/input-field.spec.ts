import { test, expect } from '@playwright/test';

test('InputField visual regression', async ({ page }) => {
  await page.goto('/iframe.html?id=components-inputfield--basic');
  await expect(page.locator('[data-slot="input-field"]')).toBeVisible();
  await expect(page.locator('[data-slot="input-field"]')).toHaveScreenshot(
    'input-field-default.png',
    {
      timeout: 15_000,
    },
  );
});

const VARIANT_CASES = [
  { name: 'variants', id: 'components-inputfield--variants' },
  { name: 'label-variants', id: 'components-inputfield--label-variants' },
  { name: 'sizes', id: 'components-inputfield--sizes' },
  { name: 'states', id: 'components-inputfield--states' },
  { name: 'adornments', id: 'components-inputfield--adornments' },
  { name: 'validation', id: 'components-inputfield--validation' },
] as const;

for (const variant of VARIANT_CASES) {
  test(`InputField ${variant.name} visual regression`, async ({ page }) => {
    await page.goto(`/iframe.html?id=${variant.id}`);
    await page.waitForLoadState('networkidle');
    await expect(page.locator('#storybook-root')).toHaveScreenshot(
      `input-field-${variant.name}.png`,
      {
        animations: 'disabled',
      },
    );
  });
}
