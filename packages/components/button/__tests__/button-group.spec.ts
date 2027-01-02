import { expect, test } from '@playwright/test';

test('ButtonGroup visual regression', async ({ page }) => {
  await page.goto('/iframe.html?id=components-buttongroup--attached');
  await page.waitForLoadState('networkidle');
  await expect(page.locator('#storybook-root')).toHaveScreenshot('button-group-attached.png', {
    animations: 'disabled',
  });
});

const VARIANT_CASES = [
  { name: 'spaced', id: 'components-buttongroup--spaced' },
  { name: 'vertical', id: 'components-buttongroup--vertical' },
  { name: 'vertical-attached', id: 'components-buttongroup--vertical-attached' },
  { name: 'attached-outline', id: 'components-buttongroup--attached-outline' },
  { name: 'mixed-styles', id: 'components-buttongroup--mixed-styles' },
  { name: 'dividers', id: 'components-buttongroup--dividers' },
] as const;

for (const variant of VARIANT_CASES) {
  test(`ButtonGroup ${variant.name} visual regression`, async ({ page }) => {
    await page.goto(`/iframe.html?id=${variant.id}`);
    await page.waitForLoadState('networkidle');
    await expect(page.locator('#storybook-root')).toHaveScreenshot(
      `button-group-${variant.name}.png`,
      {
        animations: 'disabled',
      },
    );
  });
}
