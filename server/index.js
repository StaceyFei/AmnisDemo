import { createServer } from 'node:http';
import { createReadStream, existsSync, statSync } from 'node:fs';
import { resolve, extname, sep } from 'node:path';
import { fileURLToPath } from 'node:url';
import conversation from './conversation.js';
import editing from './editing.js';
import sceneImage from './scene-image.js';
import auth from './auth.js';
import seedWorld from './seed-world.js';
import worldVoice, { attachWorldVoice } from './world-voice.js';
import { allowedOrigin, cors, rateLimit } from './security.js';
import { attachLiveRelay } from './live-relay.js';

const root = resolve(fileURLToPath(new URL('../dist/', import.meta.url)));
const routes = new Map([['/api/auth', auth], ['/api/conversation', conversation], ['/api/editing', editing], ['/api/scene-image', sceneImage], ['/api/seed-world', seedWorld], ['/api/world-voice', worldVoice]]);
const types = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8', '.png': 'image/png', '.jpg': 'image/jpeg', '.svg': 'image/svg+xml',
  '.wasm': 'application/wasm', '.tflite': 'application/octet-stream', '.json': 'application/json' };

export function createAppServer() {
  const server = createServer(async (req, res) => {
    res.setHeader('X-Content-Type-Options', 'nosniff');
    res.setHeader('Referrer-Policy', 'no-referrer');
    const pathname = new URL(req.url, 'http://localhost').pathname;
    if (pathname === '/healthz') {
      res.writeHead(200, { 'Content-Type': 'application/json', 'Cache-Control': 'no-store' });
      res.end(JSON.stringify({ status: 'ok' }));
      return;
    }
    const handler = routes.get(pathname);
    if (handler) {
      cors(req, res);
      if (req.method === 'OPTIONS') {
        res.statusCode = allowedOrigin(req) ? 204 : 403;
        res.end();
        return;
      }
      if (req.headers.origin && !allowedOrigin(req)) { res.writeHead(403); res.end(); return; }
      if (req.method === 'POST' && !rateLimit(req, res)) return;
      try { await handler(req, res); } catch { if (!res.headersSent) res.writeHead(500); res.end(); }
      return;
    }
    // Never serve source files, environment files or arbitrary proxy URLs.
    if (!['GET', 'HEAD'].includes(req.method) || pathname.startsWith('/api/') || pathname.startsWith('/__')) {
      res.writeHead(404); res.end(); return;
    }
    let path;
    try { path = resolve(root, `.${decodeURIComponent(pathname)}`); } catch { res.writeHead(400); res.end(); return; }
    if ((path !== root && !path.startsWith(root + sep)) || pathname.split('/').some(part => part.startsWith('.'))) {
      res.writeHead(404); res.end(); return;
    }
    if (!existsSync(path) || !statSync(path).isFile()) {
      if (extname(path)) { res.writeHead(404); res.end(); return; }
      path = resolve(root, 'index.html');
    }
    if (!existsSync(path)) { res.writeHead(404); res.end(); return; }
    res.writeHead(200, { 'Content-Type': types[extname(path)] || 'application/octet-stream',
      'Cache-Control': path.includes(`${sep}assets${sep}`) ? 'public, max-age=31536000, immutable' : 'no-cache' });
    if (req.method === 'HEAD') res.end();
    else createReadStream(path).on('error', () => res.destroy()).pipe(res);
  });
  server.headersTimeout = 15000;
  server.requestTimeout = 45000;
  const sockets = attachLiveRelay(server);
  attachWorldVoice(server);
  server.on('close', () => { for (const socket of sockets.clients) socket.terminate(); sockets.close(); });
  return server;
}

if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  if (process.env.NODE_ENV === 'production' && !process.env.ALLOWED_ORIGINS?.trim()) {
    throw new Error('Set ALLOWED_ORIGINS to the frontend HTTPS origin before starting production.');
  }
  const port = Number(process.env.PORT || 3000);
  const server = createAppServer();
  server.listen(port, '0.0.0.0', () => console.log(`DreamCraft server listening on port ${port}`));
  const shutdown = () => { server.close(); server.closeAllConnections(); };
  process.on('SIGTERM', shutdown);
  process.on('SIGINT', shutdown);
}
