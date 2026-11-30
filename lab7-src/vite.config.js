import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// base: './' — відносні шляхи, щоб зібраний сайт працював у підкаталозі GitHub Pages (/fe-labs/lab7/).
// outDir: '../lab7' — зібрані файли одразу потрапляють у каталог lab7, який публікує GitHub Pages.
export default defineConfig({
  plugins: [react()],
  base: './',
  build: {
    outDir: '../lab7',
    emptyOutDir: true
  }
});
