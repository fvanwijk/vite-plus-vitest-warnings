import { defineConfig } from 'vite-plus';

export default defineConfig({
  test: {
    coverage: {
      enabled: true,
      provider: 'v8',
      reporter: ['text', 'html'],
    },
    environment: 'node',
    ui: true,
  },
});
