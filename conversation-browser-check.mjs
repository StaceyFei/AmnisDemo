import { chromium } from 'playwright';
import { createServer } from 'vite';
import assert from 'node:assert/strict';
import { dramaThemes } from './src/config/interactive-drama.js';

const server = await createServer({ server: { host: '127.0.0.1', port: 0 } });
await server.listen();
const loginFixture = { username: 'browser-fixture', password: 'fixture-only-not-a-real-password' };
Object.assign(process.env, { AUTH_USERNAME: loginFixture.username, AUTH_PASSWORD: loginFixture.password,
  AUTH_SESSION_SECRET: 'browser-fixture-session-signing-only' });
process.env.VIDU_API_KEY = ''; // Never create a real model session in this check.
const base = `http://127.0.0.1:${server.httpServer.address().port}`;
const browser = await chromium.launch({ executablePath: process.env.CHROME_PATH || (process.platform === 'darwin'
  ? '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome' : undefined),
  headless: true, args: ['--use-fake-device-for-media-stream', '--use-fake-ui-for-media-stream',
    '--autoplay-policy=no-user-gesture-required', '--disable-crash-reporter', '--disable-breakpad'] });
const context = await browser.newContext({ permissions: ['microphone', 'camera'] });
const page = await context.newPage();
page.setDefaultTimeout(10000);
const errors = [], calls = [], editingCalls = [], assets = [];
page.on('pageerror', error => errors.push(error.message));
page.on('request', request => { if (request.method() === 'GET') assets.push(request.url()); });
await context.addInitScript(() => {
  window.__tracks = []; window.__signals = [];
  window.__holdJoin = false; window.__left = 0; window.__npcLeft = 0; window.__destroyed = 0;
  window.__compositions = 0;
  const toDataURL = HTMLCanvasElement.prototype.toDataURL;
  HTMLCanvasElement.prototype.toDataURL = function(type, quality) {
    if (type === 'image/jpeg' && quality === .9) window.__compositions++;
    return toDataURL.call(this, type, quality);
  };
  const original = navigator.mediaDevices.getUserMedia.bind(navigator.mediaDevices);
  navigator.mediaDevices.getUserMedia = async constraints => {
    if (constraints.video && window.__denyCamera) throw new DOMException('Camera denied', 'NotAllowedError');
    const stream = await original(constraints); window.__tracks.push(...stream.getTracks());
    if (constraints.audio && window.__holdMicrophone) await new Promise(resolve => { window.__releaseMicrophone = resolve; });
    return stream;
  };
  class FixtureSocket extends EventTarget {
    readyState = 0; bufferedAmount = 0;
    constructor() { super(); setTimeout(() => { this.readyState = 1; this.dispatchEvent(new Event('open')); }, 0); }
    send(value) {
      if (typeof value !== 'string') {
        window.__signals.push({ pcmBytes: value.byteLength });
        if (!window.__holdAvatarAudio) window.__fakeRtc?.avatarAudio();
        return;
      }
      const message = JSON.parse(value); window.__signals.push(message);
      if (message.type === 1) queueMicrotask(() => this.dispatchEvent(new MessageEvent('message',
        { data: JSON.stringify({ type: 2, payload: { conn_init_ack: { success: true } } }) })));
    }
    close() { this.readyState = 3; }
  }
  window.WebSocket = FixtureSocket;
});
await page.route('**/*volcengine*rtc*.js*', route => route.fulfill({ contentType: 'text/javascript', body: `
  export const MediaType={AUDIO:1,VIDEO:2,AUDIO_AND_VIDEO:3}, StreamIndex={STREAM_INDEX_MAIN:0};
  export const RoomProfileType={chat:0},VideoRenderMode={RENDER_MODE_FIT:1,RENDER_MODE_HIDDEN:2},
    AudioSourceType={AUDIO_SOURCE_TYPE_EXTERNAL:0},VideoSourceType={VIDEO_SOURCE_TYPE_EXTERNAL:0};
  const events=Object.fromEntries(['onError','onAutoplayFailed','onUserPublishStream',
    'onUserUnpublishStream','onRoomBinaryMessageReceived'].map(k=>[k,k]));
  const tlv=(type,data)=>{const p=new TextEncoder().encode(JSON.stringify(data));const b=new ArrayBuffer(8+p.length);
    new Uint8Array(b).set(new TextEncoder().encode(type));new DataView(b).setUint32(4,p.length);new Uint8Array(b,8).set(p);return b;};
  export default {events,createEngine(){
    const listeners={},pcm={}; let frameTimer,video,playerRoom=false;
    const emit=(type,data)=>listeners[type]?.(data);
    const engine={on(type,fn){listeners[type]=fn;},setAudioFrameCallback(index,user,fn){pcm[user]=fn;},
      setAudioSourceType:async()=>{},setExternalAudioTrack:async()=>{},
      setVideoSourceType:async()=>{},setExternalVideoTrack:async()=>{},setVideoEncoderConfig:async()=>{},
      publishStream:async()=>{if(playerRoom)emit(events.onUserPublishStream,{userId:'editing',mediaType:2});},
      joinRoom:async(token,room)=>{playerRoom=room==='dress'; if(playerRoom)return;
        window.__fakeRtc=engine;
        if(window.__holdJoin)await new Promise(resolve=>{window.__releaseJoin=resolve;});
        window.__publishFrame=()=>emit(events.onUserPublishStream,{userId:'avatar',mediaType:3});
        if(!window.__holdJoin)window.__publishFrame();},
      setPlaybackVolume(){},play:async()=>{},
      leaveRoom:async()=>{window.__left++;if(!playerRoom)window.__npcLeft++;clearInterval(frameTimer);
        video?.srcObject?.getTracks().forEach(t=>t.stop());},
      setRemoteVideoPlayer(index,{renderDom}){
        const canvas=document.createElement('canvas');canvas.width=320;canvas.height=240;
        const draw=()=>{canvas.getContext('2d').fillStyle='#344b44';canvas.getContext('2d').fillRect(0,0,320,240);};
        draw();frameTimer=setInterval(draw,40);
        video=document.createElement('video');video.muted=true;video.autoplay=true;video.playsInline=true;
        video.srcObject=canvas.captureStream(25);renderDom.append(video);video.play().catch(()=>{});return video;},
      avatarAudio(){pcm.avatar?.({channels:[new Float32Array(1024).fill(.25)],sampleRate:48000});},
      sendUserBinaryMessage:async()=>{},
      showRoutes(){emit(events.onRoomBinaryMessageReceived,{userId:'voice',message:tlv('tool',{
        subscriber_user_id:'player',tool_calls:[{id:crypto.randomUUID(),
          function:{name:'show_branch_options',arguments:'{}'}}]})});},
      naturalReply(text,round,tool=false){
        engine.interrupt();window.__holdAvatarAudio=true;
        emit(events.onRoomBinaryMessageReceived,{userId:'voice',message:tlv('subv',{data:[
          {userId:'player',text:'什么三条路啊？',definite:true,sequence:1,roundId:round+'-player'}]})});
        emit(events.onRoomBinaryMessageReceived,{userId:'voice',message:tlv('conv',{Stage:{Code:3},RoundID:round})});
        if(tool)engine.showRoutes();
        emit(events.onRoomBinaryMessageReceived,{userId:'voice',message:tlv('subv',{data:[
          {userId:'voice',text,definite:true,sequence:1,roundId:round}]})});
        pcm.voice?.({channels:[new Float32Array(48000).fill(.25)],sampleRate:48000});
      },
      async finishNaturalReply(round){
        emit(events.onRoomBinaryMessageReceived,{userId:'voice',message:tlv('conv',{Stage:{Code:5},RoundID:round})});
        await new Promise(resolve=>{
          let frames=0;
          const clock=setInterval(()=>{
            pcm.avatar?.({channels:[new Float32Array(1024)],sampleRate:48000});
            if(++frames===50){clearInterval(clock);resolve();}
          },20);
        });
        window.__holdAvatarAudio=false;
      },
      reply(){emit(events.onRoomBinaryMessageReceived,{userId:'voice',message:tlv('conv',{Stage:{Code:3},RoundID:'reply'})});
        emit(events.onRoomBinaryMessageReceived,{userId:'voice',message:tlv('subv',{data:[
          {userId:'player',text:'这里是什么地方',definite:true,sequence:1,roundId:'player'},
          {userId:'voice',text:'这是问道台，云海就在脚下。',definite:true,sequence:2,roundId:'reply'}]})});
        pcm.voice?.({channels:[new Float32Array(1024).fill(.25)],sampleRate:48000});engine.avatarAudio();},
      interrupt(){emit(events.onRoomBinaryMessageReceived,{userId:'voice',message:tlv('conv',{Stage:{Code:4}})});},
      error(){emit(events.onError,{});}
    };
    return engine;
  },destroyEngine(){window.__destroyed++;}};
` }));
await page.route('**/src/studio-background.js*', route => route.fulfill({ contentType: 'text/javascript', body: `
  export async function preloadStudioBackground(){window.__playerPreloaded=true;}
  export async function startStudioBackground(video,stage,alive){
    if(!alive())return null;
    const track=video.srcObject.getVideoTracks()[0].clone();window.__tracks.push(track);
    return {track,stop(){track.stop();}};
  }
` }));
await context.route('**/*', route => {
  const url = new URL(route.request().url());
  if (url.origin !== base) return route.abort();
  if (url.pathname === '/api/seed-world') return route.fulfill({ json: { bound: false, available: false } });
  return route.continue();
});
const openWorld = async (themeId = 'shanhai') => {
  await page.goto(base);
  await page.waitForFunction(() => document.querySelector('.login-form,[data-drama-theme="shanhai"]'));
  if (await page.locator('.login-form').count()) {
    await page.locator('#login-username').fill(loginFixture.username);
    await page.locator('#login-password').fill(loginFixture.password);
    await page.locator('.login-submit').click();
  }
  await page.locator(`[data-drama-theme="${themeId}"]`).click();
  await page.locator('[data-drama-enter]').click();
  await page.locator('.game-stage[data-exploration-phase="active"]').waitFor();
};
const openChat = async () => { await page.keyboard.press('e'); await page.locator('.npc-face-view').waitFor(); };
const closeChat = async () => {
  await page.locator('.npc-face-header [data-action="exit-npc-dialogue"]').click();
  await page.locator('.route-choice-close').click();
};
const transport = async route => {
  const body = route.request().postDataJSON(); calls.push(body.action);
  const result = body.action === 'prepare' ? { ticket: 'fixture', appId: 'fixture', roomId: 'room',
    userId: 'player', botId: 'voice', avatarUserId: 'avatar', token: 'fixture', expiresAt: Date.now() + 600000,
    avatarRenderMode: 'scene', usesSceneReference: true }
    : body.action === 'avatar' ? { liveId: '9007199254740993123', clientSecret: 'fixture' } : { started: true };
  if (body.action === 'start') {
    assert.equal(await page.locator('.npc-face-view.avatar-live').count(), 1, 'Voice must wait for a decoded avatar frame');
  }
  await route.fulfill({ json: result });
};
const waitCleanup = () => page.waitForFunction(() => window.__destroyed === window.__left
  && window.__tracks.every(track => track.readyState === 'ended'));
