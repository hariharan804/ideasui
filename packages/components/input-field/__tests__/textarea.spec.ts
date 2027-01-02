import { expect, test } from '@playwright/test';

test('Textarea visual regression', async ({ page }) => {
  await page.goto('/iframe.html?id=components-textarea--default');
  await page.waitForLoadState('networkidle');
  await expect(page.locator('#storybook-root')).toHaveScreenshot('textarea-default.png', {
    animations: 'disabled',
  });
});

const VARIANT_CASES = [
  { name: 'variants', id: 'components-textarea--variants' },
  { name: 'label-variants', id: 'components-textarea--label-variants' },
  { name: 'sizes', id: 'components-textarea--sizes' },
  { name: 'character-counter', id: 'components-textarea--character-counter' },
  { name: 'validation-states', id: 'components-textarea--validation-states' },
] as const;

for (const variant of VARIANT_CASES) {
  test(`Textarea ${variant.name} visual regression`, async ({ page }) => {
    await page.goto(`/iframe.html?id=${variant.id}`);
    await page.waitForLoadState('networkidle');
    await expect(page.locator('#storybook-root')).toHaveScreenshot(`textarea-${variant.name}.png`, {
      animations: 'disabled',
    });
  });
}
