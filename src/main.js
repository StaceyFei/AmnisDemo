import './style.css';
import { authRequest, showLogin } from './login.js';
import './qing-theme.css';
import './workspace.css';
import './game.css';
import { createMovement } from './movement.js';
import { playerBack, playerHeadBack } from './player-avatar.js';
import { divingPlayerBack } from './underwater-avatar.js';
import { createPlayerChoices } from './player-choices.js';
import './character-picker.css';
import { npcAvatar } from './npc-avatar.js';
import { createNpcMedia } from './npc-media.js';
import { createWorlds, createCustomWorld, defaultWorldId, lobbyOrder, npcStory, npcAtScene } from './config/index.js';
import { charactersFor } from './config/player-characters.js';
import { createStudioMedia } from './studio-media.js';
import './studio.css';
import './npc.css';
import { apocalypseScene } from './apocalypse-art.js';
import './apocalypse.css';
import { themedScene } from './themed-scenes.js';
import './world-themes.css';
import { expansionScene } from './expansion-scenes.js';
import { additionalScene } from './additional-scenes.js';
import { museumScene } from './museum-art.js';
import { fairytaleCover } from './fairytale-scene.js';
import './expansion.css';
import './recordings.css';
import { createTravelMedia } from './travel-media.js';
import { apiURL } from './backend.js';
import { createSeedWorld } from './seed-world.js';
import './seed-world.css';

const paths = {
  spark: '<path d="m12 3 2.4 6.6L21 12l-6.6 2.4L12 21l-2.4-6.6L3 12l6.6-2.4L12 3Z"/><path d="m20 2 .7 2.3L23 5l-2.3.7L20 8l-.7-2.3L17 5l2.3-.7L20 2Z"/>',
  globe: '<circle cx="12" cy="12" r="9"/><ellipse cx="12" cy="12" rx="4" ry="9"/><path d="M3 12h18"/>',
  compass: '<circle cx="12" cy="12" r="9"/><path d="m16 8-2 6-6 2 2-6 6-2Z"/>',
  film: '<rect x="3" y="4" width="18" height="16" rx="3"/><path d="M7 4v16M17 4v16M3 9h4M3 15h4M17 9h4M17 15h4"/>',
  people: '<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2M22 21v-2a4 4 0 0 0-3-3.9"/><circle cx="9" cy="7" r="4"/><path d="M16 3.1a4 4 0 0 1 0 7.8"/>',
  plus: '<path d="M12 5v14M5 12h14"/>',
  arrow: '<path d="M4 12h16m-6-6 6 6-6 6"/>',
  chevron: '<path d="m9 5 7 7-7 7"/>',
  back: '<path d="m12 5-7 7 7 7M5 12h15"/>',
  bell: '<path d="M18 8a6 6 0 0 0-12 0c0 7-3 7-3 9h18c0-2-3-2-3-9M10 21h4"/>',
  settings: '<path d="m9 3-.6 2.4-2.3 1L4 5.8 2 9l1.8 1.8v2.5L2 15l2 3.2 2.1-.6 2.3 1L9 21h6l.6-2.4 2.3-1 2.1.6 2-3.2-1.8-1.7v-2.5L22 9l-2-3.2-2.1.6-2.3-1L15 3H9Z"/><circle cx="12" cy="12" r="3"/>',
  help: '<circle cx="12" cy="12" r="9"/><path d="M9.5 9a2.5 2.5 0 0 1 5 .3c0 1.8-2.5 2-2.5 3.7M12 16h.01"/>',
  chat: '<path d="M21 11.5a8.5 8.5 0 0 1-8.5 8.5H3l1.9-4.5A8.5 8.5 0 1 1 21 11.5Z"/><path d="M8 10h8M8 14h5"/>',
  camera: '<path d="M14 4H9L7 7H4a2 2 0 0 0-2 2v10a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-4l-2-3Z"/><circle cx="12" cy="13" r="4"/>',
  play: '<path d="m9 5 11 7-11 7V5Z"/>',
  pin: '<path d="M20 10c0 6-8 12-8 12S4 16 4 10a8 8 0 1 1 16 0Z"/><circle cx="12" cy="10" r="2"/>',
  sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M2 12h2M20 12h2M5 5l1.5 1.5M17.5 17.5 19 19M5 19l1.5-1.5M17.5 6.5 19 5"/>',
  cloud: '<path d="M6 18a5 5 0 1 1 .5-10 7 7 0 0 1 13 3A3.5 3.5 0 0 1 19 18H6Z"/>',
  close: '<path d="m6 6 12 12M18 6 6 18"/>',
  mic: '<rect x="9" y="2" width="6" height="13" rx="3"/><path d="M5 10v2a7 7 0 0 0 14 0v-2M12 19v3M8 22h8"/>',
  send: '<path d="m22 2-7 20-4-9L2 9l20-7ZM11 13 22 2"/>',
  book: '<path d="M12 5c-3-2-6-2-10-1v15c4-1 7-1 10 1 3-2 6-2 10-1V4c-4-1-7-1-10 1v15Z"/>',
  check: '<path d="m5 12 4 4L19 6"/>',
  copy: '<rect x="8" y="8" width="13" height="13" rx="2"/><path d="M16 8V3H3v13h5"/>',
  wand: '<path d="m4 20 13-13 3 3L7 23l-3-3ZM15 9l3 3M4 3v4M2 5h4M17 2v3M21 18v4M19 20h4"/>',
  mountain: '<path d="m2 20 8-16 5 10 3-6 5 12H2ZM7 10l3 2 3-2"/>',
  heart: '<path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1.1-1.1a5.5 5.5 0 0 0-7.8 7.8L12 21l8.8-8.6a5.5 5.5 0 0 0 0-7.8Z"/>',
  trash: '<path d="M3 6h18M9 6V3h6v3M5 6l1 15h12l1-15M10 10v7M14 10v7"/>',
  upload: '<path d="M12 16V3m-5 5 5-5 5 5M4 16v5h16v-5"/>',
  crouch: '<circle cx="13" cy="5" r="2"/><path d="m12 9-3 5 6 2-3 5h7M12 9l5 4h4M9 14H4"/>',
  dodge: '<path d="m10 5 7 7-7 7M4 5l7 7-7 7M20 6v12"/>',
  sprint: '<path d="m13 3-3 8h7l-4 10M3 7h4M2 12h4M3 17h4"/>',
};
const icon = (name, cls = '') => `<svg class="icon ${cls}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${paths[name] || paths.spark}</svg>`;
const worlds = createWorlds();
function drawnScene(w, portrait = false, sceneIndex = 0) {
  if (w.theme === 'museum' && !portrait) return museumScene(Math.max(0, sceneIndex));
  if (['wild', 'fantasy', 'fairytale', 'jurassic', 'art', 'extreme'].includes(w.theme) && !portrait) return expansionScene(w.theme, sceneIndex);
  if (w.preset && sceneIndex > 0 && !portrait) return additionalScene(w.theme, sceneIndex);
  if (['palace', 'shanhai', 'space'].includes(w.theme) && !portrait) return themedScene(w.theme);
  if (w.theme === 'apocalypse' && !portrait) return apocalypseScene();
  if (portrait) return `<div class="drawn-character character-${w.theme}" aria-label="${w.npc}风格化人物示意"><div class="character-halo"></div><div class="character-hair"></div><div class="character-face"><i></i><i></i><span></span></div><div class="character-neck"></div><div class="character-coat"><div></div></div><div class="portrait-frame"></div><span class="character-caption">CHARACTER STUDY / ${w.number}</span></div>`;
  const theme = w.theme;
  const door = { baker:'221B', palace:'天宫', shanhai:'长安', qing:'宫门' }[theme];
  const address = { baker:'BAKER STREET', palace:'ABOVE THE CLOUDS', shanhai:'MOUNTAINS & SEAS', qing:'FORBIDDEN CITY' }[theme];
  return `<div class="drawn-world world-${theme}" aria-label="${w.title}原创建筑插画"><div class="art-moon"></div><div class="art-far-house"></div><div class="art-house"><div class="art-cornice"></div><div class="art-windows">${'<i></i>'.repeat(6)}</div><div class="art-door"><span>${door}</span><i></i><b></b></div><div class="art-step"></div></div><div class="art-lamp"><i></i><span></span></div><div class="art-street"></div><div class="art-fog"></div><span class="art-address">${address}<br><i>${theme==='baker'?'LONDON · 1891':'DREAM CRAFT'}</i></span></div>`;
}
function resolveImage(img) {
  if (!(img instanceof HTMLImageElement)) return;
  if (img.classList.contains('character-design-image')) {
    const loaded = img.naturalWidth > 0;
    img.parentElement.classList.toggle('design-loaded', loaded);
    const status = img.parentElement.querySelector('.character-design-status');
    if (status) status.textContent = loaded ? '' : '设计图暂时无法加载';
    return;
  }
  const isDefault = img.complete && img.naturalWidth === 1832 && img.naturalHeight === 1832;
  if (!isDefault && img.naturalWidth > 0) return;
  const query = new URL(img.src).searchParams;
  const portrait = query.get('image_size') === 'portrait_4_3';
  const prompt = query.get('prompt');
  const w = worlds.find(w => portrait ? prompt === w.portrait : [w.prompt, w.coverPrompt, ...(w.otherScenePrompts || [])].includes(prompt));
  if (!w || img.parentElement.querySelector('.drawn-world,.drawn-character')) return;
  img.style.display = 'none';
  img.parentElement.classList.add('has-drawn-art');
  const cover = prompt === w.coverPrompt;
  img.parentElement.insertAdjacentHTML('afterbegin', cover && w.id === 'fairytale' ? fairytaleCover() : drawnScene(w, portrait, [w.prompt, ...(w.otherScenePrompts || [])].indexOf(prompt)));
}
document.addEventListener('load', e => { if(e.target instanceof HTMLImageElement) resolveImage(e.target); }, true);
document.addEventListener('error', e => { if(e.target instanceof HTMLImageElement) resolveImage(e.target); }, true);