try {
  // Current theme UI, with the actual local missing-config response.
  await openWorld(); await openChat();
  await page.getByText(/对话服务尚未配置：.*VIDU_API_KEY/).waitFor();
  assert.equal(await page.locator('[data-action="enable-npc-media"]').isVisible(), true);
  assert.equal(await page.evaluate(() => window.__tracks.every(t => t.readyState === 'ended')), true);
  await closeChat();

  await page.route('**/api/conversation', transport);
  await page.route('**/api/editing', async route => {
    const body = route.request().postDataJSON(); editingCalls.push(body.action);
    if (body.action === 'reference') return route.fallback();
    const result = body.action === 'prepare' ? { ticket: 'prepared-player', appId: 'fixture', roomId: 'dress',
      userId: 'camera', renderUserId: 'editing', token: 'fixture', expiresAt: Date.now() + 600000 }
      : body.action === 'create' ? { liveId: 'player-live', clientSecret: 'fixture', ticket: 'created-player', duration: 120 }
      : { stopped: true };
    await route.fulfill({ json: result });
  });
  assets.length = 0;
  const narrationLoaded = page.waitForResponse(response => response.url().includes('cultivation-v2-introduction.mp3'));
  await openWorld();
  await narrationLoaded;
  assert.equal(calls.length, 0, 'Prewarming must not create live sessions');
  assert(!editingCalls.includes('create'), 'Player prewarming must not create live sessions');
  assert.equal(await page.evaluate(() => window.__tracks.length), 0, 'World prewarming must not open devices');
  await page.waitForFunction(() => window.__playerPreloaded);
  assert(assets.some(url => /volcengine.*rtc/.test(url)), 'RTC code warms before chat');
  assert(assets.some(url => url.includes('cultivation-v2-warden-full.webp')), 'NPC portrait warms before chat');

  // Hold room entry. Vidu must create and handshake independently, and neither
  // the voice agent nor fixed PCM may start before the actual first frame.
  await page.evaluate(() => { window.__holdJoin = true; window.__holdMicrophone = true; });
  await openChat();
  await page.waitForFunction(() => window.__signals.some(s => s.type === 15) && window.__releaseMicrophone);
  assert(calls.includes('avatar'), 'NPC creation must overlap microphone permission');
  await page.locator('.npc-player-preview.studio-editing-active').waitFor();
  assert.equal(editingCalls.filter(action => action === 'create').length, 1, 'Player rendering starts automatically once');
  await page.evaluate(() => { window.__holdMicrophone = false; window.__releaseMicrophone(); });
  await page.waitForFunction(() => window.__signals.some(s => s.type === 15) && window.__releaseJoin);
  assert(calls.includes('avatar'), 'Vidu creation must overlap RTC join');
  assert(!calls.includes('start'));
  assert.equal(await page.evaluate(() => window.__signals.some(s => s.pcmBytes)), false);
  await page.evaluate(() => window.__releaseJoin());
  await page.waitForFunction(() => !!window.__publishFrame);
  assert(!calls.includes('start'), 'Joined room alone is insufficient to start speech');
  await page.evaluate(() => window.__publishFrame());
  await page.locator('.npc-face-view.avatar-live').waitFor();
  await page.waitForFunction(() => window.__signals.some(s => s.pcmBytes === 960));
  await page.locator('[data-caption="npc"]').filter({ hasText: '修行' }).waitFor();
  const timing = await page.evaluate(() => {
    const entry = performance.getEntriesByName('amnis:npc:startup').find(entry => entry.detail.outcome === 'ready');
    return entry ? { duration: entry.duration, detail: entry.detail } : null;
  });
  assert(timing?.detail.stages['first-frame']);
  assert(timing.detail.stages['voice-start'].startMs >= timing.detail.stages['first-frame'].startMs);
  const avatarStage = timing.detail.stages['avatar-create'], roomStage = timing.detail.stages['rtc-room'];
  assert(avatarStage.startMs < roomStage.startMs + roomStage.durationMs, 'Creation and room join overlap');
  await page.evaluate(() => { window.__fakeRtc.interrupt(); window.__fakeRtc.reply(); });
  assert.equal(await page.locator('[data-caption="npc"]').textContent(), '这是问道台，云海就在脚下。');
  assert.equal(await page.locator('[data-caption="player"]').textContent(), '这里是什么地方');
  assert.equal(await page.evaluate(() => window.__signals.some(s => s.type === 7)), true);
  await closeChat(); await waitCleanup();
  assert.equal(await page.evaluate(() => window.__signals.some(s => s.type === 5)), true);
  assert(calls.includes('stop'));
  assert(editingCalls.includes('stop'), 'Closing chat also stops player rendering');

  // Same world, fresh dialog DOM: reuse composed JPEG and decoded audio.
  const resourcesBefore = assets.filter(url => /cultivation-v2-(opening|introduction)\.mp3/.test(url)).length;
  const compositionsBefore = await page.evaluate(() => window.__compositions);
  await page.evaluate(() => { window.__holdJoin = false; window.__signals = []; });
  await openChat();
  await page.waitForFunction(() => performance.getEntriesByName('amnis:npc:startup')
    .filter(entry => entry.detail.outcome === 'ready').length === 2);
  assert.equal(assets.filter(url => /cultivation-v2-(opening|introduction)\.mp3/.test(url)).length, resourcesBefore);
  assert.equal(await page.evaluate(() => window.__compositions), compositionsBefore, 'Reopening must reuse the composed reference');
  await closeChat(); await waitCleanup();

  // Denying the optional camera must leave the NPC voice connection usable.
  await page.evaluate(() => { window.__denyCamera = true; });
  await openChat();
  await page.getByText('请允许浏览器使用摄像头').waitFor();
  await page.waitForFunction(() => performance.getEntriesByName('amnis:npc:startup')
    .filter(entry => entry.detail.outcome === 'ready').length === 3);
  await page.evaluate(() => { window.__denyCamera = false; });
  await page.locator('[data-action="retry-npc-player-media"]').click();
  await page.locator('.npc-player-preview.studio-editing-active').waitFor();
  await page.locator('.npc-player-stop[data-action="stop-npc-player-media"]').click();
  await page.waitForFunction(() => window.__tracks.filter(track => track.kind === 'video')
    .every(track => track.readyState === 'ended'));
  assert.equal(await page.locator('.npc-face-view.avatar-live').count(), 1, 'Stopping player rendering preserves NPC');
  await closeChat(); await waitCleanup();

  // Cancellation during room entry: defer leave/destroy until join settles.
  await page.evaluate(() => { window.__holdJoin = true; window.__releaseJoin = null; });
  const startsBefore = calls.filter(action => action === 'start').length;
  await openChat();
  await page.waitForFunction(() => !!window.__releaseJoin);
  const leftBefore = await page.evaluate(() => window.__npcLeft);
  await closeChat();
  assert.equal(await page.evaluate(() => window.__npcLeft), leftBefore);
  await page.evaluate(() => window.__releaseJoin());
  await page.waitForFunction(count => window.__npcLeft > count, leftBefore);
  await waitCleanup();
  assert.equal(calls.filter(action => action === 'start').length, startsBefore);

  // User exit and RTC failure during creation must both hang up the late live.
  for (const reason of ['exit', 'rtc-error']) {
    let releaseAvatar, requestedAvatar;
    const requested = new Promise(resolve => { requestedAvatar = resolve; });
    const held = new Promise(resolve => { releaseAvatar = resolve; });
    const liveId = `late-${reason}`;
    const delayed = async route => {
      if (route.request().postDataJSON().action !== 'avatar') return route.fallback();
      requestedAvatar(); await held;
      await route.fulfill({ json: { liveId, clientSecret: 'fixture' } });
    };
    await page.route('**/api/conversation', delayed);
    await page.evaluate(() => { window.__holdJoin = false; window.__fakeRtc = null; });
    await openChat(); await requested;
    if (reason === 'exit') await closeChat();
    else {
      await page.waitForFunction(() => window.__fakeRtc);
      await page.evaluate(() => window.__fakeRtc.error());
      await page.getByText('语音连接发生错误，请重新连接').waitFor();
    }
    releaseAvatar();
    await page.waitForFunction(id => window.__signals.some(s => s.live_id === id && s.type === 5), liveId);
    await waitCleanup();
    assert.equal(calls.filter(action => action === 'start').length, startsBefore);
    if (reason !== 'exit') await closeChat();
    await page.unroute('**/api/conversation', delayed);
  }

  // Reference cache uses actual picture contents, including new snapshot URLs.
  const references = await page.evaluate(async () => {
    const { createNpcSceneReference } = await import('/src/npc-reference.js');
    const canvas = document.createElement('canvas'); canvas.width = 80; canvas.height = 60;
    const context = canvas.getContext('2d');
    const picture = async color => {
      context.fillStyle = color; context.fillRect(0, 0, 80, 60);
      return new Promise(resolve => canvas.toBlob(resolve, 'image/png'));
    };
    const first = await picture('#345'), changed = await picture('#abc');
    const sources = [first, first, changed].map(blob => URL.createObjectURL(blob));
    const build = async (source, scene = 0) => {
      const root = document.createElement('div');
      const waiting = document.createElement('div'); waiting.className = 'npc-avatar-waiting';
      const portrait = new Image(); portrait.className = 'npc-art'; portrait.src = source;
      waiting.append(portrait); root.append(waiting); document.body.append(root);
      try { return await createNpcSceneReference(root, '', () => root.isConnected, {
        includesScene: true, identity: { id: 'fixture', characterId: 'fixture', scene },
      }); } finally { root.remove(); }
    };
    try {
      const a = await build(sources[0]), b = await build(sources[1]), c = await build(sources[2]);
      const anotherScene = await build(sources[0], 1);
      return { identicalSnapshot: a === b, changedPicture: a.digest !== c.digest, separateScene: a !== anotherScene };
    } finally { sources.forEach(source => URL.revokeObjectURL(source)); }
  });
  assert.deepEqual(references, { identicalSnapshot: true, changedPicture: true, separateScene: true });
  // Reproduce the screenshot: the NPC has already offered destinations in
  // different words, without calling the tool. Returned speech must reveal
  // cards, and its completion must not append the fixed introduction.
  for (const theme of dramaThemes) {
    await openWorld(theme.id); await openChat();
    await page.waitForFunction(text => window.__signals.some(signal =>
      signal.type === 10 && signal.payload.text_msg.content === text), theme.narration.opening.text);
    const text = theme.id === 'shanhai'
      ? '你初入修行，前面有三条不同的路可以走，分别是仙门问道、秘境寻仙和御剑凌云。'
      : `不妨先了解${theme.branches[0].title}，也可以去${theme.branches[1].title}，你想先走哪一条？`;
    const round = `natural-${theme.id}`;
    await page.evaluate(({ text, round }) => window.__fakeRtc.naturalReply(text, round), { text, round });
    assert.equal(await page.locator('.route-choice-dialog').count(), 0, 'early subtitles/PCM cannot offer cards');
    await page.evaluate(() => window.__fakeRtc.avatarAudio());
    await page.locator('.route-choice-dialog').waitFor();
    assert.equal(await page.locator('[data-caption="npc"]').textContent(), text);
    await page.evaluate(round => window.__fakeRtc.finishNaturalReply(round), round);
    assert.equal(await page.evaluate(intro => window.__signals.some(signal =>
      signal.type === 10 && signal.payload.text_msg.content === intro), theme.narration.introduction.text), false,
    `${theme.id}: natural introduction must suppress the fixed one`);
    await page.locator('.route-choice-close').click();
    await page.evaluate(() => window.__fakeRtc.showRoutes());
    assert.equal(await page.locator('.route-choice-dialog').count(), 0, 'late tools cannot reopen cards');
    await page.locator('.npc-outpost-choices').click();
    await page.locator('.route-choice-dialog').waitFor();
    await page.locator('.npc-face-header [data-action="exit-npc-dialogue"]').click();
    await page.locator('.route-choice-close').click();
    await waitCleanup();
  }
  assert.deepEqual(errors, []);
  console.log('PASS: device-free world prewarming, automatic parallel NPC/player rendering, NPC creation during mic permission, camera denial/retry/independent stop, decoded-frame voice gate, captions/PCM, warm reopening, content/scene cache invalidation, cancellation during join, late-avatar cleanup, all five natural introductions with held audio, no duplicate fixed speech and no automatic card reopening');
  console.log('Fixture startup stages (ms):', JSON.stringify(timing.detail.stages));
} catch (error) {
  console.error('Browser check state:', await page.evaluate(() => ({
    phase: document.querySelector('.game-stage')?.dataset.explorationPhase,
    status: document.querySelector('.npc-media-status')?.textContent,
    timing: performance.getEntriesByName('amnis:npc:startup').map(entry => entry.detail.outcome),
  })));
  console.error('Fixture calls:', calls, 'Warm assets:', [...new Set(assets.filter(url =>
    /volcengine|cultivation-v2-(opening|introduction|warden)/.test(url)).map(url => new URL(url).pathname))], 'Page errors:', errors);
  throw error;
} finally {
  await browser.close(); await server.close();
}
