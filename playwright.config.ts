import { defineConfig } from '@playwright/test'
export default defineConfig({
  testDir: './tests',
  testMatch: '*.spec.ts',
  timeout: 90000,
  workers: 2,
  reporter: 'list',
  use: {
    baseURL: 'http://127.0.0.1:4173',
    channel: 'msedge',
    actionTimeout: 5000,
    viewport: { width: 390, height: 844 },
    hasTouch: true,
    isMobile: true,
  },
})
