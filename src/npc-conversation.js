import { createAvatarSocket, createPcmEncoder, parseRtcMessage, rtcMessage } from './avatar-protocol.js';
import { createDialogueCaptions } from './dialogue-text.js';
import { createNpcVideoCompositor, createNpcVideoPlayback } from './npc-video-compositor.js';
import { apiURL } from './backend.js';
import { createNpcSceneReference } from './npc-reference.js';
import { createDramaDialogueFlow } from './drama-dialogue-flow.js';
import { createNpcFixedNarration } from './npc-fixed-narration.js';
import { createNpcResponsePlayback } from './npc-response-playback.js';
import { setNpcCaption, setNpcStatus } from './npc-dialogue-view.js';
import { dramaTheme } from './config/interactive-drama.js';
import { loadNpcRtc, createNpcStartupTimings } from './npc-startup.js';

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
export function createNpcConversation(root, microphone, world, onFailure, timings = createNpcStartupTimings(world)) {
  let stream;
  const microphoneReady = Promise.resolve(microphone).then(value => { stream = value; });
  // The media owner reports permission errors and releases late microphone tracks.
  microphoneReady.catch(() => {});
  let stopped = false, session, engine, SDK, avatar, expiry, videoDeadline, blockAudio = false;
  let rtcPending = Promise.resolve();
  let avatarPending = Promise.resolve();
  let shutdown, stopAgentPromise, startCompletion = Promise.resolve(), voiceReady = false;
  let compositor, remoteVideo, resolveFrame, rejectFrame, frameShown = false, speechStarted = false, fixedSpeaking = false;
  let fixedCaption = '';
  let pendingNpcCaption, audibleCaptionRound, npcPlaybackRound;
  const firstFrame = new Promise((resolve, reject) => { resolveFrame = resolve; rejectFrame = reject; });
  // Exit may happen before connect reaches the frame wait.
  firstFrame.catch(() => {});
  const rtcCall = operation => { rtcPending = Promise.resolve(operation()); return rtcPending; };
  const encoder = createPcmEncoder();
  const captions = { player: createDialogueCaptions({ player: true }), npc: createDialogueCaptions() };
  const captionStatus = root.querySelector('.npc-caption-status');
  const note = root.querySelector('.npc-model-note');
  const finishButton = root.querySelector('.npc-finish-dialogue');
  const voicePrintStatus = root.querySelector('.npc-voiceprint-status');
  const alive = () => !stopped && root.isConnected;
  const emitRoute = (name, detail = {}) => {
    if (alive()) root.dispatchEvent(new CustomEvent(`amnis:drama-${name}`, {
      bubbles: true, detail: { themeId: world.themeId, ...detail },
    }));
  };
  const responsePlayback = createNpcResponsePlayback({
    onStart: round => { if (alive()) routeFlow?.responseStarted(round); },
    onEnd: round => { if (alive()) routeFlow?.responseEnded(round); },
  });
  const fixedVoice = world.departureBranches ? createNpcFixedNarration({
    tracks: dramaTheme(world.themeId).narration,
    onStart: kind => {
      speechStarted = true; revealFinish();
      setStatus(kind === 'introduction' ? '正在介绍路线…' : '正在向你问候…');
      routeFlow.narrationStarted(kind);
    },
    onEnd: kind => { setStatus('正在听你说话…'); routeFlow.narrationEnded(kind); },
    onPcm: data => { if (alive() && !routeFlow.selecting) avatar?.audio(encoder.push(data)); },
    onInputEnd: () => { if (alive() && !routeFlow.selecting) avatar?.audio(encoder.flush()); },
    onPrepare: (text, id) => { if (alive()) avatar?.text(10, text, id); },
    onText: (text, id) => {
      if (!alive()) return;
      fixedCaption = id && fixedCaption ? fixedCaption + text : text;
      pendingNpcCaption = null; audibleCaptionRound = null; npcPlaybackRound = null;
      setNpcCaption(root, 'npc', fixedCaption);
    },
    onState: speaking => {
      fixedSpeaking = speaking; encoder.reset();
      if (!speaking) avatar?.interrupt();
      if (engine && session) {
        engine.setPlaybackVolume(session.botId, 0, 0);
        engine.setPlaybackVolume(session.avatarUserId, 0, !routeFlow?.selecting ? 100 : 0);
      }
    },
    onError: error => routeFlow.narrationError(error),
  }) : null;
  const routeFlow = world.departureBranches ? createDramaDialogueFlow({
    branches: world.departureBranches,
    playNarration: kind => { responsePlayback.cancel(); return fixedVoice.play(kind); },
    cancelNarration: () => { responsePlayback.cancel(); fixedVoice.cancel(); },
    sendToolResult: (id, result) => engine.sendUserBinaryMessage(session.botId, rtcMessage('func', {
      ToolCallID: id, Content: JSON.stringify(result),
    })),
    onOffer: () => emitRoute('routes-offered'),
    onSelection: branchId => {
      responsePlayback.cancel();
      avatar?.interrupt(); encoder.reset(); blockAudio = true;
      engine?.setPlaybackVolume(session.botId, 0, 0);
      engine?.setPlaybackVolume(session.avatarUserId, 0, 0);
      stream.getAudioTracks().forEach(track => { track.enabled = false; });
      emitRoute('route-selected', { branchId });
    },
    onError: error => {
      if (!alive()) return;
      blockAudio = false;
      if (engine && session) {
        engine.setPlaybackVolume(session.botId, 0, 0);
        engine.setPlaybackVolume(session.avatarUserId, 0, 100);
      }
      stream.getAudioTracks().forEach(track => { track.enabled = root.dataset.micMuted !== 'true'; });
      emitRoute('route-error', { error: error.message });
    },
  }) : null;
  const setStatus = text => { if (alive()) setNpcStatus(root, text); };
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
    if (session) return stopAgentPromise ||= api('stop', { ticket: session.ticket }).catch(() => {});
  }
  function stop() {
    if (stopped) return shutdown;
    stopped = true;
    timings.finish('cancelled');
    routeFlow?.stop();
    responsePlayback.cancel();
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
    const stoppingAgent = startCompletion.catch(() => {}).then(stopAgent);
    let leavingRoom;
    if (engine) {
      const current = engine; engine = null;
      current.setAudioFrameCallback(0, session?.botId, undefined);
      if (routeFlow) current.setAudioFrameCallback(0, session?.avatarUserId, undefined);
      leavingRoom = rtcPending.catch(() => {}).then(() => current.leaveRoom()).catch(() => {}).finally(() => SDK.destroyEngine(current));
    }
    shutdown = Promise.allSettled([stoppingAgent, leavingRoom, avatarPending]);
    return shutdown;
  }
  function fail(error) {
    if (!alive()) return; timings.finish('failed'); stop(); onFailure(error);
  }
  async function joinRtc(sdkReady, directVideo) {
      const module = await sdkReady;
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
          engine.setPlaybackVolume(userId, 0, !routeFlow && session.audioSource === 'voice' ? 100 : 0);
        }
        if (userId === session.avatarUserId) engine.setPlaybackVolume(userId, 0, !routeFlow?.selecting && (routeFlow || session.audioSource !== 'voice') ? 100 : 0);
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
            timings.mark('first-frame');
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
        if (parsed?.type === 'tool' && routeFlow) {
          void routeFlow.tools(parsed.data, session.userId);
        } else if (parsed?.type === 'stat' && parsed.data?.event === 'VoicePrintStatus') {
          updateVoicePrint(parsed.data.status, parsed.data.error_code, parsed.data.error);
        } else if (parsed?.type === 'subv') {
          for (const data of parsed.data.data || []) {
            if (![session.userId, session.botId].includes(data.userId) || !data.text) continue;
            const player = data.userId === session.userId;
            // Subtitle and playback-state callbacks can arrive in either order.
            // The caption accumulator rejects the interrupted round itself;
            // a new round must remain visible even before Stage 3 arrives.
            const speaker = player ? 'player' : 'npc';
            if (!player && (fixedSpeaking || routeFlow?.narrating)) continue;
            if (player) routeFlow?.subtitle(speaker, data);
            if (routeFlow?.selecting) continue;
            if (!alive()) return;
            const update = captions[speaker].push(data);
            if (!update) continue;
            if (!player && routeFlow) {
              const round = String(data.roundId ?? 'legacy');
              responsePlayback.start(round);
              routeFlow.subtitle('npc', { ...data, text: update.caption });
              if (audibleCaptionRound === round) {
                fixedCaption = update.caption || '';
                setNpcCaption(root, speaker, update.caption || '…');
              } else pendingNpcCaption = { round, text: update.caption || '…' };
            } else setNpcCaption(root, speaker, update.caption || '…');
            captionStatus.textContent = '实时对话字幕';
            update.actions.forEach((action, index) => avatar?.text(9, `角色动作：${action}`, `${update.id}_action_${index}`));
            if (update.speech) avatar?.text(player ? 9 : 10, update.speech, update.id);
          }
        } else if (parsed?.type === 'conv') {
          routeFlow?.stage(parsed.data);
          if (!alive() || fixedSpeaking) return;
          const stage = parsed.data.Stage;
          if (stage?.Code === 4) {
            responsePlayback.cancel();
            blockAudio = true; encoder.reset(); captions.npc.interrupt(); avatar?.interrupt();
            pendingNpcCaption = null; audibleCaptionRound = null; npcPlaybackRound = null;
          }
          if (stage?.Code === 3 && !routeFlow?.selecting) {
            blockAudio = false; speechStarted = true;
            npcPlaybackRound = String(parsed.data.RoundID ?? parsed.data.RoundId ?? 'legacy');
            if (routeFlow) responsePlayback.start(npcPlaybackRound, true);
            setStatus('正在回应你…'); revealFinish();
          }
          if (stage?.Code === 2) setStatus('正在思考…');
          if ([1, 5].includes(stage?.Code) && !root.dataset.departingRoute) {
            responsePlayback.finishInput(parsed.data.RoundID ?? parsed.data.RoundId);
            setStatus('正在听你说话…');
          }
          if (/error|fail|失败|错误/i.test(stage?.Description || '')) fail(new Error('角色语音服务暂不可用，请检查模型与语音配置'));
        }
      });
      engine.setAudioFrameCallback(module.StreamIndex.STREAM_INDEX_MAIN, session.botId, data => {
        if (alive() && !blockAudio && !fixedSpeaking && !routeFlow?.narrating) {
          if (routeFlow) responsePlayback.input(data);
          avatar?.audio(encoder.push(data));
        }
      }, 1024);
      if (routeFlow) engine.setAudioFrameCallback(module.StreamIndex.STREAM_INDEX_MAIN, session.avatarUserId, data => {
        if (!alive()) return;
        if (fixedVoice.observeAudio(data) || blockAudio || routeFlow.selecting) return;
        responsePlayback.observeAudio(data);
        if (!pendingNpcCaption && !npcPlaybackRound) return;
        if (pendingNpcCaption && npcPlaybackRound && pendingNpcCaption.round !== npcPlaybackRound) return;
        let sum = 0, count = 0;
        for (const channel of data.channels || []) for (let i = 0; i < channel.length; i += 8) {
          sum += channel[i] ** 2; count++;
        }
        if (!count || Math.sqrt(sum / count) <= .008) return;
        // Text can arrive before the avatar has generated its matching sound.
        // Preserve the prior turn until the returned audio starts this turn.
        audibleCaptionRound = pendingNpcCaption?.round ?? npcPlaybackRound;
        if (pendingNpcCaption) {
          fixedCaption = pendingNpcCaption.text;
          setNpcCaption(root, 'npc', pendingNpcCaption.text);
          pendingNpcCaption = null;
        }
      }, 1024);
      await rtcCall(() => engine.setAudioSourceType(module.StreamIndex.STREAM_INDEX_MAIN, module.AudioSourceType.AUDIO_SOURCE_TYPE_EXTERNAL));
      if (!alive()) return;
      await microphoneReady;
      if (!alive()) return;
      await rtcCall(() => engine.setExternalAudioTrack(module.StreamIndex.STREAM_INDEX_MAIN, stream.getAudioTracks()[0]));
      if (!alive()) return;
      await rtcCall(() => engine.joinRoom(session.token, session.roomId, { userId: session.userId }, {
        isAutoPublish: true, isAutoSubscribeAudio: true, isAutoSubscribeVideo: true, roomProfileType: module.RoomProfileType.chat,
      }));
  }
  async function connectAvatar(reference) {
      const live = await timings.track('avatar-create', () => api('avatar', { ticket: session.ticket,
        ...(session.usesSceneReference ? { sceneReference: reference.image } : {}) }));
      avatar = createAvatarSocket({ ...live, onError: fail });
      // Late creation results must still connect far enough to hang up.
      const ready = avatar.connected;
      if (!alive()) { avatar.stop(); await ready.catch(() => {}); return; }
      await timings.track('avatar-connect', () => ready);
      if (!alive()) return;
      avatar.resetBaseline();
  }
  async function connect() {
    try {
      // These operations need no session and can overlap reference preparation.
      const sdkReady = timings.track('rtc-sdk', loadNpcRtc);
      const narrationReady = timings.track('narration', () => fixedVoice?.prepare());
      sdkReady.catch(() => {}); narrationReady.catch(() => {});
      setStatus('正在准备角色与当前地图…');
      const reference = await timings.track('reference', () => createNpcSceneReference(root, world.backgroundSource, alive, {
        includesScene: world.portraitIncludesScene === true, identity: world,
      }));
      if (!alive()) return;
      session = await timings.track('session', () => api('prepare', { world, sceneReferenceDigest: reference.digest }));
      if (!alive()) { await stopAgent(); return; }
      root.classList.toggle('avatar-scene', session.avatarRenderMode === 'scene');
      const directVideo = session.avatarRenderMode === 'scene' && session.chromaKey !== '#00ff00';
      root.classList.toggle('avatar-direct', directVideo);
      expiry = setTimeout(() => fail(new Error('本次对话已结束，可以重新连入')), Math.max(0, session.expiresAt - Date.now()));
      setStatus('正在准备数字人画面…');
      // Subscribe while Vidu creates its live stream; neither needs to wait
      // for the other. Both remain observed and cleanable on early exit.
      const roomReady = timings.track('rtc-room', () => joinRtc(sdkReady, directVideo));
      avatarPending = connectAvatar(reference);
      await Promise.all([roomReady, avatarPending, narrationReady]);
      if (!alive()) return;
      if (!frameShown) videoDeadline = setTimeout(() => fail(new Error('数字人未返回画面，请检查 RTC 推流配置')), 30000);
      await firstFrame;
      if (!alive()) return;
      setStatus('正在唤醒角色…');
      // Set waiting before start; an enrollment event can arrive before the API response.
      updateVoicePrint('Waiting');
      captionStatus.textContent = '实时对话字幕';
      if (!root.classList.contains('npc-route-dialogue')) {
        root.querySelector('[data-caption="player"]').textContent = '正在听你说话…';
        root.querySelector('[data-caption="npc"]').textContent = '…';
      }
      voiceReady = true;
      startCompletion = timings.track('voice-start', () => api('start', { ticket: session.ticket }));
      try { await startCompletion; }
      finally { if (!alive()) void stopAgent(); }
      if (!alive()) return;
      routeFlow?.start();
      timings.finish('ready');
      note.textContent = '';
    } catch (error) { fail(error); }
  }
  void connect();
  return { stop, selectRoute: id => alive() && voiceReady && routeFlow ? routeFlow.selectRoute(id) : Promise.resolve(false) };
}
