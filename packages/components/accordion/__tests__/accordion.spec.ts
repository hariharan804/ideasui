import { expect, test } from '@playwright/test';

test('Accordion visual regression', async ({ page }) => {
  await page.goto('/iframe.html?id=components-accordion--default');
  await page.waitForLoadState('networkidle');
  await expect(page.locator('#storybook-root')).toHaveScreenshot('accordion-default.png', {
    animations: 'disabled',
  });
});
