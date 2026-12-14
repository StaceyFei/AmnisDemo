import { chromium } from 'playwright';
import { createServer } from 'vite';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

// Exercise the real camera/background pipeline without creating billable lives.
const server = await createServer({ server: { host: '127.0.0.1', port: 0 } });
await server.listen();
const base = `http://127.0.0.1:${server.httpServer.address().port}`;
const browser = await chromium.launch({
  executablePath: process.env.CHROME_PATH || (process.platform === 'darwin'
    ? '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome' : undefined),
  headless: true, args: ['--use-fake-device-for-media-stream', '--use-fake-ui-for-media-stream',
    '--autoplay-policy=no-user-gesture-required', '--disable-crash-reporter', '--disable-breakpad'],
});
const context = await browser.newContext({ permissions: ['camera'] });
const page = await context.newPage();
page.setDefaultTimeout(15000);
const errors = [], calls = [];
const references = JSON.parse(readFileSync(new URL('./server/character-references.json', import.meta.url)));
let releaseCreate;
page.on('pageerror', error => errors.push(error.message));
await page.addInitScript(() => {
  window.__tracks = []; window.__signals = []; window.__left = 0; window.__destroyed = 0;
  const original = navigator.mediaDevices.getUserMedia.bind(navigator.mediaDevices);
  navigator.mediaDevices.getUserMedia = async constraints => {
    if (constraints.audio) throw new Error('Player pipeline must not request microphone');
    if (window.__denyCamera) throw new DOMException('Camera denied', 'NotAllowedError');
    const stream = await original(constraints); window.__tracks.push(...stream.getTracks()); return stream;
  };
  class FixtureSocket extends EventTarget {
    readyState = 0; bufferedAmount = 0;
    constructor() { super(); queueMicrotask(() => { this.readyState = 1; this.dispatchEvent(new Event('open')); }); }
    send(value) {
      const message = JSON.parse(value); window.__signals.push(message);
      if (message.type === 1) queueMicrotask(() => this.dispatchEvent(new MessageEvent('message',
        { data: JSON.stringify({ type: 2, payload: { conn_init_ack: { success: true } } }) })));
    }
    close() { this.readyState = 3; }
  }
  window.WebSocket = FixtureSocket;
});
await page.route('**/*volcengine*rtc*.js*', route => route.fulfill({ contentType: 'text/javascript', body: `
  export const MediaType={AUDIO:1,VIDEO:2},StreamIndex={STREAM_INDEX_MAIN:0},RoomProfileType={chat:0},
    VideoSourceType={VIDEO_SOURCE_TYPE_EXTERNAL:0},VideoRenderMode={RENDER_MODE_FIT:1,RENDER_MODE_HIDDEN:2};
  const events=Object.fromEntries(['onError','onUserPublishStream','onUserUnpublishStream'].map(k=>[k,k]));
  export default {events,createEngine(){
    const listeners={};let outputStream;
    const engine={on(type,fn){listeners[type]=fn;},setVideoSourceType:async()=>{},
      setExternalVideoTrack:async(index,track)=>{window.__publishedTrack=track;},
      setVideoEncoderConfig:async()=>{},
      joinRoom:async()=>{window.__engine=engine;if(window.__holdJoin)await new Promise(resolve=>{window.__releaseJoin=resolve;});},
      publishStream:async(type)=>{if(type!==2)throw Error('Video only');window.__published=true;
        listeners.onUserPublishStream({userId:'editing',mediaType:2});},
      setPlaybackVolume(){},
      setRemoteVideoPlayer(index,{renderDom}){
        const canvas=document.createElement('canvas');canvas.width=640;canvas.height=480;
        canvas.getContext('2d').fillRect(0,0,640,480);
        outputStream=canvas.captureStream(10);
        const video=document.createElement('video');video.muted=true;video.autoplay=true;
        video.srcObject=outputStream;renderDom.append(video);video.play().catch(()=>{});return video;},
      error(){listeners.onError({});},
      leaveRoom:async()=>{window.__left++;outputStream?.getTracks().forEach(track=>track.stop());}
    };return engine;
  },destroyEngine(){window.__destroyed++;}};
` }));
await page.route('**/api/editing', async route => {
  const body = route.request().postDataJSON(); calls.push(body);
  if (body.action === 'create' && releaseCreate === null) await new Promise(resolve => { releaseCreate = resolve; });
  const result = body.action === 'reference' ? { image: body.referenceImage || references[body.theme][body.gender].image }
    : body.action === 'prepare' ? { ticket: 'prepare', appId: 'fixture', roomId: 'dress',
      userId: 'camera', renderUserId: 'editing', token: 'fixture', expiresAt: Date.now() + 600000 }
      : body.action === 'create' ? { liveId: 'player-live', clientSecret: 'fixture', ticket: 'created', duration: 120 }
        : { stopped: true };
  await route.fulfill({ json: result });
});
await page.route('**/__studio-fixture', route => route.fulfill({ contentType: 'text/html', body: `
  <div id="preview">
    <div class="source-surface"><video muted autoplay playsinline></video></div>
    <div class="studio-editing-video"></div>
    <p class="studio-camera-status"></p><p class="studio-output-status"></p>
    <button data-action="enable-studio-media"><span>开启</span></button>
    <button data-action="retry-studio-media" hidden>重试</button>
  </div>
` }));
const begin = () => page.evaluate(() => { window.__starting = window.__media.enable(document.querySelector('#preview'), window.__settings); });
const stop = () => page.evaluate(() => window.__media.stop());
const clean = () => page.waitForFunction(() => window.__tracks.every(track => track.readyState === 'ended')
  && (!window.__publishedTrack || window.__publishedTrack.readyState === 'ended') && window.__left === window.__destroyed);
