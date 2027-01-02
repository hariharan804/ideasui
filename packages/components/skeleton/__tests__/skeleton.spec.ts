import { expect, test } from '@playwright/test';

test('Skeleton visual regression', async ({ page }) => {
  await page.goto('/iframe.html?id=components-skeleton--default');
  await page.waitForLoadState('networkidle');
  await expect(page.locator('#storybook-root')).toHaveScreenshot('skeleton-default.png', {
    animations: 'disabled',
  });
});

const VARIANT_CASES = [
  { name: 'animation-modes', id: 'components-skeleton--animation-modes' },
  { name: 'text-variants', id: 'components-skeleton--text-variants' },
  { name: 'avatar-variants', id: 'components-skeleton--avatar-variants' },
  { name: 'button-variants', id: 'components-skeleton--button-variants' },
  { name: 'card-skeleton', id: 'components-skeleton--card-skeleton' },
] as const;

for (const variant of VARIANT_CASES) {
  test(`Skeleton ${variant.name} visual regression`, async ({ page }) => {
    await page.goto(`/iframe.html?id=${variant.id}`);
    await page.waitForLoadState('networkidle');
    await expect(page.locator('#storybook-root')).toHaveScreenshot(`skeleton-${variant.name}.png`, {
      animations: 'disabled',
    });
  });
}
