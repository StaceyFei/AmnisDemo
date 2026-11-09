const production = () => process.env.NODE_ENV === 'production';

export function allowedOrigin(req) {
  const origin = req.headers.origin;
  if (!origin) return !production();
  const origins = (process.env.ALLOWED_ORIGINS || '').split(',').map(value => value.trim()).filter(Boolean);
  if (origins.includes(origin)) return true;
  // Production accepts only explicitly configured frontends.
  return !production() && [`http://${req.headers.host}`, `https://${req.headers.host}`].includes(origin);
}

export function checkPost(req) {
  if (!allowedOrigin(req)) throw Object.assign(new Error('请求来源无效'), { status: 403 });
  if (!/^application\/json(?:\s*;|$)/i.test(req.headers['content-type'] || '')) {
    throw Object.assign(new Error('请求需要使用 JSON 格式'), { status: 415 });
  }
}

export function cors(req, res) {
  res.setHeader('Vary', 'Origin');
  if (req.headers.origin && allowedOrigin(req)) {
    res.setHeader('Access-Control-Allow-Origin', req.headers.origin);
    res.setHeader('Access-Control-Allow-Methods', 'GET, POST, OPTIONS');
    res.setHeader('Access-Control-Allow-Headers', 'Content-Type');
    res.setHeader('Access-Control-Max-Age', '600');
  }
}

const clients = new Map();
let minute = 0, total = 0;
export function rateLimit(req, res) {
  const now = Date.now();
  const window = Math.floor(now / 60000);
  if (window !== minute) { minute = window; total = 0; clients.clear(); }
  // Use only headers supplied by the hosting platform.
  const forwarded = process.env.VERCEL ? req.headers['x-vercel-forwarded-for']
    : process.env.RAILWAY_PROJECT_ID ? req.headers['x-forwarded-for'] : null;
  const address = forwarded ? String(forwarded).split(',').at(-1).trim() : req.socket?.remoteAddress || 'unknown';
  const count = (clients.get(address) || 0) + 1;
  if (clients.size >= 10000 && !clients.has(address)) {
    res.writeHead(429); res.end(); return false;
  }
  clients.set(address, count);
  if (count <= 40 && ++total <= 400) return true;
  res.setHeader('Retry-After', String(60 - Math.floor(now / 1000) % 60));
  res.writeHead(429, { 'Content-Type': 'application/json' });
  res.end(JSON.stringify({ error: '请求过于频繁，请稍后重试' }));
  return false;
}
