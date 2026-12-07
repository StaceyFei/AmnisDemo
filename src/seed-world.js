import { apiURL } from './backend.js';
import { createSceneReplay } from './scene-replay.js';

export function createSeedWorld(options = {}) {
  const live = createLiveSeedWorld(options), replay = createSceneReplay(options);
  let active = live;
  return {
    mount(stage, settings) {
      if (!stage) { active.leave(); return; }
      const next = settings.replaySource ? replay : live;
      if (next !== active) { active.leave(); active = next; }
      active.mount(stage, settings);
    },
    leave: () => active.leave(),
    start: () => active.start(),
    stop: message => active.stop(message),
    setPaused: paused => active.setPaused(paused),
    suspendForDialogue: () => active.suspendForDialogue(),
    sendText: (text, context) => active.sendText(text, context),
    performMotion: (kind, desired) => active.performMotion(kind, desired),
    get ownsInput() { return active.ownsInput; },
    snapshot: () => active.snapshot(),
  };
}

const ignoreTarget = target => target instanceof Element &&
  Boolean(target.closest('input, textarea, select, button, a, [contenteditable]'));
const bounded = (operation, milliseconds, message) => {
  let timer;
  return Promise.race([Promise.resolve(operation), new Promise((_, reject) => {
    timer = setTimeout(() => reject(new Error(message)), milliseconds);
  })]).finally(() => clearTimeout(timer));
};

