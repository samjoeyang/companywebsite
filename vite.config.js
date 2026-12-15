import { defineConfig } from 'vite';

export default defineConfig({
  // Relative base keeps dist portable on OSS custom domains and subpaths.
  base: './',
  build: {
    outDir: 'dist',
    emptyOutDir: true,
    assetsDir: 'assets'
  }
});
