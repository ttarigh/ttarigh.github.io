import { resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { defineConfig } from 'vite';

const __dirname = fileURLToPath(new URL('.', import.meta.url));

export default defineConfig({
  base: '/',
  server: {
    host: '0.0.0.0',
    port: 5173,
    allowedHosts: true,
  },
  preview: {
    host: '0.0.0.0',
    port: 4173,
    allowedHosts: true,
  },
  build: {
    outDir: 'dist',
    emptyOutDir: true,
    rollupOptions: {
      input: {
        main: resolve(__dirname, 'index.html'),
        work: resolve(__dirname, 'work.html'),
        art: resolve(__dirname, 'art.html'),
        about: resolve(__dirname, 'about.html'),
        den: resolve(__dirname, 'den.html'),
        timeline: resolve(__dirname, 'timeline.html'),
        boringversion: resolve(__dirname, 'boringversion.html'),
        mobileSplash: resolve(__dirname, 'mobile-splash.html'),
        mobileMain: resolve(__dirname, 'mobile-main.html'),
      },
    },
  },
});
