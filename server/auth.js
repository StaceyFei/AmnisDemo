import { createHmac, randomBytes, timingSafeEqual } from 'node:crypto';
import { checkPost } from './security.js';

const cookieName = 'dreamcraft_session';
const fallbackSecret = randomBytes(32);
const sessionAge = 7 * 24 * 60 * 60;
const config = () => {
  const username = process.env.AUTH_USERNAME;
  const password = process.env.AUTH_PASSWORD;
  const secret = process.env.AUTH_SESSION_SECRET || (process.env.NODE_ENV !== 'production' ? fallbackSecret : null);
  return username && password && secret ? { username, password, secret } : null;
};
const signature = (value, secret) => createHmac('sha256', secret).update(value).digest('base64url');
const credentialVersion = settings => signature(JSON.stringify([settings.username, settings.password]), settings.secret);
const equal = (a, b) => {
  const first = Buffer.from(a), second = Buffer.from(b);
  return first.length === second.length && timingSafeEqual(first, second);
};
export function authenticated(req) {
  const settings = config();
  if (!settings) return false;
  const cookie = String(req.headers.cookie || '').split(';').map(value => value.trim()).find(value => value.startsWith(`${cookieName}=`));
  if (!cookie) return false;
  const parts = cookie.slice(cookieName.length + 1).split('.');
  const [value, mac] = parts;
  if (parts.length !== 2 || !value || !mac || !equal(mac, signature(value, settings.secret))) return false;
  try {
    const session = JSON.parse(Buffer.from(value, 'base64url').toString());
    return session.username === settings.username && Number.isFinite(session.expires) &&
      session.expires > Date.now() && session.version === credentialVersion(settings);
  } catch { return false; }
}
export default async function auth(req, res) {
  res.setHeader('Cache-Control', 'no-store');
  res.setHeader('Content-Type', 'application/json');
  const reply = (status, data) => { res.statusCode = status; res.end(JSON.stringify(data)); };
  if (req.method === 'GET') {
    const valid = authenticated(req);
    return reply(200, { authenticated: valid, username: valid ? config().username : null });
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
    if (typeof body.username !== 'string' || typeof body.password !== 'string' ||
      !equal(body.username, settings.username) || !equal(body.password, settings.password)) return reply(401, { error: '用户名或密码不正确' });
    const value = Buffer.from(JSON.stringify({ username: settings.username, version: credentialVersion(settings),
      expires: Date.now() + sessionAge * 1000 })).toString('base64url');
    setCookie(`${value}.${signature(value, settings.secret)}`, sessionAge);
    return reply(200, { authenticated: true, username: settings.username });
  } catch (error) { return reply(error.status || 400, { error: error.status ? error.message : '登录请求无效' }); }
}
