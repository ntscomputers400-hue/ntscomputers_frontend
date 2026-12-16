import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// The API runs on :5000 by default. Proxying keeps local requests same-origin,
// which sidesteps CORS entirely during development.
export default defineConfig({
  plugins: [react()],
  server: {
    port: 3000,
    proxy: {
      '/api': {
        target: process.env.VITE_API_PROXY || 'http://localhost:5000',
        changeOrigin: true,
      },
    },
  },
});
