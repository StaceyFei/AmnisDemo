import { createHmac, timingSafeEqual } from 'node:crypto';
import WebSocket, { WebSocketServer } from 'ws';
import { allowedOrigin } from './security.js';

const mac = value => createHmac('sha256', process.env.RTC_APP_KEY).update(`relay:${value}`).digest();
export function socketTicket(kind, liveId, clientSecret, expiresAt) {
  const value = Buffer.from(JSON.stringify({ kind, liveId, clientSecret, exp: expiresAt })).toString('base64url');
  return `${value}.${mac(value).toString('base64url')}`;
}

export function relayDestination(req) {
  const url = new URL(req.url, 'http://localhost');
  const kind = url.pathname === '/__editing/live/ws/live/connect' ? 'editing'
    : /^\/__avatar\/live\/[0-9]+\/stream$/.test(url.pathname) ? 'avatar' : null;
  if (!kind || !allowedOrigin(req)) throw new Error('Forbidden');
  const [value, signature, extra] = (url.searchParams.get('ticket') || '').split('.');
  const actual = Buffer.from(signature || '', 'base64url');
  const expected = mac(value || '');
  if (extra || actual.length !== expected.length || !timingSafeEqual(actual, expected)) throw new Error('Forbidden');
  const session = JSON.parse(Buffer.from(value, 'base64url'));
  const liveId = kind === 'editing' ? url.searchParams.get('live_id') : url.pathname.split('/')[3];
  if (session.kind !== kind || !/^[0-9]+$/.test(liveId || '') || session.liveId !== liveId ||
    session.clientSecret !== url.searchParams.get('client_secret') ||
    !Number.isFinite(session.exp) || session.exp <= Date.now()) throw new Error('Forbidden');
  const connId = url.searchParams.get('conn_id');
  if (!/^[A-Za-z0-9-]{16,80}$/.test(connId || '')) throw new Error('Forbidden');
  const query = new URLSearchParams({ conn_id: connId, client_secret: session.clientSecret });
  if (kind === 'editing') query.set('live_id', liveId);
  return { url: `wss://api.vidu.cn${kind === 'editing' ? '/live/ws/live/connect' : `/live/v1/external-lives/${liveId}/stream`}?${query}`,
    expiresAt: session.exp, kind };
}

export function attachLiveRelay(server) {
  const wss = new WebSocketServer({ noServer: true, maxPayload: 2100000 });
  let connections = 0;
  server.on('upgrade', (req, socket, head) => {
    if (new URL(req.url, 'http://localhost').pathname === '/__world-voice') return;
    let target;
    try {
      if (connections >= 40) throw new Error('Busy');
      target = relayDestination(req);
    } catch {
      socket.end('HTTP/1.1 403 Forbidden\r\nConnection: close\r\n\r\n');
      return;
    }
    wss.handleUpgrade(req, socket, head, downstream => {
      connections++;
      // Only WebSocket headers and the temporary client credential reach Vidu.
      const upstream = new WebSocket(target.url, { handshakeTimeout: 10000, maxPayload: 2100000 });
      let pending = [], pendingBytes = 0;
      const openedAt = Date.now();
      let lastPong = openedAt, closing = false;
      const expiry = setTimeout(() => downstream.close(1000, 'Session expired'), target.expiresAt - Date.now());
      const close = (source, errorCode) => {
        if (closing) return;
        closing = true;
        console.info(JSON.stringify({ event: 'live-relay-disconnect', kind: target.kind, source,
          errorCode, durationMs: Date.now() - openedAt, pongAgeMs: Date.now() - lastPong,
          upstreamBuffered: upstream.bufferedAmount, downstreamBuffered: downstream.bufferedAmount }));
        upstream.terminate(); downstream.terminate();
      };
      // Vidu's ping/pong is consumed by ws on the upstream leg. Keep the
      // browser leg alive too, including silent periods with no JSON replies.
      const heartbeat = setInterval(() => {
        if (downstream.readyState !== WebSocket.OPEN) return;
        if (Date.now() - lastPong >= 30000) return close('heartbeat-timeout');
        downstream.ping();
      }, 5000);
      heartbeat.unref();
      downstream.on('pong', () => { lastPong = Date.now(); });
      downstream.on('message', (data, binary) => {
        if (upstream.readyState === WebSocket.OPEN) {
          if (upstream.bufferedAmount + data.length > 2100000) return close('upstream-congestion');
          upstream.send(data, { binary });
        } else if (upstream.readyState === WebSocket.CONNECTING) {
          pendingBytes += data.length;
          if (pendingBytes > 2100000) return close('pending-congestion');
          pending.push([data, binary]);
        }
      });
      upstream.on('open', () => {
        for (const [data, binary] of pending) upstream.send(data, { binary });
        pending = []; pendingBytes = 0;
      });
      upstream.on('message', (data, binary) => {
        if (downstream.readyState !== WebSocket.OPEN) return;
        if (downstream.bufferedAmount + data.length > 2100000) return close('downstream-congestion');
        downstream.send(data, { binary });
      });
      downstream.on('error', error => close('downstream-error', error.code));
      upstream.on('error', error => close('upstream-error', error.code));
      upstream.on('close', (code, reason) => {
        console.info(JSON.stringify({ event: 'live-relay-upstream-close', kind: target.kind,
          code, durationMs: Date.now() - openedAt }));
        // Reserved status codes cannot be sent in a WebSocket close frame.
        const status = code === 1005 ? 1000 : code === 1006 ? 1011 : code;
        downstream.close(status, reason);
      });
      downstream.on('close', () => {
        connections--; clearTimeout(expiry); clearInterval(heartbeat);
        pending = []; pendingBytes = 0;
        upstream.terminate();
      });
    });
  });
  return wss;
}
