// @ts-check
import { defineConfig, devices } from '@playwright/test';



/**
 * @see https://playwright.dev/docs/test-configuration
 */
const config = ({
  
  testDir: './tests',
  timeout: 30 *1000,
  expect:{
    timeout: 30 *1000,
  },
  reporter: 'html',

  use: {
    baseURL: 'https://eventhub.rahulshettyacademy.com',
    headless : false,
    trace : 'retain-on-failure',
    screenshot: 'only-on-failure',
    retries: 2,

  },

  /* Configure projects for major browsers */
  projects: [
    {
      name: 'chromium',
      use: { ...devices['Desktop Chrome'] },
    },

    {
      name: 'firefox',
      use: { ...devices['Desktop Firefox'] },
    },
  ],
  
});

module.exports = config

