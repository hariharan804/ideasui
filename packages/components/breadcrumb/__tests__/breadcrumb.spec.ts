import { expect, test } from '@playwright/test';

test('Breadcrumb visual regression', async ({ page }) => {
  await page.goto('/iframe.html?id=components-breadcrumb--default');
  await page.waitForLoadState('networkidle');
  await expect(page.locator('#storybook-root')).toHaveScreenshot('breadcrumb-default.png', {
    animations: 'disabled',
  });
});

const VARIANT_CASES = [
  { name: 'variants', id: 'components-breadcrumb--variants' },
  { name: 'collapsed', id: 'components-breadcrumb--collapsed' },
] as const;

for (const variant of VARIANT_CASES) {
  test(`Breadcrumb ${variant.name} visual regression`, async ({ page }) => {
    await page.goto(`/iframe.html?id=${variant.id}`);
    await page.waitForLoadState('networkidle');
    await expect(page.locator('#storybook-root')).toHaveScreenshot(
      `breadcrumb-${variant.name}.png`,
      {
        animations: 'disabled',
      },
    );
  });
}
