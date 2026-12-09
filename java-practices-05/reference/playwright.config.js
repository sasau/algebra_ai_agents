import { defineConfig } from '@playwright/test';

export default defineConfig({
  testDir: './tests/browser',
  fullyParallel: true,
  forbidOnly: Boolean(process.env.CI),
  retries: 0,
  workers: 2,
  timeout: 30_000,
  expect: { timeout: 5_000 },
  reporter: [['list'], ['html', { open: 'never' }]],
  use: {
    browserName: 'chromium',
    ...(process.env.PLAYWRIGHT_CHANNEL ? { channel: process.env.PLAYWRIGHT_CHANNEL } : {}),
    trace: 'retain-on-failure',
    screenshot: 'only-on-failure',
  },
  projects: [
    { name: 'dev-desktop', use: { baseURL: 'http://127.0.0.1:4173', viewport: { width: 1366, height: 768 } } },
    { name: 'dev-mobile', use: { baseURL: 'http://127.0.0.1:4173', viewport: { width: 360, height: 800 }, isMobile: true, hasTouch: true } },
    { name: 'production-desktop', use: { baseURL: 'http://127.0.0.1:4174', viewport: { width: 1366, height: 768 } } },
  ],
  webServer: [
    { command: 'npm run dev', url: 'http://127.0.0.1:4173', reuseExistingServer: false, timeout: 30_000 },
    { command: 'npm run preview', url: 'http://127.0.0.1:4174', reuseExistingServer: false, timeout: 30_000 },
  ],
});
