import { defineConfig } from 'vite';
import vue from '@vitejs/plugin-vue';
import path from 'path';

export default defineConfig({
  plugins: [vue()],
  root: 'src',
  build: {
    outDir: './public/vue',
    emptyOutDir: true,
    rollupOptions: {
      input: {
        cart: path.resolve(__dirname, '/assets/vue/cart/app.js'),
      },
      output: {
        entryFileNames: '[name].js',
      },
    },
  },
});
