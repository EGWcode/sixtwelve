import { defineConfig, devices } from '@playwright/test';
// cdn.playwright.dev is blocked in this cloud environment, so use the preinstalled Chrome for Testing.
const executablePath = process.env.PW_CHROME || '/usr/bin/google-chrome';
const launchOptions = { executablePath };
export default defineConfig({
  testDir: './tests',
  reporter: [['list']],
  use: { baseURL: process.env.BASE_URL || 'http://localhost:4173', screenshot: 'only-on-failure', trace: 'retain-on-failure', launchOptions },
  webServer: process.env.BASE_URL ? undefined : { command: 'npx --yes serve -l 4173 site', url: 'http://localhost:4173', reuseExistingServer: true },
  projects: [
    { name: 'desktop', use: { ...devices['Desktop Chrome'], viewport: { width: 1440, height: 900 }, launchOptions } },
    { name: 'tablet',  use: { ...devices['iPad (gen 7)'], browserName: 'chromium', launchOptions } },
    { name: 'mobile',  use: { ...devices['iPhone 13'], browserName: 'chromium', launchOptions } },
  ],
});
