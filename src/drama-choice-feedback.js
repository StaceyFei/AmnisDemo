import { readyDramaPlayback } from './drama-playback.js';

const feedback = new WeakMap();
const acceptanceDuration = 2000;
const check = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m5 12 4 4 10-10"/></svg>';
const delay = milliseconds => new Promise(resolve => setTimeout(resolve, milliseconds));
const painted = () => new Promise(resolve => requestAnimationFrame(() => requestAnimationFrame(resolve)));

export function presentBranchChoice(root, branchId) {
  if (feedback.has(root)) return feedback.get(root).painted;
  const record = { branchId, acceptedAt: null };
  feedback.set(root, record);
  for (const button of root.querySelectorAll('.branch-choice-cards [data-drama-branch]')) {
    button.disabled = true;
  }
  root.querySelector('.route-choice-close')?.setAttribute('disabled', '');
  record.highlighted = (async () => {
    const reveal = Number(root.dataset.routesShownAt);
    if (reveal) await delay(Math.max(0, 300 - (performance.now() - reveal)));
    if (!root.isConnected || feedback.get(root) !== record) return false;
    const selected = [...root.querySelectorAll('[data-drama-branch]')].find(button => button.dataset.dramaBranch === branchId);
    const bounds = selected?.getBoundingClientRect();
    const viewport = root.querySelector('.npc-conversation-content')?.getBoundingClientRect();
    if (bounds && viewport && (bounds.top < viewport.top || bounds.bottom > viewport.bottom)) {
      selected.scrollIntoView({ block: 'nearest', behavior: 'instant' });
    }
    for (const button of root.querySelectorAll('.branch-choice-cards [data-drama-branch]')) {
      const chosen = button.dataset.dramaBranch === branchId;
      button.setAttribute('aria-pressed', String(chosen));
      if (!chosen) continue;
      const action = button.querySelector('.story-choice-copy small');
      if (action) {
        action.dataset.choiceOriginal = action.textContent;
        action.textContent = '已选择 · 即将启程';
        action.setAttribute('role', 'status');
      }
      const arrow = button.querySelector('.story-choice-arrow');
      if (arrow) { arrow.dataset.choiceOriginal = arrow.innerHTML; arrow.innerHTML = check; }
    }
    await painted();
    return true;
  })();
  record.painted = (async () => {
    if (!await record.highlighted) return false;
    const selected = [...root.querySelectorAll('[data-drama-branch]')].find(button => button.dataset.dramaBranch === branchId);
    await Promise.all((selected?.getAnimations({ subtree: true }) || []).map(animation => animation.finished.catch(() => {})));
    await painted();
    if (!root.isConnected || feedback.get(root) !== record) return false;
    record.acceptedAt = performance.now();
    return true;
  })();
  return record.painted;
}

export function resetBranchChoice(root) {
  feedback.delete(root);
  root.querySelectorAll('.branch-choice-cards [data-drama-branch]').forEach(button => {
    button.disabled = false;
    button.removeAttribute('aria-pressed');
  });
  root.querySelectorAll('[data-choice-original]').forEach(element => {
    if (element.classList.contains('story-choice-arrow')) element.innerHTML = element.dataset.choiceOriginal;
    else { element.textContent = element.dataset.choiceOriginal; element.removeAttribute('role'); }
    delete element.dataset.choiceOriginal;
  });
  root.querySelector('.route-choice-close')?.removeAttribute('disabled');
}

function freezePortraits(root) {
  for (const surface of root.querySelectorAll('.npc-character-surface, .npc-player-surface')) {
    const media = [...surface.querySelectorAll('.studio-editing-video video, .npc-avatar-stream video, .npc-avatar-stream canvas')].find(element => {
      const bounds = element.getBoundingClientRect();
      return bounds.width > 0 && bounds.height > 0 && getComputedStyle(element).visibility !== 'hidden' && (element instanceof HTMLVideoElement
        ? element.readyState >= 2 && element.videoWidth > 0 : element.width > 0);
    });
    if (!media) continue;
    const canvas = document.createElement('canvas');
    canvas.className = 'npc-frozen-frame';
    canvas.width = media.videoWidth || media.width;
    canvas.height = media.videoHeight || media.height;
    canvas.style.objectFit = getComputedStyle(media).objectFit;
    canvas.style.objectPosition = getComputedStyle(media).objectPosition;
    try { canvas.getContext('2d').drawImage(media, 0, 0); surface.append(canvas); }
    catch { /* The supplied portrait remains as the static fallback. */ }
  }
}

