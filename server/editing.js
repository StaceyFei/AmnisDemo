import { createHmac, randomBytes, timingSafeEqual } from 'node:crypto';
import JSONbig from 'json-bigint';
import WebSocket from 'ws';
import { authenticated } from './auth.js';
import { socketTicket } from './live-relay.js';
import { checkPost } from './security.js';
import { rtcToken } from './conversation.js';
import references from './character-references.json' with { type: 'json' };
import { playerEditingType } from '../src/config/player-characters.js';

const fail = (message, status = 400) => Object.assign(new Error(message), { status });
function validReference(image) {
  const match = typeof image === 'string' && image.match(/^data:image\/(png|jpeg);base64,([A-Za-z0-9+/]+=*)$/);
  const bytes = match ? Buffer.from(match[2], 'base64') : Buffer.alloc(0);
  if (!match || image.length > 2000000 || (match[1] === 'png'
    ? !bytes.subarray(0, 8).equals(Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]))
    : bytes[0] !== 255 || bytes[1] !== 216 || bytes[2] !== 255)) {
    throw fail('角色参考图需要有效的 PNG 或 JPEG 图片');
  }
  return image;
}
const mac = value => createHmac('sha256', process.env.RTC_APP_KEY).update(`editing:${value}`).digest();
function sign(session) {
  const value = Buffer.from(JSON.stringify(session)).toString('base64url');
  return `${value}.${mac(value).toString('base64url')}`;
}
function verify(ticket) {
  const [value, signature] = String(ticket || '').split('.');
  const actual = Buffer.from(signature || '', 'base64url'), expected = mac(value || '');
  if (actual.length !== expected.length || !timingSafeEqual(actual, expected)) throw fail('角色会话凭据无效', 401);
  const session = JSON.parse(Buffer.from(value, 'base64url'));
  if (session.exp < Date.now() - 120000) throw fail('角色会话已过期', 401);
  return session;
}
// Cancel a creation that completed after its panel was closed, without
// trusting a browser-supplied live ID or exposing the API key.
async function hangup(session) {
  if (!session.liveId) return;
  const ended = async () => {
    const response = await fetch(`https://api.vidu.cn/live/v1/lives/${session.liveId}`,
      { headers: { Authorization: process.env.VIDU_API_KEY }, signal: AbortSignal.timeout(8000) });
    const result = await response.json();
    return response.ok && (result.live?.status || result.status) === 'ended';
  };
  if (await ended()) return;
  const query = new URLSearchParams({ live_id: session.liveId, conn_id: randomBytes(12).toString('hex'), client_secret: session.clientSecret });
  const ws = new WebSocket(`wss://api.vidu.cn/live/ws/live/connect?${query}`, {
    headers: { Authorization: process.env.VIDU_API_KEY }, handshakeTimeout: 8000,
  });
  try {
    await new Promise((resolve, reject) => {
      let settled = false;
      const finish = error => {
        if (settled) return;
        settled = true; clearTimeout(timer); ws.terminate(); error ? reject(error) : resolve();
      };
      const timer = setTimeout(() => finish(fail('结束角色连接超时', 502)), 10000);
      ws.addEventListener('open', () => ws.send(JSON.stringify({ type: 5, live_id: session.liveId,
        conn_id: query.get('conn_id'), seq_id: 1, payload: { hangup: { hangup_reason: 'user_hangup' } } })));
      ws.addEventListener('close', () => finish());
      ws.addEventListener('error', () => finish(fail('结束角色连接失败', 502)));
      ws.addEventListener('message', event => {
        try { if (JSON.parse(event.data).type === 6) finish(); } catch { /* Ignore non-control frames. */ }
      });
    });
  } catch (error) {
    // The renderer can end between the status request and the handshake.
    if (!await ended()) throw error;
  }
}
export async function editing(body) {
  if (body.action === 'reference') {
    if (body.referenceImage !== undefined || body.theme === 'custom') return { image: validReference(body.referenceImage) };
    if (!['female', 'male'].includes(body.gender)) throw fail('请选择男或女角色');
    // Shanhe shares the approved practical outdoor outfits with the expedition theme.
    const referenceTheme = body.theme === 'shanhe' ? 'wild' : body.theme;
    const theme = Object.hasOwn(references, referenceTheme) ? referenceTheme : 'qing';
    const image = references[theme]?.[body.gender]?.image;
    if (!image) throw fail('这个世界的角色形象尚未准备好', 503);
    return { image };
  }
  const missing = ['RTC_APP_ID', 'RTC_APP_KEY', 'VIDU_API_KEY'].filter(key => !process.env[key]);
  if (missing.length) throw fail(`角色替换尚未配置：${missing.join('、')}`, 503);
  if (body.action === 'prepare') {
    const id = randomBytes(12).toString('hex');
    const session = { room: `dress_${id}`, user: `camera_${id}`, render: `editing_${id}`, exp: Date.now() + 10 * 60000 };
    return { ticket: sign(session), appId: process.env.RTC_APP_ID, roomId: session.room, userId: session.user,
      renderUserId: session.render, expiresAt: session.exp,
      token: rtcToken(process.env.RTC_APP_ID, process.env.RTC_APP_KEY, session.room, session.user, Math.floor(session.exp / 1000)) };
  }
  const session = verify(body.ticket);
  if (body.action === 'stop') { await hangup(session); return { stopped: true }; }
  if (session.exp < Date.now()) throw fail('角色会话已过期，请重新连接', 401);
  if (body.action !== 'create' || session.liveId) throw fail('未知角色操作');
  const image = validReference(body.image);
  const response = await fetch('https://api.vidu.cn/live/s_editing/realtime', {
    method: 'POST', headers: { Authorization: process.env.VIDU_API_KEY, 'Content-Type': 'application/json' },
    body: JSON.stringify({ image_url: image, editing_type: playerEditingType,
      customer_rtc: { provider: 'volcengine', app_id: process.env.RTC_APP_ID, channel_id: session.room,
        user_id: session.render, sub_user_id: session.user,
        token: rtcToken(process.env.RTC_APP_ID, process.env.RTC_APP_KEY, session.room, session.render, Math.floor(session.exp / 1000)) } }),
    signal: AbortSignal.timeout(25000),
  });
  const result = JSONbig({ storeAsString: true }).parse(await response.text());
  if (!response.ok || !result.live?.id || !result.client_secret) {
    throw fail(response.status === 429 ? '角色预览并发已满，请稍后重试'
      : result.code === 'CreditInsufficient' ? 'Vidu 账户积分不足'
      : `角色预览创建失败（${result.code || response.status}）`, 502);
  }
  const liveId = String(result.live.id), clientSecret = result.client_secret;
  return { liveId, clientSecret, socketTicket: socketTicket('editing', liveId, clientSecret, session.exp),
    socketMode: process.env.LIVE_SOCKET_MODE === 'direct' ? 'direct' : 'relay',
    ticket: sign({ ...session, liveId, clientSecret }),
    duration: Number(result.live.live_duration) || 120 };
}
export default async function handler(req, res) {
  res.setHeader('Cache-Control', 'no-store');
  res.setHeader('Content-Type', 'application/json');
  try {
    if (req.method === 'GET') {
      if (!authenticated(req)) throw fail('请先登录后再查看角色设计图', 401);
      const query = new URL(req.url, 'http://localhost').searchParams;
      const { image } = await editing({ action: 'reference', theme: query.get('theme'), gender: query.get('gender') });
      const [, format, data] = image.match(/^data:image\/(png|jpeg);base64,(.+)$/);
      // Serve the exact same reference used by the renderer, independently of
      // camera permissions and RTC/Vidu configuration.
      res.setHeader('Content-Type', `image/${format}`);
      res.setHeader('Cache-Control', 'private, max-age=300');
      res.setHeader('X-Content-Type-Options', 'nosniff');
      res.end(Buffer.from(data, 'base64'));
      return;
    }
    if (req.method !== 'POST') throw fail('请求方式不支持', 405);
    checkPost(req);
    let body = req.body;
    if (!body) {
      let raw = '';
      for await (const chunk of req) { raw += chunk; if (raw.length > 2100000) throw fail('参考图过大', 413); }
      body = JSON.parse(raw);
    }
    if (typeof body === 'string') body = JSON.parse(body);
    if (body.action !== 'stop' && !authenticated(req)) throw fail('请先登录后再使用角色预览', 401);
    const result = await editing(body);
    if (result.liveId && (res.destroyed || req.aborted)) {
      await editing({ action: 'stop', ticket: result.ticket });
      return;
    }
    res.end(JSON.stringify(result));
  } catch (error) {
    res.statusCode = error.status || 502;
    res.end(JSON.stringify({ error: error.status ? error.message : '角色预览暂时无法连接，请稍后重试' }));
  }
}
