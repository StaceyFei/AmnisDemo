import { randomBytes, randomUUID } from 'node:crypto';
import WebSocket, { WebSocketServer } from 'ws';
import { authenticated } from './auth.js';
import { allowedOrigin, checkPost, rateLimit } from './security.js';
import { speechRequest, speechResponse } from './speech-protocol.js';
import { asrHotwordContext } from '../src/config/asr-hotwords.js';

const tickets = new Map();
const configured = () => !!(process.env.VOLC_SPEECH_APP_ID && process.env.VOLC_SPEECH_ACCESS_TOKEN);
function pruneTickets() {
  for (const [ticket, session] of tickets) if (session.expires <= Date.now()) tickets.delete(ticket);
}
export default async function worldVoice(req, res) {
  res.setHeader('Content-Type', 'application/json');
  res.setHeader('Cache-Control', 'no-store');
  const reply = (status, data) => { res.statusCode = status; res.end(JSON.stringify(data)); };
  if (!authenticated(req)) return reply(401, { error: '请先登录' });
  if (!['GET', 'POST'].includes(req.method)) return reply(405, { error: '请求方式不支持' });
  if (req.method === 'GET') return reply(200, { available: configured() });
  try {
    checkPost(req);
    if (!rateLimit(req, res)) return;
    let raw = '';
    for await (const chunk of req) {
      raw += chunk;
      if (raw.length > 2048) return reply(413, { error: '请求过大' });
    }
    const body = req.body || JSON.parse(raw);
    if (body.action !== 'start' || !/^[a-zA-Z0-9_-]{1,80}$/.test(body.worldId || '') ||
      !Number.isInteger(body.scene) || body.scene < 0 || body.scene > 99) return reply(400, { error: '语音指令请求无效' });
    if (!configured()) return reply(503, { error: '语音识别服务尚未配置' });
    pruneTickets();
    if (tickets.size >= 120) return reply(429, { error: '语音服务繁忙，请稍后再试' });
    const ticket = randomBytes(32).toString('hex');
    tickets.set(ticket, { expires: Date.now() + 30000, worldId: body.worldId });
    return reply(200, { ticket, maxDuration: 15 });
  } catch (error) { return reply(error.status || 400, { error: error.status ? error.message : '语音指令请求无效' }); }
}

export function attachWorldVoice(server) {
  const wss = new WebSocketServer({ noServer: true, maxPayload: 8192 });
  server.on('upgrade', (req, socket, head) => {
    const url = new URL(req.url, 'http://localhost');
    if (url.pathname !== '/__world-voice') return;
    pruneTickets();
    const ticket = url.searchParams.get('ticket'), session = tickets.get(ticket);
    if (!allowedOrigin(req) || !session || wss.clients.size >= 12 || !configured()) {
      socket.end('HTTP/1.1 403 Forbidden\r\nConnection: close\r\n\r\n'); return;
    }
    tickets.delete(ticket); // Single use, short lived, and no provider credential in the URL.
    wss.handleUpgrade(req, socket, head, client => {
      let ending = false, completed = false, bytes = 0;
      const upstream = new WebSocket('wss://openspeech.bytedance.com/api/v3/sauc/bigmodel_async', {
        handshakeTimeout: 10000, maxPayload: 1024 * 1024,
        headers: {
          'X-Api-App-Key': process.env.VOLC_SPEECH_APP_ID,
          'X-Api-Access-Key': process.env.VOLC_SPEECH_ACCESS_TOKEN,
          'X-Api-Resource-Id': process.env.VOLC_ASR_RESOURCE_ID || 'volc.seedasr.sauc.duration',
          'X-Api-Connect-Id': randomUUID(),
        },
      });
      const send = data => { if (client.readyState === WebSocket.OPEN) client.send(JSON.stringify(data)); };
      const fail = message => {
        if (completed) return;
        completed = true; send({ type: 'error', message });
        client.close(1011, 'Speech unavailable'); upstream.terminate();
      };
      const deadline = setTimeout(() => fail('语音识别超时，请重新说一次'), 25000);
      upstream.on('open', () => {
        if (client.readyState !== WebSocket.OPEN) { upstream.terminate(); return; }
        upstream.send(speechRequest({
          user: { uid: randomUUID() },
          audio: { format: 'pcm', codec: 'raw', rate: 16000, bits: 16, channel: 1 },
          request: { model_name: 'bigmodel', enable_itn: true, enable_punc: true,
            enable_nonstream: true, show_utterances: true, result_type: 'full',
            corpus: { context: asrHotwordContext(session.worldId) } },
        }));
        send({ type: 'ready' });
      });
      client.on('message', (data, binary) => {
        if (completed || ending || upstream.readyState !== WebSocket.OPEN) return;
        if (binary) {
          bytes += data.length;
          if (!data.length || data.length % 2 || bytes > 640000 || upstream.bufferedAmount > 128000) {
            fail('语音数据发送异常，请重新说一次'); return;
          }
          upstream.send(speechRequest(data, { audio: true }));
        } else {
          let command;
          try { command = JSON.parse(data.toString()); } catch { fail('语音数据无效'); return; }
          if (command.type !== 'finish') { fail('语音操作无效'); return; }
          ending = true;
          upstream.send(speechRequest(Buffer.alloc(0), { audio: true, final: true }));
        }
      });
      upstream.on('message', data => {
        if (completed) return;
        try {
          const result = speechResponse(data);
          if (!result) return;
          if (result.error) { fail(`语音识别服务暂不可用（${result.error}）`); return; }
          // Interim recognition is for display only. Only the terminal result is a command.
          if (result.text || result.final) {
            send({ type: 'transcript', text: result.text, final: result.final });
          }
          if (result.final) {
            completed = true; client.close(1000, 'Speech complete'); upstream.close();
          }
        } catch { fail('语音识别返回异常，请重新说一次'); }
      });
      upstream.on('error', () => fail('语音识别连接失败，请稍后再试'));
      upstream.on('close', () => { if (!completed) fail('语音识别连接中断，请重新说一次'); });
      client.on('error', () => upstream.terminate());
      client.on('close', () => { completed = true; clearTimeout(deadline); upstream.terminate(); });
    });
  });
  server.on('close', () => { for (const client of wss.clients) client.terminate(); wss.close(); });
  return wss;
}
