import { expect, test } from '@playwright/test';

test('Link visual regression', async ({ page }) => {
  await page.goto('/iframe.html?id=components-link--default');
  await page.waitForLoadState('networkidle');
  await expect(page.locator('#storybook-root')).toHaveScreenshot('link-default.png', {
    animations: 'disabled',
  });
});

const VARIANT_CASES = [
  { name: 'variants', id: 'components-link--variants' },
  { name: 'colors', id: 'components-link--colors' },
  { name: 'sizes', id: 'components-link--sizes' },
  { name: 'external', id: 'components-link--external' },
  { name: 'disabled', id: 'components-link--disabled' },
  { name: 'bold', id: 'components-link--bold' },
] as const;

for (const variant of VARIANT_CASES) {
  test(`Link ${variant.name} visual regression`, async ({ page }) => {
    await page.goto(`/iframe.html?id=${variant.id}`);
    await page.waitForLoadState('networkidle');
    await expect(page.locator('#storybook-root')).toHaveScreenshot(`link-${variant.name}.png`, {
      animations: 'disabled',
    });
  });
}
