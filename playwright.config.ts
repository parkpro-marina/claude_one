import { defineConfig, devices } from '@playwright/test';

const url = 'http://localhost:4173';

export default defineConfig({
  testDir: 'tests/browser',
  // A leftover `.only` would silently skip every other test.
  forbidOnly: true,
  reporter: 'list',
  use: { baseURL: url },
  projects: [
    { name: 'desktop', use: { ...devices['Desktop Chrome'] } },
    { name: 'phone', use: { ...devices['Pixel 7'] } },
  ],
  // Tests the built site in dist/, so run it through `npm run test:browser`.
  webServer: {
    // Without --bypass-lock, any other running preview of this project, even a
    // forgotten one on another port, stops the tests from starting.
    command: 'npm run preview -- --port 4173 --strictPort --bypass-lock',
    url,
    reuseExistingServer: false,
  },
});
