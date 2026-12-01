import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { fileURLToPath, URL } from 'node:url';

/**
 * 배포 경로. 로컬 개발은 '/', GitHub Pages 는 '/chat-web/'
 * (.github/workflows/deploy-pages.yml 에서 VITE_BASE 로 지정)
 */
const base = process.env.VITE_BASE || '/';

export default defineConfig({
  base,
  plugins: [react()],
  resolve: {
    alias: { '@': fileURLToPath(new URL('./src', import.meta.url)) },
  },
  server: { port: 5173 },
});
