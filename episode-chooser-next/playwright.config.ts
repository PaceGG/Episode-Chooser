import { defineConfig } from '@playwright/test'
export default defineConfig({
  testDir: './tests',
  testMatch: '**/*.spec.ts',
  workers: 1,
  timeout: 45000,
  use: { baseURL: 'http://127.0.0.1:4012', channel: 'chrome', viewport: { width: 1440, height: 900 } },
  webServer: {
    command: 'node scripts/preview.mjs',
    url: 'http://127.0.0.1:4012',
    env: { PREVIEW_PORT: '4012' },
    reuseExistingServer: false,
  },
})