let selected = worlds.find(w => w.id === defaultWorldId);
const defaultWorld = selected;
let referenceDraft = [];
let deletingWorldId = null;
let deletingPhotoId = null;
let page = 'worlds';
let activeTab = 'all';
let dialog = null;
let scene = 0;
let gender = 'female';
let activeWorldId = null;
let captures = [];
let questState = 'offered';
let npcQuests = {};
let sceneCameras = {};
let overlayPanel = null;
let expandedPhotoId = null;
let photoPriorFocus;
let lastSurface = null;
let lastPanel = null;
const sessions = new Map();
const playerChoices = createPlayerChoices();
let characterDraft = null;
let toastTimer;
const saved = [];
const app = document.querySelector('#app');
let loggedIn = false;
let currentUsername = '';
const npcMedia = createNpcMedia();
const studioMedia = createStudioMedia();
const travelMedia = createTravelMedia({ onChange: updateTravelUI, onMessage: message => toast(message) });
const playerSettings = () => ({ theme: selected.theme, gender });
const currentNpc = () => npcAtScene(selected, scene);
const conversationWorld = () => {
  const story = npcStory(selected, scene), character = currentNpc();
  return { id: selected.id, characterId: character.characterId, npc: character.npc, role: character.role, greeting: character.greeting,
    backgroundSource: character.conversationBackgroundSource,
    context: `${selected.title}；当前位置：${selected.spots[scene]}。${story.background}。${story.traits}。委托：${story.task}。目标：${story.objective}。当前委托状态：${questState}` };
};
const sceneImage = (index = scene) => selected.sceneImages?.[index] || selected.image;
const seedWorld = createSeedWorld({ onChange: updateSeedWorldUI, onMessage: message => toast(message) });
const movement = createMovement({
  canMove: () => page === 'explore' && !!activeWorldId && !seedWorld.ownsInput && !dialog && !overlayPanel && !travelMedia.pending && !document.hidden && document.hasFocus(),
  onStop: () => persistSession(),
  getNpcPosition: () => activeWorldId ? { x: .18, z: .58 } : null,
  onEncounter: () => showDialog('chat'),
});
const escapeHTML = s => String(s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));

function seedWorldPaused() {
  return page !== 'explore' || !!dialog || !!overlayPanel || travelMedia.pending || document.hidden || !document.hasFocus();
}
function updateSeedWorldUI() {
  const stage = document.querySelector('.game-stage');
  if (!stage) return;
  const state = seedWorld.snapshot();
  const ownsInput = seedWorld.ownsInput;
  stage.classList.toggle('seed-controls-world', ownsInput);
  stage.classList.toggle('seed-has-frame', !!state?.hasFrame && state.status === 'connected');
  const controls = stage.querySelector('.seed-world-controls');
  if (!controls) return;
  controls.hidden = !state?.bound;
  controls.querySelector('.seed-world-status').textContent = state?.message || '第一人称探索 · 每次最多 60 秒';
  const start = controls.querySelector('[data-action="seed-start"]');
  start.hidden = state?.status === 'connected';
  start.disabled = !state?.available || state?.busy || state?.status === 'connecting';
  start.textContent = state?.status === 'connecting' ? '正在连接…' : ['failed', 'ended'].includes(state?.status) ? '重新进入' : '进入实时世界';
  const view = controls.querySelector('[data-action="seed-view"]');
  view.hidden = state?.status !== 'connected';
  view.textContent = state?.viewEnabled ? '鼠标视线：开' : '鼠标视线：关';
  view.setAttribute('aria-pressed', String(!!state?.viewEnabled));
  const stop = controls.querySelector('[data-action="seed-stop"]');
  stop.hidden = state?.status !== 'connected';
  stop.disabled = !!state?.busy;
  controls.querySelector('.seed-world-prompt').hidden = state?.status !== 'connected';
  const hint = stage.querySelector('.npc-approach-hint');
  if (ownsInput && hint) hint.textContent = '交谈 · E';
  if (ownsInput) movement.stop();
  else movement.resume();
}
function approachNpc() {
  if (seedWorld.ownsInput) showDialog('chat');
  else movement.approachNpc();
}
document.addEventListener('visibilitychange', () => seedWorld.setPaused(seedWorldPaused()));
window.addEventListener('focus', () => seedWorld.setPaused(seedWorldPaused()));

function persistSession() {
  if (!activeWorldId) return;
  if (selected.sceneNpcs) npcQuests[scene] = questState;
  const position = movement.snapshot();
  sceneCameras[scene] = position.camera;
  sessions.set(activeWorldId, { scene, gender, movement: position, sceneCameras: { ...sceneCameras }, captures: [...captures], questState, npcQuests: { ...npcQuests } });
}

function enterWorld(id) {
  const world = worlds.find(w => w.id === id);
  if (!world) return;
  if (world.conversationFirstFrameSource) {
    const firstFrame = new Image();
    firstFrame.src = world.conversationFirstFrameSource;
  }
  travelMedia.leave();
  persistSession();
  movement.stop();
  selected = world;
  dialog = null;
  overlayPanel = null;
  const choice = playerChoices.get(id) || (id === 'wild' ? playerChoices.get('jurassic') || playerChoices.get('space') : undefined);
  if (choice && !playerChoices.get(id)) playerChoices.set(id, choice);
  if (!choice) {
    activeWorldId = null;
    characterDraft = null;
    if (page !== 'worlds') {
      page = 'worlds';
      render();
    }
    showDialog('character');
    return;
  }
  characterDraft = null;
  activeWorldId = id;
  const session = sessions.get(id);
  scene = session?.scene ?? 0;
  sceneCameras = { ...(session?.sceneCameras ?? {}) };
  movement.restore(session?.movement || { camera: selected.sceneCameraModes?.[scene] || 'follow' });
  gender = choice;
  captures = [...(session?.captures ?? [])];
  questState = session?.questState ?? 'offered';
  npcQuests = { ...(session?.npcQuests ?? {}) };
  dialog = null;
  overlayPanel = null;
  page = 'explore';
  persistSession();
  render();
  window.scrollTo(0, 0);
}

function navigate(nextPage) {
  if (!['worlds', 'memories'].includes(nextPage) && !activeWorldId) return;
  if (nextPage === 'studio') { openPanel(nextPage); return; }
  persistSession();
  dialog = null;
  overlayPanel = null;
  page = nextPage;
  characterDraft = null;
  if (nextPage === 'worlds') { travelMedia.leave(); activeWorldId = null; }
  render();
  window.scrollTo(0, 0);
}

function worldCard(w) {
  const played = !!playerChoices.get(w.id);
  return `<article class="portal-card ${w.id===defaultWorldId?'default-portal':''}" data-world-card="${w.id}">
    <img class="portal-image" src="${w.coverImage || w.image}" alt="${escapeHTML(w.title)}的世界风景"/>
    <div class="portal-shade"></div><div class="portal-top"><span>${w.tag}${w.id===defaultWorldId?' / 默认世界':''}</span><div class="portal-tools"><button class="portal-delete" data-delete-world="${w.id}" aria-label="删除世界：${escapeHTML(w.title)}" title="删除世界">${icon('trash')}</button><button class="portal-save ${saved.includes(w.id)?'is-saved':''}" data-save-world="${w.id}" aria-label="${saved.includes(w.id)?'取消收藏':'收藏'}${escapeHTML(w.title)}" aria-pressed="${saved.includes(w.id)}">${icon('heart')}</button></div></div>
    <div class="portal-copy"><span class="portal-number">${w.number} / ${w.short}</span><h2>${escapeHTML(w.title)}</h2><p>${w.vignette}</p><button class="portal-enter" data-enter-world="${w.id}" aria-label="${played?'继续旅程':'进入世界'}：${escapeHTML(w.title)}"><span>${played?'继续旅程':'进入世界'}</span><span class="portal-enter-arrow">${icon('arrow')}</span></button><span class="portal-progress">${played?sessions.has(w.id)?`已记录 ${sessions.get(w.id).captures.length} 个片段`:'形象已保存':w.preset?'预设世界':'我的世界'}</span></div>
  </article>`;
}

