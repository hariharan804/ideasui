import { expect, test } from '@playwright/test';

test('Grid visual regression', async ({ page }) => {
  await page.goto('/iframe.html?id=primitives-grid--equal-columns');
  await page.waitForLoadState('networkidle');
  await expect(page.locator('#storybook-root')).toHaveScreenshot('grid-equal-columns.png', {
    animations: 'disabled',
  });
});

const VARIANT_CASES = [
  { name: 'asymmetric-columns', id: 'primitives-grid--asymmetric-columns' },
  { name: 'spanning', id: 'primitives-grid--spanning' },
  { name: 'named-areas', id: 'primitives-grid--named-areas' },
  { name: 'alignment', id: 'primitives-grid--alignment' },
] as const;

for (const variant of VARIANT_CASES) {
  test(`Grid ${variant.name} visual regression`, async ({ page }) => {
    await page.goto(`/iframe.html?id=${variant.id}`);
    await page.waitForLoadState('networkidle');
    await expect(page.locator('#storybook-root')).toHaveScreenshot(`grid-${variant.name}.png`, {
      animations: 'disabled',
    });
  });
}
