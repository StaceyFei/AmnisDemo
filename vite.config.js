import { defineConfig, loadEnv } from 'vite';
import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import handler from './server/conversation.js';
import sceneImage from './server/scene-image.js';
import auth from './server/auth.js';
import editing from './server/editing.js';
import seedWorld from './server/seed-world.js';
import worldVoice, { attachWorldVoice } from './server/world-voice.js';
import { seedWorldSdkAlias } from './seed-world.vite.js';

export default defineConfig(({ mode }) => {
  // Vite restarts in the same process. Remove values previously copied from
  // local files so loadEnv doesn't give stale process.env values precedence.
  for (const name of ['.env', '.env.local', `.env.${mode}`, `.env.${mode}.local`]) {
    let contents;
    try { contents = readFileSync(resolve(process.cwd(), name), 'utf8'); } catch { continue; }
    for (const match of contents.matchAll(/^\s*(?:export\s+)?([A-Za-z_]\w*)\s*=/gm)) delete process.env[match[1]];
  }
  Object.assign(process.env, loadEnv(mode, process.cwd(), ''));
  return {
    resolve: { alias: seedWorldSdkAlias() },
    server: { proxy: {
      '^/__editing/live/ws/live/connect(?:\\?|$)': {
        target: 'https://api.vidu.cn', changeOrigin: true, ws: true,
        rewrite: path => path.replace(/^\/__editing/, ''),
        configure(proxy) {
          proxy.on('proxyReqWs', request => {
            const allowed = new Set(['host', 'connection', 'upgrade', 'sec-websocket-key',
              'sec-websocket-version', 'sec-websocket-protocol', 'sec-websocket-extensions']);
            for (const name of request.getHeaderNames()) if (!allowed.has(name.toLowerCase())) request.removeHeader(name);
          });
        },
      },
      '^/__avatar/live/[0-9]+/stream(?:\\?|$)': {
        target: 'https://api.vidu.cn', changeOrigin: true, ws: true,
        rewrite: path => path.replace(/^\/__avatar\/live\//, '/live/v1/external-lives/'),
        configure(proxy) {
          proxy.on('proxyReqWs', request => {
            // Only forward WebSocket protocol headers. Browser cookies and
            // developer extensions must not affect the upstream connection.
            const allowed = new Set(['host', 'connection', 'upgrade', 'sec-websocket-key',
              'sec-websocket-version', 'sec-websocket-protocol', 'sec-websocket-extensions']);
            for (const name of request.getHeaderNames()) if (!allowed.has(name.toLowerCase())) request.removeHeader(name);
          });
        },
      },
    } },
    plugins: [{ name: 'conversation-api', configureServer(server) {
    if (server.httpServer) attachWorldVoice(server.httpServer);
    server.middlewares.use('/api/auth', auth);
    server.middlewares.use('/api/conversation', handler);
    server.middlewares.use('/api/scene-image', sceneImage);
    server.middlewares.use('/api/editing', editing);
    server.middlewares.use('/api/seed-world', seedWorld);
    server.middlewares.use('/api/world-voice', worldVoice);
  } }] };
});
