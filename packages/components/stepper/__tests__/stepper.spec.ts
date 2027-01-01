import { expect, test } from '@playwright/test';

test('Stepper visual regression', async ({ page }) => {
  await page.goto('/iframe.html?id=navigation-stepper--default');
  await page.waitForLoadState('networkidle');
  await expect(page.locator('#storybook-root')).toHaveScreenshot('stepper-default.png', {
    animations: 'disabled',
  });
});
