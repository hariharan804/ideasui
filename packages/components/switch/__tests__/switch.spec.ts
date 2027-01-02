import { test, expect } from '@playwright/test';

test('Switch visual regression', async ({ page }) => {
  await page.goto('/iframe.html?id=components-switch--default');
  await expect(page.locator('[data-slot="switch"]')).toBeVisible();
  await expect(page.locator('[data-slot="switch"]')).toHaveScreenshot('switch-default.png', {
    timeout: 15_000,
  });
});

const VARIANT_CASES = [
  { name: 'variants', id: 'components-switch--variants' },
  { name: 'thumb-variants', id: 'components-switch--thumb-variants' },
  { name: 'thumb-shapes', id: 'components-switch--thumb-shapes' },
  { name: 'colors', id: 'components-switch--colors' },
  { name: 'sizes', id: 'components-switch--sizes' },
  { name: 'label-placement', id: 'components-switch--label-placement' },
  { name: 'with-track-labels', id: 'components-switch--with-track-labels' },
  { name: 'states', id: 'components-switch--states' },
  { name: 'group-horizontal', id: 'components-switch--group-horizontal' },
] as const;

for (const variant of VARIANT_CASES) {
  test(`Switch ${variant.name} visual regression`, async ({ page }) => {
    await page.goto(`/iframe.html?id=${variant.id}`);
    await page.waitForLoadState('networkidle');
    await expect(page.locator('#storybook-root')).toHaveScreenshot(`switch-${variant.name}.png`, {
      animations: 'disabled',
    });
  });
}
