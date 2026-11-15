import { request } from 'node:https';
import { gunzipSync } from 'node:zlib';

// Keep normal fetch for local installations. Railway's overseas path to Vidu
// can stall on larger TLS records, even when the JSON only contains an image URL.
export function createViduAvatar(options) {
  const url = 'https://api.vidu.cn/live/s_avatar/component';
  if (!process.env.NPC_REFERENCE_BASE_URL) return fetch(url, options);
  return new Promise((resolve, reject) => {
    const body = Buffer.from(options.body);
    const req = request(url, {
      method: 'POST',
      headers: { ...options.headers, 'Content-Length': body.length, 'Accept-Encoding': 'gzip' },
      signal: options.signal,
      agent: false,
    }, response => {
      const chunks = [];
      response.on('data', chunk => chunks.push(chunk));
      response.on('error', reject);
      response.on('end', () => resolve({
        ok: response.statusCode >= 200 && response.statusCode < 300,
        status: response.statusCode,
        text: async () => {
          const bytes = Buffer.concat(chunks);
          return (response.headers['content-encoding'] === 'gzip' ? gunzipSync(bytes) : bytes).toString('utf8');
        },
      }));
    });
    req.on('error', reject);
    req.on('socket', socket => {
      socket.once('secureConnect', () => {
        if (!socket.setMaxSendFragment(512)) {
          req.destroy(new Error('Unable to configure Vidu TLS records'));
          return;
        }
        req.end(body);
      });
    });
  });
}
