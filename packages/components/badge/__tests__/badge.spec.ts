import { test, expect } from '@playwright/test';

test('Badge visual regression', async ({ page }) => {
  await page.goto('/iframe.html?id=components-badge--default');
  await expect(page.locator('[data-slot="badge"]')).toHaveScreenshot('badge-default.png');
});

const VARIANT_CASES = [
  { name: 'variants', id: 'components-badge--variants' },
  { name: 'colors', id: 'components-badge--colors' },
  { name: 'sizes', id: 'components-badge--sizes' },
  { name: 'dot-mode', id: 'components-badge--dot-mode' },
  { name: 'max-count', id: 'components-badge--max-count' },
  { name: 'anchored-placements', id: 'components-badge--anchored-placements' },
] as const;

for (const variant of VARIANT_CASES) {
  test(`Badge ${variant.name} visual regression`, async ({ page }) => {
    await page.goto(`/iframe.html?id=${variant.id}`);
    await page.waitForLoadState('networkidle');
    await expect(page.locator('#storybook-root')).toHaveScreenshot(`badge-${variant.name}.png`, {
      animations: 'disabled',
    });
  });
}