function worldHome() {
  const rank = w => ['fairytale', 'art'].includes(w.id) ? lobbyOrder.indexOf(w.id) + 1 : lobbyOrder.includes(w.id) ? lobbyOrder.indexOf(w.id) : lobbyOrder.length - 2;
  const ordered = [...worlds].sort((a, b) => rank(a) - rank(b));
  const list = activeTab === 'favorites' ? ordered.filter(w => saved.includes(w.id)) : ordered;
  return `<main class="world-lobby" ${dialog || overlayPanel?'inert':''}>
    <div class="lobby-backdrop" aria-hidden="true"></div>
    <header class="lobby-header"><div class="game-brand"><span>${icon('spark')}</span><div>dream<span>craft</span><small>造梦空间</small></div></div><div class="lobby-actions">${personalMenu()}</div></header>
    <section class="lobby-content"><div class="lobby-heading"><div><p>WORLD SELECT</p><h1>选择你的世界</h1></div><div class="lobby-filters" role="tablist" aria-label="世界筛选"><button role="tab" aria-selected="${activeTab==='all'}" class="${activeTab==='all'?'active':''}" data-tab="all">全部世界 <span>${worlds.length}</span></button><button role="tab" aria-selected="${activeTab==='favorites'}" class="${activeTab==='favorites'?'active':''}" data-tab="favorites">${icon('heart')}收藏 <span>${saved.length}</span></button></div></div>
    <div class="portal-track">${list.length?list.map(worldCard).join(''):`<div class="lobby-empty">${icon(activeTab==='favorites'?'heart':'globe')}${activeTab==='favorites'?'还没有收藏的世界。':'还没有世界，创建一个属于你的梦世界吧。'}</div>`}</div>
    <div class="lobby-bottom"><span>选择一个世界，开启或继续你的旅程</span>${list.length>4?`<div><button class="game-icon-button" data-action="portal-prev" aria-label="查看前面的世界">${icon('back')}</button><button class="game-icon-button" data-action="portal-next" aria-label="查看后面的世界">${icon('arrow')}</button></div>`:'<span>✧</span>'}</div>
    <section class="lobby-create-section" aria-labelledby="create-world-heading"><div><h2 id="create-world-heading">创建你的世界</h2><p>一句话，开启属于你的新旅程。</p></div><button class="lobby-create" data-action="create">${icon('plus')}创建世界${icon('arrow')}</button></section>
    </section>
    <div class="lobby-utility"><button class="help-entry" data-action="help" aria-label="使用说明" title="使用说明">${icon('help')}<span>使用说明</span></button><span>概念体验 · 世界模型待接入</span></div>
    <footer class="lobby-powered"><span>POWERED BY AMNIS</span><small>世界模型的实时传输与渲染，由 火山引擎 Amnis 实时多模态平台支持</small></footer>
  </main>`;
}

function characterPicker() {
  const characters = charactersFor(selected.theme);
  return `<div class="character-picker">
    <header class="character-picker-header"><span>${escapeHTML(selected.title)}</span></header>
    <section class="character-picker-content"><div class="character-picker-intro"><span>YOUR WORLD, YOUR CHARACTER</span><h2 id="character-picker-heading" tabindex="-1">在这里，你是谁？</h2><p id="character-picker-description">挑选你的形象，开启${escapeHTML(selected.title)}的旅程。</p></div>
    <div class="entry-character-options" role="group" aria-label="选择世界形象">${characters.map(item => `<button class="entry-character-option" data-entry-gender="${item.gender}" aria-pressed="${characterDraft===item.gender}" aria-label="选择${escapeHTML(item.name)}">
      <span class="entry-character-design"><img class="character-design-image" src="${apiURL(`/api/editing?theme=${encodeURIComponent(selected.theme)}&gender=${item.gender}`)}" alt="${escapeHTML(item.name)}设计图" width="1280" height="1280" decoding="async"/><span class="character-design-status">加载设计图…</span></span>
      <span class="entry-character-info"><strong>${escapeHTML(item.name)}</strong><span class="entry-character-check">${icon('check')}</span></span>
    </button>`).join('')}</div>
    <footer class="character-picker-footer"><p>旅程中可随时在「我的形象」里更换</p><button class="character-picker-confirm" data-action="confirm-character" ${characterDraft?'':'disabled'}><span>${characterDraft?'以此形象进入世界':'先选择你的形象'}</span>${icon('arrow')}</button></footer></section>
  </div>`;
}

function explorePage() {
  return `<main class="game-stage" data-world-id="${selected.id}" data-art-style="${selected.artStyle || ''}" data-player-theme="${selected.theme}" data-scene-theme="${selected.sceneThemes?.[scene] || selected.theme}" data-player-gender="${gender}" aria-label="${escapeHTML(selected.title)}探索场景" tabindex="0" ${overlayPanel||dialog?'inert':''}>
    <div class="game-scene-view"><img class="game-scene-image" src="${sceneImage()}" alt="${escapeHTML(selected.title)}场景"/></div><div class="game-scene-shade"></div>
    <div class="seed-world-slot" data-seed-world-slot></div>
    <aside class="seed-world-controls" hidden aria-label="实时世界">
      <div class="seed-world-actions"><button data-action="seed-start">进入实时世界</button><button data-action="seed-view" hidden aria-pressed="true">鼠标视线：开</button><button data-action="seed-stop" hidden>结束体验</button></div>
      <span class="seed-world-status" role="status"></span>
      <form class="seed-world-prompt" hidden><input name="instruction" aria-label="世界指令" placeholder="例如：推开青铜门" maxlength="2000" autocomplete="off"/><button type="submit">发送</button></form>
    </aside>
    <header class="game-hud-top"><div class="hud-world"><button class="game-icon-button" data-page="worlds" aria-label="返回世界大厅">${icon('back')}</button><div><span>${selected.short}</span><h1>${escapeHTML(selected.title)}</h1></div></div><div class="hud-right"><span class="hud-weather">${icon(['qing','shanhai'].includes(selected.theme)?'sun':'cloud')}${selected.sceneWeathers?.[scene] || selected.weather}</span><button class="hud-invite" data-action="invite">${icon('people')}<span>邀请好友</span></button>${personalMenu()}</div></header>
    <div class="view-switch" role="group" aria-label="视角模式"><div class="view-options">${[['follow','追随视角','从玩家背后探索世界'],['first','第一视角','贴近玩家视线'],['cinematic','电影运镜','自动缓慢推移与构图'],['free','自由视角','显示玩家，拖动画面取景']].map(([mode,label,description])=>`<button data-camera="${mode}" aria-pressed="false" title="${description}"><span>${label}</span></button>`).join('')}</div></div><span class="free-view-hint">拖动画面 · 自由取景</span>
    <section class="story-hud"><span>${icon('book')}${questState==='active'?'当前任务':questState==='completed'?'委托已完成':'当前故事'}</span><h2>${questState==='offered'&&!selected.sceneNpcs?selected.vignette:escapeHTML(npcStory(selected, scene).task)}</h2><p>${questState==='active'?escapeHTML(npcStory(selected, scene).objective):questState==='completed'?'你已记录目的地的景色，继续探索新的故事吧。':selected.sceneNpcs||scene===0?'与'+currentNpc().npc+'交谈，了解这里发生的故事。':'探索'+selected.spots[scene]+'，或记录沿途的瞬间。'}</p></section>
    <button class="npc-presence" data-action="chat" aria-label="上前和${escapeHTML(currentNpc().npc)}攀谈"><span class="npc-standing">${npcAvatar(currentNpc().avatarTheme || selected.theme, false, scene, currentNpc())}</span><span class="npc-ground-shadow"></span><span class="npc-name">${escapeHTML(currentNpc().npc)}<small class="npc-approach-hint">上前攀谈 · E</small></span></button>
    ${selected.sceneThemes?.[scene] === 'underwater' ? divingPlayerBack(gender) : playerBack(selected.theme, gender)}
    <button class="minimap-trigger" data-panel="map" aria-label="打开场景地图"><span class="minimap-orbit">${icon('compass')}</span><span class="minimap-label"><small>当前地点</small><strong>${selected.spots[scene]}</strong><span><kbd>M</kbd>地图</span></span></button>
    <div class="game-dock" role="group" aria-label="游戏快捷操作"><button data-panel="studio" aria-keyshortcuts="c"><span class="dock-icon">${icon('wand')}</span><span>我的形象</span><kbd aria-hidden="true">C</kbd></button><button data-action="capture" aria-keyshortcuts="f"><span class="dock-icon">${icon('camera')}</span><span>记录瞬间</span><kbd aria-hidden="true">F</kbd></button></div>
    <div class="movement-hud"><div class="movement-keyboard"><div class="movement-keys" role="group" aria-label="按住方向按钮移动">${[['w','前进','↑'],['a','左移','←'],['s','后退','↓'],['d','右移','→']].map(([key,label,arrow])=>`<button data-move="${key}" aria-label="${label}" aria-keyshortcuts="${key}"><span>${arrow}</span><kbd>${key.toUpperCase()}</kbd></button>`).join('')}</div></div><div class="virtual-joystick" data-move-pad role="group" aria-label="拖动摇杆前后左右移动"><span class="joystick-thumb"></span><span class="joystick-label">移动</span></div><div class="action-controls" role="group" aria-label="角色动作"><button class="jump-control" data-jump aria-label="跳跃" aria-keyshortcuts="Space"><span>跳跃</span><kbd>SPACE</kbd></button>${[['crouch','下蹲','Z'],['dodge','闪避','Q'],['sprint','加速','Shift']].map(([kind,label,key])=>`<button class="motion-control" data-motion="${kind}" aria-label="${label}" aria-keyshortcuts="${key}" ${['crouch','sprint'].includes(kind)?'aria-pressed="false"':''}><span>${label}</span><kbd>${key.toUpperCase()}</kbd></button>`).join('')}<span class="motion-status" role="status"></span></div></div>
    <div class="game-bottom-meta"><span>Dream Craft</span><button class="help-entry" data-action="help" aria-label="使用说明" title="使用说明">${icon('help')}<span>使用说明</span></button></div>
  </main>`;
}

