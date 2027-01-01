import { expect, test } from '@playwright/test';

test('DropdownMenu visual regression', async ({ page }) => {
  await page.goto('/iframe.html?id=components-dropdownmenu--default');
  await page.waitForLoadState('networkidle');
  await expect(page.locator('#storybook-root')).toHaveScreenshot('dropdown-menu-default.png', {
    animations: 'disabled',
  });
});
