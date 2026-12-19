import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// GitHub Pages serves this project from a sub-path (the repo name),
// so production builds need base '/FZA3HA-Portfolio/'.
// Local dev stays on '/' so nothing changes while developing.
export default defineConfig(({ mode }) => ({
  base: mode === 'production' ? '/FZA3HA-Portfolio/' : '/',
  plugins: [react()],
  build: {
    target: 'es2022',
    cssMinify: true,
  },
}));
