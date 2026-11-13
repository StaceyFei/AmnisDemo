import { apiURL, worldVoiceSocketURL } from './backend.js';
import workletURL from './world-voice-worklet.js?url';

export function createWorldVoice({ onChange, onCommand }) {
  let current = null, state = { status: 'idle', text: '', message: '' }, dismiss;
  const alive = record => current === record && record.stage.isConnected;
  function update(status, text = state.text, message = '') {
    state = { status, text, message }; onChange();
  }
  function releaseAudio(record) {
    record.stream?.getTracks().forEach(track => track.stop()); record.stream = null;
    record.source?.disconnect(); record.node?.disconnect(); record.silent?.disconnect();
    record.audio?.close().catch(() => {}); record.audio = null;
  }
  function dispose(record) {
    if (!record) return;
    record.abort.abort(); clearTimeout(record.limit); clearTimeout(record.deadline);
    releaseAudio(record);
    if (record.socket?.readyState < 2) record.socket.close();
  }
  function cancel() {
    const record = current; current = null;
    clearTimeout(dismiss); dispose(record);
    update('idle', '');
  }
  function failure(record, message) {
    if (!alive(record)) return;
    current = null; dispose(record); update('error', state.text, message);
  }
  async function complete(record, text) {
    if (!alive(record) || record.completed) return;
    record.completed = true;
    clearTimeout(record.deadline); clearTimeout(record.limit); releaseAudio(record);
    if (!text.trim()) { failure(record, '没有听清，请点击麦克风再说一次'); return; }
    update('sending', text, '正在发送世界指令…');
    try {
      const sent = await onCommand(text, record.context);
      if (!alive(record)) return;
      current = null; dispose(record);
      update(sent ? 'sent' : 'unsent', text, sent ? '指令已发送' : '文字已识别，世界模型尚未连接或发送失败');
      if (sent) dismiss = setTimeout(() => { update('idle', ''); }, 6000);
    } catch { failure(record, '指令未能发送，请重试'); }
  }
  async function finish() {
    const record = current;
    if (!record || state.status !== 'listening') return;
    update('recognizing', state.text, '正在确认指令…');
    clearTimeout(record.limit);
    await new Promise(resolve => {
      const timer = setTimeout(resolve, 250);
      record.flushed = () => { clearTimeout(timer); resolve(); };
      record.node.port.postMessage('flush');
    });
    if (!alive(record)) return;
    releaseAudio(record);
    if (record.socket.readyState !== WebSocket.OPEN) { failure(record, '语音连接已断开，请重新说一次'); return; }
    record.socket.send(JSON.stringify({ type: 'finish' }));
    record.deadline = setTimeout(() => failure(record, '语音识别超时，请重试'), 8000);
  }
  async function start(stage, context) {
    if (!stage?.isConnected || current) return;
    clearTimeout(dismiss);
    const record = { stage, context, abort: new AbortController() }; current = record;
    update('connecting', '', '正在开启麦克风…');
    try {
      if (!navigator.mediaDevices?.getUserMedia || !globalThis.AudioWorkletNode) throw new Error('请使用支持麦克风的 Chrome 或 Edge');
      const stream = await navigator.mediaDevices.getUserMedia({ audio: { channelCount: 1, echoCancellation: true, noiseSuppression: true, autoGainControl: true }, video: false });
      if (!alive(record)) { stream.getTracks().forEach(track => track.stop()); return; }
      record.stream = stream;
      record.audio = new AudioContext({ sampleRate: 16000 });
      await record.audio.resume();
      await record.audio.audioWorklet.addModule(workletURL);
      if (!alive(record)) return;
      record.source = record.audio.createMediaStreamSource(stream);
      record.node = new AudioWorkletNode(record.audio, 'world-voice-capture');
      record.silent = record.audio.createGain(); record.silent.gain.value = 0;
      const response = await fetch(apiURL('/api/world-voice'), { method: 'POST', headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ action: 'start', ...context }), signal: record.abort.signal });
      const connection = await response.json();
      if (!response.ok) throw new Error(connection.error || '语音服务暂不可用');
      if (!alive(record)) return;
      const socket = new WebSocket(worldVoiceSocketURL(connection.ticket)); record.socket = socket;
      record.deadline = setTimeout(() => failure(record, '语音连接超时，请重试'), 12000);
      record.node.port.onmessage = ({ data }) => {
        if (data.flushed) { record.flushed?.(); return; }
        if (!alive(record) || !['listening', 'recognizing'].includes(state.status)) return;
        if (socket.readyState !== WebSocket.OPEN || socket.bufferedAmount > 128000) { failure(record, '语音网络拥堵，请重试'); return; }
        socket.send(data.buffer);
      };
      socket.onmessage = ({ data }) => {
        if (!alive(record)) return;
        let event;
        try { event = JSON.parse(data); } catch { failure(record, '语音服务返回异常'); return; }
        if (event.type === 'ready') {
          clearTimeout(record.deadline);
          record.source.connect(record.node).connect(record.silent).connect(record.audio.destination);
          update('listening', '', '正在听…再次点击麦克风发送');
          record.limit = setTimeout(finish, Math.min(15, connection.maxDuration || 15) * 1000);
        } else if (event.type === 'transcript') {
          if (event.final) void complete(record, event.text);
          else update(state.status, event.text, state.message);
        } else if (event.type === 'error') failure(record, event.message || '语音识别失败，请重试');
      };
      socket.onerror = () => failure(record, '语音连接失败，请稍后再试');
      socket.onclose = () => {
        if (alive(record) && !record.completed) failure(record, '语音连接中断，请重新说一次');
      };
      stream.getAudioTracks()[0].addEventListener('ended', () => { if (alive(record)) failure(record, '麦克风已断开，请重新开启'); }, { once: true });
    } catch (error) {
      failure(record, error.name === 'NotAllowedError' ? '请允许麦克风权限后再试' : error.message || '麦克风暂不可用');
    }
  }
  function toggle(stage, context) {
    if (state.status === 'listening') void finish();
    else if (state.status === 'connecting') cancel();
    else if (!current) void start(stage, context);
  }
  async function retry(stage, context) {
    if (current || state.status !== 'unsent' || !state.text) return;
    const record = { stage, context, abort: new AbortController() }; current = record;
    await complete(record, state.text);
  }
  window.addEventListener('pagehide', cancel);
  window.addEventListener('blur', cancel);
  document.addEventListener('visibilitychange', () => { if (document.hidden) cancel(); });
  return { toggle, cancel, retry, snapshot: () => state };
}
