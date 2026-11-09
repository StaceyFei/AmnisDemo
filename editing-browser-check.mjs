import { chromium } from 'playwright';
import { createServer } from 'vite';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

const live = process.argv.includes('--live');
const server = live ? null : await createServer({ server: { host: '127.0.0.1', port: 0 } });
if (server) { await server.listen(); process.env.VIDU_API_KEY = ''; }
const loginFixture = live ? { username: process.env.AUTH_USERNAME, password: process.env.AUTH_PASSWORD }
  : { username: 'browser-fixture', password: 'fixture-only-not-a-real-password' };
if (!loginFixture.username || !loginFixture.password) throw new Error('Set AUTH_USERNAME and AUTH_PASSWORD before running the live check.');
if (!live) Object.assign(process.env, { AUTH_USERNAME: loginFixture.username, AUTH_PASSWORD: loginFixture.password,
  AUTH_SESSION_SECRET: 'browser-fixture-session-signing-only' });
const base = server ? `http://127.0.0.1:${server.httpServer.address().port}` : 'http://localhost:5173';
const browser = await chromium.launch({
  executablePath: process.env.CHROME_PATH || (process.platform === 'darwin' ? '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome' : undefined),
  headless: true, args: ['--use-fake-device-for-media-stream', '--use-fake-ui-for-media-stream',
    ...(process.env.STUDIO_CAMERA_FILE ? [`--use-file-for-fake-video-capture=${process.env.STUDIO_CAMERA_FILE}`] : []),
    '--disable-crash-reporter', '--disable-breakpad', '--noerrdialogs', '--disable-features=Crashpad,RLZ'],
});
const context = await browser.newContext({ permissions: ['camera'], viewport: { width: 1440, height: 1000 } });
const page = await context.newPage();
const errors = [];
page.on('pageerror', error => errors.push(error.message));
await context.addInitScript(() => {
  window.__tracks = []; window.__signals = [];
  window.__cameraAttempts = 0;
  const original = navigator.mediaDevices.getUserMedia.bind(navigator.mediaDevices);
  navigator.mediaDevices.getUserMedia = async constraints => {
    if (constraints.audio) throw new Error('Studio must not acquire microphone');
    window.__cameraAttempts++;
    if (window.__denyCamera) throw new DOMException('Camera denied', 'NotAllowedError');
    const stream = await original(constraints); window.__tracks.push(...stream.getTracks()); return stream;
  };
});
async function openStudio() {
  await page.goto(base);
  await page.waitForFunction(() => document.querySelector('.login-form,[data-enter-world="qing"]'));
  if (await page.locator('.login-form').count()) {
    await page.locator('#login-username').fill(loginFixture.username);
    await page.locator('#login-password').fill(loginFixture.password);
    await page.locator('.login-submit').click();
  }
  await page.locator('[data-enter-world="qing"]').click();
  await page.locator('[data-entry-gender="female"]').click();
  await page.locator('[data-action="confirm-character"]').click();
  await page.locator('[data-panel="studio"]').click();
}
async function closeStudio() {
  await page.keyboard.press('Escape');
  await page.waitForFunction(() => window.__tracks.every(track => track.readyState === 'ended'));
}
async function startStudioPreview() {
  await page.locator('[data-action="enable-studio-media"]').click();
}
try {
  if (live) {
    await openStudio();
    await startStudioPreview();
    await page.waitForFunction(() => document.querySelector('.studio-editing-active')
      || !document.querySelector('[data-action="retry-studio-media"]')?.hidden, { timeout: 95000 });
    const result = await page.evaluate(() => {
      const root = document.querySelector('.appearance-studio'), v = root.querySelector('.studio-editing-video video');
      return { live: root.classList.contains('studio-editing-active'), status: root.querySelector('.studio-output-status').textContent,
        width: v?.videoWidth, height: v?.videoHeight, frames: v?.getVideoPlaybackQuality?.().totalVideoFrames };
    });
    if (result.live) {
      await page.locator('button[data-player-gender="male"]').click();
      await page.waitForFunction(() => document.querySelector('.studio-output-status').textContent.includes('正在切换角色'));
      await page.waitForFunction(() => document.querySelector('.studio-output-status').textContent.includes('实时角色 ·'), { timeout: 12000 });
      console.log('LIVE:', JSON.stringify(result), 'character switched');
      if (process.env.STUDIO_CHECK_SCREENSHOT) await page.screenshot({ path: process.env.STUDIO_CHECK_SCREENSHOT });
    } else console.log('LIVE:', JSON.stringify(result));
    const stoppedResponse = result.live ? page.waitForResponse(response => response.url().endsWith('/api/editing')
      && response.request().postDataJSON().action === 'stop') : null;
    await closeStudio();
    if (stoppedResponse) {
      const response = await stoppedResponse;
      assert.equal(response.status(), 200);
      assert.equal((await response.json()).stopped, true);
      console.log('LIVE: server confirmed session shutdown');
    }
    assert.deepEqual(errors, []);
    if (!result.live) process.exitCode = 1;
  } else {
    await context.route('**/*', route => route.request().url().startsWith(base) ? route.continue() : route.abort());
    const anonymous = await context.request.get(`${base}/api/editing?theme=qing&gender=female`);
    assert.equal(anonymous.status(), 401);
    await openStudio();
    await page.waitForFunction(() => [...document.querySelectorAll('.character-design-image')]
      .every(image => image.complete && image.naturalWidth > 0));
    assert.equal(await page.locator('.character-options .character-design-image').count(), 2);
    assert.deepEqual(await page.locator('.character-option-name').allTextContents(), ['宫苑佳人', '清雅公子']);
    assert.equal(await page.evaluate(() => window.__cameraAttempts), 0);
    await page.locator('button[data-player-gender="male"]').click();
    assert.equal(await page.locator('[data-studio-character]').textContent(), '清雅公子');
    assert.match(await page.locator('.studio-editing-placeholder img').getAttribute('src'), /gender=male$/);
    await page.locator('button[data-player-gender="female"]').click();
    await page.waitForFunction(() => document.querySelector('.studio-editing-placeholder img').naturalWidth > 0);
    assert.equal(await page.evaluate(() => window.__cameraAttempts), 0);
    const references = JSON.parse(readFileSync(new URL('./server/character-references.json', import.meta.url)));
    for (const [theme, genders] of Object.entries(references)) {
      for (const [gender, reference] of Object.entries(genders)) {
        const response = await context.request.get(`${base}/api/editing?theme=${theme}&gender=${gender}`);
        assert.equal(response.status(), 200);
        assert.equal(response.headers()['content-type'], 'image/jpeg');
        assert.deepEqual(await response.body(), Buffer.from(reference.image.split(',')[1], 'base64'));
      }
    }
    const invalid = await context.request.get(`${base}/api/editing?theme=qing&gender=invalid`);
    assert.equal(invalid.status(), 400);
    if (process.env.STUDIO_CHECK_SCREENSHOT) await page.screenshot({ path: process.env.STUDIO_CHECK_SCREENSHOT });
    await page.setViewportSize({ width: 390, height: 844 });
    assert.equal(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth), true);
    assert.equal(await page.evaluate(() => [...document.querySelectorAll('.player-video-surface')].every(element => {
      const rect = element.getBoundingClientRect();
      return Math.abs(rect.width / rect.height - 4 / 3) < .03;
    })), true);
    if (process.env.STUDIO_CHECK_MOBILE_SCREENSHOT) {
      await page.locator('.character-options').scrollIntoViewIfNeeded();
      await page.screenshot({ path: process.env.STUDIO_CHECK_MOBILE_SCREENSHOT });
    }
    await page.setViewportSize({ width: 1440, height: 1000 });
    await page.evaluate(() => { window.__denyCamera = true; });
    await startStudioPreview();
    await page.getByText('请允许浏览器使用摄像头').waitFor();
    assert.equal(await page.locator('.character-options .design-loaded').count(), 2);
    assert.equal(await page.evaluate(() => window.__tracks.length), 0);
    await page.evaluate(() => { window.__denyCamera = false; });
    await page.locator('[data-action="retry-studio-media"]').click();
    await page.getByText(/角色替换尚未配置/).waitFor();
    assert.equal(await page.evaluate(() => window.__tracks.every(t => t.readyState === 'ended')), true);
    await closeStudio();
    await context.addInitScript(() => {
      class FixtureSocket extends EventTarget {
        readyState = 0; bufferedAmount = 0;
        constructor() { super(); setTimeout(() => { this.readyState = 1; this.dispatchEvent(new Event('open')); }, 10); }
        send(value) {
          const message = JSON.parse(value); window.__signals.push(message);
          if (message.type === 1) setTimeout(() => this.dispatchEvent(new MessageEvent('message', {
            data: JSON.stringify({ type: 2, payload: { conn_init_ack: { success: true } } }),
          })), 50);
        }
        close() { this.readyState = 3; }
      }
      window.WebSocket = FixtureSocket;
    });
    await page.route('**/*volcengine*rtc*.js*', route => route.fulfill({ contentType: 'text/javascript', body: `
      export const MediaType={AUDIO:1,VIDEO:2},StreamIndex={STREAM_INDEX_MAIN:0};
      export const RoomProfileType={chat:0},VideoSourceType={VIDEO_SOURCE_TYPE_EXTERNAL:0},VideoRenderMode={RENDER_MODE_FIT:1};
      const events=Object.fromEntries(['onError','onUserPublishStream','onUserUnpublishStream'].map(k=>[k,k]));
      const listeners={},engine={on(type,fn){listeners[type]=fn;},setVideoSourceType:async()=>{},
        setExternalVideoTrack:async(index,track)=>{window.__publishedTrack=track;},setVideoEncoderConfig:async()=>{},
        joinRoom:async()=>{},publishStream:async(type)=>{if(type!==2)throw Error('video only');
          setTimeout(()=>listeners.onUserPublishStream({userId:'editing',mediaType:2}),40);},
        setPlaybackVolume(){},leaveRoom:async()=>{window.__left=true;},
        setRemoteVideoPlayer(index,{renderDom}){const canvas=document.createElement('canvas');canvas.width=640;canvas.height=480;
          canvas.getContext('2d').fillRect(0,0,640,480);const video=document.createElement('video');video.muted=true;video.autoplay=true;
          video.srcObject=canvas.captureStream(10);renderDom.append(video);video.play();return video;}};
      export default {events,createEngine(){return engine;},destroyEngine(){window.__destroyed=true;}};`,
    }));
    const calls = [];
    let releaseCreate;
    const reply = body => body.action === 'reference' ? { image: references[body.theme][body.gender].image }
      : body.action === 'prepare' ? { ticket: 'prepare', appId: 'fixture', roomId: 'dress',
      userId: 'camera', renderUserId: 'editing', token: 'fixture', expiresAt: Date.now() + 600000 }
      : body.action === 'create' ? { liveId: '9007199254740993123', clientSecret: 'fixture', ticket: 'created', duration: 120 }
      : { stopped: true };
    await page.route('**/api/editing', async route => {
      const body = route.request().postDataJSON(); calls.push(body);
      if (body.action === 'create' && releaseCreate === null) await new Promise(resolve => { releaseCreate = resolve; });
      await route.fulfill({ json: reply(body) });
    });
    await page.reload();
    await page.locator('[data-enter-world="qing"]').click();
    await page.locator('[data-panel="studio"]').click();
    await startStudioPreview();
    await page.locator('.studio-editing-active').waitFor();
    await page.waitForFunction(() => window.__signals.some(s => s.type === 1));
    assert.equal(await page.locator('button[data-player-gender]').count(), 2);
    assert.equal(await page.locator('[data-player-preset]').count(), 0);
    await page.locator('button[data-player-gender="male"]').click();
    assert.equal(await page.locator('.follow-player').getAttribute('data-character-name'), '清雅公子');
    await page.locator('button[data-player-gender="female"]').click();
    await page.locator('button[data-player-gender="male"]').click();
    await page.waitForFunction(() => window.__signals.some(s => s.type === 13));
    const signals = await page.evaluate(() => window.__signals);
    assert.equal(signals.filter(s => s.type === 13).length, 1);
    assert.equal(signals.find(s => s.type === 13).payload.switch_prompt.editing_type, 'subject_replacement');
    assert.equal(signals.find(s => s.type === 13).live_id, '9007199254740993123');
    assert.equal(calls.filter(c => c.action === 'create').length, 1);
    assert.match(calls.find(c => c.action === 'create').image, /^data:image\/jpeg;base64,/);
    assert.equal(await page.evaluate(() => window.__publishedTrack !== window.__tracks[0]), true);
    assert.equal(await page.locator('.studio-background-note').textContent(), '背景 · 太和殿前');
    await page.setViewportSize({ width: 390, height: 844 });
    assert.equal(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth), true);
    await closeStudio();
    assert.equal(await page.evaluate(() => window.__signals.some(s => s.type === 5)), true);
    await page.waitForFunction(() => window.__destroyed);
    assert.equal(await page.evaluate(() => window.__publishedTrack.readyState), 'ended');
    await page.locator('[data-page="worlds"]').click();
    await page.locator('[data-enter-world="baker"]').click();
    await page.locator('[data-entry-gender="female"]').click();
    await page.locator('[data-action="confirm-character"]').click();
    await page.locator('[data-panel="studio"]').click();
    await startStudioPreview();
    await page.locator('.studio-editing-active').waitFor();
    assert.equal(await page.locator('button[data-player-gender="female"]').getAttribute('aria-pressed'), 'true');
    assert.equal(await page.locator('.studio-background-note').textContent(), '背景 · 贝克街 221B');
    assert.equal(calls.filter(call => call.action === 'reference').at(-1).theme, 'baker');
    await closeStudio();
    await page.locator('[data-page="worlds"]').click();
    await page.locator('[data-enter-world="qing"]').click();
    await page.locator('[data-panel="map"]').click();
    await page.locator('[data-scene="2"]').click();
    await page.locator('[data-panel="studio"]').click();
    await startStudioPreview();
    await page.locator('.studio-editing-active').waitFor();
    assert.equal(await page.locator('button[data-player-gender="male"]').getAttribute('aria-pressed'), 'true');
    assert.equal(await page.locator('.studio-background-note').textContent(), '背景 · 御花园');
    await closeStudio();
    releaseCreate = null;
    let notifyCreate;
    const creationPending = new Promise(resolve => { notifyCreate = resolve; });
    await page.route('**/api/editing', async route => {
      const body = route.request().postDataJSON(); calls.push(body);
      if (body.action === 'create') {
        const held = new Promise(resolve => { releaseCreate = resolve; });
        notifyCreate();
        await held;
      }
      await route.fulfill({ json: reply(body) });
    });
    await page.locator('[data-panel="studio"]').click();
    await startStudioPreview();
    await creationPending;
    await closeStudio();
    const stoppedResponse = page.waitForResponse(response => response.url().endsWith('/api/editing') && response.request().postDataJSON().action === 'stop');
    releaseCreate();
    await stoppedResponse;
    assert.equal(calls.at(-1).ticket, 'created');
    assert.deepEqual(errors, []);
    console.log('PASS: all 26 exact design images, authenticated image endpoint, designs before camera and with camera denied, manual preview, two roles, subject replacement, world/location backgrounds, per-world gender, coalesced switch, int64, mobile, hangup, RTC and canvas cleanup, late creation cleanup');
  }
} finally { await browser.close(); await server?.close(); }
