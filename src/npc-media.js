import { createNpcConversation } from './npc-conversation.js';
import { createStudioMedia } from './studio-media.js';

export function createNpcMedia() {
  let generation = 0, stream = null, audio = null, source = null, frame = 0, conversation = null;
  let activeRoot = null, backgroundSource;
  const playerMedia = createStudioMedia({
    enableAction: 'enable-npc-player-media', retryAction: 'retry-npc-player-media',
    enableText: '开启实时形象', liveText: '实时形象 · 跟随你的动作',
    frameRate: 15, segmentationRate: 8, maxKbps: 800,
  });
  function stop() {
    generation++;
    playerMedia.stop();
    activeRoot?.querySelectorAll('[data-action="enable-npc-player-media"]').forEach(button => { button.disabled = true; });
    activeRoot?.classList.remove('player-view-expanded');
    activeRoot = null;
    backgroundSource = undefined;
    cancelAnimationFrame(frame); frame = 0;
    conversation?.stop(); conversation = null;
    stream?.getTracks().forEach(track => track.stop()); stream = null;
    source?.disconnect(); source = null;
    audio?.close().catch(() => {}); audio = null;
  }
  async function enable(root, world) {
    const button = root.querySelector('[data-action="enable-npc-media"]');
    const status = root.querySelector('.npc-media-status');
    if (!button || button.disabled || stream) return;
    const token = ++generation;
    activeRoot = root;
    backgroundSource = world.backgroundSource;
    button.disabled = true; button.hidden = true;
    status.textContent = '正在连接麦克风…';
    let acquired;
    try {
      if (!navigator.mediaDevices?.getUserMedia) throw new Error('unsupported');
      // Preserve speaker features for server-side voiceprint enrollment; retain echo cancellation.
      acquired = await navigator.mediaDevices.getUserMedia({
        audio: { noiseSuppression: false, echoCancellation: true },
        video: false,
      });
      if (token !== generation || !root.isConnected) { acquired.getTracks().forEach(track => track.stop()); return; }
      stream = acquired;
      root.classList.add('media-active'); button.hidden = true;
      root.querySelectorAll('[data-action="enable-npc-player-media"]').forEach(button => { button.disabled = false; });
      status.textContent = '正在连接角色…';
      root.querySelector('.npc-model-note').textContent = '角色连接后开启实时回应';
      conversation = createNpcConversation(root, stream, world, error => {
        if (token !== generation || !root.isConnected) return;
        stop();
        root.classList.remove('media-active', 'avatar-live');
        button.hidden = false; button.disabled = false; button.textContent = '重新连入对话';
        status.textContent = error.message;
        root.querySelector('.npc-caption-status').textContent = '实时对话尚未连接';
        root.querySelector('.npc-model-note').textContent = '重新连入后显示角色实时画面';
      });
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
      stop();
      root.classList.remove('media-active');
      root.querySelector('.npc-caption-status').textContent = '语音字幕等待设备连接';
      button.hidden = false; button.disabled = false; button.textContent = '重新连入对话';
      status.textContent = error.name === 'NotAllowedError' ? '未获得授权，可在浏览器中允许麦克风。' : error.name === 'NotFoundError' ? '未找到麦克风。' : '无法开启麦克风，请检查设备与浏览器权限。';
    }
  }
  window.addEventListener('pagehide', stop);
  return { enable, stop,
    enablePlayer: settings => {
      if (stream && activeRoot?.isConnected) {
        activeRoot.classList.add('player-view-expanded');
        return playerMedia.enable(activeRoot.querySelector('.npc-player-preview'), { ...settings, backgroundSource });
      }
    },
    stopPlayer: () => {
      playerMedia.stop();
      activeRoot?.classList.remove('player-view-expanded');
    },
  };
}
