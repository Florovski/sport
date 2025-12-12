import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import reactCssModules from 'vite-plugin-react-css-modules';

export default defineConfig({
  plugins: [
    react(),
    reactCssModules(),
  ],
});