function gamePanel() {
  if (!overlayPanel) return '';
  const title = { studio:'玩家形象', memories:'梦境碎片', map:'场景地图' }[overlayPanel];
  const map = `<div class="map-content"><span class="map-subtitle">${escapeHTML(selected.title)} · 选择下一站</span><div class="map-route">${selected.spots.map((spot,i)=>`<button class="map-stop map-stop-${i} ${scene===i?'active':''}" data-scene="${i}"><span>${icon(scene===i?'pin':'compass')}</span><strong>${spot}</strong><small>${scene===i?'当前位置':'前往这里'}</small></button>`).join('')}</div><p>地点切换为场景概念示意</p></div>`;
  const content = overlayPanel==='studio'?studioPage():overlayPanel==='memories'?memoriesPage():map;
  return `<div class="game-panel-layer"><button class="game-panel-backdrop" data-action="close-panel" aria-label="关闭面板，返回探索" tabindex="-1"></button><section class="game-panel ${overlayPanel}-game-panel ${overlayPanel!==lastPanel?'panel-arrive':''}" role="dialog" aria-modal="true" aria-label="${title}" tabindex="-1"><header class="game-panel-header"><span>${icon(overlayPanel==='studio'?'wand':overlayPanel==='map'?'compass':'film')}${title}</span><button class="game-panel-close" data-action="close-panel" aria-label="关闭面板，返回探索">${icon('close')}<kbd>ESC</kbd></button></header><div class="game-panel-scroll">${content}</div></section></div>`;
}

function openPanel(type) {
  if (type === 'memories') { navigate('memories'); return; }
  if (!activeWorldId && type !== 'memories') return;
  closePersonalMenu();
  persistSession();
  overlayPanel = type;
  render();
}

function closePanel() {
  closePhoto();
  const previous = overlayPanel;
  overlayPanel = null;
  persistSession();
  render();
  (document.querySelector(`[data-panel="${previous}"]`) || document.querySelector('.personal-menu summary'))?.focus();
}

function studioPage() {
  const characters = charactersFor(selected.theme);
  const character = characters.find(item => item.gender === gender);
  return `<main class="content session-content appearance-studio"><div class="subpage-intro"><div><h1>我的形象</h1><p class="intro-description">${escapeHTML(selected.title)} · 在这个世界，换一种模样。</p></div><span class="workspace-status">当前世界专属</span></div>
  <div class="studio-layout"><section class="player-video-preview" aria-label="玩家本人的视频预览"><div class="player-preview-grid">
    <div class="player-video-card"><div class="video-card-label"><strong>摄像头预览</strong><span>真人输入</span></div><div class="player-video-surface source-surface"><video muted autoplay playsinline aria-label="你的实时摄像头画面"></video><div class="studio-camera-placeholder"><button type="button" class="studio-camera-enable" data-action="enable-studio-media">${icon('camera')}<span>开启摄像头预览</span></button></div><span class="video-surface-label studio-camera-status" role="status">摄像头未开启</span></div></div>
    <div class="player-video-card"><div class="video-card-label"><strong>世界形象</strong><span>角色预览</span></div><div class="player-video-surface output-surface"><div class="studio-editing-video" aria-label="当前世界中的实时角色画面"></div><div class="studio-editing-placeholder"><img class="character-design-image" src="${apiURL(`/api/editing?theme=${encodeURIComponent(selected.theme)}&gender=${gender}`)}" alt="${escapeHTML(character.name)}设计图预览" width="1280" height="1280" decoding="async"/><span class="character-design-status">加载设计图…</span></div><div class="studio-output-label"><strong data-studio-character>${escapeHTML(character.name)}</strong><span class="studio-output-status" role="status">角色设计图</span></div></div></div>
    </div><div class="studio-preview-footer"><p>面向镜头，露出上半身。角色会跟随你的动作。<br>关闭面板即结束预览。</p><button class="text-button" data-action="retry-studio-media" hidden>重试预览 ${icon('arrow')}</button></div></section>
  <aside class="studio-panel"><span class="character-eyebrow">WORLD CHARACTER</span><h2>选择角色</h2><p>成为这个世界中的你</p>
  <div class="character-options" role="group" aria-label="角色形象">${characters.map(item => `<button data-player-gender="${item.gender}" aria-pressed="${gender === item.gender}" class="${gender === item.gender ? 'active' : ''}"><span class="character-design"><img class="character-design-image" src="${apiURL(`/api/editing?theme=${encodeURIComponent(selected.theme)}&gender=${item.gender}`)}" alt="${escapeHTML(item.name)}设计图" width="128" height="172" decoding="async"/><span class="character-design-status">加载设计图…</span></span><span class="character-option-info"><span class="character-option-name">${escapeHTML(item.name)}</span>${icon('check')}</span></button>`).join('')}</div>
  <p class="character-description">${escapeHTML(character.description)}</p>
  <p class="studio-background-note">${icon('pin')}背景 · ${escapeHTML(selected.spots[scene])}</p>
  <button type="button" class="studio-save-button" data-action="save-player-appearance">${icon('check')}<span>保存形象</span></button>
  <p class="studio-saved-note">保存后返回探索，结束预览。</p></aside></div></main>`;
}

const durationLabel = ms => `${String(Math.floor(ms / 60000)).padStart(2, '0')}:${String(Math.floor(ms / 1000) % 60).padStart(2, '0')}`;
function personalMenu() {
  return `<button class="game-icon-button memory-entry" data-page="memories" aria-label="梦境碎片" title="梦境碎片" aria-keyshortcuts="v">${icon('book')}</button><span class="account-entry" aria-label="当前账户 ${escapeHTML(currentUsername)}" title="${escapeHTML(currentUsername)}"><span class="game-player-avatar">${escapeHTML([...currentUsername][0]?.toUpperCase() || 'U')}</span></span><button class="account-logout" data-action="logout">退出登录</button>`;
}
function closePersonalMenu() { document.querySelector('.personal-menu')?.removeAttribute('open'); }
function captureMeta() { return { worldId: activeWorldId, worldTitle: selected.title, spot: selected.spots[scene], scene }; }
function updateTravelUI() {
  seedWorld.setPaused(seedWorldPaused());
  document.querySelectorAll('[data-memory-count]').forEach(el => { el.textContent = travelMedia.records.length; });
  document.querySelectorAll('[data-action="capture"]').forEach(el => { el.disabled = travelMedia.pending; });
  // A successful photo can satisfy a scene quest; video recordings never do.
  if (activeWorldId) {
    captures = [...new Set(travelMedia.records.filter(item => item.kind === 'photo' && item.worldId === activeWorldId).map(item => item.scene))];
    if (questState === 'active' && captures.includes(npcStory(selected, scene).targetScene)) {
      questState = 'completed';
      const story = document.querySelector('.story-hud');
      if (story) { story.querySelector('span').innerHTML = `${icon('book')}委托已完成`; story.querySelector('p').textContent = '你已记录目的地的景色，继续探索新的故事吧。'; }
    }
    persistSession();
  }
  if (page === 'memories') {
    const container = document.querySelector('.memory-page-content');
    const signature = travelMedia.records.map(item => item.id).join(',');
    if (container && container.dataset.mediaSignature !== signature) {
      container.innerHTML = memoriesPage(); container.dataset.mediaSignature = signature;
    }
  }
}
function memoriesPage() {
  const list = [...travelMedia.records].sort((a,b) => b.createdAt - a.createdAt);
  const groups = new Map();
  list.forEach(item => {
    const date = new Date(item.createdAt);
    const day = `${date.getFullYear()}-${date.getMonth() + 1}-${date.getDate()}`;
    const key = JSON.stringify([day, item.worldId, item.spot]);
    if (!groups.has(key)) groups.set(key, { day, date, items: [] });
    groups.get(key).items.push(item);
  });
  const stops = [...groups.values()].map((group, index) => ({ ...group, id: `memory-stop-${index}` }));
  const counts = items => [
    items.filter(item => item.kind === 'photo').length ? `${items.filter(item => item.kind === 'photo').length} 张照片` : '',
    items.filter(item => item.kind === 'video').length ? `${items.filter(item => item.kind === 'video').length} 段录屏` : '',
  ].filter(Boolean).join(' · ');
  const dateLabel = date => date.toLocaleDateString('zh-CN', { month: 'long', day: 'numeric' });
  const timeline = stops.map((stop, index) => {
    const item = stop.items[0];
    const newDay = index === 0 || stops[index - 1].day !== stop.day;
    return `${newDay ? `<div class="archive-timeline-date"><span>${dateLabel(stop.date)}</span><small>${stop.date.getFullYear()}</small></div>` : ''}<a class="archive-timeline-stop" href="#${stop.id}" data-memory-stop="${stop.id}" ${index === 0 ? 'aria-current="location"' : ''}><span class="archive-timeline-dot"></span><span><small>${escapeHTML(item.worldTitle)}</small><strong>${escapeHTML(item.spot)}</strong><em>${stop.items.length} 枚碎片</em></span></a>`;
  }).join('');
  const mediaItem = item => `<article class="archive-item">${item.kind === 'photo' ? `<button class="memory-photo-thumbnail" data-photo-id="${item.id}" aria-label="放大照片：${escapeHTML(item.spot)}" aria-haspopup="dialog"><img src="${item.url}" alt="${escapeHTML(item.spot)}的梦境照片" loading="lazy"/></button>` : `<video src="${item.url}" controls playsinline preload="metadata" aria-label="${escapeHTML(item.spot)}的录屏"></video>`}<footer><div><strong>${item.kind === 'photo' ? '照片' : '探索录屏'}</strong><small>${new Date(item.createdAt).toLocaleTimeString('zh-CN', { hour:'2-digit', minute:'2-digit' })}${item.kind === 'video' ? ` · ${durationLabel(item.duration)}` : ''}</small></div><div class="archive-item-actions"><a href="${item.url}" download="${escapeHTML(item.worldTitle)}-${item.createdAt}.${item.kind === 'photo' ? 'png' : item.blob.type.includes('mp4') ? 'mp4' : 'webm'}" aria-label="下载${escapeHTML(item.spot)}的${item.kind === 'photo' ? '照片' : '录屏'}">下载 ${icon('arrow')}</a>${item.kind === 'photo' ? `<button class="memory-photo-delete" data-delete-photo="${item.id}" aria-label="删除照片：${escapeHTML(item.spot)}" title="删除照片">${icon('trash')}</button>` : ''}</div></footer></article>`;
  return `<main class="travel-archive"><div class="archive-intro"><div><span class="archive-eyebrow">DREAM FRAGMENTS</span><h1>梦境碎片</h1><p>把梦里的片刻，留在这里。</p></div><span class="archive-total">${list.length} 枚碎片${list.length ? `<small>${new Set(list.map(item => item.worldId)).size} 个世界 · ${new Set(stops.map(stop => stop.day)).size} 天探索</small>` : ''}</span></div>${list.length ? `<div class="archive-layout"><aside class="archive-sidebar"><span class="archive-index-label">梦境足迹 <small>最近留下</small></span><nav class="archive-timeline" aria-label="按日期与地点浏览梦境碎片">${timeline}</nav></aside><div class="archive-entries">${stops.map(stop => `<section class="archive-world" id="${stop.id}" tabindex="-1" aria-labelledby="${stop.id}-title"><div class="archive-entry-meta"><span>${icon('pin')}${escapeHTML(stop.items[0].worldTitle)}</span><time datetime="${stop.date.toISOString()}">${stop.date.getFullYear()}年${dateLabel(stop.date)}</time></div><div class="archive-world-heading"><h2 id="${stop.id}-title">${escapeHTML(stop.items[0].spot)}</h2><span>${counts(stop.items)}</span></div><div class="archive-grid">${stop.items.map(mediaItem).join('')}</div></section>`).join('')}<p class="archive-storage-note">沿着时间，重拾每一枚亲历的梦境碎片。</p></div></div>` : `<div class="archive-empty">${icon('book')}<h2>留下一枚属于你的梦境碎片</h2><p>进入世界，点击右下角「记录瞬间」，留住梦里的画面。<br>系统提供的探索录屏也会按世界收录在这里。</p></div>`}</main>`;
}

