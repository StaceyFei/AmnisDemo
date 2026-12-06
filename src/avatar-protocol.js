import { liveSocketURL } from './backend.js';

// Streaming conversion preserves fractional sample positions across RTC frames.
export function createPcmEncoder() {
  let samples = [], position = 0, rate = 0, pending = [];
  function reset() { samples = []; position = 0; rate = 0; pending = []; }
  function drain() {
    const frames = [];
    while (pending.length >= 480) {
      const buffer = new ArrayBuffer(960), view = new DataView(buffer);
      pending.splice(0, 480).forEach((value, i) => view.setInt16(i * 2, value, true));
      frames.push(buffer);
    }
    return frames;
  }
  function push({ channels, sampleRate }) {
    if (!channels?.length || !Number.isFinite(sampleRate) || sampleRate < 8000) return [];
    if (rate && rate !== sampleRate) reset();
    rate = sampleRate;
    for (let i = 0; i < channels[0].length; i++) {
      samples.push(channels.reduce((sum, channel) => sum + (channel[i] || 0), 0) / channels.length);
    }
    const step = rate / 24000;
    while (position + 1 < samples.length) {
      const index = Math.floor(position), fraction = position - index;
      const value = Math.max(-1, Math.min(1, samples[index] * (1 - fraction) + samples[index + 1] * fraction));
      pending.push(Math.round(value * (value < 0 ? 32768 : 32767)));
      position += step;
    }
    const consumed = Math.min(Math.floor(position), samples.length);
    samples = samples.slice(consumed); position -= consumed;
    return drain();
  }
  function flush() {
    while (position < samples.length && rate) {
      const index = Math.floor(position), fraction = position - index;
      const value = Math.max(-1, Math.min(1, samples[index] * (1 - fraction) + (samples[index + 1] ?? samples[index]) * fraction));
      pending.push(Math.round(value * (value < 0 ? 32768 : 32767)));
      position += rate / 24000;
    }
    if (pending.length % 480) pending.push(...Array(480 - pending.length % 480).fill(0));
    const frames = drain(); reset(); return frames;
  }
  return { push, flush, reset };
}
export function parseRtcMessage(buffer) {
  if (!(buffer instanceof ArrayBuffer) || buffer.byteLength < 8) return null;
  const length = new DataView(buffer).getUint32(4, false);
  if (length > buffer.byteLength - 8) return null;
  const decoder = new TextDecoder();
  try {
    return { type: decoder.decode(new Uint8Array(buffer, 0, 4)),
      data: JSON.parse(decoder.decode(new Uint8Array(buffer, 8, length))) };
  } catch { return null; }
}
export function rtcMessage(type, data) {
  if (!/^[a-z]{4}$/.test(type)) throw new Error('RTC message type must contain four letters');
  const payload = new TextEncoder().encode(JSON.stringify(data));
  const buffer = new ArrayBuffer(8 + payload.byteLength);
  new Uint8Array(buffer, 0, 4).set(new TextEncoder().encode(type));
  new DataView(buffer).setUint32(4, payload.byteLength, false);
  new Uint8Array(buffer, 8).set(payload);
  return buffer;
}
export function createAvatarSocket({ liveId, clientSecret, socketTicket, socketMode, onError, WebSocketClass = WebSocket }) {
  const connId = crypto.randomUUID();
  const path = `${encodeURIComponent(liveId)}/stream?conn_id=${connId}&client_secret=${encodeURIComponent(clientSecret)}`;
  const directURL = `wss://api.vidu.cn/live/v1/external-lives/${path}`;
  const url = liveSocketURL(`/__avatar/live/${path}`, socketTicket, directURL, socketMode);
  const relayURL = socketTicket ? liveSocketURL(`/__avatar/live/${path}`, socketTicket, directURL, 'relay') : null;
  const fallbackURL = url === directURL && relayURL !== directURL ? relayURL : null;
  let ws, opened = false, fallbackUsed = false;
  let sequence = 0, ready = false, stopped = false, retry = 0, deadline, handshake, cancelDeadline, congestedSince = null;
  let resolveReady, rejectReady;
  const connected = new Promise((resolve, reject) => { resolveReady = resolve; rejectReady = reject; });
  function send(type, payload = {}) {
    if (ws?.readyState === 1) ws.send(JSON.stringify({ type, live_id: liveId, conn_id: connId, seq_id: ++sequence, payload }));
  }
  function stop() {
    if (stopped) return;
    stopped = true; ready = false;
    clearTimeout(retry); clearTimeout(deadline); clearTimeout(handshake);
    rejectReady(new Error('对话已关闭'));
    if (ws?.readyState === 1) { send(5, { hangup: { hangup_reason: 'client_hangup' } }); ws.close(); }
    else if (ws?.readyState === 0) {
      const current = ws;
      current.addEventListener('open', () => {
        clearTimeout(cancelDeadline);
        send(1, { conn_init: { version: 1 } });
        send(5, { hangup: { hangup_reason: 'client_hangup' } }); current.close();
      }, { once: true });
      cancelDeadline = setTimeout(() => current.close(), 10000);
    }
  }
  function error(message) {
    if (stopped) return;
    rejectReady(new Error(message)); stop(); onError?.(new Error(message));
  }
  function init() { if (!stopped) send(1, { conn_init: { version: 1 } }); }
  function fallback(current) {
    // Only replace a failed handshake. Closing an established Vidu socket
    // ends its live session, so it cannot be reconnected by changing routes.
    if (stopped || opened || fallbackUsed || !fallbackURL || current !== ws) return false;
    fallbackUsed = true;
    clearTimeout(handshake);
    ws = null; // Ignore delayed events from the abandoned connection.
    if (current && current.readyState < 2) current.close();
    connect(fallbackURL);
    return true;
  }
  function connect(target) {
    let current;
    try { current = new WebSocketClass(target); ws = current; }
    catch {
      if (!fallback(ws)) error('无法连接数字人服务');
      return;
    }
    handshake = setTimeout(() => {
      if (current !== ws || stopped || opened) return;
      if (!fallback(current)) error('数字人连接超时，请重新连接');
    }, fallbackURL && !fallbackUsed ? 8000 : 15000);
    current.addEventListener('open', () => {
      if (current !== ws || stopped) return;
      opened = true; clearTimeout(handshake); init();
    });
    current.addEventListener('message', event => {
      if (current !== ws || stopped || typeof event.data !== 'string') return;
      let message;
      try { message = JSON.parse(event.data); } catch { return; }
      if (message.type === 2) {
        const ack = message.payload?.conn_init_ack;
        if (ack?.success) { ready = true; clearTimeout(deadline); clearTimeout(retry); resolveReady(); }
        else if (ack?.error_code === 'NOT_READY') { clearTimeout(retry); retry = setTimeout(init, 3000); }
        else error(`数字人初始化失败（${ack?.error_code || '未知原因'}）`);
      } else if (message.type === 6) error('数字人会话已结束，请重新连接');
      else if (message.type === 103) error('数字人渲染发生错误，请重新连接');
    });
    current.addEventListener('error', () => {
      if (current !== ws || stopped) return;
      if (!fallback(current)) error('无法连接数字人服务');
    });
    current.addEventListener('close', () => {
      if (current !== ws) return;
      clearTimeout(cancelDeadline);
      if (stopped) return;
      if (!fallback(current)) error('数字人连接已断开，请重新连接');
    });
  }
  deadline = setTimeout(() => error('数字人连接超时，请重新连接'), 60000);
  connect(url);
  return {
    connected, stop,
    resetBaseline() { if (ready && !stopped) send(15); },
    audio(frames) {
      if (!ready || stopped) return;
      // RTC callbacks already follow the audio clock. A second timer drifts
      // behind that clock and eventually disconnects even a healthy network.
      // Allow brief network stalls to drain without ending the whole conversation.
      // Bound both sustained congestion and total queued audio (ten seconds).
      const buffered = ws.bufferedAmount + frames.reduce((sum, frame) => sum + frame.byteLength, 0);
      if (buffered > 48000) congestedSince ??= Date.now();
      else congestedSince = null;
      if (buffered > 480000 || (congestedSince !== null && Date.now() - congestedSince >= 8000)) {
        error('数字人网络拥塞，请重新连接'); return;
      }
      for (const frame of frames) ws.send(frame);
    },
    interrupt() { if (ready) send(7); },
    text(type, text, id) {
      if (ready && text) send(type, { text_msg: { msg_id: id, content: text, timestamp: Date.now() } });
    },
  };
}
