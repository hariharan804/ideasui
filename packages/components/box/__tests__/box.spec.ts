import { expect, test } from '@playwright/test';

test('Box visual regression', async ({ page }) => {
  await page.goto('/iframe.html?id=primitives-box--default');
  await page.waitForLoadState('networkidle');
  await expect(page.locator('#storybook-root')).toHaveScreenshot('box-default.png', {
    animations: 'disabled',
  });
});

const VARIANT_CASES = [
  { name: 'surfaces', id: 'primitives-box--surfaces' },
  { name: 'radius', id: 'primitives-box--radius' },
  { name: 'shadow', id: 'primitives-box--shadow' },
  { name: 'border', id: 'primitives-box--border' },
  { name: 'disabled', id: 'primitives-box--disabled' },
] as const;

for (const variant of VARIANT_CASES) {
  test(`Box ${variant.name} visual regression`, async ({ page }) => {
    await page.goto(`/iframe.html?id=${variant.id}`);
    await page.waitForLoadState('networkidle');
    await expect(page.locator('#storybook-root')).toHaveScreenshot(`box-${variant.name}.png`, {
      animations: 'disabled',
    });
  });
}
