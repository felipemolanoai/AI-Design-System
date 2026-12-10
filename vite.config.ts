import react from '@vitejs/plugin-react';
import { defineConfig } from 'vite';

const fixedPort = { port: 3000, strictPort: true };

export default defineConfig({
  plugins: [react()],
  server: fixedPort,
  preview: fixedPort,
});
