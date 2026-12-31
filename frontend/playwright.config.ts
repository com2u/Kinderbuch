import { defineConfig } from '@playwright/test';

// Läuft im Docker-Dienst „e2e“ (Profil test) gegen den Vite-Dienst: bash scripts/e2e.sh
export default defineConfig({
  testDir: 'e2e',
  timeout: 60_000,
  reporter: [['list']],
  outputDir: 'test-results',
  use: {
    baseURL: process.env.BASE_URL ?? 'http://localhost:5173',
    browserName: 'chromium',
    trace: 'retain-on-failure',
  },
});