function memorySurface() {
  return `<div class="memory-page"><header class="memory-page-header"><button class="memory-return" data-page="${activeWorldId ? 'explore' : 'worlds'}">${icon('back')}<span>${activeWorldId ? '返回探索' : '返回世界大厅'}</span></button><span>${escapeHTML(currentUsername)} · 梦境碎片</span></header><div class="memory-page-content">${memoriesPage()}</div></div><div id="photo-root"></div>`;
}

let memoryScrollFrame = 0;
window.addEventListener('scroll', () => {
  if (page !== 'memories' || memoryScrollFrame) return;
  memoryScrollFrame = requestAnimationFrame(() => {
    memoryScrollFrame = 0;
    const stops = [...document.querySelectorAll('.archive-world')];
    const atEnd = window.scrollY > 0 && window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 2;
    const active = atEnd ? stops.at(-1) : stops.find(stop => stop.getBoundingClientRect().bottom > 180) || stops.at(-1);
    document.querySelectorAll('[data-memory-stop]').forEach(link => {
      if (link.dataset.memoryStop === active?.id) link.setAttribute('aria-current', 'location');
      else link.removeAttribute('aria-current');
    });
  });
}, { passive: true });

function showPhoto(id) {
  const item = travelMedia.records.find(record => record.id === id && record.kind === 'photo');
  if (!item || page !== 'memories' || dialog) return;
  closePhoto();
  expandedPhotoId = id;
  photoPriorFocus = document.activeElement;
  document.querySelector('.memory-page').inert = true;
  document.querySelector('#photo-root').insertAdjacentHTML('beforeend', `<section class="memory-photo-viewer" role="dialog" aria-modal="true" aria-label="${escapeHTML(item.spot)}照片预览"><button class="memory-photo-backdrop" data-action="close-photo" aria-label="缩小照片" tabindex="-1"></button><button class="memory-photo-close" data-action="close-photo" aria-label="关闭照片预览">${icon('close')}</button><button class="memory-photo-expanded" data-action="close-photo" aria-label="缩小照片：${escapeHTML(item.spot)}"><img src="${item.url}" alt="${escapeHTML(item.worldTitle)} · ${escapeHTML(item.spot)}"/><span>点击照片缩小</span></button></section>`);
  document.querySelector('.memory-photo-expanded').focus({ preventScroll: true });
}

function closePhoto() {
  if (!expandedPhotoId) return;
  expandedPhotoId = null;
  document.querySelector('.memory-photo-viewer')?.remove();
  const panel = document.querySelector('.memory-page');
  if (panel) panel.inert = !!dialog;
  if (photoPriorFocus?.isConnected) photoPriorFocus.focus({ preventScroll: true });
  else panel?.focus({ preventScroll: true });
  photoPriorFocus = null;
}

function render() {
  if (!loggedIn) return;
  closePhoto();
  npcMedia.stop();
  studioMedia.stop();
  movement.stop();
  document.documentElement.style.setProperty('--accent', activeWorldId?selected.color:'#31584b');
  document.documentElement.style.setProperty('--accent-soft', activeWorldId?selected.light:'#e8eee8');
  const surface = page === 'memories' ? 'memories' : activeWorldId || 'lobby';
  const changed = surface !== lastSurface;
  const panelChanged = overlayPanel !== lastPanel;
  const scroll = document.querySelector('.game-panel-scroll')?.scrollTop || 0;
  const focusedGender = document.activeElement?.dataset?.playerGender;
  app.innerHTML = `<div class="game-app ${changed?'surface-arrive':''}">${page === 'memories' ? memorySurface() : `${activeWorldId?explorePage():worldHome()}${gamePanel()}`}</div><div id="modal-root"></div><div class="toast" role="status" id="toast"></div>`;
  lastSurface = surface;
  lastPanel = overlayPanel;
  updateTravelUI();
  movement.mount(document.querySelector('.game-stage'));
  seedWorld.mount(document.querySelector('.game-stage'), { worldId: activeWorldId, scene, paused: seedWorldPaused() });
  if (page === 'memories') document.querySelector('.memory-return')?.focus({ preventScroll: true });
  const portals = document.querySelector('.portal-track');
  if (portals) {
    portals.addEventListener('wheel', event => {
      if (event.ctrlKey || !event.deltaY || Math.abs(event.deltaX) >= Math.abs(event.deltaY) || portals.closest('[inert]')) return;
      const delta = event.deltaY * (event.deltaMode === 1 ? 24 : event.deltaMode === 2 ? portals.clientWidth : 1);
      const max = portals.scrollWidth - portals.clientWidth;
      if (max <= 0 || (delta > 0 && portals.scrollLeft >= max - 1) || (delta < 0 && portals.scrollLeft <= 1)) return;
      event.preventDefault();
      // Wheel movement stays continuous instead of snapping back after small deltas.
      portals.classList.add('is-wheel-scrolling');
      portals.scrollBy({ left: delta, behavior: 'instant' });
    }, { passive: false });
    portals.addEventListener('pointerdown', event => {
      if (event.pointerType === 'touch') portals.classList.remove('is-wheel-scrolling');
    });
  }
  document.querySelectorAll('img').forEach(img => { if(img.complete) resolveImage(img); });
  if (overlayPanel) {
    if (!panelChanged) document.querySelector('.game-panel-scroll').scrollTop = scroll;
    if (focusedGender !== undefined && !panelChanged) document.querySelector(`[data-player-gender="${focusedGender}"]`)?.focus();
    else document.querySelector('.game-panel')?.focus();
  }
  if (dialog) showDialog(dialog);
}

