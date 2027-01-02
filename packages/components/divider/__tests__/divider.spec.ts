import { test, expect } from '@playwright/test';

test('Divider visual regression', async ({ page }) => {
  await page.goto('/iframe.html?id=components-divider--default');
  await expect(page.locator('[data-slot="divider"]')).toHaveScreenshot('divider-default.png');
});

const VARIANT_CASES = [
  { name: 'with-label-center', id: 'components-divider--with-label-center' },
  { name: 'label-placements', id: 'components-divider--label-placements' },
  { name: 'variants', id: 'components-divider--variants' },
  { name: 'colors', id: 'components-divider--colors' },
  { name: 'thickness', id: 'components-divider--thickness' },
  { name: 'vertical', id: 'components-divider--vertical' },
] as const;

for (const variant of VARIANT_CASES) {
  test(`Divider ${variant.name} visual regression`, async ({ page }) => {
    await page.goto(`/iframe.html?id=${variant.id}`);
    await page.waitForLoadState('networkidle');
    await expect(page.locator('#storybook-root')).toHaveScreenshot(`divider-${variant.name}.png`, {
      animations: 'disabled',
    });
  });
}
