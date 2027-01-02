import { expect, test } from '@playwright/test';

test('Accordion visual regression', async ({ page }) => {
  await page.goto('/iframe.html?id=components-accordion--default');
  await page.waitForLoadState('networkidle');
  await expect(page.locator('#storybook-root')).toHaveScreenshot('accordion-default.png', {
    animations: 'disabled',
  });
});

const VARIANT_CASES = [{ name: 'splitted', id: 'components-accordion--splitted' }] as const;

for (const variant of VARIANT_CASES) {
  test(`Accordion ${variant.name} visual regression`, async ({ page }) => {
    await page.goto(`/iframe.html?id=${variant.id}`);
    await page.waitForLoadState('networkidle');
    await expect(page.locator('#storybook-root')).toHaveScreenshot(
      `accordion-${variant.name}.png`,
      {
        animations: 'disabled',
      },
    );
  });
}