function createLiveSeedWorld({ onChange = () => {}, onMessage = () => {}, onBeforeEnd = () => {} } = {}) {
  let current = null;
  let retiring = Promise.resolve();
  const notify = record => { if (current === record) onChange(); };
  const valid = record => current === record && !record.retired;
  const resetInput = record => {
    record.input?.dispose(); record.input = null;
    if (!record.session || record.status !== 'connected' || !record.hasFrame || record.paused || record.retired) return;
    // The entry reveal finishes before the one-minute exploration window starts.
    if (!record.expiresAt) {
      record.expiresAt = Date.now() + 60000;
      record.deadline = setTimeout(() => stop('本地图的探索时间已结束'), 60000);
    }
    record.input = record.session.bindInput(record.host, {
      shouldIgnoreTarget: target => record.paused || record.retired || ignoreTarget(target),
      onInputError: () => { if (valid(record)) onMessage('世界操作未能发送，请重试'); },
    });
  };
  async function release(record, close = true) {
    if (!record) return;
    record.viewKeys.clear();
    clearViewPointers(record);
    record.viewDirection = '';
    record.input?.dispose(); record.input = null;
    record.off.splice(0).forEach(off => off());
    clearTimeout(record.deadline);
    clearTimeout(record.frameTimeout);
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
        off: [], videoOff: [], session: null, input: null, retired: false, hasFrame: false, motions: {}, held: new Set(), viewKeys: new Set(), viewPointers: new Map() };
      current.host.className = 'seed-world-view';
      current.host.tabIndex = 0;
      current.host.setAttribute('aria-label', '实时世界画面，WASD 移动，方向键转动视角');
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
    if (changed && paused) releaseView(record);
    if (changed && paused && record.status === 'connected' && (record.motions.crouch || record.motions.sprint || record.held?.size)) {
      // Release held actions before suppressing input, including when a panel opens.
      record.held.clear();
      void performMotion('crouch', false);
      void performMotion('sprint', false);
    }
    if (changed) {
      resetInput(record);
      if (!paused && record.hasFrame) record.input?.focus();
    }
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
      if (record.hasFrame && record.status === 'connected') {
        clearTimeout(record.frameTimeout);
        if (!record.expiresAt) resetInput(record);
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
    record.busy = true; record.status = 'connecting'; record.hasFrame = false; record.expiresAt = null;
    record.message = '正在连接实时世界…'; notify(record);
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
      const activeSession = () => valid(record) && record.session === session &&
        ['connecting', 'connected'].includes(record.status);
      session.attachVideo(record.host);
      observeFrames(record);
      record.off = [
        session.on('output_chunk.done', () => { if (activeSession()) record.checkFrame?.(); }),
        session.on('session.closed', event => {
          if (!activeSession()) return;
          onBeforeEnd();
          record.status = 'ended'; record.hasFrame = false;
          record.message = event.finish_reason ? `本次体验已结束（${String(event.finish_reason).slice(0, 80)}）` : '本次体验已结束';
          release(record, false).finally(() => notify(record));
          notify(record);
        }),
        session.on('error', () => { if (activeSession()) void fail(record, '实时世界连接中断，请重新进入'); }),
      ];
      await bounded(session.connect(), 20000, '实时世界连接超时，请重试');
      if (!valid(record) || record.status !== 'connecting') { await release(record); return; }
      session.setViewEnabled(false);
      record.status = 'connected'; record.message = 'WASD 移动 · ↑ ↓ ← → 转动视角';
      record.frameTimeout = setTimeout(() => {
        if (valid(record) && !record.hasFrame) void fail(record, '世界画面渲染超时，请重新进入');
      }, 20000);
      resetInput(record);
      if (!record.paused) record.input?.focus();
      record.checkFrame?.();
      notify(record);
    } catch (error) {
      if (valid(record)) await fail(record, error.message || '实时世界连接失败');
      else await release(record);
    } finally { record.busy = false; notify(record); }
  }
  async function stop(message = '已退出实时世界') {
    const record = current;
    if (!record || record.busy || record.status !== 'connected') return;
    onBeforeEnd();
    record.busy = true; record.status = 'ended'; record.message = message; record.hasFrame = false; notify(record);
    await release(record);
    record.busy = false; notify(record);
  }
  async function suspendForDialogue() {
    const record = current;
    if (!record) return;
    setPaused(true);
    clearTimeout(record.deadline);
    record.expiresAt = null;
    if (!record.session) return;
    // Provider sessions have a hard 60s lifetime. Retire this one now, so
    // neither its timeout nor its close/error events can end NPC dialogue.
    record.cleaning = true; record.status = 'suspended'; record.hasFrame = false;
    record.motions = {}; record.held.clear();
    notify(record);
    try { await release(record); }
    finally {
      record.cleaning = false;
      if (valid(record) && record.status === 'suspended') {
        record.status = 'ready'; record.message = '世界探索已暂停';
        notify(record);
      }
    }
  }
  const viewDirections = { arrowup: [0, 1], arrowdown: [0, -1], arrowleft: [-1, 0], arrowright: [1, 0] };
  function updateView(record) {
    const session = record.session;
    let x = 0, y = 0;
    const pressed = new Set([...record.viewKeys, ...[...record.viewPointers.values()].map(input => input.key)]);
    record.stage.querySelectorAll('[data-look]').forEach(button => button.classList.toggle('is-looking', pressed.has(button.dataset.look)));
    for (const key of pressed) { x += viewDirections[key][0]; y += viewDirections[key][1]; }
    const direction = [x < 0 ? '左' : x > 0 ? '右' : '', y > 0 ? '上' : y < 0 ? '下' : ''].join('');
    if (record.viewDirection === direction) return;
    record.viewDirection = direction;
    // Use the same supported text command channel as exploration actions.
    // Serialize start/release commands; key repeat must never flood the model.
    const operation = async () => {
      if (!valid(record) || record.session !== session || record.status !== 'connected' || record.paused && direction) return;
      try {
        await bounded(session.sendContent({ content: [{ type: 'text',
          text: direction ? `持续向${direction}转动视角，保持人物位置不变` : '停止转动视角，保持当前观察方向' }] }), 8000, '视角指令发送超时');
      } catch { if (valid(record)) onMessage('视角指令未能发送，请重试'); }
    };
    record.viewQueue = (record.viewQueue || Promise.resolve()).then(operation, operation);
  }
  function clearViewPointers(record) {
    const captured = [...record.viewPointers.entries()]; record.viewPointers.clear();
    for (const [id, input] of captured) { if (input.button.hasPointerCapture(id)) input.button.releasePointerCapture(id); }
  }
  function releaseView(record) {
    if (!record || !record.viewKeys.size && !record.viewPointers.size) return;
    record.viewKeys.clear();
    clearViewPointers(record);
    updateView(record);
  }
  async function sendText(text, context) {
    const record = current;
    if (record?.status !== 'connected' || record.paused || !text.trim() ||
      context && (context.worldId !== record.worldId || context.scene !== record.scene)) return false;
    try {
      await bounded(record.session.sendContent({ content: [{ type: 'text', text: text.trim().slice(0, 2000) }] }), 8000, '世界指令发送超时');
      if (!valid(record) || record.status !== 'connected') return false;
      record.input?.focus();
      return true;
    } catch { onMessage('指令未能发送，请重试'); return false; }
  }
  function performMotion(kind, desired) {
    const record = current;
    if (record?.status !== 'connected' || !['jump', 'crouch', 'sprint'].includes(kind)) return Promise.resolve(false);
    record.motionCount = (record.motionCount || 0) + 1;
    record.motionPending = true; notify(record);
    const operation = async () => {
      try {
        if (!valid(record) || record.status !== 'connected') return false;
        const active = desired ?? !record.motions[kind];
        if (kind !== 'jump' && !active && !record.motions[kind]) return true;
        const text = kind === 'jump' ? ['underwater', 'space'].includes(record.stage.dataset.sceneTheme) ? '抬升' : '跳跃'
          : kind === 'crouch' ? active ? '潜行并下蹲' : '停止潜行，恢复站立'
          : active ? '冲刺并加速' : '停止冲刺，恢复正常速度';
        // Action releases remain valid while input is paused, so keys never stick.
        if (record.paused && active) return false;
        await bounded(record.session.sendContent({ content: [{ type: 'text', text }] }), 8000, '世界动作发送超时');
        if (!valid(record) || record.status !== 'connected') return false;
        if (kind !== 'jump') record.motions = active ? { [kind]: true } : { ...record.motions, [kind]: false };
        if (!record.paused) record.input?.focus();
        return true;
      } catch { if (valid(record)) onMessage('动作未能发送，请重试'); return false; }
      finally {
        record.motionCount--;
        record.motionPending = record.motionCount > 0;
        notify(record);
      }
    };
    record.motionQueue = (record.motionQueue || Promise.resolve()).then(operation, operation);
    return record.motionQueue;
  }
  // Own action and view keys; the SDK continues to handle WASD.
  // Capture prevents the SDK's key bindings from issuing the same action twice.
  document.addEventListener('keydown', event => {
    const record = current;
    if (record?.status !== 'connected' || record.paused || event.metaKey || event.altKey ||
      ignoreTarget(event.target) || !record.stage.contains(event.target)) return;
    const key = event.key.toLowerCase();
    if (viewDirections[key]) {
      event.preventDefault(); event.stopImmediatePropagation();
      if (record.viewKeys.has(key)) return;
      record.viewKeys.add(key); updateView(record); return;
    }
    const kind = { Space: 'jump', ControlLeft: 'crouch', ControlRight: 'crouch', ShiftLeft: 'sprint', ShiftRight: 'sprint' }[event.code];
    if (!kind) return;
    event.preventDefault(); event.stopImmediatePropagation();
    if (event.repeat || record.held.has(event.code)) return;
    record.held.add(event.code);
    void performMotion(kind, true);
  }, true);
  document.addEventListener('keyup', event => {
    const record = current;
    if (record?.viewKeys.delete(event.key.toLowerCase())) {
      event.preventDefault(); event.stopImmediatePropagation();
      updateView(record); return;
    }
    if (!record?.held?.delete(event.code)) return;
    event.preventDefault(); event.stopImmediatePropagation();
    const kind = { ControlLeft: 'crouch', ControlRight: 'crouch', ShiftLeft: 'sprint', ShiftRight: 'sprint' }[event.code];
    if (kind && ![...record.held].some(code => code.startsWith(kind === 'crouch' ? 'Control' : 'Shift'))) void performMotion(kind, false);
  }, true);
  document.addEventListener('pointerdown', event => {
    const record = current, button = event.target.closest('[data-look]');
    if (!button || record?.status !== 'connected' || record.paused || event.button !== 0 ||
      !record.stage.contains(button) || !viewDirections[button.dataset.look]) return;
    event.preventDefault(); event.stopImmediatePropagation();
    record.viewPointers.set(event.pointerId, { key: button.dataset.look, button });
    button.setPointerCapture(event.pointerId); record.host.focus({ preventScroll: true }); updateView(record);
  }, true);
  for (const type of ['pointerup', 'pointercancel', 'lostpointercapture']) document.addEventListener(type, event => {
    const record = current, input = record?.viewPointers.get(event.pointerId);
    if (!input) return;
    record.viewPointers.delete(event.pointerId);
    if (input.button.hasPointerCapture(event.pointerId)) input.button.releasePointerCapture(event.pointerId);
    updateView(record);
  }, true);
  document.addEventListener('click', event => {
    const record = current, button = event.target.closest('[data-look]');
    if (event.detail !== 0 || !button || record?.status !== 'connected' || record.paused || !record.stage.contains(button)) return;
    event.preventDefault(); event.stopImmediatePropagation();
    void sendText(`${button.getAttribute('aria-label')}，保持人物位置不变`);
  }, true);
  document.addEventListener('focusin', event => { if (ignoreTarget(event.target)) releaseView(current); });
  window.addEventListener('pagehide', () => { leave(); });
  window.addEventListener('blur', () => setPaused(true));
  return {
    mount, leave, start, stop, suspendForDialogue, setPaused, sendText, performMotion,
    get ownsInput() { return ['connecting', 'connected'].includes(current?.status); },
    snapshot: () => current ? { bound: current.bound, available: current.available, status: current.status,
      busy: !!current.busy || !!current.cleaning, message: current.message, hasFrame: current.hasFrame,
      expiresAt: current.expiresAt || null,
      motionPending: !!current.motionPending, motions: { ...current.motions } } : null,
  };
}
