import react from '@vitejs/plugin-react';
import { defineConfig } from 'vite';

// Запросы /api в режиме разработки уходят на сервер Express из ../server.
export default defineConfig({
  plugins: [react()],
  server: {
    proxy: { '/api': 'http://localhost:5000' },
  },
  preview: {
    proxy: { '/api': 'http://localhost:5000' },
  },
});