function toast(message) {
  const el = document.querySelector('#toast'); el.textContent = message; el.classList.add('show');
  clearTimeout(toastTimer); toastTimer = setTimeout(()=>el.classList.remove('show'),3500);
}
let priorFocus;
function referenceList() {
  return referenceDraft.map(ref => {
    const kind = ref.file.type.split('/')[0];
    const size = ref.file.size < 1024 * 1024 ? `${Math.max(1, Math.round(ref.file.size / 1024))} KB` : `${(ref.file.size / 1024 / 1024).toFixed(1)} MB`;
    const preview = kind === 'image' ? `<img src="${ref.url}" alt="参考图：${escapeHTML(ref.file.name)}"/>` : kind === 'video' ? `<video src="${ref.url}" controls preload="metadata"></video>` : `<audio src="${ref.url}" controls preload="metadata"></audio>`;
    return `<article class="reference-item reference-${kind}">${preview}<div><span>${{image:'参考图片',video:'参考视频',audio:'参考音频'}[kind]}</span><strong title="${escapeHTML(ref.file.name)}">${escapeHTML(ref.file.name)}</strong><small>${size}</small></div><button type="button" data-remove-reference="${ref.id}" aria-label="移除参考素材：${escapeHTML(ref.file.name)}">${icon('close')}</button></article>`;
  }).join('');
}
function npcQuestCard() {
  const story = npcStory(selected, scene);
  return `<div class="npc-quest-heading"><span>角色委托</span><small>${{offered:'待接取',active:'进行中',completed:'已完成'}[questState]}</small></div><h3>${escapeHTML(story.task)}</h3><p>${escapeHTML(story.objective)}</p><button data-action="${questState==='offered'?'accept-npc-quest':'track-npc-quest'}" ${questState==='completed'?'disabled':''}>${questState==='offered'?'接下这份委托':questState==='active'?'查看任务地点':'已留下这段见闻'}${icon(questState==='completed'?'check':'arrow')}</button>`;
}
function clearReferenceDraft() {
  referenceDraft.forEach(ref => URL.revokeObjectURL(ref.url));
  referenceDraft = [];
}
function showDialog(type) {
  if (!['create','help','delete','delete-photo','character'].includes(type) && !activeWorldId) return;
  if (type === 'create' && dialog !== 'create') clearReferenceDraft();
  dialog = type;
  closePersonalMenu();
  studioMedia.stop();
  movement.stop();
  seedWorld.setPaused(true);
  priorFocus = document.activeElement;
  const surface = document.querySelector('.game-stage,.world-lobby,.memory-page');
  if (surface) surface.inert = true;
  const panel = document.querySelector('.game-panel');
  if (panel) panel.inert = true;
  const root = document.querySelector('#modal-root');
  npcMedia.stop();
  if (type === 'chat') {
    const story = npcStory(selected, scene), character = currentNpc();
    const playerCharacter = charactersFor(selected.theme).find(item => item.gender === gender);
    root.innerHTML = `<section class="npc-face-view" data-theme="${selected.theme}" role="dialog" aria-modal="true" aria-label="与${escapeHTML(character.npc)}面对面交谈">
      <div class="npc-face-scene"><img src="${character.conversationBackgroundSource || sceneImage()}" alt=""/><div class="npc-face-shade"></div></div>
      <div class="npc-avatar-source" aria-hidden="true"></div>
      <header class="npc-face-header"><button data-action="close">${icon('back')}<span>返回探索</span></button><div><h2>${escapeHTML(character.npc)}</h2><p>${escapeHTML(character.role)}</p></div></header>
      <aside class="npc-context">
        <details class="npc-profile"><summary>${icon('book')}<span>人物与委托</span>${icon('chevron')}</summary><div class="npc-profile-body"><p class="npc-background">${escapeHTML(story.background)}</p><small class="npc-traits">${escapeHTML(story.traits)}</small><div class="npc-quest" aria-live="polite">${npcQuestCard()}</div></div></details>
      </aside>
      <div class="npc-dialogue-stage">
      <div class="npc-character-preview">
        <div class="npc-character-surface">
          <div class="npc-avatar-waiting" aria-hidden="true">${character.conversationFirstFrameSource
            ? `<img class="npc-avatar-first-frame" src="${escapeHTML(character.conversationFirstFrameSource)}" alt="" decoding="async"/>`
            : npcAvatar(character.avatarTheme || selected.theme, true, scene, character)}</div>
          <div class="npc-avatar-stream" aria-label="角色实时数字人画面"><canvas></canvas></div>
        </div>
        <p class="npc-player-name">${escapeHTML(character.npc)}</p>
        <p class="npc-character-role">${escapeHTML(character.role)}</p>
      </div>
      <aside class="npc-player-preview" aria-label="你的实时角色形象">
        <div class="npc-player-surface">
          <div class="source-surface" aria-hidden="true"><video muted autoplay playsinline></video></div>
          <div class="studio-editing-video" aria-label="你的实时重绘画面"></div>
          <div class="studio-editing-placeholder"><img class="character-design-image" src="${apiURL(`/api/editing?theme=${encodeURIComponent(selected.theme)}&gender=${gender}`)}" alt="${escapeHTML(playerCharacter.name)}设计图" loading="lazy" decoding="async"/><span class="character-design-status">加载设计图…</span></div>
          <div class="npc-player-back" aria-hidden="true">${playerHeadBack(selected.theme, gender)}</div>
          <button class="npc-player-entry" data-action="enable-npc-player-media" disabled aria-label="开启我的实时形象，展开双人画面" aria-describedby="npc-player-hint" title="点击可实时展示玩家形象"></button>
          <button id="npc-player-hint" class="npc-player-hint" data-action="enable-npc-player-media" disabled>点击可实时展示玩家形象</button>
          <button class="npc-player-stop" data-action="stop-npc-player-media" aria-label="关闭摄像头与实时形象" title="关闭摄像头">${icon('close')}</button>
        </div>
        <p class="npc-player-name">你 · ${escapeHTML(playerCharacter.name)}</p>
        <p class="studio-output-status" role="status">角色设计图</p>
        <span class="studio-camera-status" role="status">摄像头未开启</span>
        <button class="npc-player-enable" data-action="enable-npc-player-media" disabled>${icon('camera')}<span>开启实时形象</span></button>
        <button class="npc-player-retry" data-action="retry-npc-player-media" hidden>${icon('camera')}<span>重试实时形象</span></button>
      </aside>
      </div>
      <footer class="npc-face-footer">
        <div class="npc-subtitles" aria-label="对话字幕"><div class="npc-subtitle-line npc-subtitle"><span>${escapeHTML(character.npc)}</span><p data-caption="npc">${escapeHTML(character.greeting)}</p></div><div class="npc-subtitle-line player-subtitle"><span>你</span><p data-caption="player" aria-live="polite">你的语音将在这里显示</p></div></div>
        <div class="npc-audio-meter" aria-label="麦克风音量">${Array.from({length:5},()=>'<i></i>').join('')}</div><button class="npc-media-enable" data-action="enable-npc-media" hidden>重新连入对话</button><p class="npc-media-status" role="status">正在连接麦克风…</p><small class="npc-caption-status" role="status">等待实时对话字幕</small><small class="npc-voiceprint-status" role="status" aria-live="polite" aria-atomic="true" hidden></small><small class="npc-model-note">角色连接后开启实时回应</small>
        <button class="npc-finish-dialogue" data-action="finish-npc-dialogue" disabled>明白，现在去完成任务${icon('arrow')}</button>
      </footer>
    </section>`;
    root.querySelectorAll('img').forEach(img => { if (img.complete) resolveImage(img); });
    root.querySelector('[data-action="close"]').focus();
    npcMedia.enable(root.querySelector('.npc-face-view'), conversationWorld());
    return;
  }
  let body = '';
  if(type === 'character') body = characterPicker();
  if(type === 'create') body = `<div class="dialog-copy"><p class="eyebrow">A WORLD OF YOUR OWN</p><h2>一句话，创建你的世界</h2><p>说出你的想象，让梦从这里开始。</p></div><form id="create-form"><label class="control-label" for="world-name">世界名称</label><input id="world-name" name="name" maxlength="24" placeholder="给你的世界起个名字" required/><label class="control-label" for="world-dream">世界设定 <span>一句话就好</span></label><textarea id="world-dream" name="dream" maxlength="3000" placeholder="例如：一座漂浮在云海上的城市，每到夜晚，星星会落在街道上。" rows="4" required></textarea><details class="reference-options" ${referenceDraft.length?'open':''}><summary>${icon('plus')}<span>添加参考素材</span><small>选填</small>${icon('chevron')}</summary><label class="reference-upload" for="world-references">${icon('upload')}<strong>选择图片、视频或音频</strong><span>支持多个文件</span><input id="world-references" type="file" accept="image/*,video/*,audio/*" multiple aria-label="上传参考图片、视频或音频"/></label><div id="reference-list" class="reference-list">${referenceList()}</div><p id="reference-feedback" class="reference-feedback" role="status"></p><p class="reference-note">参考素材参与世界生成的能力待接入。</p></details><button class="primary full" type="submit">${icon('plus')}创建世界</button><p class="panel-hint">世界保留在当前页面会话中</p></form>`;
  if(type === 'delete') {
    const world = worlds.find(w => w.id === deletingWorldId);
    if (!world) { closeDialog(); return; }
    body = `<div class="dialog-copy"><p class="eyebrow">WORLD MANAGEMENT</p><h2>删除「${escapeHTML(world.title)}」？</h2><p>该世界的旅程记录、收藏和参考素材也会一并移除。</p><div class="delete-actions"><button class="secondary" data-action="close">保留世界</button><button class="primary danger-button" data-action="confirm-delete">${icon('trash')}删除世界</button></div></div>`;
  }
  if(type === 'delete-photo') {
    const photo = travelMedia.records.find(item => item.id === deletingPhotoId && item.kind === 'photo');
    if (!photo) { closeDialog(); return; }
    body = `<div class="dialog-copy"><h2>删除这张照片？</h2><p>${escapeHTML(photo.worldTitle)} · ${escapeHTML(photo.spot)}<br>删除后无法恢复，你可以先下载保存。</p><div class="delete-actions"><button class="secondary" data-action="close">保留照片</button><button class="primary danger-button" data-action="confirm-delete-photo">${icon('trash')}删除照片</button></div></div>`;
  }
  if(type === 'invite') body = `<div class="invite-image"><img src="${selected.image}" alt="${selected.title}邀请卡"/><div class="hero-shade"></div><div><p>WORLD INVITATION</p><h2>来${selected.title}，<br>和我一起探索。</h2><span>来自 Stacey 的世界邀请</span></div></div><div class="dialog-copy"><h2>邀请好友</h2><p>邀请的世界：${selected.title}。当前为邀请卡预览，多人会话待接入。</p><button class="primary full" data-action="copy">${icon('copy')}复制邀请文案</button></div>`;
  if(type === 'help') body = `<div class="dialog-copy"><p class="eyebrow">DREAM CRAFT GUIDE</p><h2>使用说明</h2><p>选择世界，开始探索；也可以在世界列表下方创建自己的世界。</p><div class="model-list">${[['世界探索','选择场景，切换视角，走近角色交谈'],['面对面交谈','与世界里的角色进行实时语音对话'],['我的形象','更换当前世界的形象、服装与饰品'],['梦境碎片','按日期和地点重拾照片与探索录屏']].map(([t,m])=>`<div><strong>${t}</strong><span>${m}</span></div>`).join('')}</div><p>右下角「记录瞬间」保存场景与人物照片。点击右上角的书册图标打开梦境碎片，支持放大、下载和删除照片。</p><p class="panel-hint">快捷键：WASD 移动 · E 交谈 · C 我的形象 · F 拍照 · V 梦境碎片 · M 地图</p></div>`;
  if(type === 'pause') body = `<div class="dialog-copy pause-copy"><p class="eyebrow">DREAM CRAFT</p><h2>${escapeHTML(selected.title)}</h2><p>形象已按世界保存，探索进度在本次会话中保留。</p><button class="primary full" data-action="close">${icon('play')}继续探索</button><button class="secondary full" data-page="worlds">${icon('back')}返回世界大厅</button></div>`;
  root.innerHTML = `<div class="modal-overlay"><section class="dialog ${type==='create'?'create-dialog':''} ${type==='character'?'character-picker-dialog':''}" role="dialog" aria-modal="true" ${type==='character'?'aria-labelledby="character-picker-heading" aria-describedby="character-picker-description"':`aria-label="${({create:'创建世界',delete:'删除世界','delete-photo':'删除照片',invite:'邀请好友',help:'使用说明',pause:'旅程菜单'})[type]}"`}><button class="dialog-close icon-button" data-action="close" aria-label="关闭弹窗">${icon('close')}</button>${body}</section></div>`;
  root.querySelectorAll('img').forEach(img => { if(img.complete) resolveImage(img); });
  (root.querySelector(type === 'character' ? '#character-picker-heading' : type === 'create' ? '#world-name' : ['delete', 'delete-photo'].includes(type) ? '.delete-actions .secondary' : 'input, button'))?.focus({ preventScroll: true });
}
function closeDialog() {
  npcMedia.stop();
  if (dialog === 'chat' && questState !== 'offered') {
    const story = document.querySelector('.story-hud');
    if (story) {
      story.querySelector('span').innerHTML = `${icon('book')}${questState==='active'?'当前任务':'委托已完成'}`;
      story.querySelector('h2').textContent = npcStory(selected, scene).task;
      story.querySelector('p').textContent = questState==='active'?npcStory(selected, scene).objective:'你已记录目的地的景色，继续探索新的故事吧。';
    }
  }
  if (dialog === 'create') clearReferenceDraft();
  if (dialog === 'character') characterDraft = null;
  deletingWorldId = null;
  deletingPhotoId = null;
  dialog = null;
  document.querySelector('#modal-root').innerHTML = '';
  const surface = document.querySelector('.game-stage,.world-lobby,.memory-page');
  if (surface) surface.inert = !!overlayPanel;
  const panel = document.querySelector('.game-panel');
  if (panel) panel.inert = false;
  if (priorFocus?.isConnected) priorFocus.focus({ preventScroll: true });
  else (document.querySelector('.memory-return') || panel || surface)?.focus({ preventScroll: true });
  movement.resume();
  seedWorld.setPaused(seedWorldPaused());
}

