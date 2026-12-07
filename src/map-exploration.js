const duration = 60000;
export const mapEntryDuration = 4000;

// Preparation is untimed. Only an explicit start opens the exploration window.
export function createMapExploration({ onChange, onExpired, onFailed, startWorld }) {
  let current = null;
  const valid = record => current === record;
  const notify = record => { if (valid(record)) onChange(); };
  function leave() {
    if (!current) return;
    clearTimeout(current.wait);
    clearTimeout(current.arrival);
    clearTimeout(current.revealWait);
    cancelAnimationFrame(current.revealFrame);
    clearInterval(current.clock);
    current.image?.removeEventListener('load', current.checkImage);
    current.image?.removeEventListener('error', current.checkImage);
    current = null;
  }
  function fail(record, message) {
    if (!valid(record) || ['failed', 'expired'].includes(record.phase)) return;
    clearTimeout(record.wait);
    clearTimeout(record.arrival);
    clearInterval(record.clock);
    record.phase = 'failed'; record.message = message;
    onFailed();
    notify(record);
  }
  function expire(record, endReason = 'timeout') {
    if (!valid(record) || record.phase === 'expired') return;
    clearTimeout(record.wait);
    clearTimeout(record.arrival);
    clearInterval(record.clock);
    record.phase = 'expired'; record.remaining = 0;
    record.endReason = endReason;
    record.message = endReason === 'manual'
      ? '本次探索已结束，继续下一段旅程吧。'
      : '本地图的 1 分钟探索已结束，继续下一段旅程吧。';
    onExpired();
    notify(record);
  }
  function finish({ fromDialogue = false } = {}) {
    if (!current || current.phase !== 'active' && !(fromDialogue && current.phase === 'dialogue')) return false;
    expire(current, 'manual');
    return true;
  }
  function tick(record, force = false) {
    if (!valid(record) || record.phase !== 'active') return;
    const previous = record.remaining;
    record.remaining = Math.max(0, Math.ceil((record.expiresAt - Date.now()) / 1000));
    if (!record.remaining) expire(record);
    else if (force || previous !== record.remaining) notify(record);
  }
  function activate(record, expiresAt) {
    record.phase = 'active'; record.resuming = false;
    record.expiresAt = expiresAt || Date.now() + duration;
    clearInterval(record.clock);
    record.clock = setInterval(() => tick(record), 250);
    tick(record, true);
  }
  function arrive(record, expiresAt) {
    if (!valid(record) || record.phase !== 'loading') return;
    clearTimeout(record.wait);
    if (!record.revealComplete) {
      record.ready = true; record.readyExpiresAt = expiresAt;
      return;
    }
    // Returning from dialogue needs a fresh world frame, not another entrance.
    if (record.resuming) { activate(record, expiresAt); return; }
    if (record.immediateEntry) { activate(record, expiresAt); return; }
    record.phase = 'arriving'; record.message = '循着蝶影，走进梦里';
    notify(record);
    record.arrival = setTimeout(() => {
      if (!valid(record) || record.phase !== 'arriving') return;
      activate(record, expiresAt);
    }, mapEntryDuration);
  }
  function watchImage(record, stage) {
    record.image?.removeEventListener('load', record.checkImage);
    record.image?.removeEventListener('error', record.checkImage);
    record.image = stage.querySelector('.game-scene-image');
    record.checkImage = () => {
      if (!valid(record) || record.source !== 'local' || record.phase !== 'loading') return;
      if (stage.querySelector('.custom-scene-status')) {
        fail(record, '场景暂时无法加载，请重试'); return;
      }
      if (stage.querySelector('.game-scene-view.has-drawn-art') ||
        record.image?.complete && record.image.naturalWidth > 0 && record.image.style.display !== 'none') arrive(record);
      else if (record.image?.complete) fail(record, '场景图片未能加载，请重试');
    };
    record.image?.addEventListener('load', record.checkImage);
    record.image?.addEventListener('error', record.checkImage);
    record.checkImage();
  }
  function start() {
    const record = current;
    if (!record || record.phase !== 'preview') return false;
    record.phase = 'loading';
    record.message = '正在铺开这段梦境…';
    record.wait = setTimeout(() => fail(record, '地图准备时间较长，请重试'), 50000);
    notify(record);
    return true;
  }
  function mount(stage, { worldId, scene, immediateEntry = false, revealEntry = false, ended = false }) {
    if (!stage) { leave(); return; }
    const key = `${worldId}:${scene}`;
    if (current?.key !== key) {
      leave();
      current = { key, phase: ended ? 'expired' : 'preview', source: ended ? 'local' : 'checking',
        remaining: ended ? 0 : 60, immediateEntry, revealComplete: !revealEntry, endReason: ended ? 'manual' : null,
        message: ended ? '本次探索已结束，继续下一段旅程吧。' : '正在铺开这段梦境…',
        expiresAt: null, requested: false };
    }
    watchImage(current, stage);
    notify(current);
  }
  function revealEntry(surface) {
    const record = current;
    if (!record || record.revealComplete) return;
    cancelAnimationFrame(record.revealFrame);
    clearTimeout(record.revealWait);
    // Start the presentation window after the new surface has actually painted.
    record.revealFrame = requestAnimationFrame(() => {
      record.revealFrame = requestAnimationFrame(async () => {
        if (!valid(record) || !surface.isConnected) return;
        const paintedAt = performance.now();
        const copy = surface.querySelector('.story-world-first-copy');
        await Promise.all((copy?.getAnimations({ subtree: true }) || [])
          .map(animation => animation.finished.catch(() => {})));
        if (!valid(record) || !surface.isConnected) return;
        record.revealWait = setTimeout(() => {
          if (!valid(record) || !surface.isConnected || record.phase !== 'loading') return;
          record.revealComplete = true;
          if (record.ready) arrive(record, record.readyExpiresAt);
        }, Math.max(0, 2000 - (performance.now() - paintedAt)));
      });
    });
  }
  function updateSeed(state) {
    const record = current;
    if (!record || !state || ['preview', 'dialogue', 'failed', 'expired'].includes(record.phase)) return;
    if (state.status === 'checking') return;
    if (!state.bound) {
      record.source = 'local';
      record.checkImage?.();
      return;
    }
    record.source = state.source === 'video' ? 'video' : 'model';
    if (state.status === 'ready' && !record.requested) {
      record.requested = true;
      record.message = record.source === 'video' ? '正在准备探索画面…' : '正在渲染世界…'; notify(record);
      void startWorld(); return;
    }
    if (state.status === 'unavailable' || state.status === 'failed') {
      fail(record, state.message || '实时地图暂未就绪，请稍后重试'); return;
    }
    if (state.status === 'ended') {
      if (record.phase === 'active' || record.phase === 'arriving') expire(record);
      else fail(record, '世界画面未能准备完成，请重新进入');
      return;
    }
    if (state.status === 'connected' && state.hasFrame) arrive(record, state.expiresAt);
  }
  function pauseForDialogue() {
    const record = current;
    if (!record || record.phase !== 'active') return false;
    clearInterval(record.clock);
    record.phase = 'dialogue'; record.expiresAt = null;
    notify(record);
    return true;
  }
  function resumeAfterDialogue(state) {
    const record = current;
    if (!record || record.phase !== 'dialogue') return false;
    record.remaining = 60; record.resuming = true; record.requested = false;
    if (record.source === 'local') activate(record);
    else {
      record.phase = 'loading'; record.message = '正在继续探索…';
      record.wait = setTimeout(() => fail(record, '世界恢复时间较长，请重试'), 50000);
      notify(record);
      updateSeed(state);
    }
    return true;
  }
  document.addEventListener('visibilitychange', () => { if (current) tick(current); });
  window.addEventListener('focus', () => { if (current) tick(current); });
  window.addEventListener('pagehide', leave);
  return {
    mount, leave, start, finish, updateSeed, revealEntry, pauseForDialogue, resumeAfterDialogue,
    get active() { return current?.phase === 'active'; },
    get started() { return !!current && current.phase !== 'preview'; },
    get blocking() { return !current || !['preview', 'active', 'dialogue'].includes(current.phase); },
    snapshot: () => current ? { key: current.key, phase: current.phase, source: current.source,
      remaining: current.remaining, expiresAt: current.expiresAt, message: current.message,
      resuming: !!current.resuming, endReason: current.endReason ?? null } : null,
  };
}
