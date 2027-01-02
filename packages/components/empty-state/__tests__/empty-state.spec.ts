import { expect, test } from '@playwright/test';

test('EmptyState visual regression', async ({ page }) => {
  await page.goto('/iframe.html?id=data-display-emptystate--default');
  await page.waitForLoadState('networkidle');
  await expect(page.locator('#storybook-root')).toHaveScreenshot('empty-state-default.png', {
    animations: 'disabled',
  });
});

const VARIANT_CASES = [{ name: 'variants', id: 'data-display-emptystate--variants' }] as const;

for (const variant of VARIANT_CASES) {
  test(`EmptyState ${variant.name} visual regression`, async ({ page }) => {
    await page.goto(`/iframe.html?id=${variant.id}`);
    await page.waitForLoadState('networkidle');
    await expect(page.locator('#storybook-root')).toHaveScreenshot(
      `empty-state-${variant.name}.png`,
      {
        animations: 'disabled',
      },
    );
  });
}
