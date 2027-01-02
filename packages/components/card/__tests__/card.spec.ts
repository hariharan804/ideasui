import { expect, test } from '@playwright/test';

test('Card visual regression', async ({ page }) => {
  await page.goto('/iframe.html?id=components-card--default');
  await page.waitForLoadState('networkidle');
  await expect(page.locator('#storybook-root')).toHaveScreenshot('card-default.png', {
    animations: 'disabled',
  });
});

const VARIANT_CASES = [
  { name: 'variants', id: 'components-card--variants' },
  { name: 'colors', id: 'components-card--colors' },
  { name: 'sizes', id: 'components-card--sizes' },
  { name: 'with-media', id: 'components-card--with-media' },
  { name: 'with-header-footer', id: 'components-card--with-header-footer' },
  { name: 'disabled', id: 'components-card--disabled' },
] as const;

for (const variant of VARIANT_CASES) {
  test(`Card ${variant.name} visual regression`, async ({ page }) => {
    await page.goto(`/iframe.html?id=${variant.id}`);
    await page.waitForLoadState('networkidle');
    await expect(page.locator('#storybook-root')).toHaveScreenshot(`card-${variant.name}.png`, {
      animations: 'disabled',
    });
  });
}
