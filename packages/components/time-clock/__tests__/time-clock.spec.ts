import { expect, test } from '@playwright/test';

test('TimeClock visual regression', async ({ page }) => {
  await page.goto('/iframe.html?id=forms-timeclock--default');
  await page.waitForLoadState('networkidle');
  await expect(page.locator('#storybook-root')).toHaveScreenshot('time-clock-default.png', {
    animations: 'disabled',
  });
});

const VARIANT_CASES = [
  { name: 'twenty-four-hour', id: 'forms-timeclock--twenty-four-hour' },
  { name: 'business-hours', id: 'forms-timeclock--business-hours' },
] as const;

for (const variant of VARIANT_CASES) {
  test(`TimeClock ${variant.name} visual regression`, async ({ page }) => {
    await page.goto(`/iframe.html?id=${variant.id}`);
    await page.waitForLoadState('networkidle');
    await expect(page.locator('#storybook-root')).toHaveScreenshot(
      `time-clock-${variant.name}.png`,
      {
        animations: 'disabled',
      },
    );
  });
}
