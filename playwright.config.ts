import { defineConfig } from '@playwright/test';

export default defineConfig({
  testDir: './tests/e2e',
  fullyParallel: true,
  reporter: 'list',
  use: {
    baseURL: 'http://127.0.0.1:4173',
    locale: 'en-US',
    trace: 'on-first-retry',
  },
  webServer: {
    command: 'pnpm preview:out',
    url: 'http://127.0.0.1:4173',
    reuseExistingServer: !process.env.CI,
    timeout: 120_000,
    // Without this Playwright SIGKILLs the server's process group on teardown.
    gracefulShutdown: { signal: 'SIGTERM', timeout: 10_000 },
  },
});
