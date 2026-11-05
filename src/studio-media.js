export function createStudioMedia() {
  let generation = 0, stream = null, composite = null;
  let currentSettings = null;
  function stop() {
    generation++;
    composite?.stop(); composite = null;
    stream?.getTracks().forEach(track => track.stop()); stream = null;
    currentSettings = null;
  }
  async function enable(root, settings) {
    if (!root) return;
    stop();
    const token = generation;
    currentSettings = { ...settings };
    const video = root.querySelector('video');
    const status = root.querySelector('.studio-camera-status');
    const hint = root.querySelector('.studio-output-status');
    const retry = root.querySelector('[data-action="retry-studio-media"]');
    retry.hidden = true;
    status.textContent = '正在开启摄像头…';
    const alive = () => token === generation && root.isConnected;
    let acquired;
    try {
      if (!navigator.mediaDevices?.getUserMedia) throw new Error('unsupported');
      acquired = await navigator.mediaDevices.getUserMedia({ audio: false, video: { facingMode: 'user', width: { ideal: 640 }, height: { ideal: 480 } } });
      if (!alive()) { acquired.getTracks().forEach(track => track.stop()); return; }
      stream = acquired; video.srcObject = stream;
      await video.play();
      if (!alive()) return;
      root.classList.add('studio-media-active');
      status.textContent = '摄像头已开启';
      hint.textContent = '正在准备实时预览…';
      stream.getTracks().forEach(track => track.addEventListener('ended', () => {
        if (!alive()) return;
        stop(); video.srcObject = null; root.classList.remove('studio-media-active');
        status.textContent = '摄像头已断开'; hint.textContent = '装扮示意';
        retry.hidden = false;
      }, { once: true }));
      try {
        const { startPlayerComposite } = await import('./player-compositor.js');
        const result = await startPlayerComposite(video, root.querySelector('canvas'), currentSettings, hint, alive);
        if (!alive()) { result?.stop(); return; }
        composite = result;
      } catch {
        if (alive()) { hint.textContent = '合成未就绪，可重试预览'; retry.hidden = false; }
      }
    } catch (error) {
      acquired?.getTracks().forEach(track => track.stop());
      if (!alive()) return;
      stop(); video.srcObject = null; root.classList.remove('studio-media-active');
      status.textContent = error.name === 'NotAllowedError' ? '请允许浏览器使用摄像头' : error.name === 'NotFoundError' ? '未找到摄像头' : '摄像头暂不可用';
      hint.textContent = '装扮示意'; retry.hidden = false;
    }
  }
  window.addEventListener('pagehide', stop);
  return { enable, stop, update: settings => { if (currentSettings) Object.assign(currentSettings, settings); } };
}
