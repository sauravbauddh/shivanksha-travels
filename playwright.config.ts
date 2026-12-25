import { defineConfig, devices } from '@playwright/test';

// Runs the built site (npm run build first) and checks every page like a visitor and a search engine.
// Set BASE_URL to test a deployed site (e.g. production after a deploy) instead of a local build.
const PORT = 3123;
const BASE_URL = process.env.BASE_URL;

export default defineConfig({
  testDir: './tests',
  timeout: 30_000,
  retries: process.env.CI ? 1 : 0,
  reporter: process.env.CI ? [['github'], ['html', { open: 'never' }]] : 'list',
  use: {
    baseURL: BASE_URL || `http://localhost:${PORT}`,
    // Locally you can point at an installed Chrome with PW_CHANNEL=chrome.
    channel: process.env.PW_CHANNEL || undefined,
  },
  projects: [
    { name: 'mobile', use: { ...devices['Pixel 7'], channel: process.env.PW_CHANNEL || undefined } },
    { name: 'desktop', use: { ...devices['Desktop Chrome'], channel: process.env.PW_CHANNEL || undefined } },
  ],
  webServer: BASE_URL
    ? undefined
    : {
        command: `npx next start -p ${PORT}`,
        url: `http://localhost:${PORT}/robots.txt`,
        reuseExistingServer: !process.env.CI,
        timeout: 60_000,
      },
});
