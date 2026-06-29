import { resolve } from 'path';
import { defineConfig } from 'vite';

export default defineConfig({
  build: {
    rollupOptions: {
      input: {
        main: resolve(__dirname, 'index.html'),
        dst: resolve(__dirname, 'dst.html'),
        polaris: resolve(__dirname, 'polaris.html'),
        accessibility: resolve(__dirname, 'accessibility.html'),
        chatrfp: resolve(__dirname, 'chatrfp.html'),
      },
    },
  },
});
