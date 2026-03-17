import { defineConfig } from '@playwright/test';

export default defineConfig({
  testDir: './tests',
  fullyParallel: true,
  workers: 1,
  reporter: [
    ['list'],
    ['html', { open: 'always' }],
  ],
  use: {
    screenshot: 'off',
    video: 'off',
    trace: 'off',
  },
  projects: [
    {
      name: 'api',
      testMatch: ['**/api/**/*.spec.js'],
      use: {
        baseURL: 'https://petstore.swagger.io/v2',
        headless: true,
        screenshot: 'off',
        video: 'off',
      },
    },
    {
      name: 'ui',
      testIgnore: ['**/api/**'],
      use: {
        headless: false,
        viewport: null,
        launchOptions: { args: ['--start-maximized'] },
        screenshot: 'on',
        video: 'on',
      },
    },
  ],
});

