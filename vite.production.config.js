import { defineConfig, loadEnv } from 'vite';
import { seedWorldSdkAlias } from './seed-world.vite.js';

// Production builds have no dev API plugin and never load server credentials.
export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), 'VITE_');
  if (process.env.VERCEL && !env.VITE_API_BASE_URL?.trim()) {
    throw new Error('Set VITE_API_BASE_URL to the backend HTTPS origin before deploying the Vercel frontend.');
  }
  return { resolve: { alias: seedWorldSdkAlias() } };
});
