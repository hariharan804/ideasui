import { expect, test } from '@playwright/test';

test('Table visual regression', async ({ page }) => {
  await page.goto('/iframe.html?id=components-table--default');
  await page.waitForLoadState('networkidle');
  await expect(page.locator('#storybook-root')).toHaveScreenshot('table-default.png', {
    animations: 'disabled',
  });
});

const VARIANT_CASES = [
  { name: 'bordered', id: 'components-table--bordered' },
  { name: 'striped', id: 'components-table--striped' },
  { name: 'minimal', id: 'components-table--minimal' },
  { name: 'elevated', id: 'components-table--elevated' },
  { name: 'compact', id: 'components-table--compact' },
  { name: 'empty', id: 'components-table--empty' },
] as const;

for (const variant of VARIANT_CASES) {
  test(`Table ${variant.name} visual regression`, async ({ page }) => {
    await page.goto(`/iframe.html?id=${variant.id}`);
    await page.waitForLoadState('networkidle');
    await expect(page.locator('#storybook-root')).toHaveScreenshot(`table-${variant.name}.png`, {
      animations: 'disabled',
    });
  });
}
