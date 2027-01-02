import { expect, test } from '@playwright/test';

test('Spinner visual regression', async ({ page }) => {
  await page.goto('/iframe.html?id=components-spinner--default');
  await page.waitForLoadState('networkidle');
  await expect(page.locator('#storybook-root')).toHaveScreenshot('spinner-default.png', {
    animations: 'disabled',
  });
});

const VARIANT_CASES = [{ name: 'variants', id: 'components-spinner--variants' }] as const;

for (const variant of VARIANT_CASES) {
  test(`Spinner ${variant.name} visual regression`, async ({ page }) => {
    await page.goto(`/iframe.html?id=${variant.id}`);
    await page.waitForLoadState('networkidle');
    await expect(page.locator('#storybook-root')).toHaveScreenshot(`spinner-${variant.name}.png`, {
      animations: 'disabled',
    });
  });
}