try {
  await page.goto(`${base}/__studio-fixture`);
  await page.evaluate(async () => {
    const { createStudioMedia } = await import('/src/studio-media.js');
    const canvas = document.createElement('canvas'); canvas.width = 640; canvas.height = 480;
    canvas.getContext('2d').fillStyle = '#345'; canvas.getContext('2d').fillRect(0, 0, 640, 480);
    window.__settings = { theme: 'qing', gender: 'female', backgroundSource: canvas.toDataURL('image/png') };
    window.__media = createStudioMedia();
    await window.__media.preload(window.__settings);
  });
  assert.equal(await page.evaluate(() => window.__tracks.length), 0);
  assert.equal(calls.filter(call => call.action === 'create').length, 0);
  const referencesBefore = calls.filter(call => call.action === 'reference').length;
  await page.evaluate(() => { window.__holdJoin = true; });
  await begin();
  await page.waitForFunction(() => window.__releaseJoin && window.__signals.some(signal => signal.type === 1));
  assert.equal(calls.filter(call => call.action === 'create').length, 1, 'Creation/handshake overlap held room join');
  assert.equal(await page.evaluate(() => !!window.__published), false);
  assert.equal(calls.filter(call => call.action === 'reference').length, referencesBefore, 'Warm reference is reused');
  assert.equal(await page.evaluate(() => window.__publishedTrack !== window.__tracks[0]), true, 'Publishes composed track');
  await page.evaluate(() => { window.__holdJoin = false; window.__releaseJoin(); });
  await page.locator('.studio-editing-active').waitFor();
  await page.evaluate(() => window.__starting);
  await page.evaluate(() => { window.__media.update({ gender: 'male' }); window.__media.update({ gender: 'female' }); window.__media.update({ gender: 'male' }); });
  await page.waitForFunction(() => window.__signals.some(signal => signal.type === 13));
  assert.equal(await page.evaluate(() => window.__signals.filter(signal => signal.type === 13).length), 1);
  await stop(); await clean();
  assert(calls.some(call => call.action === 'stop' && call.ticket === 'created'));

  await page.evaluate(() => { window.__denyCamera = true; });
  await begin(); await page.getByText('请允许浏览器使用摄像头').waitFor(); await clean();
  assert.equal(calls.filter(call => call.action === 'create').length, 1, 'Denied camera never creates renderer');
  await page.evaluate(() => { window.__denyCamera = false; });

  // No late create may remain alive after either user cancellation or RTC failure.
  for (const reason of ['exit', 'rtc-error']) {
    releaseCreate = null;
    await page.evaluate(() => { window.__engine = null; });
    const creating = page.waitForRequest(request => request.url().endsWith('/api/editing')
      && request.postDataJSON().action === 'create');
    await begin(); await creating;
    if (reason === 'exit') await stop();
    else {
      await page.waitForFunction(() => window.__engine);
      await page.evaluate(() => window.__engine.error());
      await page.getByText('角色视频连接发生错误，请重试').waitFor();
    }
    await clean();
    const stopped = page.waitForResponse(response => response.url().endsWith('/api/editing')
      && response.request().postDataJSON().action === 'stop');
    assert.equal(typeof releaseCreate, 'function'); releaseCreate(); await stopped;
    await page.evaluate(() => window.__starting);
  }
  assert.deepEqual(errors, []);
  console.log('PASS: real camera/MediaPipe background, prewarm without devices or lives, reference reuse, parallel renderer/RTC, coalesced image switch, denied camera, track/RTC cleanup, late create cleanup on exit and RTC failure');
} finally {
  await browser.close(); await server.close();
}
