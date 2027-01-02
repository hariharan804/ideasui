import { test, expect } from '@playwright/test';

test('Text visual regression', async ({ page }) => {
  await page.goto('/iframe.html?id=components-text--basic');
  await expect(page.locator('[data-slot="text"]')).toBeVisible();
  await expect(page.locator('[data-slot="text"]')).toHaveScreenshot('text-default.png', {
    timeout: 15_000,
  });
});

const VARIANT_CASES = [
  { name: 'variants', id: 'components-text--variants' },
  { name: 'colors', id: 'components-text--colors' },
  { name: 'sizes', id: 'components-text--sizes' },
  { name: 'alignment', id: 'components-text--alignment' },
  { name: 'truncate-and-clamp', id: 'components-text--truncate-and-clamp' },
] as const;

for (const variant of VARIANT_CASES) {
  test(`Text ${variant.name} visual regression`, async ({ page }) => {
    await page.goto(`/iframe.html?id=${variant.id}`);
    await page.waitForLoadState('networkidle');
    await expect(page.locator('#storybook-root')).toHaveScreenshot(`text-${variant.name}.png`, {
      animations: 'disabled',
    });
  });
}
