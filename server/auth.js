import { createHmac, randomBytes, timingSafeEqual } from 'node:crypto';
import { checkPost } from './security.js';

const cookieName = 'dreamcraft_session';
const fallbackSecret = randomBytes(32);
const sessionAge = 7 * 24 * 60 * 60;
const config = () => {
  const username = process.env.AUTH_USERNAME;
  const password = process.env.AUTH_PASSWORD;
  const secret = process.env.AUTH_SESSION_SECRET || (process.env.NODE_ENV !== 'production' ? fallbackSecret : null);
  const users = new Map();
  if (username && password) users.set(username, password);
  try {
    const additional = JSON.parse(process.env.AUTH_ADDITIONAL_USERS_JSON || '{}');
    if (!additional || typeof additional !== 'object' || Array.isArray(additional)) return null;
    for (const [name, credential] of Object.entries(additional)) {
      if (!name || name.length > 80 || typeof credential !== 'string' || !credential || credential.length > 100 ||
        users.has(name)) return null;
      users.set(name, credential);
    }
  } catch { return null; }
  return users.size && secret ? { users, secret } : null;
};
const signature = (value, secret) => createHmac('sha256', secret).update(value).digest('base64url');
const credentialVersion = (username, password, secret) => signature(JSON.stringify([username, password]), secret);
const equal = (a, b) => {
  const first = Buffer.from(a), second = Buffer.from(b);
  return first.length === second.length && timingSafeEqual(first, second);
};
function currentSession(req) {
  const settings = config();
  if (!settings) return null;
  const cookie = String(req.headers.cookie || '').split(';').map(value => value.trim()).find(value => value.startsWith(`${cookieName}=`));
  if (!cookie) return null;
  const parts = cookie.slice(cookieName.length + 1).split('.');
  const [value, mac] = parts;
  if (parts.length !== 2 || !value || !mac || !equal(mac, signature(value, settings.secret))) return null;
  try {
    const session = JSON.parse(Buffer.from(value, 'base64url').toString());
    const password = settings.users.get(session.username);
    return password && Number.isFinite(session.expires) && session.expires > Date.now() &&
      session.version === credentialVersion(session.username, password, settings.secret) ? session : null;
  } catch { return null; }
}
export function authenticated(req) {
  return Boolean(currentSession(req));
}
export default async function auth(req, res) {
  res.setHeader('Cache-Control', 'no-store');
  res.setHeader('Content-Type', 'application/json');
  const reply = (status, data) => { res.statusCode = status; res.end(JSON.stringify(data)); };
  if (req.method === 'GET') {
    const session = currentSession(req);
    return reply(200, { authenticated: Boolean(session), username: session?.username || null });
  }
  if (req.method !== 'POST') return reply(405, { error: '请求方式不支持' });
  try {
    checkPost(req);
    let body = req.body;
    if (!body) {
      let raw = '';
      for await (const chunk of req) { raw += chunk; if (raw.length > 2048) return reply(413, { error: '请求过大' }); }
      body = JSON.parse(raw);
    }
    if (typeof body === 'string') body = JSON.parse(body);
    const secure = process.env.NODE_ENV === 'production' || req.headers['x-forwarded-proto'] === 'https' || req.socket?.encrypted;
    const setCookie = (value, age) => res.setHeader('Set-Cookie', `${cookieName}=${value}; Path=/; HttpOnly; SameSite=Lax; Max-Age=${age}${secure ? '; Secure' : ''}`);
    if (body.action === 'logout') { setCookie('', 0); return reply(200, { authenticated: false }); }
    if (body.action !== 'login') return reply(400, { error: '未知登录操作' });
    const settings = config();
    if (!settings) return reply(503, { error: '登录服务尚未配置，请稍后再试' });
    const password = typeof body.username === 'string' ? settings.users.get(body.username) : null;
    if (!password || typeof body.password !== 'string' || !equal(body.password, password)) return reply(401, { error: '用户名或密码不正确' });
    const value = Buffer.from(JSON.stringify({ username: body.username, version: credentialVersion(body.username, password, settings.secret),
      expires: Date.now() + sessionAge * 1000 })).toString('base64url');
    setCookie(`${value}.${signature(value, settings.secret)}`, sessionAge);
    return reply(200, { authenticated: true, username: body.username });
  } catch (error) { return reply(error.status || 400, { error: error.status ? error.message : '登录请求无效' }); }
}
