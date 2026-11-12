import { fileURLToPath } from 'node:url';

// The provider package is not yet on the public registry. Once installed from
// its authorized registry, Vite uses its real npm entry without this fallback.
export function seedWorldSdkAlias() {
  try { import.meta.resolve('@volcengine/seed-world'); return {}; }
  catch {
    return { '@volcengine/seed-world': fileURLToPath(new URL('./src/seed-world-sdk.js', import.meta.url)) };
  }
}
