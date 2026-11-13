import { copyFileSync, cpSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = fileURLToPath(new URL('.', import.meta.url));
const frontend = resolve(root, '.deploy-ready'), backend = resolve(root, '.deploy-api');
for (const file of ['src/backend.js', 'src/avatar-protocol.js', 'src/editing-protocol.js',
  'server/security.js', '.env.example', '.gitignore', '.vercelignore', '.dockerignore', 'vite.production.config.js']) {
  copyFileSync(resolve(root, file), resolve(frontend, file));
}
for (const file of ['server/conversation.js', 'server/editing.js']) {
  const text = readFileSync(resolve(root, file), 'utf8').split('\n')
    .filter(line => !line.includes("from './auth.js'") && !line.includes('!authenticated(req)')).join('\n');
  if (/authenticated|\.\/auth\.js/.test(text)) throw new Error('Login dependency in release');
  writeFileSync(resolve(frontend, file), text);
}
mkdirSync(resolve(backend, 'api'), { recursive: true });
mkdirSync(resolve(backend, 'server'), { recursive: true });
mkdirSync(resolve(backend, 'src'), { recursive: true });
mkdirSync(resolve(backend, 'public'), { recursive: true });
writeFileSync(resolve(backend, 'public/robots.txt'), 'User-agent: *\nDisallow: /\n');
for (const file of ['conversation.js', 'editing.js', 'scene-image.js', 'security.js', 'live-relay.js', 'volc-sign.js', 'character-references.json']) {
  copyFileSync(resolve(frontend, 'server', file), resolve(backend, 'server', file));
}
cpSync(resolve(frontend, 'src/config'), resolve(backend, 'src/config'), { recursive: true });
copyFileSync(resolve(frontend, 'src/dialogue-text.js'), resolve(backend, 'src/dialogue-text.js'));
writeFileSync(resolve(backend, 'package.json'), JSON.stringify({
  name: 'dreamcraft-api', private: true, type: 'module', engines: { node: '22.x' },
  dependencies: { 'json-bigint': '^1.0.0', ws: '^8.22.1' },
}, null, 2) + '\n');
writeFileSync(resolve(backend, 'vercel.json'), JSON.stringify({
  framework: null, outputDirectory: 'public', functions: { 'api/*.js': { maxDuration: 60 } },
  rewrites: [{ source: '/healthz', destination: '/api/healthz' }],
  headers: [{ source: '/(.*)', headers: [
    { key: 'Referrer-Policy', value: 'no-referrer' },
    { key: 'X-Content-Type-Options', value: 'nosniff' },
  ] }],
}, null, 2) + '\n');
writeFileSync(resolve(backend, '.vercelignore'), '.env*\nnode_modules/\n.vercel/\n');
writeFileSync(resolve(backend, 'server/endpoint.js'), `import { cors, allowedOrigin, rateLimit } from './security.js';
export const endpoint = handler => async (req, res) => {
  cors(req, res);
  if (req.method === 'OPTIONS') {
    res.statusCode = allowedOrigin(req) ? 204 : 403;
    return res.end();
  }
  if (req.method === 'POST' && !rateLimit(req, res)) return;
  return handler(req, res);
};
`);
for (const name of ['conversation', 'editing', 'scene-image']) {
  writeFileSync(resolve(backend, 'api', name + '.js'),
    `import handler from '../server/${name}.js';\nimport { endpoint } from '../server/endpoint.js';\nexport default endpoint(handler);\n`);
}
writeFileSync(resolve(backend, 'api/healthz.js'), `export default function handler(req, res) {
  res.setHeader('Cache-Control', 'no-store');
  res.status(200).json({ ok: true, service: 'dreamcraft-api' });
}
`);
console.log('Prepared isolated frontend and backend packages; local login excluded.');
