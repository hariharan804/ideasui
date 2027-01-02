import { test, expect } from '@playwright/test';

test('Image visual regression', async ({ page }) => {
  await page.goto('/iframe.html?id=components-image--default');
  await expect(page.locator('[data-slot="image-wrapper"]')).toBeVisible();
  await expect(page.locator('[data-slot="image-wrapper"]')).toHaveScreenshot('image-default.png', {
    timeout: 15_000,
  });
});

const VARIANT_CASES = [
  { name: 'aspect-ratios', id: 'components-image--aspect-ratios' },
  { name: 'object-fit', id: 'components-image--object-fit' },
  { name: 'radius', id: 'components-image--radius' },
  { name: 'shadow', id: 'components-image--shadow' },
  { name: 'error-fallback', id: 'components-image--error-fallback' },
] as const;

for (const variant of VARIANT_CASES) {
  test(`Image ${variant.name} visual regression`, async ({ page }) => {
    await page.goto(`/iframe.html?id=${variant.id}`);
    await page.waitForLoadState('networkidle');
    await expect(page.locator('#storybook-root')).toHaveScreenshot(`image-${variant.name}.png`, {
      animations: 'disabled',
    });
  });
}