async function playResponse(root, source, signal) {
  if (!source) return Promise.resolve();
  const audio = await readyDramaPlayback();
  if (signal.aborted) throw new DOMException('已取消启程', 'AbortError');
  audio.src = source;
  audio.muted = false;
  audio.preload = 'auto';
  return new Promise((resolve, reject) => {
    let retry, deadline;
    const finish = error => {
      clearTimeout(deadline);
      signal.removeEventListener('abort', abort);
      audio.onended = audio.onerror = null;
      audio.pause(); audio.removeAttribute('src'); audio.load();
      retry?.remove();
      error ? reject(error) : resolve();
    };
    const abort = () => finish(new DOMException('已取消启程', 'AbortError'));
    const offerRetry = () => {
      clearTimeout(deadline);
      if (retry || signal.aborted) return;
      audio.pause();
      retry = document.createElement('button');
      retry.type = 'button'; retry.className = 'npc-response-retry';
      retry.textContent = '播放选择回应';
      retry.onclick = () => { retry.remove(); retry = null; audio.load(); start(); };
      (root.querySelector('.npc-face-footer') || root).append(retry);
    };
    const start = () => {
      deadline = setTimeout(offerRetry, 30000);
      void audio.play().catch(offerRetry);
    };
    audio.onended = () => finish();
    audio.onerror = offerRetry;
    signal.addEventListener('abort', abort, { once: true });
    if (signal.aborted) abort(); else start();
  });
}

export async function completeBranchChoice(root, branchId, { stop = async () => {}, commit,
  branch, prepare = async () => {} }) {
  presentBranchChoice(root, branchId);
  const record = feedback.get(root);
  if (!record || record.branchId !== branchId) return false;
  if (record.completion) return record.completion;
  const valid = () => root.isConnected && feedback.get(root) === record;
  record.completion = (async () => {
    const controller = new AbortController();
    freezePortraits(root);
    // End input and live output now. Remote cleanup may finish later without
    // clearing the visible portraits, captions or selected-state timer.
    void Promise.resolve(stop()).catch(() => {});
    const prepared = Promise.resolve().then(prepare).then(() => null, error => error);
    let committed = false;
    const observer = new MutationObserver(() => {
      if (!committed && !valid()) controller.abort();
    });
    observer.observe(document.body, { childList: true, subtree: true });
    try {
      if (!await record.highlighted || !valid()) return false;
      const status = root.querySelector('.npc-media-status');
      if (status && branch) status.textContent = `已选择${branch.title} · 即将启程`;
      const response = playResponse(root, branch?.responseSource, controller.signal);
      // Attach the rejection handler immediately, including an exit while the
      // check mark animation is still finishing.
      response.catch(() => {});
      if (!await record.painted || !valid()) return false;
      await Promise.all([
        delay(Math.max(0, acceptanceDuration - (performance.now() - record.acceptedAt))),
        response,
      ]);
      if (!valid()) return false;
      committed = true;
      // Mount and play immediately after selection feedback. No still frame
      // or fade sits between the selected route and its departure film.
      commit();
      const stage = document.querySelector('.story-stage');
      const video = stage?.querySelector('.story-video');
      void prepared.then(error => {
        if (!error || !stage?.isConnected || !video?.error) return;
        const status = stage.querySelector('[data-story-status]');
        if (status) status.textContent = '送行视频正在准备，可重试播放或跳过动画。';
      });
      return true;
    } catch (error) {
      if (error.name === 'AbortError') return false;
      throw error;
    } finally {
      observer.disconnect();
      controller.abort();
      feedback.delete(root);
    }
  })();
  return record.completion;
}
