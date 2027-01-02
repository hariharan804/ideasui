import { expect, test } from '@playwright/test';

const BUTTON_DOC_PATH = '/react/docs/components/button';
const MISS_QUERY = 'zzzznonexistentquery123';

test.describe('Docs site interactive E2E smoke tests', () => {
  test('opens search with Cmd/Ctrl+K, finds docs, and tracks search misses in GA', async ({
    page,
  }) => {
    type GaCall = { command: string; eventName: string; params?: Record<string, unknown> };

    // Block external GA network hits while still capturing real dataLayer / gtag calls.
    await page.route('https://www.googletagmanager.com/**', (route) =>
      route.fulfill({ status: 200, contentType: 'application/javascript', body: '' }),
    );
    await page.route('https://*.google-analytics.com/**', (route) =>
      route.fulfill({ status: 204, body: '' }),
    );

    await page.addInitScript(() => {
      const calls: Array<{ command: string; eventName: string; params?: Record<string, unknown> }> =
        [];
      const dataLayer: unknown[] = [];

      (globalThis as unknown as { __gaCalls: typeof calls }).__gaCalls = calls;
      (globalThis as unknown as { dataLayer: unknown[] }).dataLayer = dataLayer;
      (
        globalThis as unknown as {
          gtag: (command: string, eventName: string, params?: Record<string, unknown>) => void;
        }
      ).gtag = (command, eventName, params) => {
        calls.push({ command, eventName, params });
      };
    });

    const getGaCalls = async (): Promise<GaCall[]> =>
      page.evaluate(() => {
        const direct = (globalThis as unknown as { __gaCalls?: GaCall[] }).__gaCalls ?? [];
        const dl = (globalThis as unknown as { dataLayer?: ArrayLike<unknown>[] }).dataLayer ?? [];
        const fromDataLayer: GaCall[] = [];

        for (const entry of dl) {
          if (entry && typeof entry === 'object' && entry.length >= 2) {
            fromDataLayer.push({
              command: String(entry[0]),
              eventName: String(entry[1]),
              params: entry[2] as Record<string, unknown> | undefined,
            });
          }
        }

        return [...direct, ...fromDataLayer];
      });

    await page.goto(BUTTON_DOC_PATH);
    await expect(page.locator('h1').first()).toContainText(/button/i);
    await page.waitForLoadState('networkidle');

    // Open search dialog with Cmd+K / Ctrl+K
    await expect(page.locator('button[data-search-full]:visible').first()).toBeVisible();
    await page.keyboard.press('ControlOrMeta+k');

    const dialog = page.locator('[role="dialog"], .ideasui-search-dialog').first();

    await expect(dialog).toBeVisible({ timeout: 10_000 });

    const searchInput = dialog.locator('input').first();

    await expect(searchInput).toBeFocused();

    // Positive query (Fumadocs renders result items as <button> elements)
    await searchInput.fill('button');
    await expect(dialog.locator('button', { hasText: /button/i }).first()).toBeVisible({
      timeout: 10_000,
    });

    // Wait for debounced GA4 search event
    await expect
      .poll(
        async () => {
          const calls = await getGaCalls();

          return calls.find(
            (call) =>
              call.command === 'event' &&
              call.eventName === 'search' &&
              String(call.params?.search_term ?? '').toLowerCase() === 'button',
          );
        },
        { timeout: 5000 },
      )
      .toBeTruthy();

    const hitCalls = await getGaCalls();
    const hitEvent = hitCalls.find(
      (call) =>
        call.command === 'event' &&
        call.eventName === 'search' &&
        String(call.params?.search_term ?? '').toLowerCase() === 'button',
    );

    expect(Number(hitEvent?.params?.results_count)).toBeGreaterThan(0);
    expect(hitEvent?.params?.has_results).toBe(true);

    // Zero-result query (search miss)
    await searchInput.fill(MISS_QUERY);

    await expect
      .poll(
        async () => {
          const calls = await getGaCalls();

          return calls.find(
            (call) =>
              call.command === 'event' &&
              call.eventName === 'search_no_results' &&
              String(call.params?.search_term ?? '').toLowerCase() === MISS_QUERY,
          );
        },
        { timeout: 5000 },
      )
      .toBeTruthy();

    const missCalls = await getGaCalls();
    const missEvent = missCalls.find(
      (call) =>
        call.command === 'event' &&
        call.eventName === 'search' &&
        String(call.params?.search_term ?? '').toLowerCase() === MISS_QUERY,
    );

    expect(missEvent?.params?.results_count).toBe(0);
    expect(missEvent?.params?.has_results).toBe(false);

    // Close dialog with Escape
    await page.keyboard.press('Escape');
    await expect(dialog).toBeHidden();
  });

  test('switches theme between light and dark and persists across reload', async ({ page }) => {
    await page.goto(BUTTON_DOC_PATH);

    const html = page.locator('html');
    const darkToggle = page.locator('button[aria-label="Switch to dark theme"]:visible').first();
    const lightToggle = page.locator('button[aria-label="Switch to light theme"]:visible').first();

    await expect(darkToggle).toBeVisible();

    await darkToggle.click();
    await expect(html).toHaveClass(/\bdark\b/);
    await expect(html).toHaveAttribute('data-theme', 'dark');

    await page.reload();
    await expect(html).toHaveClass(/\bdark\b/);
    await expect(html).toHaveAttribute('data-theme', 'dark');

    await lightToggle.click();
    await expect(html).not.toHaveClass(/\bdark\b/);
    await expect(html).toHaveAttribute('data-theme', 'light');
  });

  test('copies page markdown and code block snippets to clipboard', async ({ context, page }) => {
    await context.grantPermissions(['clipboard-read', 'clipboard-write']);
    await page.goto(BUTTON_DOC_PATH);

    // Copy full page Markdown
    const copyMarkdownButton = page
      .locator('button[aria-label="Copy page as Markdown"]:visible')
      .first();

    await expect(copyMarkdownButton).toBeVisible();
    await copyMarkdownButton.click();
    await expect(copyMarkdownButton).toContainText(/copied/i);

    const markdownText = await page.evaluate(() => navigator.clipboard.readText());

    expect(markdownText.length).toBeGreaterThan(20);

    // Copy code block snippet
    const copyCodeButton = page.locator('button[aria-label="Copy Text"]:visible').first();

    await expect(copyCodeButton).toBeVisible();
    await copyCodeButton.click();
    await expect(page.locator('button[aria-label="Copied Text"]:visible').first()).toBeVisible();

    const codeText = await page.evaluate(() => navigator.clipboard.readText());

    expect(codeText.length).toBeGreaterThan(5);
  });

  test('renders browser support matrix and versioning policy pages', async ({ page }) => {
    const errors: string[] = [];

    page.on('pageerror', (err) => errors.push(err.message));

    await page.goto('/react/docs/start/browser-support');
    await expect(page.locator('h1').first()).toContainText(/browser support/i);
    await expect(page.locator('table').first()).toContainText('Chrome');
    await expect(page.locator('table').first()).toContainText('Safari');

    await page.goto('/react/docs/start/versioning');
    await expect(page.locator('h1').first()).toContainText(/versioning/i);
    await expect(page.locator('main, article').first()).toContainText(/deprecation lifecycle/i);

    expect(errors).toHaveLength(0);
  });
});
