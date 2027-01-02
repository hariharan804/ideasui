import { expect, test } from '@playwright/test';

test('Stepper visual regression', async ({ page }) => {
  await page.goto('/iframe.html?id=navigation-stepper--default');
  await page.waitForLoadState('networkidle');
  await expect(page.locator('#storybook-root')).toHaveScreenshot('stepper-default.png', {
    animations: 'disabled',
  });
});

const VARIANT_CASES = [
  { name: 'vertical', id: 'navigation-stepper--vertical' },
  { name: 'bar-variant', id: 'navigation-stepper--bar-variant' },
] as const;

for (const variant of VARIANT_CASES) {
  test(`Stepper ${variant.name} visual regression`, async ({ page }) => {
    await page.goto(`/iframe.html?id=${variant.id}`);
    await page.waitForLoadState('networkidle');
    await expect(page.locator('#storybook-root')).toHaveScreenshot(`stepper-${variant.name}.png`, {
      animations: 'disabled',
    });
  });
}