// A finished recording arrives from the world system with its original world ID.
document.addEventListener('dreamcraft:recording-ready', event => {
  const { blob, worldId, scene: recordingScene = 0, duration, createdAt } = event.detail || {};
  const world = worlds.find(item => item.id === worldId);
  if (!world) return;
  const index = Number.isInteger(recordingScene) && world.spots[recordingScene] ? recordingScene : 0;
  travelMedia.addRecording(blob, {
    worldId, worldTitle: world.title, scene: index, spot: world.spots[index],
    ...(Number.isFinite(createdAt) ? { createdAt } : {}),
  }, duration);
});

document.addEventListener('click', e => {
  if (!loggedIn) return;
  if (!e.target.closest('.personal-menu')) closePersonalMenu();
  const target = e.target.closest('button, a');
  if (!target) { if(e.target.classList.contains('modal-overlay')) closeDialog(); return; }
  if (dialog === 'chat' && ['enable-npc-player-media', 'retry-npc-player-media'].includes(target.dataset.action)) {
    npcMedia.enablePlayer(playerSettings()); return;
  }
  if (dialog === 'chat' && target.dataset.action === 'stop-npc-player-media') {
    npcMedia.stopPlayer(); return;
  }
  if (target.dataset.action === 'logout') {
    target.disabled = true;
    authRequest({ action: 'logout' }).then(() => {
      closePhoto(); npcMedia.stop(); studioMedia.stop(); travelMedia.leave(); movement.stop();
      seedWorld.leave();
      persistSession(); loggedIn = false; currentUsername = ''; activeWorldId = null; page = 'worlds'; dialog = null; overlayPanel = null;
      showLogin(app, finishLogin);
    }).catch(error => { target.disabled = false; toast(error.message); });
    return;
  }
  if(target.classList.contains('brand')) { e.preventDefault(); navigate('worlds'); }
  if(target.dataset.page) navigate(target.dataset.page);
  if(target.dataset.panel) openPanel(target.dataset.panel);
  if(target.dataset.photoId) showPhoto(target.dataset.photoId);
  if(target.dataset.deletePhoto && page === 'memories') {
    deletingPhotoId = target.dataset.deletePhoto;
    showDialog('delete-photo');
  }
  if(target.dataset.memoryStop) {
    e.preventDefault();
    const stop = document.getElementById(target.dataset.memoryStop);
    stop?.focus({ preventScroll: true });
    stop?.scrollIntoView({ behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth', block: 'start' });
  }
  if(target.dataset.enterWorld) enterWorld(target.dataset.enterWorld);
  if(target.dataset.deleteWorld) { deletingWorldId = target.dataset.deleteWorld; showDialog('delete'); }
  if(target.dataset.removeReference) {
    const index = referenceDraft.findIndex(ref => ref.id === target.dataset.removeReference);
    if (index >= 0) { URL.revokeObjectURL(referenceDraft[index].url); referenceDraft.splice(index, 1); }
    document.querySelector('#reference-list').innerHTML = referenceList();
    document.querySelector('#reference-feedback').textContent = `已添加 ${referenceDraft.length} 个参考素材`;
    document.querySelector('#world-references')?.focus();
  }
  if(target.dataset.saveWorld) {
    const id=target.dataset.saveWorld; const i=saved.indexOf(id);
    if(i<0) saved.push(id); else saved.splice(i,1);
    render(); toast(i<0?'已加入我的收藏':'已取消收藏');
  }
  if(target.dataset.tab) { activeTab=target.dataset.tab; render(); }
  if(target.dataset.scene) {
    persistSession();
    scene=Number(target.dataset.scene);
    movement.restore({ ...movement.snapshot(), camera: sceneCameras[scene] || selected.sceneCameraModes?.[scene] || 'follow' });
    if (selected.sceneNpcs) questState=npcQuests[scene] ?? 'offered';
    overlayPanel=null; persistSession(); render(); document.querySelector('.minimap-trigger')?.focus();
  }
  if (target.dataset.entryGender && dialog === 'character' && ['female','male'].includes(target.dataset.entryGender)) {
    characterDraft = target.dataset.entryGender;
    document.querySelectorAll('[data-entry-gender]').forEach(button => {
      button.setAttribute('aria-pressed', String(button.dataset.entryGender === characterDraft));
    });
    const confirm = document.querySelector('[data-action="confirm-character"]');
    confirm.disabled = false;
    confirm.querySelector('span').textContent = '以此形象进入世界';
  }
  if (['female','male'].includes(target.dataset.playerGender) && overlayPanel === 'studio') {
    gender = target.dataset.playerGender;
    if (!playerChoices.set(activeWorldId, gender)) toast('形象已保存于本次会话，浏览器暂时无法保存到本地。');
    persistSession();
    const stage = document.querySelector('.game-stage');
    stage.dataset.playerGender = gender;
    const previousPlayer = stage.querySelector('.follow-player');
    const hidden = previousPlayer.getAttribute('aria-hidden');
    previousPlayer.outerHTML = playerBack(selected.theme, gender);
    stage.querySelector('.follow-player').setAttribute('aria-hidden', hidden);
    document.querySelectorAll('button[data-player-gender]').forEach(button => {
      const active = button.dataset.playerGender === gender;
      button.classList.toggle('active', active); button.setAttribute('aria-pressed', String(active));
    });
    const character = charactersFor(selected.theme).find(item => item.gender === gender);
    document.querySelector('[data-studio-character]').textContent = character.name;
    const design = document.querySelector('.studio-editing-placeholder img');
    design.parentElement.classList.remove('design-loaded');
    design.parentElement.querySelector('.character-design-status').textContent = '加载设计图…';
    design.src = apiURL(`/api/editing?theme=${encodeURIComponent(selected.theme)}&gender=${gender}`);
    design.alt = `${character.name}设计图预览`;
    if (design.complete) resolveImage(design);
    document.querySelector('.character-description').textContent = character.description;
    studioMedia.update(playerSettings());
  }
  const action=target.dataset.action;
  if (action === 'save-player-appearance' && overlayPanel === 'studio' && activeWorldId) {
    const savedToBrowser = playerChoices.set(activeWorldId, gender);
    closePanel();
    toast(savedToBrowser ? '形象已保存' : '形象已保存于本次会话，浏览器暂时无法保存到本地。');
    return;
  }
  if(action==='confirm-character' && dialog==='character' && characterDraft) {
    const id = selected.id;
    const savedToBrowser = playerChoices.set(id, characterDraft);
    closeDialog();
    enterWorld(id);
    if (!savedToBrowser) toast('形象已保存于本次会话，浏览器暂时无法保存到本地。');
    return;
  }
  if(action==='close-photo') closePhoto();
  if(['create','invite','help'].includes(action)) showDialog(action);
  if(action==='chat') approachNpc();
  if(action==='seed-start') seedWorld.start();
  if(action==='seed-stop') seedWorld.stop();
  if(action==='seed-view') seedWorld.toggleView();
  if(action==='enable-npc-media' && dialog==='chat') npcMedia.enable(document.querySelector('.npc-face-view'), conversationWorld());
  if(['enable-studio-media','retry-studio-media'].includes(action) && overlayPanel==='studio') studioMedia.enable(document.querySelector('.appearance-studio'), playerSettings());
  if(action==='accept-npc-quest' && dialog==='chat' && questState==='offered') {
    questState=captures.includes(npcStory(selected, scene).targetScene)?'completed':'active';
    persistSession();
    document.querySelector('.npc-quest').innerHTML=npcQuestCard();
    (document.querySelector('.npc-quest button:not(:disabled)') || document.querySelector('.npc-profile summary'))?.focus();
  }
  if(action==='track-npc-quest' && dialog==='chat' && questState==='active') { closeDialog(); openPanel('map'); }
  if(action==='finish-npc-dialogue' && dialog==='chat') {
    if (questState === 'offered') {
      questState = captures.includes(npcStory(selected, scene).targetScene) ? 'completed' : 'active';
      persistSession();
    }
    closeDialog();
  }
  if(action==='close') closeDialog();
  if(action==='confirm-delete-photo' && dialog === 'delete-photo' && !target.disabled) {
    const id = deletingPhotoId;
    target.disabled = true;
    travelMedia.removePhoto(id).then(removed => {
      if (dialog === 'delete-photo' && deletingPhotoId === id) {
        if (removed) closeDialog();
        else target.disabled = false;
      }
      if (removed) toast('照片已删除。');
    });
  }
  if(action==='confirm-delete' && dialog === 'delete') {
    const index = worlds.findIndex(w => w.id === deletingWorldId);
    if (index < 0) return;
    const [world] = worlds.splice(index, 1);
    world.references?.forEach(ref => URL.revokeObjectURL(ref.url));
    sessions.delete(world.id);
    playerChoices.remove(world.id);
    travelMedia.removeWorld(world.id);
    const savedIndex = saved.indexOf(world.id);
    if (savedIndex >= 0) saved.splice(savedIndex, 1);
    if (selected.id === world.id) selected = worlds[0] || defaultWorld;
    closeDialog(); render(); toast('世界已删除。');
    document.querySelector('.lobby-create')?.focus();
  }
  if(action==='close-panel') closePanel();
  if(action==='portal-prev'||action==='portal-next') {
    const track=document.querySelector('.portal-track');
    track?.scrollBy({left:(action==='portal-next'?1:-1)*track.clientWidth*.7,behavior:'smooth'});
  }
  if(action==='capture' && activeWorldId) {
    closePersonalMenu();
    movement.stop();
    travelMedia.capture(captureMeta(), document.querySelector('.game-stage')).finally(() => movement.resume());
  }
  if(action==='copy') {
    const copy=`来${selected.title}，和我一起做个梦。${selected.line}——来自 Stacey 的 Dream Craft 世界邀请（概念预览）`;
    if(navigator.clipboard) navigator.clipboard.writeText(copy).then(()=>toast('邀请文案已复制')).catch(()=>toast('浏览器不支持复制，可直接选取邀请卡文案。'));
    else toast('浏览器不支持复制，可直接选取邀请卡文案。');
  }
});
document.addEventListener('submit', e=>{
  if (e.target.matches('.seed-world-prompt')) {
    e.preventDefault();
    const input = e.target.elements.instruction, text = input.value;
    const submit = e.target.querySelector('button');
    if (submit.disabled || !text.trim()) return;
    submit.disabled = true;
    seedWorld.sendText(text).then(sent => { if (sent && input.value === text) input.value = ''; })
      .finally(() => { submit.disabled = false; });
    return;
  }
  e.preventDefault();
  if(e.target.id==='create-form') {
    const form=new FormData(e.target); const name=String(form.get('name')).replace(/[<>"'&]/g,'').trim();
    const setting = String(form.get('dream')).trim();
    if(!name || !setting) { toast('请填写世界名称和世界设定。'); return; }
    const custom = createCustomWorld({ name, setting, number: worlds.length + 1, references: referenceDraft });
    referenceDraft = [];
    worlds.push(custom); selected=custom; page='worlds'; activeWorldId=null; overlayPanel=null; activeTab='all'; dialog=null; render(); toast('世界已创建，可从大厅进入。'); window.scrollTo(0,0);
  }
});
document.addEventListener('change',e=>{
  if (e.target.id === 'world-references') {
    const files = [...e.target.files];
    const accepted = files.filter(file => /^(image|video|audio)\//.test(file.type));
    for (const file of accepted) {
      if (referenceDraft.some(ref => ref.file.name === file.name && ref.file.size === file.size && ref.file.lastModified === file.lastModified)) continue;
      referenceDraft.push({id:crypto.randomUUID(),file,url:URL.createObjectURL(file)});
    }
    document.querySelector('#reference-list').innerHTML = referenceList();
    document.querySelector('#reference-feedback').textContent = accepted.length !== files.length ? '部分文件格式不支持，请选择图片、视频或音频。' : `已添加 ${referenceDraft.length} 个参考素材`;
    e.target.value = '';
    return;
  }
  persistSession();
});
document.addEventListener('keydown',e=>{
  if (!loggedIn) return;
  if(e.key==='Escape') {
    e.preventDefault();
    if(expandedPhotoId) closePhoto();
    else if(document.querySelector('.personal-menu[open]')) { closePersonalMenu(); document.querySelector('.personal-menu summary')?.focus(); }
    else if(dialog) closeDialog();
    else if(overlayPanel) closePanel();
    else if(page === 'memories') navigate(activeWorldId ? 'explore' : 'worlds');
    else if(activeWorldId) showDialog('pause');
    return;
  }
  if(e.key==='Tab'&&(expandedPhotoId||dialog||overlayPanel)) {
    const root = document.querySelector(expandedPhotoId?'.memory-photo-viewer':dialog==='chat'?'.npc-face-view':dialog?'.dialog':'.game-panel');
    const focusable=[...root.querySelectorAll('button:not(:disabled):not([tabindex="-1"]), a[href], input, select, textarea, summary, audio[controls], video[controls]')].filter(el => el.getClientRects().length);
    const first=focusable[0],last=focusable.at(-1);
    if(e.shiftKey&&(document.activeElement===first||document.activeElement===root)) { e.preventDefault();last.focus(); }
    else if(!e.shiftKey&&document.activeElement===last) { e.preventDefault();first.focus(); }
  }
  if(page !== 'explore'||!activeWorldId||dialog||overlayPanel||e.repeat||e.ctrlKey||e.metaKey||e.altKey||e.target.closest('input,textarea,select,[contenteditable="true"]')) return;
  const key=e.key.toLowerCase();
  if(key==='c') openPanel('studio');
  if(key==='v') openPanel('memories');
  if(key==='m') openPanel('map');
  if(key==='e') approachNpc();
  if(key==='f') document.querySelector('.game-dock [data-action="capture"]')?.click();
});
function finishLogin(session) { loggedIn = true; currentUsername = session.username || ''; render(); }
app.innerHTML = '<div class="login-loading" role="status">造梦空间</div>';
authRequest().then(session => {
  if (session.authenticated) finishLogin(session);
  else showLogin(app, finishLogin);
}).catch(() => showLogin(app, finishLogin));
