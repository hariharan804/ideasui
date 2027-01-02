import { expect, test } from '@playwright/test';

test('ProgressBar visual regression', async ({ page }) => {
  await page.goto('/iframe.html?id=feedback-progressbar--default');
  await page.waitForLoadState('networkidle');
  await expect(page.locator('#storybook-root')).toHaveScreenshot('progress-bar-default.png', {
    animations: 'disabled',
  });
});

const VARIANT_CASES = [
  { name: 'variants', id: 'feedback-progressbar--variants' },
  { name: 'indeterminate', id: 'feedback-progressbar--indeterminate' },
] as const;

for (const variant of VARIANT_CASES) {
  test(`ProgressBar ${variant.name} visual regression`, async ({ page }) => {
    await page.goto(`/iframe.html?id=${variant.id}`);
    await page.waitForLoadState('networkidle');
    await expect(page.locator('#storybook-root')).toHaveScreenshot(
      `progress-bar-${variant.name}.png`,
      {
        animations: 'disabled',
      },
    );
  });
}
