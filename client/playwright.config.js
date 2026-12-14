import { defineConfig } from '@playwright/test';

/**
 * E2E-тесты. Браузер — установленный Google Chrome (channel: 'chrome'),
 * отдельный Chromium не скачивается. Клиент поднимается dev-сервером Vite;
 * сервер API для тестов не нужен — запросы к /api перехватываются.
 */
export default defineConfig({
  testDir: './tests/e2e',
  fullyParallel: false,
  workers: 1,
  reporter: [['list'], ['html', { open: 'never' }]],
  use: {
    baseURL: 'http://localhost:5173',
    channel: 'chrome',
    locale: 'ru-RU',
    trace: 'retain-on-failure',
    screenshot: 'only-on-failure',
  },
  webServer: {
    command: 'npx vite --port 5173 --strictPort',
    url: 'http://localhost:5173',
    reuseExistingServer: true,
  },
});
