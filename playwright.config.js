// @ts-check
const { defineConfig, devices } = require('@playwright/test');

module.exports = defineConfig({
  testDir: './tests',
  fullyParallel: true,
  reporter: 'html', // Generates a pretty HTML report
  use: {
    trace: 'on-first-retry', // debugging trace
    screenshot: 'only-on-failure', // save space
    video: 'retain-on-failure', // record video of failures
  },

  projects: [
    {
      name: 'chromium',
      use: { ...devices['Desktop Chrome'] },
    },
  ],
});