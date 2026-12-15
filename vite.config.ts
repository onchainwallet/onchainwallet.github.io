import { defineConfig, loadEnv } from 'vite';
import react from '@vitejs/plugin-react';

// GitHub project pages are served from /<repo>/, so CI sets VITE_BASE=/<repo>/.
// Locally (and for a <user>.github.io repo or custom domain) it stays '/'.
export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, '.', 'VITE_');
  return {
    base: env.VITE_BASE || '/',
    plugins: [react()],
  };
});
