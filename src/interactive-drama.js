import { defaultDramaTheme, dramaThemes, dramaTheme, dramaBranch } from './config/interactive-drama.js';
import { emptyStats, pickMontyDoor, resolveMontyRound, recordMontyTrial, simulateMonty, montyRoom, montyResult } from './monty-hall.js';
import './interactive-drama.css';
import './branch-choices.css';
import './theme-cover.css';
import { appWordmark } from './app-brand.js';
import { dramaPlayback } from './drama-playback.js';
import { branchChoiceCards } from './branch-choice-view.js';
export { branchChoiceCards };

const escapeHTML = value => String(value).replace(/[&<>"']/g, char =>
  ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[char]));
const clock = value => `${String(Math.floor(value / 60)).padStart(2, '0')}:${String(Math.floor(value % 60)).padStart(2, '0')}`;
const fresh = () => ({ phase: 'opening', branchId: null, time: 0, startedAt: 0, scene: null, questState: 'active', round: null, experiment: null, stats: emptyStats() });
const storyIcons = {
  sound: '<path d="m11 5-5 4H3v6h3l5 4V5Z"/><path d="M15.5 8.5a5 5 0 0 1 0 7M18.5 5.5a9 9 0 0 1 0 13"/>',
  muted: '<path d="m11 5-5 4H3v6h3l5 4V5Z"/><path d="m16 9 6 6m0-6-6 6"/>',
  rechoose: '<path d="M3 11a9 9 0 1 1 2.6 6.4M3 4v7h7"/>',
};
const storyIcon = name => `<svg class="story-control-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${storyIcons[name]}</svg>`;
function updateSoundButton(button, muted) {
  if (!button) return;
  const label = muted ? '开启剧情声音' : '静音剧情';
  button.innerHTML = storyIcon(muted ? 'muted' : 'sound');
  button.setAttribute('aria-label', label);
  button.setAttribute('title', label);
  button.setAttribute('aria-pressed', String(muted));
}

export const branchCaption = branch => branch ? `<small class="story-header-branch" data-story-branch="${escapeHTML(branch.id)}"><span>你已进入分支剧情——</span><strong>${escapeHTML(branch.title)}</strong></small>` : '';

export const branchChoiceBackdrop = theme =>
  `<img class="story-background" src="${escapeHTML(theme.choicePoster || theme.opening.poster || theme.cover)}" alt="${escapeHTML(theme.title)}场景" fetchpriority="high"/><div class="story-shade"></div>`;

