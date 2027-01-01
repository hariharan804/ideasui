import { expect, test } from '@playwright/test';

test('FileUpload visual regression', async ({ page }) => {
  await page.goto('/iframe.html?id=forms-fileupload--default');
  await page.waitForLoadState('networkidle');
  await expect(page.locator('#storybook-root')).toHaveScreenshot('file-upload-default.png', {
    animations: 'disabled',
  });
});
