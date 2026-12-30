import { defineConfig } from '@playwright/test';
export default defineConfig({
  testDir: 'tests/e2e', outputDir: '.astro/e2e', fullyParallel: true, workers: 4, retries: 0, timeout: 40_000, reporter: 'line',
  use: { baseURL: process.env['BASE'] ?? 'http://127.0.0.1:4322', trace: 'off', video: 'off', screenshot: 'off' },
  projects: [
    { name: 'phone', use: { viewport: { width: 390, height: 664 }, hasTouch: true, isMobile: true } },
    { name: 'desktop', use: { viewport: { width: 1440, height: 900 } } },
  ],
});
