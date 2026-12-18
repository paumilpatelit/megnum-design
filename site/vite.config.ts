import path from 'node:path';
import react from '@vitejs/plugin-react';
import { defineConfig } from 'vite';

export default defineConfig({
  base: process.env.GITHUB_ACTIONS ? '/megnum-design/' : '/',
  root: import.meta.dirname,
  plugins: [react()],
  resolve: {
    alias: {
      'megnum-design': path.resolve(import.meta.dirname, '../src'),
    },
  },
  server: {
    port: 5173,
    open: false,
  },
  build: {
    outDir: path.resolve(import.meta.dirname, '../site-dist'),
    emptyOutDir: true,
  },
});
