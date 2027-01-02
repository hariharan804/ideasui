import { test, expect } from '@playwright/test';

test('Checkbox visual regression', async ({ page }) => {
  await page.goto('/iframe.html?id=components-checkbox--default');
  await expect(page.locator('[data-slot="checkbox"]')).toBeVisible();
  await expect(page.locator('[data-slot="checkbox"]')).toHaveScreenshot('checkbox-default.png', {
    timeout: 15_000,
  });
});

const VARIANT_CASES = [
  { name: 'variants', id: 'components-checkbox--variants' },
  { name: 'colors', id: 'components-checkbox--colors' },
  { name: 'sizes', id: 'components-checkbox--sizes' },
  { name: 'radius-shapes', id: 'components-checkbox--radius-shapes' },
  { name: 'states', id: 'components-checkbox--states' },
  { name: 'group-horizontal', id: 'components-checkbox--group-horizontal' },
  { name: 'group-invalid', id: 'components-checkbox--group-invalid' },
  { name: 'group-disabled', id: 'components-checkbox--group-disabled' },
] as const;

for (const variant of VARIANT_CASES) {
  test(`Checkbox ${variant.name} visual regression`, async ({ page }) => {
    await page.goto(`/iframe.html?id=${variant.id}`);
    await page.waitForLoadState('networkidle');
    await expect(page.locator('#storybook-root')).toHaveScreenshot(`checkbox-${variant.name}.png`, {
      animations: 'disabled',
    });
  });
}