export function createInteractiveDrama({ onChange, onExplore }) {
  let theme = defaultDramaTheme, username = '', state = fresh(), storageKey = '', media = null, savedAt = 0;
  const snapshot = () => structuredClone({ ...state, themeId: theme.id });
  const branchFor = id => dramaBranch(id, theme.id);
  const keyFor = id => `amnis:interactive-drama:v3:${encodeURIComponent(username)}:${id}`;
  const themeKey = () => `amnis:interactive-drama:theme:${encodeURIComponent(username)}`;
  const watching = () => ['opening', 'branch'].includes(state.phase);
  function save() {
    if (!storageKey) return;
    try { localStorage.setItem(storageKey, JSON.stringify(state)); } catch { /* Session progress still works. */ }
  }
  function rememberTime() {
    if (media && Number.isFinite(media.video.currentTime)) state.time = media.video.currentTime;
    save();
  }
  function resumePlayback() {
    if (media?.resumeAfterPause && watching()) void play();
  }
  function leave() {
    const record = media;
    if (!record) return;
    rememberTime();
    media = null;
    record.off.forEach(off => off());
    record.video.pause();
    record.video.removeAttribute('src');
    record.video.load();
    record.video.remove();
  }
  function selectTheme(id) {
    const next = dramaTheme(id);
    if (!next || next === theme) return;
    leave();
    save();
    theme = next; storageKey = keyFor(id); state = fresh();
    try { localStorage.setItem(themeKey(), id); } catch { /* Current selection still works. */ }
  }
  function setUser(value) {
    leave();
    username = value; theme = defaultDramaTheme;
    try { theme = dramaTheme(localStorage.getItem(themeKey())) || defaultDramaTheme; } catch { /* Default to the first theme. */ }
    storageKey = keyFor(theme.id); state = fresh();
  }
  function enter() {
    leave();
    state = fresh();
    if (theme.worldFirst) {
      state.phase = 'intro-world'; state.scene = theme.introWorld.startScene;
      state.startedAt = Date.now();
      save(); onExplore(null, snapshot()); return;
    }
    state.phase = theme.local || theme.opening.source ? 'opening' : 'choice';
    save();
    onChange();
  }
  function showChoices() {
    leave();
    state = { ...fresh(), phase: 'choice' };
    save(); onChange();
  }
  function returnToOutpost() {
    if (!theme.worldFirst) return;
    leave();
    state = { ...fresh(), phase: 'intro-world', scene: theme.introWorld.startScene };
    save();
  }
  function advance({ skipped = false } = {}) {
    if (theme.local) {
      if (state.phase === 'opening') state.phase = 'monty-pick';
      else if (state.phase === 'monty-result') state.phase = 'task';
      else return;
      save(); onChange(); return;
    }
    if (!['opening', 'branch'].includes(state.phase)) return;
    state.phase = state.phase === 'opening' ? 'choice' : 'task';
    media?.video.pause();
    if (state.phase === 'task' && theme.autoExploreBranch) { explore(skipped ? 'skipped' : 'completed'); return; }
    save(); onChange();
  }
  function choose(id) {
    if (state.phase !== 'choice' || !branchFor(id)) return;
    if (theme.local) {
      const round = resolveMontyRound(state.round, id);
      if (!round) return;
      state = { ...state, phase: 'monty-result', branchId: id, round, stats: recordMontyTrial(state.stats, round), startedAt: Date.now() };
      save(); onChange(); return;
    }
    leave();
    state = { ...fresh(), phase: branchFor(id).source ? 'branch' : 'task', branchId: id, startedAt: Date.now() };
    if (state.phase === 'task' && theme.autoExploreBranch) { explore(); return; }
    save(); onChange();
  }
  function explore(entryReason = 'direct') {
    const branch = branchFor(state.branchId);
    if (!branch || state.phase !== 'task') return;
    state.phase = 'explore'; state.scene = branch.startScene; state.entryReason = entryReason;
    save(); onExplore(branch, snapshot());
  }
  function updateExploration(scene, questState) {
    if (!['explore', 'intro-world'].includes(state.phase)) return;
    state.scene = scene; state.questState = questState;
    save();
  }
  function pickDoor(door) {
    if (!theme.local || state.phase !== 'monty-pick') return;
    const round = pickMontyDoor(door);
    if (!round) return;
    state = { ...state, round, phase: 'choice' };
    save(); onChange();
  }
  function experiment(action, value, scene) {
    if (!theme.local || state.phase !== 'explore') return;
    if (action === 'pick' && !state.experiment) state.experiment = pickMontyDoor(value);
    else if (['stay', 'switch'].includes(action) && state.experiment && !state.experiment.strategy) {
      state.experiment = resolveMontyRound(state.experiment, action);
      state.stats = recordMontyTrial(state.stats, state.experiment);
      if (scene === branchFor(state.branchId).targetScene) state.questState = 'completed';
    } else if (action === 'reset' && state.experiment?.strategy) state.experiment = null;
    else if (action === 'simulate' && scene === 1) state.stats = simulateMonty(state.stats);
    else return;
    save();
  }
  function lobby({ account }) {
    return `<main class="theme-lobby theme-gallery" data-selected-theme="${theme.id}" aria-label="主题选择" style="--drama-gold:${theme.color};--theme-count:${dramaThemes.length}">
      ${theme.local ? `<div class="monty-lobby-art">${montyRoom()}</div>` : `<img class="theme-key-art" src="${escapeHTML(theme.cover)}" alt="${escapeHTML(theme.title)}主题场景" fetchpriority="high" style="--cover-position:${escapeHTML(theme.coverPosition || '65% center')};--cover-mobile-position:${escapeHTML(theme.coverMobilePosition || '68% center')}"/>`}
      <div class="theme-art-shade"></div>
      <header class="drama-header"><div class="game-brand brand-title">${appWordmark}</div><div>${account}</div></header>
      <section class="theme-intro" aria-labelledby="theme-cover-title">
        <p class="theme-genre">${escapeHTML(theme.coverLabel || theme.genre)}</p>
        <div class="theme-title-row"><h1 id="theme-cover-title">${escapeHTML(theme.title)}</h1></div>
        <p class="theme-premise">${escapeHTML(theme.coverCopy || theme.premise)}</p>
        <div class="theme-entry">
          <button class="theme-enter-button" data-drama-enter><span>${escapeHTML(theme.coverCta || `开启${theme.genre}之旅`)}</span><span class="theme-enter-arrow" aria-hidden="true">↗</span></button>
          ${theme.coverFeatures ? `<p class="theme-experience">${escapeHTML(theme.coverFeatures)}</p>` : ''}
        </div>
      </section>
      <nav class="theme-selector" aria-label="选择互动剧情">${dramaThemes.map(item => {
        return `<button data-drama-theme="${item.id}" aria-label="选择剧情：${escapeHTML(item.title)}" aria-pressed="${item.id === theme.id}" class="${item.id === theme.id ? 'is-selected' : ''}">
          <span class="theme-selector-art" style="--thumbnail-position:${escapeHTML(item.thumbnailPosition || '50% center')}">${item.local ? montyRoom({ compact: true }) : `<img src="${escapeHTML(item.cover)}" alt="" decoding="async"/>`}</span>
          <span class="theme-selector-copy"><strong>${escapeHTML(item.title)}</strong></span>
        </button>`;
      }).join('')}</nav>
      <footer class="theme-footer">
        <div class="theme-powered">
          <span>POWERED BY AMNIS</span>
          <small>世界模型、语音模型、数字人等多模态模型的实时传输与调度由 Amnis 实时多模态平台支持</small>
        </div>
        <button data-action="help" aria-label="使用说明">使用说明</button>
      </footer>
    </main>`;
  }
  function render({ brand, account, poster, preparing = false, scene }) {
    if (preparing && theme.worldFirst) {
      const destination = theme.branches.find(item => item.startScene === scene) || theme.introWorld;
      const branch = theme.branches.find(item => item.startScene === scene);
      return `<main class="story-stage story-world-preparation story-world-first" data-story-phase="world-loading" data-story-theme="${theme.id}" tabindex="-1" aria-label="${escapeHTML(destination.title)}准备中" style="--drama-gold:${theme.color}">
        <img class="story-background" src="${escapeHTML(destination.poster)}" alt="${escapeHTML(destination.title)}" fetchpriority="high"/>
        <div class="story-shade story-world-first-shade"></div>
        <header class="drama-header"><div class="story-heading"><button class="drama-back" data-drama-back aria-label="${branch ? '返回分支选项' : '返回主题'}">←</button><div><span>${escapeHTML(theme.title)}</span>${branch ? branchCaption(branch) : `<small>${escapeHTML(destination.title)}</small>`}</div></div><div>${account}</div></header>
        <div class="story-world-first-content">
          <div class="story-world-first-copy" role="status" aria-live="polite" aria-atomic="true">${destination.entryCopy.split('\n').map(line => `<p class="story-loading-line">${escapeHTML(line)}</p>`).join('')}</div>
          <div class="story-loading-bar" role="progressbar" aria-label="正在准备探索世界" aria-valuetext="正在加载" aria-busy="true"></div>
        </div>
      </main>`;
    }
    const branch = preparing ? theme.branches.find(item => item.startScene === scene) || branchFor(state.branchId) : branchFor(state.branchId);
    const phase = preparing ? 'task' : state.phase;
    const watching = !theme.local && ['opening', 'branch'].includes(phase);
    const choosing = phase === 'choice';
    const ending = ['choice', 'task'].includes(phase);
    const film = ['branch', 'task'].includes(phase) ? branch : theme.opening;
    const withVideo = !theme.local && !!film?.source && watching;
    const currentBranch = ['branch', 'task', 'explore'].includes(state.phase) ? branchFor(state.branchId) : null;
    const background = choosing ? theme.choicePoster || theme.opening.poster || poster : film?.poster || poster;
    const choices = theme.choiceBranchIds?.map(branchFor) || theme.branches;
    return `<main class="story-stage${preparing ? ' story-world-preparation' : ''}${choosing && theme.worldFirst ? ' branch-choice-surface' : ''}" data-story-phase="${phase}" data-story-theme="${theme.id}" ${preparing ? 'tabindex="-1"' : ''} aria-label="${escapeHTML(theme.title)}互动剧情" style="--drama-gold:${theme.color}">
      ${choosing && theme.worldFirst ? branchChoiceBackdrop(theme) : `${theme.local ? `<div class="monty-story-art">${montyRoom({ round: state.round, interactive: state.phase === 'monty-pick' })}</div>` : withVideo ? `<div class="story-film-slot" data-story-film>${film.sourceKind === 'audio-sendoff' ? `<img class="story-background" src="${escapeHTML(film.departurePoster || film.poster)}" alt="${escapeHTML(theme.warden.displayName)}为你送行" fetchpriority="high"/>` : ''}</div>` : `<img class="story-background" src="${escapeHTML(background)}" alt="${escapeHTML(film?.posterAlt || theme.title)}场景" fetchpriority="high"/>`}
      <div class="story-shade ${withVideo ? 'story-film-shade' : ''}"></div>`}
      <header class="drama-header"><div class="story-heading"><button class="drama-back" data-drama-back aria-label="${theme.worldFirst && currentBranch ? '返回分支选项' : '返回主题'}">←</button><div><span>${escapeHTML(theme.title)}</span>${currentBranch ? branchCaption(currentBranch) : `<small>${escapeHTML(theme.chapter)}</small>`}</div></div><div>${account}</div></header>
      ${theme.local && ['opening', 'monty-pick', 'monty-result'].includes(state.phase) ? `<section class="monty-story-copy" aria-live="polite">
        <span class="story-overline">${state.phase === 'opening' ? '序幕' : state.phase === 'monty-pick' ? '第一次选择' : '门后揭晓'}</span>
        <h1>${state.phase === 'opening' ? '三扇门，一次改变的机会。' : state.phase === 'monty-pick' ? '汽车在哪扇门后？' : state.round.won ? '这一次，你赢得了汽车。' : '这一次，门后是山羊。'}</h1>
        <p>${state.phase === 'opening' ? '汽车与两只山羊随机藏在三扇门后。主持人知道答案，始终会打开一扇未选中的空门，然后给你换门机会。' : state.phase === 'monty-pick' ? '点击上方的一扇门，留下你的第一选择。' : `${escapeHTML(montyResult(state.round))} 单次结果不能说明策略优劣，进入实验室亲手检验。`}</p>
        ${state.phase !== 'monty-pick' ? `<button data-story-skip>${state.phase === 'opening' ? '选择第一扇门 →' : '接取探索任务 →'}</button>` : ''}
      </section>` : ''}
      ${withVideo ? `${film.lines.length || film.blessing ? `<div class="story-subtitles" ${ending ? 'aria-hidden="true"' : ''}><p data-story-caption>${escapeHTML(film.blessing ? '' : film.lines[0])}</p></div>` : ''}
        <footer class="story-player" ${ending ? 'inert aria-hidden="true"' : ''}><div class="story-player-status" data-story-status role="status"></div><div class="story-player-controls">
          <button data-story-play aria-label="暂停剧情">Ⅱ</button><span data-story-clock>00:00 / --:--</span>
          <input data-story-seek type="range" min="0" max="100" step=".1" value="0" aria-label="剧情播放进度"/>
          <button data-story-sound aria-label="静音剧情" title="静音剧情" aria-pressed="false">${storyIcon('sound')}</button><button data-story-skip title="${film.sourceKind === 'audio-sendoff' ? '立即出发' : '跳过动画'}">${film.sourceKind === 'audio-sendoff' ? '立即出发' : '跳过动画'} →</button>
        </div></footer>` : ''}
      ${choosing ? `<section class="story-decision${theme.worldFirst ? ' branch-choice-panel' : ''}" aria-labelledby="story-choice-heading"><h1 id="story-choice-heading" tabindex="-1" data-story-focus>${escapeHTML(theme.choiceHeading)}</h1>${theme.local || theme.choicePrompt ? `<p>${theme.local ? `你初选 ${state.round.picked + 1} 号门，主持人打开了 ${state.round.opened + 1} 号空门。` : escapeHTML(theme.choicePrompt)}</p>` : ''}
          ${branchChoiceCards(theme, choices)}
          ${theme.worldFirst ? '<p class="branch-choice-status" role="status" aria-atomic="true"></p>' : ''}
        </section>` : ''}
      ${phase === 'task' ? `<section class="story-mission" aria-label="${escapeHTML(branch.title)}分支剧情"><div class="story-mission-copy"><p tabindex="-1" data-story-focus>${escapeHTML(branch.objective)}</p></div>
        <div class="story-mission-entry">
        <div class="story-choices story-mission-actions"><button ${preparing ? 'disabled aria-disabled="true"' : 'data-drama-explore'}><span class="story-choice-number" aria-hidden="true">✧</span><span class="story-choice-copy"><span class="story-entry-title"><strong ${preparing ? 'role="status" aria-live="polite"' : ''}>${preparing ? '即将开始探索世界' : '进入开放世界'}</strong></span><span>出发地点 · ${escapeHTML(theme.spots[branch.startScene])}</span><small>${theme.local ? '选门与揭晓 · M 切换房间 · 多轮概率实验' : 'WASD 移动 · 方向键转动视角 · M 切换地图 · E 与向导交谈'}</small></span><span class="story-choice-arrow" aria-hidden="true">↗</span></button></div>
        <button class="story-rechoose" data-drama-choices>${storyIcon('rechoose')}选择其他路线</button></div></section>` : ''}
      ${preparing ? '<div class="story-loading-bar" role="progressbar" aria-label="正在准备探索世界" aria-valuetext="正在加载" aria-busy="true"></div>' : ''}
    </main>`;
  }
  function updateStage(stage, options) {
    const template = document.createElement('template');
    template.innerHTML = render(options);
    const next = template.content.firstElementChild;
    const slot = stage.querySelector('[data-story-film]');
    const nextSlot = next.querySelector('[data-story-film]');
    stage.className = next.className;
    stage.dataset.storyPhase = state.phase;
    if (state.phase === 'choice') delete stage.dataset.departingRoute;
    // Keep the video connected when rebuilding its controls.
    if (slot && nextSlot) {
      nextSlot.remove();
      [...stage.children].forEach(child => { if (child !== slot) child.remove(); });
      stage.append(...next.childNodes);
    } else {
      leave();
      stage.replaceChildren(...next.childNodes);
    }
  }
  function mount(stage, poster) {
    if (theme.local) {
      leave();
      stage?.querySelector('[data-story-focus], [data-monty-door], [data-story-skip]')?.focus({ preventScroll: true });
      return;
    }
    if (!stage || !watching()) {
      leave();
      stage?.querySelector('[data-story-focus]')?.focus({ preventScroll: true });
      return;
    }
    const film = ['branch', 'task'].includes(state.phase) ? branchFor(state.branchId) : theme.opening;
    if (film.source && media?.source !== film.source) {
      const video = film.responseSource ? dramaPlayback() : document.createElement('video');
      video.volume = 1;
      video.className = 'story-video'; video.playsInline = true;
      // Audio-only departures keep an independent image visible throughout
      // playback; video.poster can disappear as soon as audio starts.
      video.classList.toggle('story-audio-sendoff', film.sourceKind === 'audio-sendoff');
      video.preload = 'auto';
      if (film.responseSource) video.removeAttribute('poster');
      else video.poster = film.poster || poster;
      // Mount the element that already buffered during selection feedback.
      if (video.src !== film.source) video.src = film.source;
      video.setAttribute('aria-label', `${theme.title} · ${film.title}${film.sourceKind === 'audio-sendoff' ? '送行语音' : '剧情视频'}`);
      const record = media = { video, source: film.source, off: [], stage, resumeAfterPause: false, userPaused: false };
      const listen = (event, handler) => {
        video.addEventListener(event, handler);
        record.off.push(() => video.removeEventListener(event, handler));
      };
      const valid = () => media === record;
      const update = () => {
        if (!valid()) return;
        const duration = Number.isFinite(video.duration) ? Math.min(video.duration, film.duration || video.duration) : 0;
        const time = video.currentTime || 0;
        if (film.duration && time >= film.duration) { advance(); return; }
        const counter = record.stage.querySelector('[data-story-clock]');
        const seek = record.stage.querySelector('[data-story-seek]');
        const caption = record.stage.querySelector('[data-story-caption]');
        const farewellPlaying = film.blessing && record.started && time < film.blessingDuration;
        if (counter) counter.textContent = `${clock(time)} / ${duration ? clock(duration) : '--:--'}`;
        if (seek) {
          seek.value = duration ? 100 * time / duration : 0;
          seek.style.setProperty('--story-progress', `${seek.value}%`);
        }
        if (caption) caption.textContent = film.blessing ? farewellPlaying ? film.blessing : '' : film.lines[Math.min(film.lines.length - 1, Math.floor(time / (duration || 60) * film.lines.length))];
        state.time = time;
        if (Date.now() - savedAt > 3000) { savedAt = Date.now(); save(); }
      };
      listen('loadedmetadata', () => {
        if (!valid()) return;
        if (state.time > 0 && Number.isFinite(video.duration)) {
          video.currentTime = Math.min(state.time, Math.max(0, video.duration - .1));
        }
        update();
      });
      listen('timeupdate', update);
      listen('ended', () => { if (valid()) advance(); });
      const playbackUI = () => {
        if (!valid()) return;
        const button = record.stage.querySelector('[data-story-play]');
        if (!button) return;
        button.textContent = video.paused ? '▷' : 'Ⅱ';
        button.setAttribute('aria-label', video.paused ? '播放剧情' : '暂停剧情');
      };
      listen('play', playbackUI); listen('pause', playbackUI);
      listen('playing', () => { if (valid()) { record.started = true; update(); } });
      listen('canplay', () => { if (valid() && record.waitingToPlay && !record.userPaused) { record.waitingToPlay = false; void play(); } });
      listen('error', () => {
        const status = record.stage.querySelector('[data-story-status]');
        if (valid() && status) status.textContent = film.sourceKind === 'audio-sendoff' ? '送行语音未能加载，请重试播放或立即出发。' : '剧情视频未能加载，请重试播放。';
      });
      stage.querySelector('[data-story-film]').append(video);
      // Metadata may have arrived before listeners were attached.
      if (video.readyState >= 1) update();
      playbackUI();
    } else if (media) {
      media.stage = stage;
      const slot = stage.querySelector('[data-story-film]');
      if (media.video.parentElement !== slot) slot.append(media.video);
    }
    if (media && !media.userPaused) void play();
    if (media) {
      updateSoundButton(stage.querySelector('[data-story-sound]'), media.video.muted);
    }
    stage.querySelector('[data-story-play]')?.focus({ preventScroll: true });
  }
  async function play() {
    const record = media;
    if (!record || !watching()) return;
    if (document.hidden || !record.stage.isConnected || record.stage.closest('[inert]')) {
      record.resumeAfterPause = !record.userPaused;
      return;
    }
    record.resumeAfterPause = false;
    if (record.video.error) record.video.load();
    record.stage.querySelector('[data-story-status]').textContent = '';
    try { await record.video.play(); }
    catch (error) {
      if (media !== record) return;
      if (error.name === 'AbortError') {
        if (!record.userPaused && !document.hidden) record.waitingToPlay = true;
        return;
      }
      if (!record.video.paused) return;
      if (error.name === 'NotAllowedError' && !record.video.muted && !branchFor(state.branchId)?.blessing) {
        record.video.muted = true;
        updateSoundButton(record.stage.querySelector('[data-story-sound]'), true);
        return play();
      }
      const button = record.stage.querySelector('[data-story-play]');
      button.textContent = '▷'; button.setAttribute('aria-label', '播放剧情');
      record.stage.querySelector('[data-story-status]').textContent = '点击播放，继续这一幕。';
    }
  }
  function handleClick(target) {
    if (target.hasAttribute('data-story-play')) {
      if (media) {
        media.resumeAfterPause = false;
        media.userPaused = !media.video.paused;
      }
      media?.video.paused ? void play() : media?.video.pause(); return true;
    }
    if (target.hasAttribute('data-story-sound') && media) {
      media.video.muted = !media.video.muted;
      updateSoundButton(target, media.video.muted); return true;
    }
    if (target.hasAttribute('data-story-skip')) {
      advance({ skipped: true }); return true;
    }
    if (target.hasAttribute('data-monty-door')) { pickDoor(Number(target.dataset.montyDoor)); return true; }
    if (target.dataset.dramaBranch) { choose(target.dataset.dramaBranch); return true; }
    if (target.hasAttribute('data-drama-explore')) { explore(); return true; }
    return false;
  }
  function seek(value) {
    if (!media || !watching() || !Number.isFinite(media.video.duration)) return;
    const progress = Math.max(0, Math.min(100, Number(value)));
    const film = state.phase === 'branch' ? branchFor(state.branchId) : theme.opening;
    media.video.currentTime = progress / 100 * Math.min(media.video.duration, film.duration || media.video.duration);
    media.stage.querySelector('[data-story-seek]')?.style.setProperty('--story-progress', `${progress}%`);
  }
  function pause() {
    if (media && watching() && !media.video.paused) media.resumeAfterPause = true;
    media?.video.pause(); rememberTime();
  }
  document.addEventListener('visibilitychange', () => { document.hidden ? pause() : resumePlayback(); });
  window.addEventListener('blur', pause);
  window.addEventListener('focus', resumePlayback);
  window.addEventListener('pagehide', leave);
  return { setUser, selectTheme, enter, showChoices, returnToOutpost, chooseBranch: choose, leave, pause, resumePlayback, lobby, render, updateStage, mount, handleClick, seek, snapshot, updateExploration, experiment };
}
