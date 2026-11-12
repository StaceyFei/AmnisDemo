import { apiURL } from './backend.js';

const ignoreTarget = target => target instanceof Element &&
  Boolean(target.closest('input, textarea, select, button, a, [contenteditable]'));
const bounded = (operation, milliseconds, message) => {
  let timer;
  return Promise.race([Promise.resolve(operation), new Promise((_, reject) => {
    timer = setTimeout(() => reject(new Error(message)), milliseconds);
  })]).finally(() => clearTimeout(timer));
};

export function createSeedWorld({ onChange = () => {}, onMessage = () => {} } = {}) {
  let current = null;
  let retiring = Promise.resolve();
  const notify = record => { if (current === record) onChange(); };
  const valid = record => current === record && !record.retired;
  const resetInput = record => {
    record.input?.dispose(); record.input = null;
    if (!record.session || record.status !== 'connected' || record.paused || record.retired) return;
    record.input = record.session.bindInput(record.host, {
      shouldIgnoreTarget: target => record.paused || record.retired || ignoreTarget(target),
      onInputError: () => { if (valid(record)) onMessage('世界操作未能发送，请重试'); },
    });
  };
  async function release(record, close = true) {
    if (!record) return;
    record.input?.dispose(); record.input = null;
    record.off.splice(0).forEach(off => off());
    clearTimeout(record.deadline);
    record.observer?.disconnect(); record.observer = null;
    record.videoOff.splice(0).forEach(off => off());
    // Multiple callers share one close/dispose; stale starts may attach later.
    const session = record.session;
    if (!session) return;
    if (record.releasingSession === session) return record.releasing;
    record.releasingSession = session;
    record.releasing = (async () => {
      try {
        if (close) await bounded(session.close(), 4000, '关闭世界超时');
      } catch { /* Local cleanup still runs; the provider session has a 60s limit. */ }
      finally {
        try { await bounded(session.dispose(), 4000, '释放世界超时'); }
        catch { /* Never block navigation on provider disposal. */ }
        if (record.session === session) record.session = null;
        record.host.replaceChildren();
      }
    })();
    return record.releasing;
  }
  function leave() {
    const record = current;
    if (!record) return retiring;
    current = null; record.retired = true; record.probe.abort();
    record.host.remove();
    retiring = Promise.allSettled([retiring, release(record)]).then(() => {});
    onChange();
    return retiring;
  }
  async function availability(record) {
    try {
      const query = new URLSearchParams({ worldId: record.worldId, scene: record.scene });
      const response = await fetch(apiURL(`/api/seed-world?${query}`), {
        credentials: 'same-origin', signal: record.probe.signal,
      });
      const result = await response.json();
      if (!valid(record)) return;
      record.bound = result.bound === true;
      record.available = response.ok && result.available === true;
      record.status = record.available ? 'ready' : 'unavailable';
      record.message = result.error || (record.bound ? '实时世界暂未就绪' : '');
    } catch {
      if (!valid(record)) return;
      record.status = 'unavailable'; record.message = '';
    }
    notify(record);
  }
  function mount(stage, { worldId, scene, paused = false }) {
    if (!stage) { leave(); return; }
    const key = `${worldId}:${scene}`;
    if (current?.key !== key) {
      leave();
      current = { key, worldId, scene, stage, paused, bound: false, available: false, status: 'checking',
        message: '', host: document.createElement('div'), probe: new AbortController(),
        off: [], videoOff: [], session: null, input: null, retired: false, hasFrame: false };
      current.host.className = 'seed-world-view';
      current.host.tabIndex = 0;
      current.host.setAttribute('aria-label', '实时世界画面，使用键鼠探索');
      availability(current);
    }
    const record = current;
    record.stage = stage;
    stage.querySelector('[data-seed-world-slot]')?.append(record.host);
    setPaused(paused);
    notify(record);
  }
  function setPaused(paused) {
    if (!current) return;
    const record = current, changed = record.paused !== paused;
    record.paused = paused;
    if (changed) resetInput(record);
  }
  function observeFrames(record) {
    const seen = new WeakSet();
    const check = () => {
      if (!valid(record)) return;
      for (const video of record.host.querySelectorAll('video')) {
        if (!seen.has(video)) {
          seen.add(video);
          for (const name of ['loadeddata', 'playing', 'resize']) {
            video.addEventListener(name, check);
            record.videoOff.push(() => video.removeEventListener(name, check));
          }
        }
        if (video.readyState >= 2 && video.videoWidth > 0) record.hasFrame = true;
      }
      notify(record);
    };
    record.observer = new MutationObserver(check);
    record.observer.observe(record.host, { childList: true, subtree: true });
    record.checkFrame = check;
    check();
  }
  async function fail(record, message) {
    if (!valid(record)) return;
    record.cleaning = true;
    record.status = 'failed'; record.message = message; record.hasFrame = false; notify(record);
    try { await release(record); } finally { record.cleaning = false; }
    notify(record);
  }
  async function start() {
    const record = current;
    if (!record?.available || record.busy || record.cleaning || ['connecting', 'connected'].includes(record.status)) return;
    record.busy = true; record.status = 'connecting'; record.message = '正在连接实时世界…'; notify(record);
    try {
      await retiring;
      await record.releasing;
      if (!valid(record)) return;
      const module = await import('@volcengine/seed-world');
      const SeeWorld = module.SeeWorld || await module.loadSeeWorld?.();
      if (!SeeWorld?.isSupported()) throw new Error('实时世界需要桌面版 Chrome 或 Edge');
      if (!valid(record)) return;
      // Do not abort creation when navigating away: consume its result and close
      // the resulting SDK session, avoiding a discarded temporary credential.
      const response = await fetch(apiURL('/api/seed-world'), {
        method: 'POST', credentials: 'same-origin', headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ action: 'start', worldId: record.worldId, scene: record.scene }),
        signal: AbortSignal.timeout(40000),
      });
      const connection = await response.json();
      if (!response.ok) throw new Error(connection.error || '实时世界连接失败');
      record.session = SeeWorld.createSession(connection);
      if (!valid(record)) { await release(record); return; }
      const session = record.session;
      session.attachVideo(record.host);
      observeFrames(record);
      record.off = [
        session.on('output_chunk.done', () => { record.checkFrame?.(); }),
        session.on('session.closed', event => {
          if (!valid(record) || record.status !== 'connected' && record.status !== 'connecting') return;
          record.status = 'ended'; record.hasFrame = false;
          record.message = event.finish_reason ? `本次体验已结束（${String(event.finish_reason).slice(0, 80)}）` : '本次体验已结束';
          release(record, false).finally(() => notify(record));
          notify(record);
        }),
        session.on('error', () => { fail(record, '实时世界连接中断，请重新进入'); }),
      ];
      await bounded(session.connect(), 20000, '实时世界连接超时，请重试');
      if (!valid(record) || record.status !== 'connecting') { await release(record); return; }
      session.setViewEnabled(true);
      record.status = 'connected'; record.message = 'WASD 移动 · 鼠标控制视线';
      resetInput(record);
      if (!record.paused) record.input?.focus();
      record.checkFrame?.();
      record.deadline = setTimeout(() => stop('本次体验已结束，可以再次进入'), 60000);
      notify(record);
    } catch (error) {
      if (valid(record)) await fail(record, error.message || '实时世界连接失败');
      else await release(record);
    } finally { record.busy = false; notify(record); }
  }
  async function stop(message = '已退出实时世界') {
    const record = current;
    if (!record || record.busy || record.status !== 'connected') return;
    record.busy = true; record.status = 'ended'; record.message = message; record.hasFrame = false; notify(record);
    await release(record);
    record.busy = false; notify(record);
  }
  function toggleView() {
    if (current?.status !== 'connected') return;
    current.session.setViewEnabled(!current.session.viewEnabled);
    current.input?.focus(); notify(current);
  }
  async function sendText(text) {
    const record = current;
    if (record?.status !== 'connected' || !text.trim()) return false;
    try {
      await record.session.sendContent({ content: [{ type: 'text', text: text.trim().slice(0, 2000) }] });
      if (valid(record)) record.input?.focus();
      return true;
    } catch { onMessage('指令未能发送，请重试'); return false; }
  }
  window.addEventListener('pagehide', () => { leave(); });
  window.addEventListener('blur', () => setPaused(true));
  return {
    mount, leave, start, stop, setPaused, toggleView, sendText,
    get ownsInput() { return ['connecting', 'connected'].includes(current?.status); },
    snapshot: () => current ? { bound: current.bound, available: current.available, status: current.status,
      busy: !!current.busy || !!current.cleaning, message: current.message, hasFrame: current.hasFrame,
      viewEnabled: !!current.session?.viewEnabled } : null,
  };
}
