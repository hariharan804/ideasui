import { expect, test } from '@playwright/test';

test('ButtonGroup visual regression', async ({ page }) => {
  await page.goto('/iframe.html?id=components-buttongroup--attached');
  await page.waitForLoadState('networkidle');
  await expect(page.locator('#storybook-root')).toHaveScreenshot('button-group-attached.png', {
    animations: 'disabled',
  });
});
