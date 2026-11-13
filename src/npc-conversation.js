import { createAvatarSocket, createPcmEncoder, parseRtcMessage } from './avatar-protocol.js';
import { createDialogueCaptions } from './dialogue-text.js';
import { createNpcVideoCompositor, createNpcVideoPlayback } from './npc-video-compositor.js';
import { apiURL } from './backend.js';
import { createNpcSceneReference } from './npc-reference.js';

async function api(action, body = {}) {
  // Don't abort a creation request: its eventual response must be cleaned up,
  // even when the user has already left the scene.
  const response = await fetch(apiURL('/api/conversation'), { method: 'POST', headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ action, ...body }), keepalive: action === 'stop' });
  let result;
  try { result = await response.json(); } catch { throw new Error('对话服务不可用，请检查服务端配置'); }
  if (!response.ok) throw new Error(result.error || '对话连接失败');
  return result;
}
export function createNpcConversation(root, stream, world, onFailure) {
  let stopped = false, session, engine, SDK, avatar, expiry, videoDeadline, startPending = false, blockAudio = false;
  let rtcPending = Promise.resolve();
  let compositor, remoteVideo, resolveFrame, rejectFrame, frameShown = false, speechStarted = false;
  const firstFrame = new Promise((resolve, reject) => { resolveFrame = resolve; rejectFrame = reject; });
  // Exit may happen before connect reaches the frame wait.
  firstFrame.catch(() => {});
  const rtcCall = operation => { rtcPending = Promise.resolve(operation()); return rtcPending; };
  const encoder = createPcmEncoder();
  const captions = { player: createDialogueCaptions({ player: true }), npc: createDialogueCaptions() };
  const status = root.querySelector('.npc-media-status');
  const captionStatus = root.querySelector('.npc-caption-status');
  const note = root.querySelector('.npc-model-note');
  const finishButton = root.querySelector('.npc-finish-dialogue');
  const voicePrintStatus = root.querySelector('.npc-voiceprint-status');
  const alive = () => !stopped && root.isConnected;
  const setStatus = text => { if (alive()) status.textContent = text; };
  function revealFinish() {
    if (!alive() || !frameShown || !speechStarted) return;
    root.classList.add('npc-has-spoken');
    if (finishButton) finishButton.disabled = false;
  }
  function updateVoicePrint(state, errorCode, error) {
    const labels = {
      Waiting: '等待声纹状态 · 请自然说话',
      Registering: '声纹注册中 · 请继续说话',
      Active: '声纹注册成功',
      Failed: '声纹注册失败 · 请继续说话，系统会重试',
      Disabled: '声纹未启用',
    };
    if (!alive() || !voicePrintStatus || !Object.hasOwn(labels, state)) return;
    voicePrintStatus.hidden = false;
    voicePrintStatus.dataset.state = state;
    voicePrintStatus.textContent = labels[state];
    voicePrintStatus.title = [
      ['string', 'number'].includes(typeof errorCode) ? `错误码：${errorCode}` : '',
      typeof error === 'string' ? error : '',
    ].filter(Boolean).join(' · ');
  }
  function stopAgent() {
    if (session) return api('stop', { ticket: session.ticket }).catch(() => {});
  }
  function stop() {
    if (stopped) return;
    stopped = true;
    clearTimeout(expiry); clearTimeout(videoDeadline);
    avatar?.stop(); compositor?.stop(); encoder.reset();
    if (remoteVideo) { remoteVideo.pause(); remoteVideo.srcObject = null; remoteVideo.remove(); remoteVideo = null; }
    rejectFrame(new Error('对话已关闭'));
    root.classList.remove('avatar-live', 'npc-has-spoken');
    if (finishButton) finishButton.disabled = true;
    if (voicePrintStatus) {
      voicePrintStatus.hidden = true; voicePrintStatus.textContent = ''; voicePrintStatus.title = '';
      delete voicePrintStatus.dataset.state;
    }
    if (!startPending) void stopAgent();
    if (engine) {
      const current = engine; engine = null;
      current.setAudioFrameCallback(0, session?.botId, undefined);
      rtcPending.catch(() => {}).then(() => current.leaveRoom()).catch(() => {}).finally(() => SDK.destroyEngine(current));
    }
  }
  function fail(error) {
    if (!alive()) return; stop(); onFailure(error);
  }
  async function connect() {
    try {
      setStatus('正在准备角色与当前地图…');
      const reference = await createNpcSceneReference(root, world.backgroundSource, alive);
      if (!alive()) return;
      session = await api('prepare', { world, sceneReferenceDigest: reference.digest });
      if (!alive()) return;
      root.classList.toggle('avatar-scene', session.avatarRenderMode === 'scene');
      const directVideo = session.avatarRenderMode === 'scene' && session.chromaKey !== '#00ff00';
      root.classList.toggle('avatar-direct', directVideo);
      expiry = setTimeout(() => fail(new Error('本次对话已结束，可以重新连入')), Math.max(0, session.expiresAt - Date.now()));
      const module = await import('@volcengine/rtc');
      if (!alive()) return;
      SDK = module.default;
      engine = SDK.createEngine(session.appId);
      // Do not load/enable the RTC AI noise reduction extension: voiceprint runs on the server.
      const events = SDK.events;
      engine.on(events.onError, () => fail(new Error('语音连接发生错误，请重新连接')));
      engine.on(events.onAutoplayFailed, ({ userId, mediaType, streamIndex, playerId }) => {
        if (!alive()) return;
        setStatus('点击画面以播放角色声音');
        root.addEventListener('pointerdown', () => {
          if (alive()) engine?.play(userId, mediaType, streamIndex, playerId).catch(() => setStatus('播放失败，请再次点击画面'));
        }, { once: true });
      });
      engine.on(events.onUserPublishStream, ({ userId, mediaType }) => {
        if (!alive()) return;
        if (userId === session.botId) {
          // Keep decoding bot PCM for Vidu, but play just one audio source.
          engine.setPlaybackVolume(userId, 0, session.audioSource === 'voice' ? 100 : 0);
        }
        if (userId === session.avatarUserId) engine.setPlaybackVolume(userId, 0, session.audioSource === 'voice' ? 0 : 100);
        if (userId === session.avatarUserId && mediaType !== module.MediaType.AUDIO) {
          compositor?.stop();
          if (remoteVideo) { remoteVideo.pause(); remoteVideo.srcObject = null; remoteVideo.remove(); }
          const video = engine.setRemoteVideoPlayer(module.StreamIndex.STREAM_INDEX_MAIN,
            { userId, renderDom: root.querySelector(directVideo ? '.npc-avatar-stream' : '.npc-avatar-source'),
              renderMode: directVideo
                ? (module.VideoRenderMode.RENDER_MODE_HIDDEN ?? module.VideoRenderMode.RENDER_MODE_FIT)
                : module.VideoRenderMode.RENDER_MODE_FIT });
          remoteVideo = video;
          const revealed = () => {
            if (!alive() || frameShown) return;
            frameShown = true;
            clearTimeout(videoDeadline);
            root.classList.add('avatar-live'); note.textContent = '';
            revealFinish();
            setStatus('面对面攀谈');
            resolveFrame();
          };
          if (video) {
            try {
              compositor = directVideo ? createNpcVideoPlayback(video, { onFrame: revealed })
                : createNpcVideoCompositor(video, root.querySelector('.npc-avatar-stream canvas'),
                  { chromaKey: session.chromaKey, onFrame: revealed, onError: fail });
            } catch (error) { fail(error); }
          }
        }
      });
      engine.on(events.onUserUnpublishStream, ({ userId }) => {
        if (userId === session.avatarUserId) fail(new Error('数字人画面已断开，请重新连接'));
      });
      engine.on(events.onRoomBinaryMessageReceived, ({ userId, message }) => {
        if (!alive() || userId !== session.botId) return;
        const parsed = parseRtcMessage(message);
        if (parsed?.type === 'stat' && parsed.data?.event === 'VoicePrintStatus') {
          updateVoicePrint(parsed.data.status, parsed.data.error_code, parsed.data.error);
        } else if (parsed?.type === 'subv') {
          for (const data of parsed.data.data || []) {
            if (![session.userId, session.botId].includes(data.userId) || !data.text) continue;
            const player = data.userId === session.userId;
            // Subtitle and playback-state callbacks can arrive in either order.
            // The caption accumulator rejects the interrupted round itself;
            // a new round must remain visible even before Stage 3 arrives.
            const speaker = player ? 'player' : 'npc';
            const update = captions[speaker].push(data);
            if (!update) continue;
            root.querySelector(`[data-caption="${speaker}"]`).textContent = update.caption.slice(-600) || '…';
            captionStatus.textContent = '实时对话字幕';
            update.actions.forEach((action, index) => avatar?.text(9, `角色动作：${action}`, `${update.id}_action_${index}`));
            if (update.speech) avatar?.text(player ? 9 : 10, update.speech, update.id);
          }
        } else if (parsed?.type === 'conv') {
          const stage = parsed.data.Stage;
          if (stage?.Code === 4) { blockAudio = true; encoder.reset(); captions.npc.interrupt(); avatar?.interrupt(); }
          if (stage?.Code === 3) {
            blockAudio = false; speechStarted = true;
            setStatus('正在回应你…'); revealFinish();
          }
          if (stage?.Code === 2) setStatus('正在思考…');
          if (stage?.Code === 1) setStatus('正在听你说话…');
          if (stage?.Code === 5) setStatus('正在听你说话…');
          if (/error|fail|失败|错误/i.test(stage?.Description || '')) fail(new Error('角色语音服务暂不可用，请检查模型与语音配置'));
        }
      });
      engine.setAudioFrameCallback(module.StreamIndex.STREAM_INDEX_MAIN, session.botId, data => {
        if (alive() && !blockAudio) avatar?.audio(encoder.push(data));
      }, 1024);
      await rtcCall(() => engine.setAudioSourceType(module.StreamIndex.STREAM_INDEX_MAIN, module.AudioSourceType.AUDIO_SOURCE_TYPE_EXTERNAL));
      if (!alive()) return;
      await rtcCall(() => engine.setExternalAudioTrack(module.StreamIndex.STREAM_INDEX_MAIN, stream.getAudioTracks()[0]));
      if (!alive()) return;
      await rtcCall(() => engine.joinRoom(session.token, session.roomId, { userId: session.userId }, {
        isAutoPublish: true, isAutoSubscribeAudio: true, isAutoSubscribeVideo: true, roomProfileType: module.RoomProfileType.chat,
      }));
      if (!alive()) return;
      setStatus('正在准备数字人画面…');
      const live = await api('avatar', { ticket: session.ticket,
        ...(session.usesSceneReference ? { sceneReference: reference.image } : {}) });
      avatar = createAvatarSocket({ ...live, onError: fail });
      // Always attach rejection handling, including cancellation before readiness.
      const ready = avatar.connected;
      if (!alive()) { avatar.stop(); await ready.catch(() => {}); return; }
      await ready;
      if (!alive()) return;
      avatar.resetBaseline();
      if (!frameShown) videoDeadline = setTimeout(() => fail(new Error('数字人未返回画面，请检查 RTC 推流配置')), 30000);
      await firstFrame;
      if (!alive()) return;
      setStatus('正在唤醒角色…');
      // Set waiting before start; an enrollment event can arrive before the API response.
      updateVoicePrint('Waiting');
      captionStatus.textContent = '实时对话字幕';
      root.querySelector('[data-caption="player"]').textContent = '正在听你说话…';
      root.querySelector('[data-caption="npc"]').textContent = '…';
      startPending = true;
      try { await api('start', { ticket: session.ticket }); }
      finally { startPending = false; if (!alive()) void stopAgent(); }
      if (!alive()) return;
      note.textContent = '';
    } catch (error) { fail(error); }
  }
  void connect();
  return { stop };
}
