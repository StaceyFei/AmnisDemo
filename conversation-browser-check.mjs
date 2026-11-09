import { chromium } from 'playwright';
import { createServer } from 'vite';
import assert from 'node:assert/strict';

const server = await createServer({ server: { host: '127.0.0.1', port: 0 } });
await server.listen();
const loginFixture = { username: 'browser-fixture', password: 'fixture-only-not-a-real-password' };
Object.assign(process.env, { AUTH_USERNAME: loginFixture.username, AUTH_PASSWORD: loginFixture.password,
  AUTH_SESSION_SECRET: 'browser-fixture-session-signing-only' });
process.env.VIDU_API_KEY = ''; // Clear after Vite loads local files; never create a real session in this check.
const base = `http://127.0.0.1:${server.httpServer.address().port}`;
const browser = await chromium.launch({ executablePath: process.env.CHROME_PATH || (process.platform === 'darwin' ? '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome' : undefined),
  headless: true, args: ['--use-fake-device-for-media-stream', '--use-fake-ui-for-media-stream',
    '--disable-crash-reporter', '--disable-breakpad', '--noerrdialogs', '--disable-features=Crashpad,RLZ'] });
const context = await browser.newContext({ permissions: ['camera', 'microphone'] });
const page = await context.newPage();
const errors = [];
page.on('pageerror', error => errors.push(error.message));
await context.addInitScript(() => {
  window.__tracks = [];
  const original = navigator.mediaDevices.getUserMedia.bind(navigator.mediaDevices);
  navigator.mediaDevices.getUserMedia = async constraints => {
    const stream = await original(constraints); window.__tracks.push(...stream.getTracks()); return stream;
  };
});
const openConversation = async () => {
  await page.goto(base);
  await page.waitForFunction(() => document.querySelector('.login-form,[data-enter-world="qing"]'));
  if (await page.locator('.login-form').count()) {
    await page.locator('#login-username').fill(loginFixture.username);
    await page.locator('#login-password').fill(loginFixture.password);
    await page.locator('.login-submit').click();
  }
  await page.locator('[data-enter-world="qing"]').click();
  if (await page.locator('.character-picker').count()) {
    await page.locator('[data-entry-gender="female"]').click();
    await page.locator('[data-action="confirm-character"]').click();
  }
  await page.keyboard.press('e');
  await page.locator('.npc-face-view').waitFor();
};
try {
  // All external HTTP requests are blocked; the missing-config path uses the real local API.
  await context.route('**/*', route => route.request().url().startsWith(base) ? route.continue() : route.abort());
  await openConversation();
  await page.getByText(/对话服务尚未配置：.*VIDU_API_KEY/).waitFor();
  assert.equal(await page.locator('[data-action="enable-npc-media"]').isVisible(), true);
  assert.equal(await page.evaluate(() => window.__tracks.every(track => track.readyState === 'ended')), true);
  await page.locator('.npc-face-header [data-action="close"]').click();
  assert.equal(await page.locator('.npc-face-view').count(), 0);

  // Fixture transports return a decoded video frame and real-format RTC messages.
  await context.addInitScript(() => {
    window.__signals = [];
    class FixtureSocket extends EventTarget {
      readyState = 0; bufferedAmount = 0;
      constructor() { super(); setTimeout(() => { this.readyState = 1; this.dispatchEvent(new Event('open')); }, 0); }
      send(value) {
        if (typeof value !== 'string') { window.__signals.push({ pcmBytes: value.byteLength }); return; }
        const message = JSON.parse(value); window.__signals.push(message);
        if (message.type === 1) queueMicrotask(() => this.dispatchEvent(new MessageEvent('message',
          { data: JSON.stringify({ type: 2, payload: { conn_init_ack: { success: true } } }) })));
      }
      close() { this.readyState = 3; }
    }
    window.WebSocket = FixtureSocket;
  });
  const calls = [];
  await page.route('**/api/conversation', async route => {
    const body = route.request().postDataJSON(); calls.push(body.action);
    const result = body.action === 'prepare' ? { ticket: 'fixture', appId: 'fixture', roomId: 'room',
      userId: 'player', botId: 'voice', avatarUserId: 'avatar', token: 'fixture', expiresAt: Date.now() + 600000 }
      : body.action === 'avatar' ? { liveId: '9007199254740993123', clientSecret: 'fixture' } : { started: true };
    await route.fulfill({ json: result });
  });
  await page.route('**/*volcengine*rtc*.js*', route => route.fulfill({ contentType: 'text/javascript', body: `
    export const MediaType={AUDIO:1,VIDEO:2,AUDIO_AND_VIDEO:3}, StreamIndex={STREAM_INDEX_MAIN:0};
    export const RoomProfileType={chat:0},VideoRenderMode={RENDER_MODE_FIT:1},AudioSourceType={AUDIO_SOURCE_TYPE_EXTERNAL:0};
    const listeners={}, events=Object.fromEntries(['onError','onAutoplayFailed','onUserPublishStream','onUserUnpublishStream','onRoomBinaryMessageReceived'].map(k=>[k,k]));
    const emit=(type,data)=>listeners[type]?.(data);
    const tlv=(type,data)=>{const p=new TextEncoder().encode(JSON.stringify(data));const b=new ArrayBuffer(8+p.length);
      new Uint8Array(b).set(new TextEncoder().encode(type));new DataView(b).setUint32(4,p.length);new Uint8Array(b,8).set(p);return b;};
    let pcm;
    const engine={on(type,fn){listeners[type]=fn;},setAudioFrameCallback(index,user,fn){pcm=fn;},
      setAudioSourceType:async()=>{},setExternalAudioTrack:async()=>{},joinRoom:async()=>{
        window.__fakeRtc=engine;setTimeout(()=>emit(events.onUserPublishStream,{userId:'avatar',mediaType:3}),50);},
      setPlaybackVolume(){},play:async()=>{},leaveRoom:async()=>{window.__left=true;},
      setRemoteVideoPlayer(index,{renderDom}){const canvas=document.createElement('canvas');canvas.width=320;canvas.height=240;
        canvas.getContext('2d').fillRect(0,0,320,240);const video=document.createElement('video');video.muted=true;video.autoplay=true;
        video.srcObject=canvas.captureStream(10);renderDom.append(video);video.play();return video;},
      reply(){emit(events.onRoomBinaryMessageReceived,{userId:'voice',message:tlv('conv',{Stage:{Code:3}})});
        emit(events.onRoomBinaryMessageReceived,{userId:'voice',message:tlv('subv',{data:[
          {userId:'player',text:'带我去御花园',definite:true,sequence:1},{userId:'voice',text:'随我来，海棠正开着。',definite:true,sequence:2}]})});
        pcm?.({channels:[new Float32Array(1024).fill(.25)],sampleRate:48000});},
      interrupt(){emit(events.onRoomBinaryMessageReceived,{userId:'voice',message:tlv('conv',{Stage:{Code:4}})});}
    };
    export default {events,createEngine:()=>engine,destroyEngine(){window.__destroyed=true;}};
  ` }));
  await openConversation();
  await page.locator('.npc-face-view.avatar-live').waitFor();
  await page.waitForFunction(() => window.__signals.some(s => s.type === 1));
  await page.locator('.npc-caption-status').filter({ hasText: '实时对话字幕' }).waitFor();
  await page.evaluate(() => window.__fakeRtc.reply());
  assert.equal(await page.locator('[data-caption="npc"]').textContent(), '随我来，海棠正开着。');
  assert.equal(await page.locator('[data-caption="player"]').textContent(), '带我去御花园');
  await page.waitForFunction(() => window.__signals.some(s => s.pcmBytes === 960));
  await page.evaluate(() => window.__fakeRtc.interrupt());
  assert.equal(await page.evaluate(() => window.__signals.some(s => s.type === 7)), true);
  await page.locator('.npc-face-header [data-action="close"]').click();
  await page.waitForFunction(() => window.__destroyed && window.__tracks.every(t => t.readyState === 'ended'));
  assert.equal(await page.evaluate(() => window.__signals.some(s => s.type === 5)), true);
  assert.ok(calls.includes('stop'));

  // Leave while Vidu creation is in flight. Its late result must still hang up,
  // and must never start the voice agent.
  let releaseAvatar, avatarRequested;
  const requested = new Promise(resolve => { avatarRequested = resolve; });
  const held = new Promise(resolve => { releaseAvatar = resolve; });
  const delayed = async route => {
    const body = route.request().postDataJSON();
    if (body.action !== 'avatar') return route.fallback();
    avatarRequested();
    await held;
    await route.fulfill({ json: { liveId: 'late-live', clientSecret: 'fixture' } });
  };
  await page.route('**/api/conversation', delayed);
  const startsBefore = calls.filter(c => c === 'start').length;
  await openConversation();
  await requested;
  await page.locator('.npc-face-header [data-action="close"]').click();
  releaseAvatar();
  await page.waitForFunction(() => window.__signals.some(s => s.live_id === 'late-live' && s.type === 5));
  assert.equal(calls.filter(c => c === 'start').length, startsBefore);
  assert.equal(await page.evaluate(() => window.__tracks.every(t => t.readyState === 'ended')), true);
  await page.unroute('**/api/conversation', delayed);
  assert.deepEqual(errors, []);
  console.log('PASS: real UI missing-config/retry, decoded avatar frame, both speakers, PCM forwarding, interruption, device/RTC/Vidu cleanup and late-session cancellation');
} finally {
  await browser.close(); await server.close();
}
