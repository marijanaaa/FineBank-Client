import { existsSync, readFileSync } from 'node:fs';
import path from 'node:path';
import react from '@vitejs/plugin-react';
import { loadEnv } from 'vite';
import svgr from 'vite-plugin-svgr';
import { defineConfig } from 'vitest/config';

const certificatePath = path.resolve(import.meta.dirname, 'certs/localhost.pem');
const keyPath = path.resolve(import.meta.dirname, 'certs/localhost.key');

export default defineConfig(({ command, mode, isPreview }) => {
  const isServer = command === 'serve' && mode !== 'test';
  if (isServer && !existsSync(certificatePath)) {
    throw new Error('Run "npm run certificate" first. The API works only with HTTPS.');
  }

  const server = {
    port: 5173,
    strictPort: true,
    https: isServer
      ? { cert: readFileSync(certificatePath), key: readFileSync(keyPath) }
      : undefined,
    proxy: {
      '/api': {
        target:
          loadEnv(mode, import.meta.dirname, '').API_URL || 'https://localhost:7443',
        secure: false,
      },
    },
  };

  return {
    plugins: [react(), svgr()],
    resolve: { alias: { '@': path.resolve(import.meta.dirname, 'src') } },
    css: { modules: { localsConvention: 'camelCaseOnly' as const } },
    server: isPreview ? undefined : server,
    preview: server,
    test: {
      environment: 'jsdom',
      environmentOptions: { jsdom: { url: 'https://localhost:5173' } },
      globals: true,
      setupFiles: ['src/test/setup.ts'],
      include: ['src/**/*.test.{ts,tsx}'],
    },
  };
});
