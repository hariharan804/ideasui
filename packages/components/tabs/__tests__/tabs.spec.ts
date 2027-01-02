import { expect, test } from '@playwright/test';

test('Tabs visual regression', async ({ page }) => {
  await page.goto('/iframe.html?id=components-tabs--default');
  await page.waitForLoadState('networkidle');
  await expect(page.locator('#storybook-root')).toHaveScreenshot('tabs-default.png', {
    animations: 'disabled',
  });
});

const VARIANT_CASES = [
  { name: 'variants', id: 'components-tabs--variants' },
  { name: 'vertical', id: 'components-tabs--vertical' },
] as const;

for (const variant of VARIANT_CASES) {
  test(`Tabs ${variant.name} visual regression`, async ({ page }) => {
    await page.goto(`/iframe.html?id=${variant.id}`);
    await page.waitForLoadState('networkidle');
    await expect(page.locator('#storybook-root')).toHaveScreenshot(`tabs-${variant.name}.png`, {
      animations: 'disabled',
    });
  });
}
