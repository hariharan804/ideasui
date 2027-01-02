import { expect, test } from '@playwright/test';

test('Calendar visual regression', async ({ page }) => {
  await page.goto('/iframe.html?id=data-display-calendar--default');
  await page.waitForLoadState('networkidle');
  await expect(page.locator('#storybook-root')).toHaveScreenshot('calendar-default.png', {
    animations: 'disabled',
  });
});

const VARIANT_CASES = [
  { name: 'with-events', id: 'data-display-calendar--with-events' },
  { name: 'week-numbers', id: 'data-display-calendar--week-numbers' },
] as const;

for (const variant of VARIANT_CASES) {
  test(`Calendar ${variant.name} visual regression`, async ({ page }) => {
    await page.goto(`/iframe.html?id=${variant.id}`);
    await page.waitForLoadState('networkidle');
    await expect(page.locator('#storybook-root')).toHaveScreenshot(`calendar-${variant.name}.png`, {
      animations: 'disabled',
    });
  });
}
