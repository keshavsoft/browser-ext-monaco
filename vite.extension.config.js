import { defineConfig } from 'vite';
import { resolve } from 'node:path';

export default defineConfig({
  root: resolve(process.cwd(), 'extension/v5/popup'),
  base: './',
  worker: { format: 'es' },
  build: {
    outDir: resolve(process.cwd(), 'extension/v5/dist'),
    emptyOutDir: true,
    sourcemap: false
  }
});
