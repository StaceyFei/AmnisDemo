// Camera controls for the illustrated scene prototype, not a 3D physics engine.
export function createMovement({ canMove, onStop, getNpcPosition, onEncounter, getGeneratedCamera }) {
  const directions = { w: [0, 1], arrowup: [0, 1], s: [0, -1], arrowdown: [0, -1], a: [-1, 0], arrowleft: [-1, 0], d: [1, 0], arrowright: [1, 0] };
  const keys = new Set();
  const movePointers = new Map();
  const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
  let position = { x: 0, z: 0 };
  let stage, pad, pointerId = null, stick = { x: 0, z: 0 };
  let frame = 0, previous = 0, action = null;
  let crouching = false, sprinting = false, shiftHeld = false, controlHeld = false;
  let walking = false, lateral = 0, gait = 0;
  let approaching = false, encounterLatched = false;
  let camera = 'follow', look = { x: 0, y: 0 }, lookPointer = null;
  let mouseLook = null, lookFrame = 0;
  let projection = { x: 0, depth: 0, width: 0 };
  const generatedCamera = () => getGeneratedCamera?.() === 'first' ? 'first' : 'follow';
  const durations = { jump: 650, dodge: 420 };
  const clamp = value => Math.max(-1, Math.min(1, value));
  const typing = target => target?.closest('input, textarea, select, [contenteditable="true"]');
  function updateProjection() {
    if (!stage?.clientWidth) return;
    // Keep player movement projected even when dialogue has no scene character.
    projection = { x: 0, depth: stage.clientHeight * .18, width: stage.clientWidth };
    const npc = getNpcPosition?.();
    const player = stage?.querySelector('.follow-player');
    const presence = stage?.querySelector('.npc-presence');
    if (!npc?.z || !player || !presence) return;
    // Measure the scene projection on mount/resize rather than every animation frame.
    // Both characters reach the same ground anchor at the NPC's world coordinates.
    const playerStyle = getComputedStyle(player), npcStyle = getComputedStyle(presence);
    projection = {
      x: (parseFloat(npcStyle.left) - parseFloat(playerStyle.left) - npc.x * stage.clientWidth * .36) / npc.z,
      depth: (parseFloat(npcStyle.bottom) - parseFloat(playerStyle.bottom)) / npc.z,
      width: stage.clientWidth,
    };
  }
  const layoutObserver = new ResizeObserver(() => { updateProjection(); paint(); });

  function paint(now = performance.now()) {
    if (!stage) return;
    const baseCamera = generatedCamera();
    if (camera !== 'free' && camera !== baseCamera) camera = baseCamera;
    const progress = action ? Math.min(1, (now - action.start) / durations[action.kind]) : 0;
    const wave = Math.sin(progress * Math.PI);
    const crouched = crouching || controlHeld;
    const height = reducedMotion.matches ? 0 : action?.kind === 'jump' ? wave * 26 : 0;
    const dodgeOffset = !reducedMotion.matches && action?.kind === 'dodge' ? wave * action.side * 1.5 : 0;
    const scale = { first: 1.24, follow: 1.16 }[baseCamera];
    const offset = camera === 'free' ? look.x * 2 : 0;
    const firstPerson = baseCamera === 'first';
    stage.style.setProperty('--camera-x', `${Math.max(-4.5, Math.min(4.5, (firstPerson ? -position.x * 3 + dodgeOffset : 0) + offset))}vw`);
    stage.style.setProperty('--camera-scale', String(scale + (firstPerson ? position.z * .025 : 0)));
    stage.style.setProperty('--camera-jump', `${(firstPerson ? height - (crouched ? 22 : 0) : -8) + (camera === 'free' ? look.y * 12 : 0)}px`);
    // NPCs stay at their scene anchors. Locomotion belongs to the player.
    stage.style.setProperty('--player-x', `${position.x * projection.width * .36 + position.z * projection.x}px`);
    stage.style.setProperty('--player-depth', `${-position.z * projection.depth}px`);
    stage.style.setProperty('--player-scale', String(1 - position.z * .18));
    const npc = getNpcPosition?.();
    if (npc) {
      stage.style.setProperty('--npc-x', `${50 + npc.x * 52}%`);
      stage.style.setProperty('--npc-depth', `${npc.z * 18}%`);
      stage.style.setProperty('--npc-scale', String(Math.max(.6, Math.min(1.4, 1.3 - npc.z * .65))));
      const hint = stage.querySelector('.npc-approach-hint');
      if (hint) hint.textContent = stage.dataset.sceneTheme === 'underwater'
        ? approaching ? '正在游近…' : '游近交谈 · E'
        : approaching ? '正在走近…' : '上前攀谈 · E';
    }
    stage.dataset.camera = camera;
    stage.dataset.generatedCamera = baseCamera;
    const stride = walking && !reducedMotion.matches ? Math.sin(gait) : 0;
    stage.classList.toggle('is-walking', walking);
    stage.style.setProperty('--player-lift', `${!reducedMotion.matches && action?.kind === 'jump' ? -wave * 56 : -Math.abs(stride) * 2}px`);
    stage.style.setProperty('--player-dodge', `${!reducedMotion.matches && action?.kind === 'dodge' ? -wave * action.side * 40 : 0}px`);
    stage.style.setProperty('--player-lean', `${reducedMotion.matches ? 0 : lateral * 3}deg`);
    stage.style.setProperty('--player-stride', `${stride * 8}deg`);
    stage.style.setProperty('--player-step', `${stride * 3}px`);
    stage.querySelector('.follow-player')?.setAttribute('aria-hidden', String(baseCamera !== 'follow'));
    stage.querySelectorAll('[data-camera]').forEach(button => button.setAttribute('aria-pressed', String(button.dataset.camera === camera)));
    stage.dataset.motion = action?.kind || (crouched ? 'crouch' : sprinting || shiftHeld ? 'sprint' : 'idle');
    stage.classList.toggle('is-jumping', action?.kind === 'jump');
    stage.classList.toggle('is-crouching', crouched);
    stage.classList.toggle('is-sprinting', sprinting || shiftHeld);
    stage.querySelectorAll('[data-move]').forEach(button => button.classList.toggle('is-moving', keys.has(button.dataset.move) || [...movePointers.values()].some(input => input.key === button.dataset.move)));
    const jump = stage.querySelector('[data-jump]');
    if (jump) {
      jump.disabled = !!action;
      jump.setAttribute('aria-label', action?.kind === 'jump' ? '抬升／跳跃中' : '抬升／跳跃');
    }
    stage.querySelectorAll('button[data-motion]').forEach(button => {
      const kind = button.dataset.motion;
      const toggled = kind === 'crouch' ? crouched : kind === 'sprint' ? sprinting || shiftHeld : false;
      button.classList.toggle('is-active', toggled || action?.kind === kind);
      if (kind === 'crouch' || kind === 'sprint') button.setAttribute('aria-pressed', String(toggled));
      button.disabled = !!action && kind !== 'sprint';
    });
    const travel = Math.max(0, ((stage.querySelector('[data-move-pad]')?.clientWidth || 110) - (stage.querySelector('.joystick-thumb')?.clientWidth || 44)) / 2 - 6);
    stage.querySelector('.joystick-thumb')?.style.setProperty('transform', `translate(${stick.x * travel}px, ${-stick.z * travel}px)`);
  }

  function tick(now) {
    frame = 0;
    if (!canMove() || !stage?.isConnected) { stop(); return; }
    const dt = previous ? Math.min((now - previous) / 1000, .05) : 0;
    previous = now;
    let x = stick.x, z = stick.z;
    for (const key of keys) { x += directions[key][0]; z += directions[key][1]; }
    for (const input of movePointers.values()) { x += directions[input.key][0]; z += directions[input.key][1]; }
    const npc = getNpcPosition?.();
    if (approaching && npc) {
      if (Math.hypot(x, z) > .1) approaching = false;
      else {
        const distance = Math.hypot(npc.x - position.x, npc.z - position.z);
        x = (npc.x - position.x) / Math.max(distance, .001);
        z = (npc.z - position.z) / Math.max(distance, .001);
      }
    }
    const length = Math.max(1, Math.hypot(x, z));
    walking = Math.hypot(x, z) > .1;
    lateral = x / length;
    if (walking) gait += dt * (sprinting || shiftHeld ? 13 : crouching || controlHeld ? 5 : 8);
    const speed = crouching || controlHeld ? .45 * .45 : sprinting || shiftHeld ? .45 * 2 : .45;
    position.x = clamp(position.x + x / length * dt * speed);
    position.z = clamp(position.z + z / length * dt * speed);
    if (checkEncounter()) return;
    if (action && now - action.start >= durations[action.kind]) action = null;
    paint(now);
    if (approaching || keys.size || movePointers.size || Math.hypot(stick.x, stick.z) > 0 || action) frame = requestAnimationFrame(tick);
    else { previous = 0; onStop(); }
  }
  function start() { if (!frame && canMove()) frame = requestAnimationFrame(tick); }
  function checkEncounter(explicit = false) {
    const npc = getNpcPosition?.();
    if (!npc) return false;
    const distance = Math.hypot(npc.x - position.x, npc.z - position.z);
    if (distance > .34) encounterLatched = false;
    if (distance <= .22 && (explicit || !encounterLatched)) {
      encounterLatched = true; approaching = false;
      paint(); onEncounter?.(); return true;
    }
    return false;
  }
  function approachNpc() {
    if (!canMove() || !getNpcPosition?.()) return;
    if (checkEncounter(true)) return;
    stop(); approaching = true; stage?.focus({ preventScroll: true }); paint(); start();
  }
  function jump() {
    perform('jump');
  }
  function perform(kind) {
    if (!canMove()) return;
    if (kind === 'sprint') {
      sprinting = !sprinting;
      if (sprinting) { crouching = false; controlHeld = false; }
      paint(); onStop(); return;
    }
    if (action) return;
    if (kind === 'crouch') {
      crouching = !crouching;
      if (crouching) { sprinting = false; shiftHeld = false; }
      paint(); onStop(); return;
    }
    crouching = false; controlHeld = false;
    const side = keys.has('a') || keys.has('arrowleft') || stick.x < -.1 || [...movePointers.values()].some(input => input.key === 'a') ? 1 : -1;
    action = { kind, start: performance.now(), side };
    if (kind === 'dodge') position.x = clamp(position.x - side * .16);
    paint();
    start();
  }
  function stop() {
    cancelAnimationFrame(frame);
    cancelAnimationFrame(lookFrame);
    lookFrame = 0; mouseLook = null;
    frame = 0; previous = 0; keys.clear(); stick = { x: 0, z: 0 }; action = null; approaching = false;
    crouching = false; sprinting = false; shiftHeld = false; controlHeld = false;
    walking = false; lateral = 0;
    if (lookPointer && stage?.hasPointerCapture(lookPointer.id)) stage.releasePointerCapture(lookPointer.id);
    lookPointer = null;
    const captured = [...movePointers.entries()]; movePointers.clear();
    for (const [id, input] of captured) { if (input.button.hasPointerCapture(id)) input.button.releasePointerCapture(id); }
    if (pointerId !== null && pad?.hasPointerCapture(pointerId)) pad.releasePointerCapture(pointerId);
    pointerId = null; pad = null;
    paint();
    onStop();
  }
  function moveStick(event) {
    const rect = pad.getBoundingClientRect();
    const radius = rect.width / 2 - 12;
    let x = (event.clientX - rect.left - rect.width / 2) / radius;
    let z = -(event.clientY - rect.top - rect.height / 2) / radius;
    const length = Math.hypot(x, z);
    if (length < .12) { x = 0; z = 0; }
    else { x /= Math.max(1, length); z /= Math.max(1, length); }
    stick = { x, z }; paint(); start();
  }
  document.addEventListener('keydown', event => {
    if (!canMove() || typing(event.target) || event.metaKey || event.altKey) return;
    const key = event.key.toLowerCase();
    if (key === 'control') { event.preventDefault(); controlHeld = true; shiftHeld = false; sprinting = false; paint(); return; }
    if (key === 'shift') { event.preventDefault(); shiftHeld = true; crouching = false; controlHeld = false; paint(); return; }
    if (event.ctrlKey && !controlHeld) return;
    if (directions[key]) { event.preventDefault(); keys.add(key); start(); }
    if (event.code === 'Space' && !event.target.closest('button, a, summary')) {
      event.preventDefault();
      if (!event.repeat) jump();
    }
  });
  document.addEventListener('keyup', event => {
    if (event.key === 'Shift') { shiftHeld = false; paint(); }
    if (event.key === 'Control') { controlHeld = false; paint(); }
    if (keys.delete(event.key.toLowerCase())) { if (!keys.size && pointerId === null) onStop(); }
  });
  document.addEventListener('pointerdown', event => {
    if (camera === 'free' && event.pointerType !== 'mouse' && event.target.closest('.game-stage') === stage
      && !event.target.closest('.view-switch, button, a, input, textarea, select, summary, [data-move-pad]')
      && canMove() && event.button === 0 && !lookPointer) {
      event.preventDefault();
      lookPointer = { id: event.pointerId, x: event.clientX, y: event.clientY, origin: { ...look } };
      stage.setPointerCapture(event.pointerId); stage.focus({ preventScroll: true }); return;
    }
    const button = event.target.closest('[data-move]');
    if (button && canMove() && event.button === 0) {
      event.preventDefault();
      movePointers.set(event.pointerId, { key: button.dataset.move, button });
      button.setPointerCapture(event.pointerId); paint(); start(); return;
    }
    const target = event.target.closest('[data-move-pad]');
    if (!target || !canMove() || pointerId !== null || event.button !== 0) return;
    event.preventDefault(); pad = target; pointerId = event.pointerId;
    pad.setPointerCapture(pointerId); moveStick(event);
  });
  document.addEventListener('pointermove', event => {
    if (event.pointerType === 'mouse' && camera === 'free') {
      const overScene = stage?.isConnected && event.target.closest('.game-stage') === stage
        && !event.target.closest('.game-hud-top, .navigation-controls, .game-dock, .view-switch, .story-hud, .seed-world-controls, .world-command-bubble, button, a, input, textarea, select, summary')
        && pointerId === null && !movePointers.size && canMove();
      if (overScene) {
        if (mouseLook) {
          look.x = clamp(look.x + (event.clientX - mouseLook.x) / stage.clientWidth * 5);
          look.y = clamp(look.y + (event.clientY - mouseLook.y) / stage.clientHeight * 5);
          if (!lookFrame && !frame) lookFrame = requestAnimationFrame(() => { lookFrame = 0; paint(); });
        }
        mouseLook = { x: event.clientX, y: event.clientY };
        return;
      }
      if (mouseLook) { mouseLook = null; onStop(); }
    }
    if (lookPointer?.id === event.pointerId && canMove()) {
      look.x = clamp(lookPointer.origin.x + (event.clientX - lookPointer.x) / stage.clientWidth * 5);
      look.y = clamp(lookPointer.origin.y + (event.clientY - lookPointer.y) / stage.clientHeight * 5);
      paint(); return;
    }
    if (event.pointerId === pointerId && pad) moveStick(event);
  });
  document.addEventListener('pointerout', event => {
    if (event.pointerType === 'mouse' && mouseLook && !stage?.contains(event.relatedTarget)) {
      mouseLook = null; onStop();
    }
  });
  for (const type of ['pointerup', 'pointercancel', 'lostpointercapture']) {
    document.addEventListener(type, event => {
      if (lookPointer?.id === event.pointerId) {
        lookPointer = null;
        if (stage.hasPointerCapture(event.pointerId)) stage.releasePointerCapture(event.pointerId);
        onStop(); return;
      }
      const input = movePointers.get(event.pointerId);
      if (input) {
        movePointers.delete(event.pointerId);
        if (input.button.hasPointerCapture(event.pointerId)) input.button.releasePointerCapture(event.pointerId);
        paint(); onStop(); return;
      }
      if (event.pointerId !== pointerId) return;
      const releasedId = pointerId, releasedPad = pad;
      pointerId = null; pad = null; stick = { x: 0, z: 0 };
      if (releasedPad?.hasPointerCapture(releasedId)) releasedPad.releasePointerCapture(releasedId);
      paint(); onStop();
    });
  }
  document.addEventListener('click', event => {
    const option = event.target.closest('button[data-camera]');
    if (option && !option.disabled && [generatedCamera(), 'free'].includes(option.dataset.camera) && stage && canMove()) {
      stop(); camera = option.dataset.camera; paint(); onStop();
      option.focus({ preventScroll: true });
      start(); return;
    }
    if (event.target.closest('[data-jump]')) {
      jump();
      if (event.detail > 0 && canMove()) stage?.focus({ preventScroll: true });
    }
    else if (event.target.closest('button[data-motion]')) {
      perform(event.target.closest('button[data-motion]').dataset.motion);
      if (event.detail > 0 && canMove()) stage?.focus({ preventScroll: true });
    }
    else if (event.detail === 0 && event.target.closest('[data-move]') && canMove()) {
      const [x, z] = directions[event.target.closest('[data-move]').dataset.move];
      position.x = clamp(position.x + x * .05); position.z = clamp(position.z + z * .05);
      if (checkEncounter()) return;
      paint(); onStop();
    }
    else if (canMove() && event.target.closest('.game-stage') && !event.target.closest('button, a, input, textarea, select, summary, .personal-menu')) stage?.focus({ preventScroll: true });
  });
  window.addEventListener('blur', stop);
  window.addEventListener('focus', start);
  reducedMotion.addEventListener('change', () => { paint(); start(); });
  document.addEventListener('visibilitychange', () => { if (document.hidden) stop(); else start(); });
  return {
    stop,
    resume: start,
    approachNpc,
    snapshot: () => ({ ...position, camera, look: { ...look } }),
    restore: value => { position = { x: clamp(value?.x || 0), z: clamp(value?.z || 0) }; camera = value?.camera === 'free' ? 'free' : generatedCamera(); look = { x: clamp(value?.look?.x || 0), y: clamp(value?.look?.y || 0) }; encounterLatched = Math.hypot((getNpcPosition?.()?.x ?? 0) - position.x, (getNpcPosition?.()?.z ?? .58) - position.z) <= .34; },
    mount: element => {
      layoutObserver.disconnect();
      stage = element;
      paint();
      if (stage) { updateProjection(); paint(); layoutObserver.observe(stage); start(); }
    },
  };
}
