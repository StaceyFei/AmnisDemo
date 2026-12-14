import { createNpcConversation } from './npc-conversation.js';
import { createStudioMedia } from './studio-media.js';
import { setNpcStatus } from './npc-dialogue-view.js';
import { preloadNpcConversation, createNpcStartupTimings } from './npc-startup.js';

export function createNpcMedia() {
  let generation = 0, stream = null, audio = null, source = null, frame = 0, conversation = null;
  let activeRoot = null, backgroundSource;
  let startupTimings;
  const playerMedia = createStudioMedia({
    enableAction: 'enable-npc-player-media', retryAction: 'retry-npc-player-media',
    enableText: '开启角色化身', liveText: '角色化身已开启', fillVideo: true,
    frameRate: 15, segmentationRate: 8, maxKbps: 800,
  });
  function stop() {
    generation++;
    startupTimings?.finish('cancelled'); startupTimings = null;
    playerMedia.stop();
    activeRoot?.querySelectorAll('[data-action="enable-npc-player-media"]').forEach(button => { button.disabled = true; });
    activeRoot?.classList.remove('player-view-expanded');
    const mic = activeRoot?.querySelector('[data-action="toggle-npc-microphone"]');
    if (mic) mic.disabled = true;
    activeRoot = null;
    backgroundSource = undefined;
    cancelAnimationFrame(frame); frame = 0;
    const shutdown = conversation?.stop(); conversation = null;
    stream?.getTracks().forEach(track => track.stop()); stream = null;
    source?.disconnect(); source = null;
    audio?.close().catch(() => {}); audio = null;
    return shutdown || Promise.resolve();
  }
  function enablePlayer(settings) {
    if (settings && activeRoot?.isConnected) {
      activeRoot.classList.add('player-view-expanded');
      return playerMedia.enable(activeRoot.querySelector('.npc-player-preview'), {
        ...settings, backgroundSource: settings.backgroundSource || backgroundSource,
      });
    }
  }
  function preload(world, settings) {
    return Promise.allSettled([
      preloadNpcConversation(world),
      ...(settings ? [playerMedia.preload({ ...settings, backgroundSource: settings.backgroundSource || world.backgroundSource })] : []),
    ]);
  }
  async function enable(root, world, playerSettings) {
    const button = root.querySelector('[data-action="enable-npc-media"]');
    const status = root.querySelector('.npc-media-status');
    if (!button || button.disabled || stream) return;
    const token = ++generation;
    const timings = startupTimings = createNpcStartupTimings(world);
    void preloadNpcConversation(world);
    activeRoot = root;
    backgroundSource = world.backgroundSource;
    button.disabled = true; button.hidden = true;
    status.textContent = '正在连接麦克风…';
    let acquired;
    try {
      if (!navigator.mediaDevices?.getUserMedia) throw new Error('unsupported');
      // Start both pipelines on entering chat. Camera permission/rendering is
      // independent of the NPC; reference and avatar creation can overlap mic permission.
      void enablePlayer(playerSettings);
      // Preserve speaker features for server-side voiceprint enrollment; retain echo cancellation.
      const microphone = timings.track('microphone', () => navigator.mediaDevices.getUserMedia({
        audio: { noiseSuppression: false, echoCancellation: true },
        video: false,
      }));
      conversation = createNpcConversation(root, microphone, world, error => {
        if (token !== generation || !root.isConnected) return;
        stop();
        root.classList.remove('media-active', 'avatar-live');
        button.hidden = false; button.disabled = false; button.textContent = '重新连入对话';
        status.textContent = error.message;
        root.querySelector('.npc-caption-status').textContent = '实时对话尚未连接';
        root.querySelector('.npc-model-note').textContent = '重新连入后显示角色实时画面';
      }, timings);
      acquired = await microphone;
      if (token !== generation || !root.isConnected) { acquired.getTracks().forEach(track => track.stop()); return; }
      stream = acquired;
      root.dataset.micMuted = 'false';
      const mic = root.querySelector('[data-action="toggle-npc-microphone"]');
      if (mic) {
        mic.disabled = false; mic.setAttribute('aria-pressed', 'true');
        mic.setAttribute('aria-label', '关闭麦克风'); mic.title = '关闭麦克风';
      }
      root.classList.add('media-active'); button.hidden = true;
      root.querySelectorAll('[data-action="enable-npc-player-media"]').forEach(button => {
        if (!button.hasAttribute('aria-busy')) button.disabled = false;
      });
      root.querySelector('.npc-model-note').textContent = '角色连接后开启实时回应';
      stream.getTracks().forEach(track => track.addEventListener('ended', () => {
        if (token !== generation) return;
        stop(); root.classList.remove('media-active');
        button.hidden = false; button.disabled = false; button.textContent = '重新连入对话';
        status.textContent = '设备已断开';
        root.querySelector('.npc-caption-status').textContent = '语音字幕已暂停';
      }, { once: true }));
      const AudioContext = window.AudioContext || window.webkitAudioContext;
      if (AudioContext) {
        audio = new AudioContext();
        audio.resume().catch(() => {});
        source = audio.createMediaStreamSource(stream);
        const analyser = audio.createAnalyser(); analyser.fftSize = 256;
        source.connect(analyser);
        const samples = new Uint8Array(analyser.fftSize);
        const meter = root.querySelector('.npc-audio-meter');
        let lastMeasure = -Infinity;
        const measure = (now = 0) => {
          if (now - lastMeasure >= 50) {
            lastMeasure = now;
            analyser.getByteTimeDomainData(samples);
            const rms = Math.sqrt(samples.reduce((sum, sample) => sum + ((sample - 128) / 128) ** 2, 0) / samples.length);
            meter.style.setProperty('--voice-level', String(Math.min(1, rms * 5)));
          }
          frame = requestAnimationFrame(measure);
        };
        measure();
      }
    } catch (error) {
      acquired?.getTracks().forEach(track => track.stop());
      if (token !== generation || !root.isConnected) return;
      timings.finish('failed');
      stop();
      root.classList.remove('media-active');
      root.querySelector('.npc-caption-status').textContent = '语音字幕等待设备连接';
      button.hidden = false; button.disabled = false; button.textContent = '重新连入对话';
      status.textContent = error.name === 'NotAllowedError' ? '未获得授权，可在浏览器中允许麦克风。' : error.name === 'NotFoundError' ? '未找到麦克风。' : '无法开启麦克风，请检查设备与浏览器权限。';
    }
  }
  window.addEventListener('pagehide', stop);
  return { enable, stop, preload,
    toggleMicrophone: () => {
      if (!stream || !activeRoot?.isConnected || activeRoot.dataset.departingRoute) return;
      const muted = activeRoot.dataset.micMuted !== 'true';
      activeRoot.dataset.micMuted = String(muted);
      stream.getAudioTracks().forEach(track => { track.enabled = !muted; });
      const button = activeRoot.querySelector('[data-action="toggle-npc-microphone"]');
      button.setAttribute('aria-pressed', String(!muted));
      button.setAttribute('aria-label', muted ? '开启麦克风' : '关闭麦克风');
      button.title = muted ? '开启麦克风' : '关闭麦克风';
      setNpcStatus(activeRoot, activeRoot.dataset.callStatus || '面对面交谈');
    },
    selectRoute: id => conversation?.selectRoute(id) || Promise.resolve(false),
    enablePlayer,
    stopPlayer: () => {
      playerMedia.stop();
      activeRoot?.classList.remove('player-view-expanded');
    },
  };
}
