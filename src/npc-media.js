import { createNpcConversation } from './npc-conversation.js';

export function createNpcMedia() {
  let generation = 0, stream = null, audio = null, source = null, frame = 0, composite = null, conversation = null;
  function stop() {
    generation++;
    cancelAnimationFrame(frame); frame = 0;
    composite?.stop(); composite = null;
    conversation?.stop(); conversation = null;
    stream?.getTracks().forEach(track => track.stop()); stream = null;
    source?.disconnect(); source = null;
    audio?.close().catch(() => {}); audio = null;
  }
  async function enable(root, settings, world) {
    const button = root.querySelector('[data-action="enable-npc-media"]');
    const status = root.querySelector('.npc-media-status');
    if (!button || button.disabled || stream) return;
    const token = ++generation;
    button.disabled = true; button.hidden = true;
    status.textContent = '正在连接麦克风与摄像头…';
    let acquired;
    try {
      if (!navigator.mediaDevices?.getUserMedia) throw new Error('unsupported');
      acquired = await navigator.mediaDevices.getUserMedia({ audio: true, video: { facingMode: 'user', width: { ideal: 640 }, height: { ideal: 480 } } });
      if (token !== generation || !root.isConnected) { acquired.getTracks().forEach(track => track.stop()); return; }
      stream = acquired;
      const video = root.querySelector('.npc-camera-source');
      video.srcObject = stream;
      await video.play();
      if (token !== generation || !root.isConnected) return;
      root.classList.add('media-active'); button.hidden = true;
      status.textContent = '正在连接角色…';
      root.querySelector('.npc-model-note').textContent = '角色连接后开启实时回应';
      conversation = createNpcConversation(root, stream, world, error => {
        if (token !== generation || !root.isConnected) return;
        stop(); video.srcObject = null;
        root.classList.remove('media-active', 'avatar-live');
        button.hidden = false; button.disabled = false; button.textContent = '重新连入对话';
        status.textContent = error.message;
        root.querySelector('.npc-caption-status').textContent = '实时对话尚未连接';
        root.querySelector('.npc-model-note').textContent = '当前角色为静态示意';
      });
      root.querySelector('.npc-self-preview').style.setProperty('--self-scene-blur', '6px');
      stream.getTracks().forEach(track => track.addEventListener('ended', () => {
        if (token !== generation) return;
        stop(); video.srcObject = null; root.classList.remove('media-active');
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
        const measure = () => {
          analyser.getByteTimeDomainData(samples);
          const rms = Math.sqrt(samples.reduce((sum, sample) => sum + ((sample - 128) / 128) ** 2, 0) / samples.length);
          meter.style.setProperty('--voice-level', String(Math.min(1, rms * 5)));
          frame = requestAnimationFrame(measure);
        };
        measure();
      }
      const hint = root.querySelector('.npc-appearance-hint');
      hint.textContent = '正在准备你的装扮…';
      try {
        const { startPlayerComposite } = await import('./player-compositor.js');
        const result = await startPlayerComposite(video, root.querySelector('canvas'), settings, hint, () => token === generation && root.isConnected);
        if (token !== generation || !root.isConnected) { result?.stop(); return; }
        composite = result;
      } catch {
        if (token === generation && root.isConnected) hint.textContent = '形象合成未就绪 · 可返回后重试';
      }
    } catch (error) {
      acquired?.getTracks().forEach(track => track.stop());
      if (token !== generation || !root.isConnected) return;
      stop();
      root.querySelector('.npc-camera-source').srcObject = null;
      root.classList.remove('media-active');
      root.querySelector('.npc-caption-status').textContent = '语音字幕等待设备连接';
      button.hidden = false; button.disabled = false; button.textContent = '重新连入对话';
      status.textContent = error.name === 'NotAllowedError' ? '未获得授权，可在浏览器中允许麦克风与摄像头。' : error.name === 'NotFoundError' ? '未找到麦克风或摄像头。' : '无法开启设备，请检查设备与浏览器权限。';
    }
  }
  window.addEventListener('pagehide', stop);
  return { enable, stop };
}
