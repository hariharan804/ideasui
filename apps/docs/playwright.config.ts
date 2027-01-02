import path from 'node:path';
import { fileURLToPath } from 'node:url';

import { defineConfig, devices } from '@playwright/test';

const port = Number(process.env.DOCS_E2E_PORT ?? '3100');
const baseURL = process.env.DOCS_E2E_URL ?? `http://127.0.0.1:${port}`;
const repoRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..');

export default defineConfig({
  testDir: './e2e',
  testMatch: '**/*.spec.ts',
  fullyParallel: false,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 1 : 0,
  workers: 1,
  reporter: process.env.CI ? 'github' : 'list',
  timeout: 45_000,
  use: {
    baseURL,
    viewport: { width: 1280, height: 800 },
    trace: 'on-first-retry',
  },
  projects: [
    {
      name: 'chromium',
      use: { ...devices['Desktop Chrome'] },
    },
  ],
  webServer: process.env.DOCS_E2E_URL
    ? undefined
    : {
        command: `pnpm --filter @ideasui/docs exec next start -H 127.0.0.1 -p ${port}`,
        cwd: repoRoot,
        url: baseURL,
        reuseExistingServer: false,
        timeout: 60_000,
      },
});
