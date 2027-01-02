import { expect, test } from '@playwright/test';

test('DropdownMenu visual regression', async ({ page }) => {
  await page.goto('/iframe.html?id=components-dropdownmenu--default');
  await page.waitForLoadState('networkidle');
  await expect(page.locator('#storybook-root')).toHaveScreenshot('dropdown-menu-default.png', {
    animations: 'disabled',
  });
});

const VARIANT_CASES = [
  { name: 'with-sections', id: 'components-dropdownmenu--with-sections' },
] as const;

for (const variant of VARIANT_CASES) {
  test(`DropdownMenu ${variant.name} visual regression`, async ({ page }) => {
    await page.goto(`/iframe.html?id=${variant.id}`);
    await page.waitForLoadState('networkidle');
    await expect(page.locator('#storybook-root')).toHaveScreenshot(
      `dropdown-menu-${variant.name}.png`,
      {
        animations: 'disabled',
      },
    );
  });
}
