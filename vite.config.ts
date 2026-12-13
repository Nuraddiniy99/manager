import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// Base './' memastikan aplikasi berjalan sempurna baik di GitHub Pages sub-path maupun Capacitor Native WebView
export default defineConfig({
  base: './',
  plugins: [react()],
  build: {
    outDir: 'dist',
    assetsDir: 'assets',
    sourcemap: false,
    minify: 'esbuild'
  }
});
