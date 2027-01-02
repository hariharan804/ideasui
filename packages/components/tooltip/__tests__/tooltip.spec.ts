import { expect, test } from '@playwright/test';

test('Tooltip visual regression', async ({ page }) => {
  await page.goto('/iframe.html?id=components-tooltip--default');
  await page.waitForLoadState('networkidle');
  await expect(page.locator('#storybook-root')).toHaveScreenshot('tooltip-default.png', {
    animations: 'disabled',
  });
});

const VARIANT_CASES = [{ name: 'colors', id: 'components-tooltip--colors' }] as const;

for (const variant of VARIANT_CASES) {
  test(`Tooltip ${variant.name} visual regression`, async ({ page }) => {
    await page.goto(`/iframe.html?id=${variant.id}`);
    await page.waitForLoadState('networkidle');
    await expect(page.locator('#storybook-root')).toHaveScreenshot(`tooltip-${variant.name}.png`, {
      animations: 'disabled',
    });
  });
}
