import { expect, test } from '@playwright/test';

test('Stack visual regression', async ({ page }) => {
  await page.goto('/iframe.html?id=primitives-stack--vertical');
  await page.waitForLoadState('networkidle');
  await expect(page.locator('#storybook-root')).toHaveScreenshot('stack-vertical.png', {
    animations: 'disabled',
  });
});

const VARIANT_CASES = [
  { name: 'horizontal', id: 'primitives-stack--horizontal' },
  { name: 'gap-scale', id: 'primitives-stack--gap-scale' },
  { name: 'align', id: 'primitives-stack--align' },
  { name: 'justify', id: 'primitives-stack--justify' },
  { name: 'with-divider-horizontal', id: 'primitives-stack--with-divider-horizontal' },
] as const;

for (const variant of VARIANT_CASES) {
  test(`Stack ${variant.name} visual regression`, async ({ page }) => {
    await page.goto(`/iframe.html?id=${variant.id}`);
    await page.waitForLoadState('networkidle');
    await expect(page.locator('#storybook-root')).toHaveScreenshot(`stack-${variant.name}.png`, {
      animations: 'disabled',
    });
  });
}
