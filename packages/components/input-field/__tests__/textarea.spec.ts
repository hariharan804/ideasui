import { expect, test } from '@playwright/test';

test('Textarea visual regression', async ({ page }) => {
  await page.goto('/iframe.html?id=components-textarea--default');
  await page.waitForLoadState('networkidle');
  await expect(page.locator('#storybook-root')).toHaveScreenshot('textarea-default.png', {
    animations: 'disabled',
  });
});
