import { playerEditingType } from './config/player-characters.js';
import { liveSocketURL } from './backend.js';

export function createEditingSocket({ liveId, clientSecret, socketTicket, socketMode, onError, onSwitchError, WebSocketClass = WebSocket }) {
  const connId = crypto.randomUUID();
  const query = new URLSearchParams({ live_id: liveId, conn_id: connId, client_secret: clientSecret });
  const url = liveSocketURL(`/__editing/live/ws/live/connect?${query}`, socketTicket,
    `wss://api.vidu.cn/live/ws/live/connect?${query}`, socketMode);
  const ws = new WebSocketClass(url);
  let sequence = 0, stopped = false, ready = false, retry, deadline;
  let resolveReady, rejectReady;
  const connected = new Promise((resolve, reject) => { resolveReady = resolve; rejectReady = reject; });
  connected.catch(() => {});
  const send = (type, payload) => {
    if (ws.readyState === 1) ws.send(JSON.stringify({ type, live_id: liveId, conn_id: connId, seq_id: ++sequence, payload }));
  };
  function stop() {
    if (stopped) return;
    stopped = true; ready = false; clearTimeout(retry); clearTimeout(deadline);
    rejectReady(new Error('形象预览已关闭'));
    const end = () => { send(5, { hangup: { hangup_reason: 'user_hangup' } }); ws.close(); };
    if (ws.readyState === 1) end();
    else if (ws.readyState === 0) {
      ws.addEventListener('open', end, { once: true });
      // Do not leave a connecting socket alive indefinitely.
      deadline = setTimeout(() => ws.close(), 10000);
    }
  }
  function fail(message) {
    if (stopped) return;
    rejectReady(new Error(message)); stop(); onError?.(new Error(message));
  }
  const init = () => { if (!stopped) send(1, { conn_init: { version: 1 } }); };
  deadline = setTimeout(() => fail('形象预览连接超时，请重试'), 60000);
  ws.addEventListener('open', init);
  ws.addEventListener('message', event => {
    if (stopped || typeof event.data !== 'string') return;
    let message;
    try { message = JSON.parse(event.data); } catch { return; }
    if (message.type === 2) {
      const ack = message.payload?.conn_init_ack;
      if (ack?.success) { ready = true; clearTimeout(deadline); clearTimeout(retry); resolveReady(); }
      else if (ack?.error_code === 'NOT_READY') { clearTimeout(retry); retry = setTimeout(init, 2000); }
      else fail(`角色替换初始化失败（${ack?.error_code || '未知原因'}）`);
    } else if (message.type === 14) {
      const ack = message.payload?.switch_prompt_ack;
      onSwitchError?.(new Error(`角色切换失败（${ack?.error_code || '请重试'}）`));
    } else if (message.type === 6 || message.type === 103) fail('形象预览已结束，可以重试');
  });
  ws.addEventListener('error', () => fail('无法连接角色替换服务'));
  ws.addEventListener('close', () => { clearTimeout(deadline); fail('形象预览连接已断开'); });
  return { connected, stop, switchImage(image) {
    if (!ready || stopped) return false;
    if (ws.bufferedAmount > 2000000) { onSwitchError?.(new Error('网络繁忙，请稍后再切换')); return false; }
    send(13, { switch_prompt: { prompts: [{ type: 'image', content: image }], editing_type: playerEditingType } });
    return true;
  } };
}
