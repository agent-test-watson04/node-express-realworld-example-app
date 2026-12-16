import { defineConfig } from 'vitest/config';

export default defineConfig({
  test: {
    name: 'api',
    environment: 'node',
    include: ['src/**/*.{test,spec}.{ts,js}', 'src/**/__tests__/**/*.{ts,js}'],
    coverage: {
      provider: 'v8',
      reportsDirectory: './coverage/api',
    },
  },
});
