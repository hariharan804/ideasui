import { test, expect } from '@playwright/test';

test('Chip visual regression', async ({ page }) => {
  await page.goto('/iframe.html?id=components-chip--default');
  await expect(page.locator('[data-slot="chip"]')).toHaveScreenshot('chip-default.png');
});

const VARIANT_CASES = [
  { name: 'variants', id: 'components-chip--variants' },
  { name: 'colors', id: 'components-chip--colors' },
  { name: 'sizes', id: 'components-chip--sizes' },
  { name: 'modes', id: 'components-chip--modes' },
  { name: 'with-avatar', id: 'components-chip--with-avatar' },
  { name: 'with-icon', id: 'components-chip--with-icon' },
  { name: 'disabled', id: 'components-chip--disabled' },
] as const;

for (const variant of VARIANT_CASES) {
  test(`Chip ${variant.name} visual regression`, async ({ page }) => {
    await page.goto(`/iframe.html?id=${variant.id}`);
    await page.waitForLoadState('networkidle');
    await expect(page.locator('#storybook-root')).toHaveScreenshot(`chip-${variant.name}.png`, {
      animations: 'disabled',
    });
  });
}
