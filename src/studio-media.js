import { createEditingSocket } from './editing-protocol.js';
import { apiURL } from './backend.js';

async function api(action, data = {}) {
  let response;
  try {
    response = await fetch(apiURL('/api/editing'), { method: 'POST', credentials: 'same-origin', keepalive: action === 'stop',
      headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ action, ...data }) });
  } catch { throw new Error('连接暂时中断，请重试预览'); }
  const result = await response.json();
  if (!response.ok) throw new Error(result.error || '角色预览连接失败');
  return result;
}
export function createStudioMedia({
  enableAction = 'enable-studio-media', retryAction = 'retry-studio-media',
  enableText = '开启摄像头预览', liveText = '实时角色 · 当前世界背景',
  frameRate = 20, segmentationRate = 10, maxKbps = 1000,
  fillVideo = false,
} = {}) {
  let active = null;
  const references = new Map();
  function reference(settings) {
    const key = JSON.stringify([settings.theme, settings.gender, settings.referenceImage]);
    if (references.has(key)) return references.get(key);
    const pending = prepareReference(settings).catch(error => {
      if (references.get(key) === pending) references.delete(key);
      throw error;
    });
    references.set(key, pending);
    if (references.size > 4) references.delete(references.keys().next().value);
    return pending;
  }
  async function prepareReference(settings) {
    if (!settings.referenceImage || settings.referenceImage.startsWith('data:')) return api('reference', settings);
    const response = await fetch(settings.referenceImage, { signal: AbortSignal.timeout(15000) });
    if (!response.ok) throw new Error('角色参考图加载失败');
    const image = await createImageBitmap(await response.blob());
    try {
      const canvas = document.createElement('canvas');
      const scale = Math.min(1, 1280 / Math.max(image.width, image.height));
      canvas.width = Math.round(image.width * scale); canvas.height = Math.round(image.height * scale);
      canvas.getContext('2d').drawImage(image, 0, 0, canvas.width, canvas.height);
      return api('reference', { ...settings, referenceImage: canvas.toDataURL('image/jpeg', .9) });
    } finally { image.close(); }
  }
  function preload(settings) {
    return Promise.allSettled([
      reference(settings),
      import('@volcengine/rtc'),
      import('./studio-background.js').then(module => module.preloadStudioBackground(settings.backgroundSource)),
    ]);
  }
  function stop() { active?.stop(); active = null; }
  async function enable(root, settings) {
    if (!root) return;
    stop();
    let stopped = false, stream, engine, SDK, socket, session, live, backgroundInput, rtcPending = Promise.resolve();
    let expiry, frameDeadline, switchTimer, updateVersion = 0, ready = false, frameShown = false;
    let currentSettings = { ...settings }, sentImage;
    const video = root.querySelector('.source-surface video');
    const status = root.querySelector('.studio-camera-status');
    const hint = root.querySelector('.studio-output-status');
    const retry = root.querySelector(`[data-action="${retryAction}"]`);
    const closeButton = root.querySelector('[data-action="stop-studio-media"]');
    const enableButton = root.querySelector(`.npc-player-enable[data-action="${enableAction}"]`)
      || root.querySelector(`[data-action="${enableAction}"]`);
    const output = root.querySelector('.studio-editing-video');
    const alive = () => !stopped && root.isConnected;
    const rtcCall = operation => { rtcPending = Promise.resolve(operation()); return rtcPending; };
    function end() {
      if (stopped) return;
      stopped = true; updateVersion++;
      clearTimeout(expiry); clearTimeout(frameDeadline); clearTimeout(switchTimer);
      socket?.stop();
      if (live) void api('stop', { ticket: live.ticket }).catch(() => {});
      backgroundInput?.stop();
      stream?.getTracks().forEach(track => track.stop());
      video.srcObject = null;
      root.classList.remove('studio-media-active', 'studio-editing-active');
      enableButton.hidden = false;
      enableButton.disabled = false;
      enableButton.removeAttribute('aria-busy');
      enableButton.querySelector('span').textContent = enableText;
      retry.hidden = true;
      if (closeButton) closeButton.hidden = true;
      status.textContent = '摄像头未开启';
      hint.textContent = '角色设计图';
      output.replaceChildren();
      if (engine) {
        const current = engine; engine = null;
        rtcPending.catch(() => {}).then(() => current.leaveRoom()).catch(() => {}).finally(() => SDK.destroyEngine(current));
      }
    }
    function fail(error) {
      if (!alive()) return;
      end(); status.textContent = '预览已暂停'; hint.textContent = error.message; retry.hidden = false; enableButton.hidden = true;
    }
    async function updateImage() {
      const version = ++updateVersion;
      try {
        const { image } = await reference(currentSettings);
        if (!alive() || version !== updateVersion || !ready || image === sentImage) return;
        if (socket.switchImage(image)) {
          sentImage = image; hint.textContent = '正在切换角色，画面将在数秒内更新…';
          // Successful switches have no acknowledgement. Do not resend them.
          clearTimeout(switchTimer);
          switchTimer = setTimeout(() => { if (alive()) hint.textContent = liveText; }, 6000);
        }
      } catch (error) { if (alive()) { hint.textContent = error.message; retry.hidden = false; } }
    }
    active = { stop: end, pause: () => fail(new Error('预览已暂停，点击重试继续')), update(next) {
      Object.assign(currentSettings, next);
      updateVersion++;
      clearTimeout(switchTimer);
      if (ready) switchTimer = setTimeout(updateImage, 350);
    } };
    retry.hidden = true; enableButton.hidden = false; enableButton.disabled = true;
    if (closeButton) closeButton.hidden = false;
    enableButton.setAttribute('aria-busy', 'true');
    enableButton.querySelector('span').textContent = '正在开启摄像头…';
    status.textContent = '正在开启摄像头…'; hint.textContent = '等待角色画面';
    try {
      if (!navigator.mediaDevices?.getUserMedia) throw new Error('浏览器不支持摄像头');
      // These preparations do not need camera frames. Observe rejections now,
      // while keeping camera permission errors as the primary user feedback.
      const sessionReady = api('prepare');
      const referenceReady = reference(currentSettings);
      const sdkReady = import('@volcengine/rtc');
      const backgroundModule = import('./studio-background.js');
      for (const pending of [sessionReady, referenceReady, sdkReady, backgroundModule]) pending.catch(() => {});
      stream = await navigator.mediaDevices.getUserMedia({ audio: false,
        video: { facingMode: 'user', width: { ideal: 640 }, height: { ideal: 480 }, frameRate: { ideal: frameRate, max: frameRate } } });
      if (!alive()) { stream.getTracks().forEach(track => track.stop()); return; }
      video.srcObject = stream; await video.play();
      if (!alive()) return;
      root.classList.add('studio-media-active'); status.textContent = '摄像头已开启'; hint.textContent = '正在准备世界背景…';
      stream.getVideoTracks()[0].addEventListener('ended', () => fail(new Error('摄像头已断开，请重试')), { once: true });
      session = await sessionReady;
      if (!alive()) return;
      // Create/connect the renderer while the background and RTC upload start.
      // A late creation must still be hung up after cancellation or RTC failure.
      async function connectRenderer() {
        ({ image: sentImage } = await referenceReady);
        if (!alive()) return;
        live = await api('create', { ticket: session.ticket, image: sentImage });
        if (!alive()) { await api('stop', { ticket: live.ticket }).catch(() => {}); return; }
        socket = createEditingSocket({ ...live, onError: fail, onSwitchError: error => {
          if (alive()) { clearTimeout(switchTimer); hint.textContent = error.message; retry.hidden = false; }
        } });
        await socket.connected;
      }
      const rendererReady = connectRenderer();
      // Fail promptly even if background initialization is still pending.
      rendererReady.catch(fail);
      const { startStudioBackground } = await backgroundModule;
      if (!alive()) return;
      const preparedBackground = await startStudioBackground(video, document.querySelector('.game-stage'), alive, fail,
        { frameRate, segmentationRate, backgroundSource: currentSettings.backgroundSource });
      if (!alive()) { preparedBackground?.stop(); return; }
      backgroundInput = preparedBackground;
      hint.textContent = '正在连接角色替换服务…';
      const module = await sdkReady;
      if (!alive()) return;
      SDK = module.default; engine = SDK.createEngine(session.appId);
      engine.on(SDK.events.onError, () => fail(new Error('角色视频连接发生错误，请重试')));
      engine.on(SDK.events.onUserUnpublishStream, ({ userId }) => {
        if (userId === session.renderUserId) fail(new Error('角色画面已断开，请重试'));
      });
      engine.on(SDK.events.onUserPublishStream, ({ userId, mediaType }) => {
        if (!alive() || userId !== session.renderUserId || mediaType === module.MediaType.AUDIO) return;
        engine.setPlaybackVolume(userId, module.StreamIndex.STREAM_INDEX_MAIN, 0);
        const resultVideo = engine.setRemoteVideoPlayer(module.StreamIndex.STREAM_INDEX_MAIN,
          { userId, renderDom: output, renderMode: fillVideo ? module.VideoRenderMode.RENDER_MODE_HIDDEN : module.VideoRenderMode.RENDER_MODE_FIT });
        if (!resultVideo) return;
        resultVideo.muted = true;
        const reveal = () => {
          if (!alive() || !resultVideo.videoWidth || frameShown) return;
          frameShown = true; clearTimeout(frameDeadline);
          root.classList.add('studio-editing-active'); hint.textContent = liveText;
        };
        resultVideo.addEventListener('loadeddata', reveal, { once: true });
        resultVideo.addEventListener('playing', reveal, { once: true });
        reveal();
      });
      await rtcCall(() => engine.setVideoSourceType(module.StreamIndex.STREAM_INDEX_MAIN, module.VideoSourceType.VIDEO_SOURCE_TYPE_EXTERNAL));
      if (!alive()) return;
      await rtcCall(() => engine.setExternalVideoTrack(module.StreamIndex.STREAM_INDEX_MAIN, backgroundInput.track));
      if (!alive()) return;
      await rtcCall(() => engine.setVideoEncoderConfig({ width: 640, height: 480, frameRate, maxKbps }));
      if (!alive()) return;
      await rtcCall(() => engine.joinRoom(session.token, session.roomId, { userId: session.userId },
        { isAutoPublish: false, isAutoSubscribeAudio: false, isAutoSubscribeVideo: true, roomProfileType: module.RoomProfileType.chat }));
      if (!alive()) return;
      await rtcCall(() => engine.publishStream(module.MediaType.VIDEO));
      if (!alive()) return;
      await rendererReady;
      if (!alive()) return;
      ready = true; hint.textContent = frameShown ? liveText : '正在生成你的角色…';
      expiry = setTimeout(() => fail(new Error('本次预览已结束，可以重新开启')), Math.min(session.expiresAt - Date.now(), live.duration * 1000));
      if (!frameShown) frameDeadline = setTimeout(() => fail(new Error('未收到角色画面，请重试')), 30000);
      await updateImage();
    } catch (error) {
      if (live && !socket) await api('stop', { ticket: live.ticket }).catch(() => {});
      if (alive()) fail(new Error(error.name === 'NotAllowedError' ? '请允许浏览器使用摄像头'
        : error.name === 'NotFoundError' ? '未找到摄像头' : error.message));
    }
  }
  window.addEventListener('pagehide', stop);
  document.addEventListener('visibilitychange', () => {
    if (document.hidden && active) active.pause();
  });
  return { enable, stop, preload, update: settings => active?.update(settings) };
}
