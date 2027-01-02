import { expect, test } from '@playwright/test';

test('FileUpload visual regression', async ({ page }) => {
  await page.goto('/iframe.html?id=forms-fileupload--default');
  await page.waitForLoadState('networkidle');
  await expect(page.locator('#storybook-root')).toHaveScreenshot('file-upload-default.png', {
    animations: 'disabled',
  });
});

const VARIANT_CASES = [
  { name: 'button-variant', id: 'forms-fileupload--button-variant' },
  { name: 'invalid', id: 'forms-fileupload--invalid' },
] as const;

for (const variant of VARIANT_CASES) {
  test(`FileUpload ${variant.name} visual regression`, async ({ page }) => {
    await page.goto(`/iframe.html?id=${variant.id}`);
    await page.waitForLoadState('networkidle');
    await expect(page.locator('#storybook-root')).toHaveScreenshot(
      `file-upload-${variant.name}.png`,
      {
        animations: 'disabled',
      },
    );
  });
}
