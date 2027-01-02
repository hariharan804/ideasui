import { expect, test } from '@playwright/test';

test('Pagination visual regression', async ({ page }) => {
  await page.goto('/iframe.html?id=components-pagination--default');
  await page.waitForLoadState('networkidle');
  await expect(page.locator('#storybook-root')).toHaveScreenshot('pagination-default.png', {
    animations: 'disabled',
  });
});

const VARIANT_CASES = [{ name: 'compact', id: 'components-pagination--compact' }] as const;

for (const variant of VARIANT_CASES) {
  test(`Pagination ${variant.name} visual regression`, async ({ page }) => {
    await page.goto(`/iframe.html?id=${variant.id}`);
    await page.waitForLoadState('networkidle');
    await expect(page.locator('#storybook-root')).toHaveScreenshot(
      `pagination-${variant.name}.png`,
      {
        animations: 'disabled',
      },
    );
  });
}
