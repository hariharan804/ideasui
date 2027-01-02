import { expect, test } from '@playwright/test';

test('Select visual regression', async ({ page }) => {
  await page.goto('/iframe.html?id=components-select--default');
  await page.waitForLoadState('networkidle');
  await expect(page.locator('#storybook-root')).toHaveScreenshot('select-default.png', {
    animations: 'disabled',
  });
});

const VARIANT_CASES = [{ name: 'multiple', id: 'components-select--multiple' }] as const;

for (const variant of VARIANT_CASES) {
  test(`Select ${variant.name} visual regression`, async ({ page }) => {
    await page.goto(`/iframe.html?id=${variant.id}`);
    await page.waitForLoadState('networkidle');
    await expect(page.locator('#storybook-root')).toHaveScreenshot(`select-${variant.name}.png`, {
      animations: 'disabled',
    });
  });
}
