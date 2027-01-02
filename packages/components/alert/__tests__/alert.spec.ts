import { expect, test } from '@playwright/test';

test('Alert visual regression', async ({ page }) => {
  await page.goto('/iframe.html?id=feedback-alert--default');
  await page.waitForLoadState('networkidle');
  await expect(page.locator('#storybook-root')).toHaveScreenshot('alert-default.png', {
    animations: 'disabled',
  });
});

const VARIANT_CASES = [
  { name: 'statuses', id: 'feedback-alert--statuses' },
  { name: 'variants', id: 'feedback-alert--variants' },
  { name: 'dismissable', id: 'feedback-alert--dismissable' },
  { name: 'compound', id: 'feedback-alert--compound' },
] as const;

for (const variant of VARIANT_CASES) {
  test(`Alert ${variant.name} visual regression`, async ({ page }) => {
    await page.goto(`/iframe.html?id=${variant.id}`);
    await page.waitForLoadState('networkidle');
    await expect(page.locator('#storybook-root')).toHaveScreenshot(`alert-${variant.name}.png`, {
      animations: 'disabled',
    });
  });
}
