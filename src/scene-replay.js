// A local replay can replace the world picture without opening an SDK session.
export function createSceneReplay({ onChange = () => {} } = {}) {
  let current = null;
  const valid = record => current === record;
  const notify = record => { if (valid(record)) onChange(); };

  function fail(record, message) {
    if (!valid(record) || !['connecting', 'connected'].includes(record.status)) return;
    clearTimeout(record.wait);
    record.video.pause();
    record.status = 'failed'; record.hasFrame = false; record.message = message;
    notify(record);
  }
  function setPaused(paused) {
    const record = current;
    if (!record) return;
    record.paused = paused;
    // Finish the play request made inside the user's click before pausing.
    if (record.unlockingAudio) return;
    if (paused || record.status !== 'connected') { record.video.pause(); return; }
    if (!record.video.paused) return;
    record.video.play()?.catch(error => {
      // Pause or remount may interrupt an in-flight play request.
      if (error.name !== 'AbortError' && valid(record) && !record.paused)
        fail(record, '探索画面未能播放，请重新进入');
    });
  }
  function leave() {
    const record = current;
    if (!record) return;
    current = null;
    clearTimeout(record.wait);
    record.off.forEach(off => off());
    record.video.pause();
    record.video.removeAttribute('src');
    record.video.load();
    record.host.remove();
    onChange();
  }
  function mount(stage, { worldId, scene, replaySource, paused = false }) {
    if (!stage) { leave(); return; }
    const key = `${worldId}:${scene}:${replaySource}`;
    if (current?.key !== key) {
      leave();
      const host = document.createElement('div'), video = document.createElement('video');
      host.className = 'seed-world-view scene-replay-view';
      host.setAttribute('aria-label', '地图探索画面');
      video.muted = false;
      video.playsInline = true;
      video.preload = 'auto';
      video.disablePictureInPicture = true;
      video.setAttribute('aria-hidden', 'true');
      host.append(video);
      const record = current = { key, host, video, replaySource, paused,
        status: 'ready', hasFrame: false, message: '', off: [] };
      const listen = (event, handler) => {
        video.addEventListener(event, handler);
        record.off.push(() => video.removeEventListener(event, handler));
      };
      listen('loadeddata', () => {
        if (!valid(record) || record.status !== 'connecting' || video.readyState < 2 || !video.videoWidth) return;
        clearTimeout(record.wait);
        record.status = 'connected'; record.hasFrame = true; record.message = '';
        notify(record);
        setPaused(record.paused);
      });
      listen('error', () => fail(record, '探索画面加载失败，请重新进入'));
      listen('ended', () => stop('本地图的探索时间已结束'));
    }
    stage.querySelector('[data-seed-world-slot]')?.append(current.host);
    setPaused(paused);
    notify(current);
  }
  function start() {
    const record = current;
    if (!record || record.status !== 'ready') return;
    record.unlockingAudio = true;
    record.video.volume = 0;
    record.status = 'connecting'; record.message = '正在准备探索画面…';
    record.wait = setTimeout(() => fail(record, '探索画面加载较慢，请重新进入'), 20000);
    notify(record);
    record.video.src = record.replaySource;
    record.video.load();
    // start() runs synchronously from "开始探索" (including retries). Unlock
    // audible playback now; keep the entrance silent and rewind its first frame.
    record.video.play()?.then(() => {
      if (!valid(record)) return;
      record.unlockingAudio = false;
      if (record.paused) {
        record.video.pause();
        record.video.currentTime = 0;
      }
      record.video.volume = 1;
      setPaused(record.paused);
    }).catch(error => {
      if (!valid(record)) return;
      record.unlockingAudio = false;
      if (error.name !== 'AbortError') fail(record, '探索画面未能播放，请点击重新进入');
    });
  }
  function stop(message = '本次探索已结束') {
    const record = current;
    if (!record || !['connecting', 'connected'].includes(record.status)) return;
    clearTimeout(record.wait);
    record.video.pause();
    record.status = 'ended'; record.hasFrame = false; record.message = message;
    notify(record);
  }
  window.addEventListener('pagehide', leave);
  window.addEventListener('blur', () => setPaused(true));
  return {
    mount, leave, start, stop, setPaused,
    suspendForDialogue: () => setPaused(true),
    toggleView: () => {},
    sendText: async () => false,
    performMotion: async () => false,
    get ownsInput() { return false; },
    snapshot: () => current ? {
      source: 'video', bound: true, available: true, status: current.status,
      busy: current.status === 'connecting', message: current.message,
      hasFrame: current.hasFrame, expiresAt: null, viewEnabled: false,
      motionPending: false, motions: {},
    } : null,
  };
}
