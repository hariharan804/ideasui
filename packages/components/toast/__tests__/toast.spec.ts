import { expect, test } from '@playwright/test';

const TOAST_VARIANTS = [
  { name: 'default', trigger: 'trigger-default' },
  { name: 'success', trigger: 'trigger-success' },
  { name: 'info', trigger: 'trigger-info' },
  { name: 'warning', trigger: 'trigger-warning' },
  { name: 'error', trigger: 'trigger-error' },
  { name: 'loading', trigger: 'trigger-loading' },
  { name: 'with-actions', trigger: 'trigger-with-actions' },
  { name: 'inverted', trigger: 'trigger-inverted' },
  { name: 'neutral-success', trigger: 'trigger-success', args: 'richColors:false' },
] as const;

for (const variant of TOAST_VARIANTS) {
  test(`Toast ${variant.name} visual regression`, async ({ page }) => {
    const argsQuery = 'args' in variant ? `&args=${variant.args}` : '';

    await page.goto(`/iframe.html?id=overlays-toast--default${argsQuery}`);
    await page.waitForLoadState('networkidle');
    await page.locator(`[data-testid="${variant.trigger}"]`).click();

    const toastElement = page.locator('[data-slot="toast"]').first();

    await expect(toastElement).toBeVisible();
    await expect(toastElement).toHaveScreenshot(`toast-${variant.name}.png`, {
      animations: 'disabled',
    });
  });
}
