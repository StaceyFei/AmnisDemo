import assert from 'node:assert/strict';
import { createPcmEncoder, parseRtcMessage, createAvatarSocket } from './src/avatar-protocol.js';
import { conversation, rtcToken } from './server/conversation.js';
import { createHmac } from 'node:crypto';

const encoder = createPcmEncoder();
const waveform = Float32Array.from({ length: 48001 }, (_, i) => Math.sin(i * 2 * Math.PI * 440 / 48000));
const frames = [];
for (let i = 0; i < waveform.length; i += 1024) {
  const channel = waveform.slice(i, i + 1024);
  frames.push(...encoder.push({ channels: [channel, channel], sampleRate: 48000 }));
}
assert.equal(frames.length, 50, 'one second at 48kHz becomes fifty 20ms Vidu frames');
const whole = createPcmEncoder().push({ channels: [waveform], sampleRate: 48000 });
assert.deepEqual(frames.map(b => Buffer.from(b)), whole.map(b => Buffer.from(b)), 'frame boundaries preserve the waveform');
assert.equal(new DataView(frames[0]).getInt16(2, true), Math.round(waveform[2] * 32767));
encoder.reset();
assert.deepEqual(encoder.push({ channels: [new Float32Array(100)], sampleRate: 24000 }), []);
assert.equal(parseRtcMessage(new ArrayBuffer(2)), null);
const payload = Buffer.from(JSON.stringify({ data: [{ text: '你好', userId: 'player', definite: true }] }));
const tlv = Buffer.concat([Buffer.from('subv'), Buffer.alloc(4), payload]); tlv.writeUInt32BE(payload.length, 4);
assert.equal(parseRtcMessage(tlv.buffer.slice(tlv.byteOffset, tlv.byteOffset + tlv.byteLength)).data.data[0].text, '你好');

class FakeSocket extends EventTarget {
  static current;
  readyState = 0; bufferedAmount = 0; sent = [];
  constructor() { super(); FakeSocket.current = this; }
  send(value) { this.sent.push(value); }
  close() { this.readyState = 3; }
  open() { this.readyState = 1; this.dispatchEvent(new Event('open')); }
  message(value) { this.dispatchEvent(new MessageEvent('message', { data: JSON.stringify(value) })); }
}
const socket = createAvatarSocket({ liveId: '9007199254740993123', clientSecret: 'fake', WebSocketClass: FakeSocket });
FakeSocket.current.open();
assert.equal(JSON.parse(FakeSocket.current.sent[0]).type, 1);
socket.audio(frames.slice(0, 1));
assert.equal(FakeSocket.current.sent.length, 1, 'no PCM before conn_init_ack');
FakeSocket.current.message({ type: 2, payload: { conn_init_ack: { success: true } } });
await socket.connected;
// A sustained stream must not accumulate a second timer-driven audio queue.
const pcmBefore = FakeSocket.current.sent.filter(value => value instanceof ArrayBuffer).length;
for (let i = 0; i < 3000; i++) socket.audio(frames.slice(0, 1));
assert.equal(FakeSocket.current.sent.filter(value => value instanceof ArrayBuffer).length - pcmBefore, 3000);
assert.equal(FakeSocket.current.readyState, 1);
socket.audio(frames.slice(0, 4)); socket.interrupt();
assert.equal(JSON.parse(FakeSocket.current.sent.at(-1)).type, 7);
socket.text(10, '你好', 'turn1');
assert.equal(JSON.parse(FakeSocket.current.sent.at(-1)).payload.text_msg.content, '你好');
socket.stop();
assert.equal(JSON.parse(FakeSocket.current.sent.at(-1)).type, 5);
assert.equal(FakeSocket.current.readyState, 3);

const envNames = ['VOLC_ACCESS_KEY_ID','VOLC_SECRET_KEY','RTC_APP_ID','RTC_APP_KEY','VOLC_SPEECH_APP_ID','VOLC_SPEECH_ACCESS_TOKEN','ARK_ENDPOINT_ID','VIDU_API_KEY','VIDU_AVATAR_ID','VIDU_AVATARS_JSON'];
const saved = Object.fromEntries(envNames.map(k => [k, process.env[k]]));
const realFetch = globalThis.fetch;
try {
  envNames.forEach(k => { process.env[k] = 'fake'; });
  process.env.RTC_APP_ID = '123456789012345678901234';
  process.env.VIDU_AVATARS_JSON = '{"baker:sherlock-holmes":{"avatar_id":"fake-holmes"}}';
  const s = await conversation({ action: 'prepare', world: { id: 'qing', npc: '云岫', role: '引路人', context: '御花园' } });
  const other = await conversation({ action: 'prepare', world: { id: 'baker', npc: '福尔摩斯' } });
  assert.notEqual(s.roomId, other.roomId); assert.notEqual(s.botId, s.avatarUserId);
  const token = rtcToken(process.env.RTC_APP_ID, 'fake-key', 'room', 'user', 1900000000);
  const packed = Buffer.from(token.slice(27), 'base64'), length = packed.readUInt16LE(0);
  const message = packed.subarray(2, 2 + length), signature = packed.subarray(4 + length);
  assert.deepEqual(signature, createHmac('sha256', 'fake-key').update(message).digest());
  const requests = [];
  globalThis.fetch = async (url, options) => {
    requests.push({ url, body: JSON.parse(options.body), headers: options.headers });
    if (url.includes('vidu')) return new Response('{"live":{"id":9007199254740993123},"client_secret":"temporary"}');
    return Response.json({ Result: 'ok' });
  };
  const avatar = await conversation({ action: 'avatar', ticket: s.ticket });
  assert.equal(avatar.liveId, '9007199254740993123', 'Vidu int64 survives parsing');
  assert.equal(requests[0].body.model, 'vidu-s2');
  assert.equal(requests[0].body.customer_rtc.user_id, s.avatarUserId);
  await conversation({ action: 'start', ticket: s.ticket });
  assert.equal(requests[1].body.AgentConfig.TargetUserId[0], s.userId);
  assert.equal(requests[1].body.AgentConfig.EnableConversationStateCallback, true);
  assert.equal(requests[1].body.Config.SubtitleConfig.SubtitleMode, 1);
  await conversation({ action: 'stop', ticket: s.ticket });
  assert.equal(requests[2].body.TaskId, requests[1].body.TaskId);
  await assert.rejects(conversation({ action: 'start', ticket: s.ticket + 'tampered' }), /凭据无效/);
  delete process.env.VIDU_API_KEY;
  await assert.rejects(conversation({ action: 'prepare', world: {} }), /VIDU_API_KEY/);
} finally {
  globalThis.fetch = realFetch;
  for (const [key, value] of Object.entries(saved)) { if (value === undefined) delete process.env[key]; else process.env[key] = value; }
}
console.log('PASS: PCM continuity, TLV captions, Vidu handshake/interrupt/hangup, RTC token, session isolation, int64 and signed API lifecycle');
