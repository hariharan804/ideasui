import { test, expect } from '@playwright/test';

test('Avatar visual regression', async ({ page }) => {
  await page.goto('/iframe.html?id=components-avatar--default');
  await expect(page.locator('[data-slot="avatar"]')).toHaveScreenshot('avatar-default.png');
});

const VARIANT_CASES = [
  { name: 'initials-fallback', id: 'components-avatar--initials-fallback' },
  { name: 'variants', id: 'components-avatar--variants' },
  { name: 'colors', id: 'components-avatar--colors' },
  { name: 'sizes', id: 'components-avatar--sizes' },
  { name: 'shapes', id: 'components-avatar--shapes' },
  { name: 'bordered', id: 'components-avatar--bordered' },
  { name: 'disabled', id: 'components-avatar--disabled' },
  { name: 'group', id: 'components-avatar--group' },
  { name: 'group-with-overflow', id: 'components-avatar--group-with-overflow' },
] as const;

for (const variant of VARIANT_CASES) {
  test(`Avatar ${variant.name} visual regression`, async ({ page }) => {
    await page.goto(`/iframe.html?id=${variant.id}`);
    await page.waitForLoadState('networkidle');
    await expect(page.locator('#storybook-root')).toHaveScreenshot(`avatar-${variant.name}.png`, {
      animations: 'disabled',
    });
  });
}
