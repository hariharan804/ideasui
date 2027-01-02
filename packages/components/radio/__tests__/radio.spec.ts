import { test, expect } from '@playwright/test';

test('Radio visual regression', async ({ page }) => {
  await page.goto('/iframe.html?id=components-radio--default');
  await expect(page.locator('[data-slot="radio"]')).toBeVisible();
  await expect(page.locator('[data-slot="radio"]')).toHaveScreenshot('radio-default.png', {
    timeout: 15_000,
  });
});

const VARIANT_CASES = [
  { name: 'variants', id: 'components-radio--variants' },
  { name: 'colors', id: 'components-radio--colors' },
  { name: 'sizes', id: 'components-radio--sizes' },
  { name: 'group-horizontal', id: 'components-radio--group-horizontal' },
  { name: 'group-invalid', id: 'components-radio--group-invalid' },
  { name: 'group-disabled', id: 'components-radio--group-disabled' },
] as const;

for (const variant of VARIANT_CASES) {
  test(`Radio ${variant.name} visual regression`, async ({ page }) => {
    await page.goto(`/iframe.html?id=${variant.id}`);
    await page.waitForLoadState('networkidle');
    await expect(page.locator('#storybook-root')).toHaveScreenshot(`radio-${variant.name}.png`, {
      animations: 'disabled',
    });
  });
}
