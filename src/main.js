import './style.css';
import { appName, appWordmark } from './app-brand.js';
import { authRequest, showLogin } from './login.js';
import './qing-theme.css';
import './workspace.css';
import './game.css';
import { createMovement } from './movement.js';
import { playerBack, playerHeadBack } from './player-avatar.js';
import { divingPlayerBack } from './underwater-avatar.js';
import { createPlayerChoices } from './player-choices.js';
import './character-picker.css';
import './world-creation.css';
import { customCharacterDraft, generateCustomCharacter, recommendedCamera } from './custom-character.js';
import { saveCustomWorld, removeCustomWorld } from './custom-world-store.js';
import { saveWorldName } from './world-name-store.js';
import { npcAvatar } from './npc-avatar.js';
import { createNpcMedia } from './npc-media.js';
import { renderRouteDialogue, routeDialogueCards } from './npc-dialogue-view.js';
import { npcBackgroundSource } from './npc-reference.js';
import { createWorlds, createCustomWorld, customScenePrompt, imageURL, defaultWorldId, lobbyOrder, npcStory, npcAtScene } from './config/index.js';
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
import { archiveView, memoryMetadata, memorySource } from './travel-archive.js';
import { apiURL } from './backend.js';
import { createSeedWorld } from './seed-world.js';
import { createWorldVoice } from './world-voice.js';
import { explorationCommands } from './exploration-commands.js';
import './seed-world.css';
import { miniMap, worldMap } from './world-map.js';
import './world-map.css';
import { createMapExploration, mapEntryDuration } from './map-exploration.js';
import './map-exploration.css';
import { dreamPortal } from './dream-portal.js';
import brandMark from './assets/dreamcraft-mark.svg?raw';
import { dramaThemes, dramaTheme, dramaBranch, createThemeWorld } from './config/interactive-drama.js';
import { branchCaption, branchChoiceBackdrop, branchChoiceCards, createInteractiveDrama } from './interactive-drama.js';
import { captureScenePhoto } from './scene-photo.js';
import { freezeExplorationFrame } from './exploration-frame.js';
import { resetBranchChoice, completeBranchChoice } from './drama-choice-feedback.js';
import { prepareDramaDeparture } from './drama-departure-media.js';
import { unlockDramaPlayback } from './drama-playback.js';
import { montyRoom, montyExperiment } from './monty-hall.js';

const paths = {
  spark: '<path d="m12 3 2.4 6.6L21 12l-6.6 2.4L12 21l-2.4-6.6L3 12l6.6-2.4L12 3Z"/><path d="m20 2 .7 2.3L23 5l-2.3.7L20 8l-.7-2.3L17 5l2.3-.7L20 2Z"/>',
  globe: '<circle cx="12" cy="12" r="9"/><ellipse cx="12" cy="12" rx="4" ry="9"/><path d="M3 12h18"/>',
  compass: '<circle cx="12" cy="12" r="9"/><path d="m16 8-2 6-6 2 2-6 6-2Z"/>',
  clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
  film: '<rect x="3" y="4" width="18" height="16" rx="3"/><path d="M7 4v16M17 4v16M3 9h4M3 15h4M17 9h4M17 15h4"/>',
  fragments: '<path class="dream-fragment-back" d="M7 4.5v-.3a1.7 1.7 0 0 1 1.7-1.7h3.8"/><path d="M12 7H5.5a2 2 0 0 0-2 2v10a2 2 0 0 0 2 2H17a2 2 0 0 0 2-2v-6.5"/><path d="m6.5 17.5 3-3 3 3 2-2 1.5 1.5"/><circle cx="7.5" cy="11.5" r=".7" fill="currentColor" stroke="none"/><path class="dream-fragment-spark" d="m18.5 2.5 1 3 3 1-3 1-1 3-1-3-3-1 3-1Z"/>',
  people: '<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2M22 21v-2a4 4 0 0 0-3-3.9"/><circle cx="9" cy="7" r="4"/><path d="M16 3.1a4 4 0 0 1 0 7.8"/>',
  plus: '<path d="M12 5v14M5 12h14"/>',
  arrow: '<path d="M4 12h16m-6-6 6 6-6 6"/>',
  rechoose: '<path d="M3 11a9 9 0 1 1 2.6 6.4M3 4v7h7"/>',
  chevron: '<path d="m9 5 7 7-7 7"/>',
  back: '<path d="m12 5-7 7 7 7M5 12h15"/>',
  logout: '<path d="M9 3H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h4M16 7l5 5-5 5M9 12h12"/>',
  bell: '<path d="M18 8a6 6 0 0 0-12 0c0 7-3 7-3 9h18c0-2-3-2-3-9M10 21h4"/>',
  settings: '<path d="m9 3-.6 2.4-2.3 1L4 5.8 2 9l1.8 1.8v2.5L2 15l2 3.2 2.1-.6 2.3 1L9 21h6l.6-2.4 2.3-1 2.1.6 2-3.2-1.8-1.7v-2.5L22 9l-2-3.2-2.1.6-2.3-1L15 3H9Z"/><circle cx="12" cy="12" r="3"/>',
  help: '<circle cx="12" cy="12" r="9"/><path d="M9.5 9a2.5 2.5 0 0 1 5 .3c0 1.8-2.5 2-2.5 3.7M12 16h.01"/>',
  chat: '<path d="M20 11a8 8 0 0 1-8 8H4l-2 3V11a8 8 0 0 1 16-5"/><path d="M7 10v3M10 8v7M13 10v3M18 9a3 3 0 0 1 0 4M21 7a6 6 0 0 1 0 8"/>',
  camera: '<path d="M14 4H9L7 7H4a2 2 0 0 0-2 2v10a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-4l-2-3Z"/><circle cx="12" cy="13" r="4"/>',
  play: '<path d="m9 5 11 7-11 7V5Z"/>',
  pin: '<path d="M20 10c0 6-8 12-8 12S4 16 4 10a8 8 0 1 1 16 0Z"/><circle cx="12" cy="10" r="2"/>',
  sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M2 12h2M20 12h2M5 5l1.5 1.5M17.5 17.5 19 19M5 19l1.5-1.5M17.5 6.5 19 5"/>',
  cloud: '<path d="M6 18a5 5 0 1 1 .5-10 7 7 0 0 1 13 3A3.5 3.5 0 0 1 19 18H6Z"/>',
  close: '<path d="m6 6 12 12M18 6 6 18"/>',
  mic: '<rect x="9" y="2" width="6" height="13" rx="3"/><path d="M5 10v2a7 7 0 0 0 14 0v-2M12 19v3M8 22h8"/>',
  keyboard: '<rect x="2" y="5" width="20" height="14" rx="2"/><path d="M6 9h.01M10 9h.01M14 9h.01M18 9h.01M6 12h.01M10 12h.01M14 12h.01M18 12h.01M7 15h10"/>',
  enter: '<path d="M20 5v6a3 3 0 0 1-3 3H4m5-5-5 5 5 5"/>',
  micOff: '<path d="m3 3 18 18M9 9v3a3 3 0 0 0 5.1 2.1M9 5V4a3 3 0 0 1 6 0v5M5 10v2a7 7 0 0 0 12 4.9M19 10v2M12 19v3M8 22h8"/>',
  send: '<path d="m22 2-7 20-4-9L2 9l20-7ZM11 13 22 2"/>',
  book: '<path d="M12 5c-3-2-6-2-10-1v15c4-1 7-1 10 1 3-2 6-2 10-1V4c-4-1-7-1-10 1v15Z"/>',
  check: '<path d="m5 12 4 4L19 6"/>',
  copy: '<rect x="8" y="8" width="13" height="13" rx="2"/><path d="M16 8V3H3v13h5"/>',
  wand: '<path d="m4 20 13-13 3 3L7 23l-3-3ZM15 9l3 3M4 3v4M2 5h4M17 2v3M21 18v4M19 20h4"/>',
  mountain: '<path d="m2 20 8-16 5 10 3-6 5 12H2ZM7 10l3 2 3-2"/>',
  heart: '<path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1.1-1.1a5.5 5.5 0 0 0-7.8 7.8L12 21l8.8-8.6a5.5 5.5 0 0 0 0-7.8Z"/>',
  trash: '<path d="M3 6h18M9 6V3h6v3M5 6l1 15h12l1-15M10 10v7M14 10v7"/>',
  edit: '<path d="m15 5 4 4M4 20l4-1 12-12a2.8 2.8 0 0 0-4-4L4 15v5ZM4 20h8"/>',
  upload: '<path d="M12 16V3m-5 5 5-5 5 5M4 16v5h16v-5"/>',
  jump: '<path d="M12 18V4m-5 5 5-5 5 5M5 20h14"/>',
  crouch: '<path d="M12 4v13m-5-5 5 5 5-5M5 20h14"/>',
  dodge: '<path d="m10 5 7 7-7 7M4 5l7 7-7 7M20 6v12"/>',
  sprint: '<path d="m13 3-3 8h7l-4 10M3 7h4M2 12h4M3 17h4"/>',
  immerse: '<path d="M8 3H3v5M16 3h5v5M21 16v5h-5M8 21H3v-5"/>',
};
const icon = (name, cls = '') => `<svg class="icon ${cls}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${paths[name] || paths.spark}</svg>`;
const themeWorlds = () => {
  const bases = createWorlds();
  return dramaThemes.map(theme => createThemeWorld(bases.find(world => world.id === (theme.baseWorldId || theme.worldId || 'baker')), undefined, theme.id));
};
const worlds = themeWorlds();
function drawnScene(w, portrait = false, sceneIndex = 0) {
  if (w.theme === 'museum' && !portrait) return museumScene(Math.max(0, sceneIndex));
  if (['wild', 'space', 'fantasy', 'fairytale', 'jurassic', 'art', 'extreme'].includes(w.theme) && !portrait) return expansionScene(w.theme, sceneIndex);
  if (w.preset && sceneIndex > 0 && !portrait) return additionalScene(w.theme, sceneIndex);
  if (['palace', 'shanhai', 'space'].includes(w.theme) && !portrait) return themedScene(w.theme);
  if (w.theme === 'apocalypse' && !portrait) return apocalypseScene();
  if (portrait) return `<div class="drawn-character character-${w.theme}" aria-label="${w.npc}风格化人物示意"><div class="character-halo"></div><div class="character-hair"></div><div class="character-face"><i></i><i></i><span></span></div><div class="character-neck"></div><div class="character-coat"><div></div></div><div class="portrait-frame"></div><span class="character-caption">CHARACTER STUDY / ${w.number}</span></div>`;
  const theme = w.theme;
  const door = { baker:'221B', palace:'天宫', shanhai:'长安', qing:'宫门' }[theme];
  const address = { baker:'BAKER STREET', palace:'ABOVE THE CLOUDS', shanhai:'MOUNTAINS & SEAS', qing:'FORBIDDEN CITY' }[theme];
  return `<div class="drawn-world world-${theme}" aria-label="${escapeHTML(w.title)}原创建筑插画"><div class="art-moon"></div><div class="art-far-house"></div><div class="art-house"><div class="art-cornice"></div><div class="art-windows">${'<i></i>'.repeat(6)}</div><div class="art-door"><span>${door}</span><i></i><b></b></div><div class="art-step"></div></div><div class="art-lamp"><i></i><span></span></div><div class="art-street"></div><div class="art-fog"></div><span class="art-address">${address}<br><i>${theme==='baker'?'LONDON · 1891':'AMNIS'}</i></span></div>`;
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
  if (!w.preset && !portrait) {
    img.style.display = 'none';
    if (!img.parentElement.querySelector('.custom-scene-status')) {
      img.parentElement.insertAdjacentHTML('beforeend', '<p class="custom-scene-status">梦境场景暂时无法加载，请稍后重新进入。</p>');
    }
    return;
  }
  img.style.display = 'none';
  img.parentElement.classList.add('has-drawn-art');
  const cover = prompt === w.coverPrompt;
  img.parentElement.insertAdjacentHTML('afterbegin', cover && w.id === 'fairytale' ? fairytaleCover() : drawnScene(w, portrait, [w.prompt, ...(w.otherScenePrompts || [])].indexOf(prompt)));
}
document.addEventListener('load', e => { if(e.target instanceof HTMLImageElement) resolveImage(e.target); }, true);
document.addEventListener('error', e => { if(e.target instanceof HTMLImageElement) resolveImage(e.target); }, true);

let selected = worlds[0];
const defaultWorld = selected;
let referenceDraft = [];
let creationCharacter = null;
let creationRequest = null;
let deletingWorldId = null;
let renamingWorldId = null;
let deletingPhotoId = null;
let page = 'worlds';
let memoryReturnPage = 'worlds';
let memoryFilters = { theme: '', world: '' };
let activeTab = 'all';
let dialog = null;
let dialogueSceneSource = null;
let routePriorFocus = null;
let scene = 0;
let gender = 'female';
let activeWorldId = null;
let captures = [];
let questState = 'offered';
let npcQuests = {};
let sceneCameras = {};
let overlayPanel = null;
let immersive = false;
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
const drama = createInteractiveDrama({ onChange: render, onExplore: enterThemeExploration });
let loggedIn = false;
let currentUsername = '';
const npcMedia = createNpcMedia();
const studioMedia = createStudioMedia({ fillVideo: true });
const travelMedia = createTravelMedia({ onChange: updateTravelUI, onMessage: message => toast(message), getWorldTitle: id => worlds.find(world => world.id === id)?.title });
const playerSettings = () => ({ theme: selected.theme, gender, ...(selected.playerCharacter ? {
  referenceImage: selected.playerCharacter.referenceImage, backgroundSource: selected.playerCharacter.backgroundSource,
} : {}) });
const npcPlayerSettings = () => selected.playerCharacter && !selected.playerCharacter.referenceImage ? null : playerSettings();
const currentPlayerCharacter = () => selected.playerCharacter || charactersFor(selected.theme).find(item => item.gender === gender);
const playerReferenceSource = () => selected.playerCharacter ? selected.playerCharacter.referenceImage : apiURL(`/api/editing?theme=${encodeURIComponent(selected.theme)}&gender=${gender}`);
const playerBackView = () => selected.sceneArtworkIncludesPlayer || (selected.playerCharacter && !selected.playerCharacter.backImage) ? '' : selected.playerCharacter
  ? `<div class="follow-player" data-character-name="${escapeHTML(selected.playerCharacter.name)}" aria-hidden="true"><div class="player-ground-shadow"></div><div class="player-back-body"><img class="custom-player-image" src="${selected.playerCharacter.backImage}" alt="${escapeHTML(selected.playerCharacter.name)}的探索背影"/></div></div>`
  : playerBack(selected.theme, gender);
const currentNpc = () => npcAtScene(selected, scene);
const atDramaOutpost = () => selected.worldFirst && scene === selected.introScene && !selected.branchId;
const canTalkToNpc = () => !selected.npcScenes || selected.npcScenes.includes(scene);
const canOpenNpcDialogue = () => canTalkToNpc() && (exploration.active ||
  selected.interactiveDrama && exploration.snapshot()?.phase === 'expired');
const canShowExplorationRoutes = () => selected.worldFirst && page === 'explore'
  && (atDramaOutpost() || selected.branchId && exploration.snapshot()?.phase === 'expired');
const npcDialogueBackgroundSource = () => npcBackgroundSource(selected.playerCharacter?.backgroundSource || sceneImage());
const conversationWorld = () => {
  const story = npcStory(selected, scene), character = currentNpc();
  return { id: selected.providerWorldId || selected.id, themeId: selected.interactiveDrama ? selected.themeId : undefined,
    branchId: selected.branchId, scene, characterId: character.characterId, npc: character.npc, role: character.role, greeting: character.greeting,
    backgroundSource: dialogueSceneSource || npcDialogueBackgroundSource(),
    portraitIncludesScene: character.portraitIncludesScene === true,
    portraitSource: character.portraitSource,
    ...(atDramaOutpost() ? { departureBranches: dramaTheme(selected.themeId).branches.map(({ id, title, toolId }) => ({ id, title, toolId })) } : {}),
    context: `${selected.title}；当前位置：${selected.spots[scene]}。${story.background}。${story.traits}。${selected.branchId ? `玩家已选择路线：${dramaBranch(selected.branchId, selected.themeId).title}。` : ''}委托：${story.task}。目标：${story.objective}。当前委托状态：${questState}` };
};
const sceneImage = (index = scene) => selected.sceneImages?.[index] || selected.image;
const generatedCamera = () => (selected.sceneCameraModes?.[scene] || selected.defaultCamera) === 'first' ? 'first' : 'follow';
let dramaWorldPreparation = null, dramaEntryReveal = false, directDramaEntry = false;
const seedWorld = createSeedWorld({
  onChange: updateSeedWorldUI, onMessage: message => toast(message),
  onBeforeEnd: () => freezeExplorationFrame(document.querySelector('.game-stage')),
});
const exploration = createMapExploration({
  onChange: updateExplorationUI,
  startWorld: () => seedWorld.start(),
  onFailed: () => { void seedWorld.leave(); },
  onExpired: () => {
    freezeExplorationFrame(document.querySelector('.game-stage'));
    worldVoice.cancel(); npcMedia.stop(); studioMedia.stop(); movement.stop();
    void seedWorld.stop(exploration.snapshot()?.endReason === 'manual' ? '本次探索已结束' : '本地图的探索时间已结束');
    dialog = null; overlayPanel = null;
    releaseDialogueScene();
    document.querySelector('#modal-root')?.replaceChildren();
    document.querySelector('.game-panel-layer')?.remove();
    document.querySelector('#photo-root')?.remove();
    if (page === 'explore') {
      updateExplorationUI();
      if (atDramaOutpost()) showRouteCards();
    }
  },
});
const worldVoice = createWorldVoice({
  onChange: updateWorldVoiceUI,
  onCommand: (text, context) => page === 'explore' && !dialog && !overlayPanel &&
    activeWorldId === context.worldId && scene === context.scene ? seedWorld.sendText(text, { ...context, worldId: selected.providerWorldId || context.worldId }) : false,
});
const movement = createMovement({
  getGeneratedCamera: generatedCamera,
  canMove: () => page === 'explore' && !!activeWorldId && exploration.active && (selected.localDrama || !seedWorld.ownsInput) && !dialog && !overlayPanel && !document.querySelector('.personal-menu[open]') && !travelMedia.pending && !document.hidden && document.hasFocus(),
  onStop: () => persistSession(),
});
const escapeHTML = s => String(s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));

function seedWorldPaused() {
  return page !== 'explore' || !exploration.active || !!dialog || !!overlayPanel || !!document.querySelector('.personal-menu[open]') || travelMedia.pending || document.hidden || !document.hasFocus();
}
function discardDramaWorldPreparation() {
  const record = dramaWorldPreparation;
  if (!record) return;
  dramaWorldPreparation = null;
  record.stage.remove();
  void seedWorld.leave();
}
function prepareDramaWorld(branch) {
  if (!selected.worldFirst || !branch) return;
  const worldId = selected.providerWorldId || selected.id;
  const key = `${worldId}:${branch.startScene}`;
  if (dramaWorldPreparation?.key === key) return;
  discardDramaWorldPreparation();
  const stage = document.createElement('div');
  stage.className = 'drama-world-preload';
  stage.setAttribute('aria-hidden', 'true');
  stage.inert = true;
  const slot = document.createElement('div');
  slot.setAttribute('data-seed-world-slot', '');
  stage.append(slot);
  document.body.append(stage);
  const image = new Image();
  const record = dramaWorldPreparation = { key, stage, image, imageReady: false, requested: false };
  image.src = branch.poster;
  void image.decode().then(() => {
    if (dramaWorldPreparation === record) record.imageReady = true;
  }).catch(() => {});
  seedWorld.mount(stage, { worldId, scene: branch.startScene, paused: true });
}
function preparedDramaWorldReady(record) {
  if (!record) return false;
  const state = seedWorld.snapshot();
  if (!state || state.status === 'checking') return false;
  return state.bound ? state.status === 'connected' && state.hasFrame : record.imageReady;
}
function updateSeedWorldUI() {
  if (dramaWorldPreparation) {
    const record = dramaWorldPreparation, state = seedWorld.snapshot();
    if (state?.bound && state.status === 'ready' && !record.requested) {
      record.requested = true;
      void seedWorld.start();
    }
    return;
  }
  const stage = document.querySelector('.game-stage');
  if (!stage) return;
  const state = selected.localDrama ? { bound: false, status: 'ready' } : seedWorld.snapshot();
  exploration.updateSeed(state);
  if (!stage.isConnected) return;
  if (['ended', 'failed'].includes(state?.status) && ['connecting', 'listening', 'recognizing'].includes(worldVoice.snapshot().status)) worldVoice.cancel();
  const ownsInput = !selected.localDrama && seedWorld.ownsInput;
  if (exploration.snapshot()?.phase !== 'expired') {
    stage.classList.toggle('seed-controls-world', ownsInput);
    stage.classList.toggle('seed-has-frame', !!state?.hasFrame && state.status === 'connected');
    stage.classList.toggle('scene-replay', state?.source === 'video');
  }
  const controls = stage.querySelector('.seed-world-controls');
  if (!controls) return;
  controls.hidden = !state?.bound || state.source === 'video';
  controls.querySelector('.seed-world-status').textContent = state?.message || '第一人称探索 · 每次最多 60 秒';
  const start = controls.querySelector('[data-action="seed-start"]');
  start.hidden = state?.status === 'connected';
  start.disabled = !state?.available || state?.busy || state?.status === 'connecting';
  start.textContent = state?.status === 'connecting' ? '正在连接…' : ['failed', 'ended'].includes(state?.status) ? '重新进入' : '进入实时世界';
  const stop = controls.querySelector('[data-action="seed-stop"]');
  stop.hidden = state?.status !== 'connected';
  stop.disabled = !!state?.busy;
  controls.querySelector('.seed-world-prompt').hidden = state?.status !== 'connected';
  if (ownsInput) movement.stop();
  else movement.resume();
  if (ownsInput) stage.querySelectorAll('[data-jump],button[data-motion]').forEach(button => {
    const kind = button.hasAttribute('data-jump') ? 'jump' : button.dataset.motion;
    button.disabled = state.status !== 'connected' || state.motionPending;
    button.classList.toggle('is-active', !!state.motions[kind]);
    if (kind !== 'jump') button.setAttribute('aria-pressed', String(!!state.motions[kind]));
  });
  updateWorldVoiceUI();
}
function updateExplorationUI() {
  const state = exploration.snapshot(), root = document.querySelector('#exploration-root');
  const stage = document.querySelector('.game-stage');
  if (!root || !stage || !state) return;
  stage.dataset.explorationPhase = state.phase;
  stage.toggleAttribute('data-exploration-ended', selected.interactiveDrama && state.phase === 'expired');
  const npcEntry = stage.querySelector('[data-action="chat"]');
  if (npcEntry) npcEntry.disabled = !canOpenNpcDialogue();
  const choiceEntry = stage.querySelector('[data-drama-choices]');
  if (choiceEntry) choiceEntry.disabled = state.phase !== 'active';
  stage.querySelectorAll('[data-recommended-command]').forEach(button => {
    button.disabled = state.phase !== 'active' || button.dataset.sending === 'true';
  });
  updateWorldTextUI(stage);
  const endEntry = stage.querySelector('[data-action="end-exploration"]');
  if (endEntry) endEntry.disabled = state.phase !== 'active';
  const counter = stage.querySelector('[data-map-time]');
  const seconds = state.phase === 'expired' ? 0 : state.remaining;
  if (counter) {
    counter.textContent = `${String(Math.floor(seconds / 60)).padStart(2, '0')}:${String(seconds % 60).padStart(2, '0')}`;
    counter.setAttribute('aria-label', `本地图剩余探索时间 ${seconds} 秒`);
    counter.closest('[data-exploration-clock]')?.classList.toggle('is-ending', seconds <= 10);
  }
  const blocking = exploration.blocking;
  stage.inert = blocking || !!dialog || !!overlayPanel;
  root.inert = !!dialog || !!overlayPanel;
  const experiment = stage.querySelector('.monty-experiment');
  if (experiment) experiment.inert = state.phase !== 'active';
  const phaseChanged = root.dataset.phase !== state.phase || root.dataset.key !== state.key;
  if (phaseChanged) {
    root.dataset.phase = state.phase; root.dataset.key = state.key;
    const waiting = ['loading', 'arriving'].includes(state.phase);
    const next = scene + 1 < selected.spots.length;
    const dramaEnding = selected.interactiveDrama && state.phase === 'expired';
    const guideEnding = atDramaOutpost() && state.phase === 'expired';
    const existingEntry = root.querySelector('.map-entry-layer.is-waiting');
    if (guideEnding) {
      root.innerHTML = `<section class="guide-exploration-ended" style="--drama-gold:${dramaTheme(selected.themeId).color}" aria-label="引导世界探索已结束" tabindex="-1">
        ${branchChoiceBackdrop(dramaTheme(selected.themeId))}
        <div class="guide-exploration-actions">
          <p id="guide-journey-prompt" class="guide-journey-prompt">${escapeHTML(dramaTheme(selected.themeId).journeyPrompt)}</p>
          <button class="map-entry-primary" data-drama-choices aria-describedby="guide-journey-prompt">${escapeHTML(dramaTheme(selected.themeId).journeyAction)}<span class="story-choice-arrow" aria-hidden="true">↗</span></button>
        </div></section>`;
      root.querySelector('[data-drama-choices]')?.focus({ preventScroll: true });
    } else if (waiting && directDramaEntry) {
      root.replaceChildren();
    } else if (waiting && selected.interactiveDrama) {
      const existingHomepage = root.querySelector('.story-world-preparation');
      if (!existingHomepage || existingHomepage.dataset.mapKey !== state.key) {
        root.innerHTML = drama.render({ brand: brandMark, account: personalMenu(), poster: sceneImage(), preparing: true, scene });
        const homepage = root.querySelector('.story-world-preparation');
        homepage.dataset.mapKey = state.key;
        homepage.focus({ preventScroll: true });
        exploration.revealEntry(homepage);
      }
    } else if (waiting && existingEntry && existingEntry.dataset.mapKey === state.key) {
      existingEntry.classList.toggle('is-arriving', state.phase === 'arriving');
      root.querySelector('#map-entry-message').textContent = state.message;
    } else {
      root.innerHTML = blocking ? `<section class="map-entry-layer ${waiting ? 'is-waiting' : ''} ${state.phase === 'arriving' ? 'is-arriving' : ''} ${state.phase === 'expired' ? 'is-expired' : ''} ${dramaEnding ? 'is-drama-ending' : ''}" style="--map-entry-duration: ${mapEntryDuration}ms" role="dialog" aria-modal="true" aria-labelledby="${dramaEnding ? 'map-entry-message' : 'map-entry-heading'}" aria-describedby="${dramaEnding ? 'map-entry-memory-hint' : `map-entry-message${state.phase === 'expired' ? ' map-entry-memory-hint' : ''}`}" tabindex="-1">
        ${waiting && !state.resuming ? dreamPortal() : ''}
        <div class="map-entry-content">${waiting ? '' : icon(state.phase === 'expired' ? 'compass' : 'cloud', 'map-entry-symbol')}
        <p class="map-entry-eyebrow">${escapeHTML(selected.title)} · ${selected.interactiveDrama ? escapeHTML(dramaBranch(selected.branchId, selected.themeId)?.title || selected.spots[scene]) : `${String(scene + 1).padStart(2, '0')} / ${String(selected.spots.length).padStart(2, '0')}`}</p>
        ${dramaEnding ? '' : `<h2 id="map-entry-heading">${state.phase === 'expired' ? '这段梦境，暂告一段落' : state.phase === 'failed' ? '梦境还未准备好' : escapeHTML(selected.spots[scene])}</h2>`}
        <p id="map-entry-message" role="status">${escapeHTML(state.message)}</p>
        ${state.phase === 'expired' ? `<p id="map-entry-memory-hint" class="map-entry-memory-hint">${icon('fragments', 'dream-fragment-icon')}<span>稍后可以在「旅途日记」里<br/>查看你的冒险经历。</span></p>` : ''}
        ${waiting ? `<button class="map-entry-back" ${selected.interactiveDrama ? 'data-page="worlds"' : 'data-action="world-home"'}>${selected.interactiveDrama ? '返回主题' : '返回世界首页'}</button>` : dramaEnding ? `<div class="map-entry-actions"><button class="map-entry-primary" data-drama-choices>选择其他路线${icon('rechoose')}</button></div>` : `<div class="map-entry-actions">${state.phase === 'expired' && next ? `<button class="map-entry-primary" data-exploration-next>前往${escapeHTML(selected.spots[scene + 1])}${icon('arrow')}</button>` : `<button class="map-entry-primary" data-exploration-retry>${state.phase === 'failed' ? '重新进入' : '再次探索'}${icon('arrow')}</button>`}${state.phase === 'expired' && next ? '<button class="map-entry-back" data-exploration-retry>再次探索当前地图</button>' : ''}<button class="map-entry-back" data-page="worlds">返回首页</button></div>`}
        </div></section>` : '';
      const entry = root.querySelector('.map-entry-layer');
      if (entry) entry.dataset.mapKey = state.key;
      if (waiting) {
        const preview = stage.querySelector('.game-scene-view')?.cloneNode(true);
        if (preview) {
          preview.className = 'map-entry-scene';
          root.querySelector('.map-entry-lens')?.append(preview);
        }
      }
      if (blocking) root.querySelector('.map-entry-layer')?.focus({ preventScroll: true });
      else if (!dialog && !overlayPanel) stage.focus({ preventScroll: true });
    }
  } else {
    const message = root.querySelector('#map-entry-message');
    if (message && state.phase !== 'expired') message.textContent = state.message;
  }
  if (phaseChanged) {
    if (selected.interactiveDrama && state.phase === 'expired') {
      const header = stage.querySelector('.game-hud-top')?.cloneNode(true);
      const entry = header?.querySelector('[data-action="chat"]');
      if (entry) entry.disabled = !canOpenNpcDialogue();
      if (header) root.firstElementChild?.prepend(header);
    }
    if (blocking) movement.stop();
    else movement.resume();
    seedWorld.setPaused(seedWorldPaused());
  }
}
function updateWorldVoiceUI() {
  const stage = document.querySelector('.game-stage');
  if (!stage) return;
  const state = worldVoice.snapshot(), button = stage.querySelector('[data-action="world-voice"]');
  const bubble = stage.querySelector('.world-command-bubble');
  const form = stage.querySelector('.world-text-command');
  if (!button || !bubble) return;
  button.setAttribute('aria-pressed', String(state.status === 'listening'));
  button.setAttribute('aria-label', state.status === 'listening' ? '结束录音并发送世界指令' : state.status === 'connecting' ? '取消开启麦克风' : '语音指令');
  button.disabled = ['recognizing', 'sending'].includes(state.status) || form?.dataset.sending === 'true';
  button.dataset.status = state.status;
  button.querySelector('[data-voice-label]').textContent = state.status === 'listening' ? '点击发送' : state.status === 'recognizing' ? '识别中' : state.status === 'sending' ? '发送中' : '语音指令';
  const wave = stage.querySelector('.world-command-wave');
  if (wave) wave.hidden = !['connecting', 'listening'].includes(state.status);
  const transcript = (state.text || '').trim();
  bubble.hidden = !['listening', 'recognizing'].includes(state.status) || !transcript;
  bubble.dataset.status = state.status;
  const text = bubble.querySelector('[data-command-text]');
  text.textContent = transcript;
  text.hidden = !transcript;
  updateWorldTextUI(stage);
}
function updateWorldTextUI(stage = document.querySelector('.game-stage')) {
  const form = stage?.querySelector('.world-text-command');
  const button = stage?.querySelector('[data-action="world-text"]');
  if (!form || !button) return;
  const sending = form.dataset.sending === 'true';
  button.disabled = !exploration.active || ['recognizing', 'sending'].includes(worldVoice.snapshot().status);
  button.setAttribute('aria-expanded', String(!form.hidden));
  button.setAttribute('aria-pressed', String(!form.hidden));
  form.setAttribute('aria-busy', String(sending));
  form.elements.instruction.readOnly = sending;
  const submit = form.querySelector('[type="submit"]');
  submit.disabled = sending || !exploration.active || !form.elements.instruction.value.trim();
  submit.setAttribute('aria-label', sending ? '正在发送指令' : '发送文字指令');
  submit.title = sending ? '发送中…' : '发送 · Enter';
}
function setWorldTextOpen(open, focus = true) {
  const stage = document.querySelector('.game-stage'), form = stage?.querySelector('.world-text-command');
  if (!form) return;
  if (open) {
    if (page !== 'explore' || !activeWorldId || !exploration.active || dialog || overlayPanel ||
      ['recognizing', 'sending'].includes(worldVoice.snapshot().status)) return;
    worldVoice.cancel();
    movement.stop();
  }
  form.hidden = !open;
  updateWorldVoiceUI();
  if (focus) (open ? form.elements.instruction : stage).focus({ preventScroll: true });
}
async function sendWorldTextCommand(form) {
  const stage = form.closest('.game-stage'), input = form.elements.instruction, text = input.value.trim();
  if (page !== 'explore' || !activeWorldId || !exploration.active || dialog || overlayPanel ||
    form.hidden || !stage?.isConnected || form.dataset.sending === 'true' || !text) return;
  const context = { worldId: selected.providerWorldId || activeWorldId, scene };
  const worldId = activeWorldId;
  worldVoice.cancel();
  form.dataset.sending = 'true';
  updateWorldVoiceUI();
  const stillCurrent = () => stage.isConnected && page === 'explore' && activeWorldId === worldId &&
    scene === context.scene && exploration.active && !dialog && !overlayPanel;
  try {
    const worldState = seedWorld.snapshot();
    // Accept typed commands for the demo when no live world can execute them.
    const simulated = selected.localDrama || worldState?.source === 'video' || worldState?.status !== 'connected';
    const sent = simulated || await seedWorld.sendText(text, context);
    if (!stillCurrent()) return;
    if (sent) input.value = '';
    toast(sent ? '指令已发送' : '指令未发送，请确认世界模型已连接后重试');
  } catch {
    if (stillCurrent()) toast('指令未能发送，请重试');
  } finally {
    delete form.dataset.sending;
    if (stage.isConnected) updateWorldVoiceUI();
    if (stillCurrent() && !form.hidden) input.focus({ preventScroll: true });
  }
}
async function sendRecommendedCommand(button) {
  const stage = button.closest('.game-stage'), text = button.dataset.recommendedCommand;
  if (page !== 'explore' || !activeWorldId || !exploration.active || dialog || overlayPanel || !text ||
    button.disabled || !stage?.isConnected) return;
  worldVoice.cancel();
  stage.querySelectorAll('[data-recommended-command]').forEach(item => {
    item.setAttribute('aria-pressed', String(item === button));
  });
  const context = { worldId: selected.providerWorldId || activeWorldId, scene };
  button.dataset.sending = 'true';
  button.disabled = true;
  const sent = await seedWorld.sendText(text, context);
  if (!button.isConnected) return;
  delete button.dataset.sending;
  button.disabled = !exploration.active;
  if (sent) toast('指令已发送');
  else toast('世界模型尚未连接，暂时无法执行指令');
}
document.addEventListener('visibilitychange', () => seedWorld.setPaused(seedWorldPaused()));
window.addEventListener('focus', () => seedWorld.setPaused(seedWorldPaused()));
function currentDramaDialogue(event) {
  const root = event.target.closest?.('.npc-face-view');
  return dialog === 'chat' && atDramaOutpost() && event.detail?.themeId === selected.themeId && root?.isConnected ? root : null;
}
document.addEventListener('amnis:drama-routes-offered', event => {
  const root = currentDramaDialogue(event);
  if (!root || root.dataset.departingRoute) return;
  root.querySelector('.npc-outpost-choices').hidden = false;
  showRouteCards();
});
document.addEventListener('amnis:drama-route-selected', async event => {
  const root = currentDramaDialogue(event), id = event.detail?.branchId;
  const branch = dramaBranch(id, selected.themeId);
  if (!root || !branch || root.dataset.departingRoute) return;
  root.dataset.departingRoute = id;
  showRouteCards();
  root.querySelector('.npc-outpost-choices').disabled = true;
  root.querySelector('.npc-media-status').textContent = `已选择${branch.title} · 即将启程`;
  try {
    await completeBranchChoice(root, id, {
      branch, stop: () => npcMedia.stop(),
      prepare: signal => prepareDramaDeparture(branch, { signal }),
      commit: () => { returnToBranchChoices(); drama.chooseBranch(id); },
    });
  } catch (error) {
    if (root.isConnected) toast(error.message);
  }
});
document.addEventListener('amnis:drama-route-error', event => {
  const root = currentDramaDialogue(event);
  if (!root) return;
  delete root.dataset.departingRoute;
  root.querySelector('.npc-outpost-choices').disabled = false;
  resetBranchChoice(root);
  showRouteCards();
  toast(event.detail.error);
});
async function chooseRouteWithFeedback(root, id) {
  const branch = dramaBranch(id, selected.themeId);
  if (!branch || root.dataset.departingRoute) return;
  unlockDramaPlayback(branch.responseSource);
  root.dataset.departingRoute = id;
  const chatEntry = root.querySelector('[data-action="chat"]');
  if (chatEntry) chatEntry.disabled = true;
  try {
    await completeBranchChoice(root, id, {
      branch, prepare: signal => prepareDramaDeparture(branch, { signal }),
      commit: () => {
        if (page === 'explore') returnToBranchChoices();
        drama.chooseBranch(id);
      },
    });
  } catch (error) {
    if (root.isConnected) {
      delete root.dataset.departingRoute; resetBranchChoice(root);
      if (chatEntry) chatEntry.disabled = !canOpenNpcDialogue();
      toast(error.message);
    }
  }
}

function persistSession() {
  if (!activeWorldId) return;
  if (selected.sceneNpcs) npcQuests[scene] = questState;
  const position = movement.snapshot();
  sceneCameras[scene] = position.camera;
  sessions.set(activeWorldId, { scene, gender, movement: position, sceneCameras: { ...sceneCameras }, captures: [...captures], questState, npcQuests: { ...npcQuests } });
  if (selected.interactiveDrama) drama.updateExploration(scene, questState);
}

function enterTheme() {
  worldVoice.cancel(); npcMedia.stop(); studioMedia.stop();
  persistSession(); exploration.leave(); void seedWorld.leave(); travelMedia.leave(); movement.stop();
  const id = drama.snapshot().themeId;
  sessions.delete(id);
  selected = worlds.find(world => world.id === id); activeWorldId = null; page = 'story';
  dialog = null; overlayPanel = null; immersive = false;
  drama.enter();
  window.scrollTo(0, 0);
}

function returnToBranchChoices() {
  const duringBranchStory = page === 'story' && ['branch', 'task'].includes(drama.snapshot().phase);
  const duringExploration = page === 'explore' && ['loading', 'arriving', 'expired'].includes(exploration.snapshot()?.phase);
  const inWorldFirst = selected.worldFirst && page === 'explore';
  if (!selected.interactiveDrama || (!duringBranchStory && !duringExploration && !inWorldFirst)) return;
  worldVoice.cancel(); npcMedia.stop(); studioMedia.stop(); movement.stop();
  releaseDialogueScene();
  persistSession(); travelMedia.leave(); exploration.leave(); void seedWorld.leave();
  sessions.delete(selected.id);
  activeWorldId = null; page = 'story'; dialog = null; overlayPanel = null; immersive = false;
  routePriorFocus = null;
  drama.showChoices();
  window.scrollTo(0, 0);
}

function returnFromDrama() {
  if (selected.worldFirst && page === 'story' && drama.snapshot().phase === 'choice') { returnToOutpost(); return; }
  const inBranch = page === 'story' ? ['branch', 'task'].includes(drama.snapshot().phase) : !!selected.branchId;
  if (selected.branchId && canShowExplorationRoutes()) showRouteCards();
  else if (selected.worldFirst && inBranch) returnToBranchChoices();
  else navigate('worlds');
}

function returnToOutpost() {
  if (!selected.worldFirst) return;
  const theme = dramaTheme(selected.themeId);
  worldVoice.cancel(); npcMedia.stop(); studioMedia.stop(); movement.stop();
  releaseDialogueScene();
  persistSession(); exploration.leave(); void seedWorld.leave(); travelMedia.leave();
  const base = createWorlds().find(world => world.id === (theme.baseWorldId || theme.worldId || 'baker'));
  const index = worlds.findIndex(world => world.id === theme.id);
  worlds[index] = createThemeWorld(base, undefined, theme.id);
  sessions.set(theme.id, { ...sessions.get(theme.id), scene: theme.introWorld.startScene,
    movement: undefined, sceneCameras: {}, questState: 'offered', npcQuests: {} });
  activeWorldId = null;
  routePriorFocus = null;
  drama.returnToOutpost();
  enterWorld(theme.id, { ended: true });
}

function releaseDialogueScene() {
  if (dialogueSceneSource) URL.revokeObjectURL(dialogueSceneSource);
  dialogueSceneSource = null;
}

function showRouteCards() {
  if (!canShowExplorationRoutes() || document.querySelector('.route-choice-overlay')) return;
  if (dialog && dialog !== 'chat') return;
  const theme = dramaTheme(selected.themeId), chat = document.querySelector('.npc-face-view');
  routePriorFocus = document.activeElement;
  const parent = chat?.querySelector('.npc-route-slot') || chat || document.querySelector('#modal-root');
  if (!chat) {
    dialog = 'routes';
    document.querySelector('.game-stage').inert = true;
    const explorationOverlay = document.querySelector('#exploration-root');
    if (explorationOverlay) explorationOverlay.inert = true;
  }
  parent.insertAdjacentHTML('beforeend', `<div class="route-choice-overlay${chat ? '' : ' branch-choice-surface'}" style="--drama-gold:${theme.color}" data-story-theme="${theme.id}">
    ${chat ? '' : branchChoiceBackdrop(theme)}
    ${chat ? '' : `<header class="drama-header"><div class="route-choice-header-column"><div class="story-heading"><button class="drama-back" data-action="return-to-outpost" aria-label="返回${escapeHTML(theme.introWorld.title)}" title="返回${escapeHTML(theme.introWorld.title)}">←</button><div><span>${escapeHTML(theme.title)}</span><small>${escapeHTML(theme.chapter)}</small></div></div>${atDramaOutpost() ? npcConversationEntry() : ''}</div><div>${personalMenu()}</div></header>`}
    ${chat?.classList.contains('npc-route-dialogue') ? routeDialogueCards(theme, icon) : `<section class="route-choice-dialog branch-choice-panel" role="${chat ? 'region' : 'dialog'}" ${chat ? '' : 'aria-modal="true"'} aria-labelledby="route-choice-question">
      <button class="route-choice-close" data-action="close-route-choices" aria-label="${chat ? '返回对话' : '关闭路线卡片'}" title="${chat ? '返回对话' : '关闭'}">${icon('close')}</button>
      <h2 id="route-choice-question">${escapeHTML(theme.choiceHeading)}</h2>
      ${branchChoiceCards(theme)}
      ${chat ? '' : '<p class="branch-choice-status" role="status" aria-atomic="true"></p>'}
    </section>`}</div>`);
  if (chat) chat.classList.add('npc-route-selection');
  if (chat) chat.dataset.routesShownAt = performance.now();
  else { movement.stop(); seedWorld.setPaused(true); }
  if (!chat) parent.querySelector('[data-drama-branch]')?.focus({ preventScroll: true });
}

function closeRouteCards() {
  const overlay = document.querySelector('.route-choice-overlay');
  if (!overlay) return;
  overlay.remove();
  const chat = document.querySelector('.npc-face-view');
  if (chat) chat.classList.remove('npc-route-selection');
  else {
    dialog = null;
    document.querySelector('.game-stage').inert = exploration.blocking;
    const explorationOverlay = document.querySelector('#exploration-root');
    if (explorationOverlay) explorationOverlay.inert = !!overlayPanel;
  }
  if (routePriorFocus?.isConnected && !routePriorFocus.closest('[inert]')) routePriorFocus.focus({ preventScroll: true });
  else (document.querySelector('#exploration-root [data-drama-choices]') || chat || document.querySelector('.game-stage'))?.focus({ preventScroll: true });
  routePriorFocus = null;
  if (!chat) { movement.resume(); seedWorld.setPaused(seedWorldPaused()); }
}

function enterThemeExploration(branch, progress) {
  const theme = dramaTheme(progress.themeId);
  if (!theme || (!branch && !theme.worldFirst)) return;
  const base = createWorlds().find(world => world.id === (theme.baseWorldId || theme.worldId || 'baker'));
  const index = worlds.findIndex(world => world.id === theme.id);
  worlds[index] = createThemeWorld(base, branch?.id, theme.id);
  const session = sessions.get(theme.id);
  sessions.set(theme.id, {
    ...session, scene: progress.scene ?? branch?.startScene ?? theme.introWorld.startScene,
    gender: theme.playerCharacter?.gender || session?.gender || 'female', questState: progress.questState,
  });
  const record = dramaWorldPreparation;
  const state = seedWorld.snapshot();
  const keepPrepared = !!branch && record?.key === `${theme.worldId}:${branch.startScene}` &&
    !['failed', 'ended'].includes(state?.status);
  const ready = keepPrepared && preparedDramaWorldReady(record);
  dramaEntryReveal = theme.worldFirst && (!branch || progress.entryReason === 'skipped' || !ready);
  directDramaEntry = theme.worldFirst && !!branch && !dramaEntryReveal;
  enterWorld(theme.id, { explore: true, keepPrepared });
}

function enterWorld(id, { explore = false, ended = false, keepPrepared = false } = {}) {
  const world = worlds.find(w => w.id === id);
  if (!world) return;
  worldVoice.cancel();
  exploration.leave();
  const preparation = keepPrepared ? dramaWorldPreparation : null;
  if (preparation) dramaWorldPreparation = null;
  else { discardDramaWorldPreparation(); void seedWorld.leave(); }
  if (world.conversationFirstFrameSource) {
    const firstFrame = new Image();
    firstFrame.src = world.conversationFirstFrameSource;
  }
  if (world.worldFirst && !world.branchId) {
    // Cache the departure still during exploration so finishing can show it immediately.
    const departureFrame = new Image();
    departureFrame.src = dramaTheme(world.themeId).choicePoster;
    void departureFrame.decode().catch(() => {});
  }
  travelMedia.leave();
  persistSession();
  movement.stop();
  selected = world;
  immersive = false;
  dialog = null;
  overlayPanel = null;
  const choice = world.playerCharacter?.gender || playerChoices.get(id) || (id === 'wild' ? playerChoices.get('jurassic') : undefined);
  if (choice && !playerChoices.get(id)) playerChoices.set(id, choice);
  characterDraft = null;
  activeWorldId = id;
  const session = sessions.get(id);
  scene = session?.scene ?? 0;
  sceneCameras = { ...(session?.sceneCameras ?? {}) };
  movement.restore(session?.movement || { camera: generatedCamera() });
  gender = choice || session?.gender || 'female';
  captures = [...(session?.captures ?? [])];
  questState = session?.questState ?? 'offered';
  npcQuests = { ...(session?.npcQuests ?? {}) };
  dialog = null;
  overlayPanel = null;
  page = 'explore';
  persistSession();
  if (explore && !selected.playerCharacter && !playerChoices.get(activeWorldId)) playerChoices.set(activeWorldId, gender);
  render({ endedExploration: ended, autoStartExploration: explore });
  if (canTalkToNpc()) void npcMedia.preload(conversationWorld(), npcPlayerSettings());
  window.scrollTo(0, 0);
  preparation?.stage.remove();
  directDramaEntry = false;
}
function startExploration() {
  if (page !== 'explore' || !activeWorldId || dialog || overlayPanel || !exploration.start()) return;
  if (!selected.playerCharacter && !playerChoices.get(activeWorldId)) playerChoices.set(activeWorldId, gender);
  immersive = false;
  persistSession();
  render();
}

function returnToWorldHome() {
  if (!activeWorldId) return;
  worldVoice.cancel(); npcMedia.stop(); studioMedia.stop(); movement.stop(); travelMedia.leave();
  persistSession();
  exploration.leave(); void seedWorld.leave();
  dialog = null; overlayPanel = null; immersive = false; page = 'explore';
  render();
  document.querySelector('[data-action="start-exploration"]')?.focus({ preventScroll: true });
}

function changeScene(index, restart = false, explore = false) {
  if (selected.worldFirst && index !== scene) return;
  if (!activeWorldId || !Number.isInteger(index) || !selected.spots[index]) return;
  if (index === scene && !restart) { if (overlayPanel) closePanel(); return; }
  worldVoice.cancel(); persistSession(); movement.stop(); travelMedia.leave();
  exploration.leave(); void seedWorld.leave();
  scene = index; dialog = null; overlayPanel = null; immersive = false;
  movement.restore({ camera: sceneCameras[scene] || generatedCamera() });
  if (selected.sceneNpcs) questState = npcQuests[scene] ?? 'offered';
  persistSession(); render();
  if (canTalkToNpc()) void npcMedia.preload(conversationWorld(), npcPlayerSettings());
  if (explore) startExploration();
  else document.querySelector('[data-action="start-exploration"]')?.focus({ preventScroll: true });
}

function navigate(nextPage) {
  if (nextPage !== 'worlds' && !activeWorldId) return;
  if (nextPage === 'studio') { openPanel(nextPage); return; }
  worldVoice.cancel();
  drama.leave();
  persistSession();
  dialog = null;
  overlayPanel = null;
  page = nextPage;
  immersive = false;
  characterDraft = null;
  if (nextPage === 'worlds') { travelMedia.leave(); activeWorldId = null; }
  render();
  window.scrollTo(0, 0);
}

function worldCard(w, cardNumber) {
  const played = !!w.playerCharacter || !!playerChoices.get(w.id);
  const emblem = { qing: 'sun', shanhai: 'spark', fantasy: 'globe', palace: 'compass', apocalypse: 'pin', extreme: 'sprint', wild: 'globe', space: 'spark', shanhe: 'mountain', art: 'book', fairytale: 'wand', baker: 'compass' }[w.id] || 'spark';
  const index = `<b>${escapeHTML(cardNumber)}</b>${icon(emblem)}`;
  return `<article class="portal-card ${w.id===defaultWorldId?'default-portal':''}" data-world-card="${w.id}">
    <img class="portal-image" src="${w.coverImage || w.image}" alt="${escapeHTML(w.title)}的世界风景"/>
    <div class="portal-shade"></div><span class="portal-index portal-index-top" aria-hidden="true">${index}</span><span class="portal-index portal-index-bottom" aria-hidden="true">${index}</span>
    <div class="portal-top"><div class="portal-tools"><button class="portal-rename" data-rename-world="${w.id}" aria-label="重命名世界：${escapeHTML(w.title)}" title="重命名世界">${icon('edit')}</button><button class="portal-delete" data-delete-world="${w.id}" aria-label="删除世界：${escapeHTML(w.title)}" title="删除世界">${icon('trash')}</button><button class="portal-save ${saved.includes(w.id)?'is-saved':''}" data-save-world="${w.id}" aria-label="${saved.includes(w.id)?'取消收藏':'收藏'}${escapeHTML(w.title)}" aria-pressed="${saved.includes(w.id)}">${icon('heart')}</button></div></div>
    <div class="portal-copy"><span class="portal-number">${escapeHTML(w.tag)}</span><h2>${escapeHTML(w.title)}</h2><p>${escapeHTML(w.spots.join(' · '))}</p><button class="portal-enter" data-enter-world="${w.id}" aria-label="${played?'继续旅程':'进入世界'}：${escapeHTML(w.title)}"><span>${played?'继续旅程':'进入世界'}</span><span class="portal-enter-arrow">${icon('arrow')}</span></button></div>
  </article>`;
}

function worldHome() {
  return drama.lobby({ brand: brandMark, account: personalMenu() });
}

function legacyWorldHome() {
  const rank = w => {
    const index = lobbyOrder.indexOf(w.id);
    return index < 0 ? lobbyOrder.length : index;
  };
  const ordered = [...worlds].sort((a, b) => rank(a) - rank(b));
  const cardNumbers = new Map(ordered.map((world, index) => [world.id, String(index + 1).padStart(2, '0')]));
  const list = activeTab === 'favorites' ? ordered.filter(w => saved.includes(w.id)) : ordered;
  return `<main class="world-lobby" aria-label="梦世界收藏册" ${dialog || overlayPanel?'inert':''}>
    <div class="lobby-backdrop" aria-hidden="true">
      <svg class="lobby-starlight" viewBox="0 0 1600 1000" preserveAspectRatio="xMidYMid slice" focusable="false">
        <g class="lobby-star-trails"><path d="M-80 660C100 500 130 325 70 180S135-45 350-60"/><path d="M1440-60C1320 80 1550 245 1640 440"/><path d="M1290 1080C1500 955 1420 800 1680 665"/></g>
        <g class="lobby-star-dust"><circle cx="59" cy="283" r="1.3"/><circle cx="92" cy="341" r="1"/><circle cx="81" cy="410" r="1.7"/><circle cx="49" cy="470" r=".8"/><circle cx="37" cy="552" r="1.4"/><circle cx="120" cy="217" r="1"/><circle cx="179" cy="115" r="1.3"/><circle cx="334" cy="55" r=".9"/><circle cx="640" cy="45" r="1"/><circle cx="905" cy="74" r="1.3"/><circle cx="1190" cy="42" r=".8"/><circle cx="1385" cy="75" r="1.2"/><circle cx="1501" cy="186" r="1.5"/><circle cx="1463" cy="237" r="1"/><circle cx="1541" cy="338" r="1.3"/><circle cx="1521" cy="579" r="1"/><circle cx="1561" cy="711" r="1.6"/><circle cx="1483" cy="806" r="1"/><circle cx="1512" cy="898" r="1.4"/><circle cx="1389" cy="951" r="1.2"/><circle cx="1141" cy="935" r=".8"/><circle cx="405" cy="931" r="1.1"/><circle cx="169" cy="875" r="1"/><circle cx="59" cy="741" r="1.5"/></g>
        <g class="lobby-stars"><path d="m101 162 2 7 7 2-7 2-2 7-2-7-7-2 7-2Z"/><path d="m45 615 2 9 9 2-9 2-2 9-2-9-9-2 9-2Z"/><path d="m1490 106 2 8 8 2-8 2-2 8-2-8-8-2 8-2Z"/><path d="m1550 469 1.5 6 6 1.5-6 1.5-1.5 6-1.5-6-6-1.5 6-1.5Z"/><path d="m1475 870 2 8 8 2-8 2-2 8-2-8-8-2 8-2Z"/><path d="m270 958 1.5 5 5 1.5-5 1.5-1.5 5-1.5-5-5-1.5 5-1.5Z"/></g>
      </svg>
    </div>
    <header class="lobby-header"><div class="game-brand brand-title">${appWordmark}</div><div class="lobby-actions">${personalMenu()}</div></header>
    <section class="lobby-content" aria-label="世界浏览"><div class="lobby-heading"><div class="lobby-filters" role="tablist" aria-label="世界筛选"><button role="tab" aria-selected="${activeTab==='all'}" class="${activeTab==='all'?'active':''}" data-tab="all">全部世界 <span>${worlds.length}</span></button><button role="tab" aria-selected="${activeTab==='favorites'}" class="${activeTab==='favorites'?'active':''}" data-tab="favorites">${icon('heart')}收藏 <span>${saved.length}</span></button></div><button class="lobby-create portal-enter" data-action="create">${icon('plus')}<span>创建世界</span><span class="portal-enter-arrow">${icon('arrow')}</span></button></div>
    <div class="portal-track">${list.length?list.map(world => worldCard(world, cardNumbers.get(world.id))).join(''):`<div class="lobby-empty">${icon(activeTab==='favorites'?'heart':'globe')}${activeTab==='favorites'?'还没有收藏的世界。':'还没有世界，创建一个属于你的梦世界吧。'}</div>`}</div>
    <div class="lobby-bottom"><span>选择一个世界，开启或继续你的旅程</span>${list.length>4?`<div><button class="game-icon-button" data-action="portal-prev" aria-label="查看前面的世界">${icon('back')}</button><button class="game-icon-button" data-action="portal-next" aria-label="查看后面的世界">${icon('arrow')}</button></div>`:'<span>✧</span>'}</div>
    </section>
    <div class="lobby-utility"><button class="help-entry" data-action="help" aria-label="使用说明" title="使用说明">${icon('help')}<span>使用说明</span></button><span>概念体验 · 世界模型待接入</span></div>
    <footer class="lobby-powered"><span>POWERED BY AMNIS</span><small>世界模型、语音模型、数字人等多模态模型的实时传输与调度由 Amnis 实时多模态平台支持</small></footer>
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

function npcConversationEntry() {
  if (!canTalkToNpc()) return '';
  const outpost = atDramaOutpost();
  const npcName = outpost ? dramaTheme(selected.themeId).warden.displayName : currentNpc().npc;
  const npcInvitation = outpost ? dramaTheme(selected.themeId).npcInvitation : '听取指引，寻找任务与线索';
  return `<button class="npc-conversation-entry" data-action="chat" aria-label="与${escapeHTML(npcName)}交谈，${npcInvitation}" aria-haspopup="dialog" aria-keyshortcuts="e" title="与${escapeHTML(npcName)}交谈 · E" ${canOpenNpcDialogue() ? '' : 'disabled'}>${icon('chat')}<span class="npc-conversation-copy"><strong>与${escapeHTML(npcName)}交谈</strong><small>${npcInvitation}</small></span><kbd aria-hidden="true">E</kbd></button>`;
}

function explorePage({ ended = false, autoStartExploration = false } = {}) {
  const exploring = ended || autoStartExploration || exploration.started;
  const npcEntry = exploring ? npcConversationEntry() : '';
  return `<main class="game-stage" data-exploration-phase="${exploration.snapshot()?.phase || 'preview'}" data-world-id="${selected.id}" data-art-style="${selected.artStyle || ''}" data-player-theme="${selected.theme}" data-scene-theme="${selected.sceneThemes?.[scene] || selected.theme}" data-player-gender="${gender}" data-embedded-player="${!!selected.sceneArtworkIncludesPlayer}" aria-label="${escapeHTML(selected.title)}${exploring ? '探索场景' : '世界首页'}" tabindex="0" ${overlayPanel||dialog?'inert':''}>
    <div class="game-scene-view ${selected.localDrama ? 'has-drawn-art' : ''}">${selected.localDrama ? montyRoom() : `<img class="game-scene-image" src="${sceneImage()}" alt="${escapeHTML(selected.title)}场景"/>`}</div><div class="game-scene-shade"></div>
    ${selected.localDrama ? montyExperiment(drama.snapshot(), scene, exploration.active) : ''}
    <div class="seed-world-slot" data-seed-world-slot></div>
    <aside class="seed-world-controls" hidden aria-label="实时世界">
      <div class="seed-world-actions"><button data-action="seed-start">进入实时世界</button><button data-action="seed-stop" hidden>结束体验</button></div>
      <span class="seed-world-status" role="status"></span>
      <form class="seed-world-prompt" hidden><input name="instruction" aria-label="世界指令" placeholder="例如：推开青铜门" maxlength="2000" autocomplete="off"/><button type="submit">发送</button></form>
    </aside>
    ${exploring ? `<div class="exploration-recorder" data-exploration-clock role="group" aria-label="探索计时与结束" title="每张地图可探索 1 分钟"><span class="exploration-rec-label"><i aria-hidden="true"></i>REC</span><span class="exploration-rec-time"><span data-map-time role="timer" aria-live="off">01:00</span><span class="exploration-rec-duration" aria-label="总时长 1 分钟">/ 01:00</span></span><span class="exploration-rec-divider" aria-hidden="true"></span><button class="exploration-end" data-action="end-exploration" title="结束当前探索" ${exploration.active ? '' : 'disabled'}>${icon('close')}<span>结束探索</span></button></div>` : ''}
    <header class="game-hud-top">
      <div class="hud-world-column">
        <div class="hud-world"><button class="game-icon-button" ${selected.worldFirst && selected.branchId ? 'data-drama-back aria-label="返回分支选项"' : selected.interactiveDrama ? 'data-page="worlds" aria-label="返回主题"' : exploring ? 'data-action="world-home" aria-label="返回世界首页"' : 'data-page="worlds" aria-label="返回世界大厅"'}>${icon('back')}</button><div>${selected.interactiveDrama ? '' : `<span>${selected.short}</span>`}<div class="hud-world-title"><h1>${escapeHTML(selected.title)}</h1><span class="hud-weather">${icon(['qing','shanhai'].includes(selected.theme)?'sun':'cloud')}${escapeHTML(selected.sceneWeathers?.[scene] || selected.weather)}</span></div>${selected.interactiveDrama ? branchCaption(dramaBranch(selected.branchId, selected.themeId)) || (atDramaOutpost() ? `<small class="drama-outpost-caption">${escapeHTML(selected.spots[scene])}</small>` : '') : `<div class="hud-minimap">${miniMap(selected, scene)}</div>`}</div></div>
        ${npcEntry}
      </div>
    </header>
    ${!selected.interactiveDrama && !exploring ? `<section class="story-hud"><span>${icon('book')}主题梗概</span><h2>${selected.preset ? escapeHTML(selected.line) : '世界设定'}</h2><p>${selected.preset ? selected.description : escapeHTML(selected.setting)}</p></section>` : ''}
    ${selected.sceneThemes?.[scene] === 'underwater' ? divingPlayerBack(gender) : playerBackView()}
    ${exploring ? explorationCommands(selected, scene, icon) : ''}
    ${!exploring ? `<section class="world-exploration-entry" aria-label="探索准备">
      <button class="world-exploration-start" data-action="start-exploration">${icon('compass')}<span>开始探索</span>${icon('arrow')}</button>
      <div class="world-home-tools" role="group" aria-label="当前世界"><button data-panel="studio" aria-label="我的形象">${icon('wand')}<span>我的形象</span></button></div>
    </section>` : ''}
    <div class="exploration-controls">${exploring ? `<div class="navigation-controls">
    <div class="movement-column"><span class="movement-caption" aria-hidden="true">移动</span><div class="movement-hud"><div class="movement-keyboard"><div class="movement-keys" role="group" aria-label="按住 WASD 移动">${[['w','前进'],['a','左移'],['s','后退'],['d','右移']].map(([key,label])=>`<button data-move="${key}" aria-label="移动：${label}" aria-keyshortcuts="${key}" title="移动 · ${label} · ${key.toUpperCase()}"><kbd aria-hidden="true">${key.toUpperCase()}</kbd></button>`).join('')}</div></div><div class="virtual-joystick" data-move-pad role="group" aria-label="拖动摇杆前后左右移动"><span class="joystick-thumb"></span><span class="joystick-label">移动</span><span class="joystick-hint">拖动</span></div></div></div></div>
    <div class="view-controls"><span class="movement-caption" aria-hidden="true">转动视角</span><div class="movement-keys look-keys" role="group" aria-label="按住方向键转动视角">${[['arrowup','↑','向上看','ArrowUp'],['arrowleft','←','向左看','ArrowLeft'],['arrowdown','↓','向下看','ArrowDown'],['arrowright','→','向右看','ArrowRight']].map(([key,glyph,label,shortcut])=>`<button data-look="${key}" aria-label="${label}" aria-keyshortcuts="${shortcut}" title="转动视角 · ${glyph}"><kbd aria-hidden="true">${glyph}</kbd></button>`).join('')}</div></div>
    <div class="game-dock command-dock" role="group" aria-label="探索操作"><button class="jump-control" data-jump aria-label="抬升／跳跃" aria-keyshortcuts="Space" title="抬升／跳跃 · Space"><span class="dock-icon">${icon('jump')}</span><span>跳跃</span><kbd aria-hidden="true">SPACE</kbd></button>${[['crouch','潜行／下蹲','下蹲','Control'],['sprint','冲刺／加速','冲刺','Shift']].map(([kind,label,short,key])=>`<button class="motion-control" data-motion="${kind}" aria-label="${label}" aria-keyshortcuts="${key}" aria-pressed="false" title="${label} · ${key}"><span class="dock-icon">${icon(kind)}</span><span>${short}</span><kbd aria-hidden="true">${key === 'Control' ? 'CTRL' : 'SHIFT'}</kbd></button>`).join('')}<button data-action="world-voice" aria-label="语音指令" aria-pressed="false" aria-keyshortcuts="r" title="语音指令 · R"><span class="dock-icon">${icon('mic')}</span><span data-voice-label>语音指令</span><kbd aria-hidden="true">R</kbd></button><button data-action="world-text" aria-label="文字指令" aria-controls="world-text-command" aria-expanded="false" aria-pressed="false" aria-keyshortcuts="t" title="文字指令 · T"><span class="dock-icon">${icon('keyboard')}</span><span>文字指令</span><kbd aria-hidden="true">T</kbd></button><button class="immersion-toggle" data-action="immersion" aria-label="沉浸模式：隐藏界面，按 H 恢复" aria-keyshortcuts="h" aria-pressed="false" title="沉浸模式 · H 隐藏／恢复"><span class="dock-icon">${icon('immerse')}</span><span>沉浸模式</span><kbd aria-hidden="true">H</kbd></button></div>
    ` : ''}
    </div>
    <div class="game-bottom-meta"><span>Amnis</span><button class="help-entry" data-action="help" aria-label="使用说明" title="使用说明">${icon('help')}<span>使用说明</span></button></div>
  </main>`;
}

function gamePanel() {
  if (!overlayPanel) return '';
  const title = { studio:'我的形象', memories:'旅途日记', map:'地图列表' }[overlayPanel];
  const map = overlayPanel === 'map' ? worldMap(selected, scene, questState === 'active' ? npcStory(selected, scene).targetScene : undefined) : '';
  const content = overlayPanel==='studio'?studioPage():overlayPanel==='memories'?memoriesPage():map;
  return `<div class="game-panel-layer"><button class="game-panel-backdrop" data-action="close-panel" aria-label="关闭面板，返回探索" tabindex="-1"></button><section class="game-panel ${overlayPanel}-game-panel ${overlayPanel!==lastPanel?'panel-arrive':''}" role="dialog" aria-modal="true" aria-label="${title}" tabindex="-1"><header class="game-panel-header"><span>${icon(overlayPanel==='studio'?'wand':overlayPanel==='map'?'compass':'film')}${title}</span><button class="game-panel-close" data-action="close-panel" aria-label="关闭面板，返回探索">${icon('close')}<kbd>${overlayPanel === 'map' ? 'M / ESC' : 'ESC'}</kbd></button></header><div class="game-panel-scroll">${content}</div>${overlayPanel === 'studio' ? `<footer class="studio-dialog-footer"><p>保存形象后结束预览<br/>返回世界首页</p><button type="button" class="studio-save-button" data-action="save-player-appearance">${icon('check')}<span>保存形象</span></button></footer>` : ''}</section></div>${overlayPanel === 'memories' ? '<div id="photo-root"></div>' : ''}`;
}

function openPanel(type) {
  if (selected.worldFirst && type === 'map') return;
  if (exploration.blocking && activeWorldId) return;
  if (exploration.started && type === 'studio') return;
  if (type === 'memories' && !exploration.started) { memoryReturnPage = 'explore'; navigate('memories'); return; }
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
  (immersive ? document.querySelector('.game-stage') : document.querySelector(`[data-panel="${previous}"]`) || document.querySelector('.personal-menu summary') || document.querySelector('.game-stage'))?.focus({ preventScroll: true });
}

function updateMapPanelPosition() {
  const panel = document.querySelector('.map-game-panel');
  const anchor = document.querySelector('.hud-minimap .minimap-trigger');
  if (!panel || !anchor) return;
  const margin = 16;
  const viewportWidth = document.documentElement.clientWidth;
  const viewportHeight = window.innerHeight;
  const anchorBounds = anchor.getBoundingClientRect();
  const panelWidth = panel.getBoundingClientRect().width;
  const left = Math.max(margin, Math.min(anchorBounds.left, viewportWidth - panelWidth - margin));
  const top = Math.max(margin, Math.min(anchorBounds.bottom + 12, viewportHeight - 160 - margin));
  panel.style.setProperty('--map-panel-left', `${left}px`);
  panel.style.setProperty('--map-panel-top', `${top}px`);
  panel.style.setProperty('--map-panel-max-height', `${viewportHeight - top - margin}px`);
}
window.addEventListener('resize', updateMapPanelPosition);

function updateImmersionUI() {
  const stage = document.querySelector('.game-stage');
  if (!stage) return;
  stage.classList.toggle('is-immersive', immersive);
  stage.querySelectorAll('.game-hud-top, .exploration-recorder, .story-hud, .drama-quest-hud, .npc-name, .world-command-panel, .exploration-controls, .game-bottom-meta, .seed-world-controls').forEach(element => {
    element.inert = immersive;
  });
  stage.querySelector('[data-action="immersion"]')?.setAttribute('aria-pressed', String(immersive));
}

function toggleImmersion() {
  if (page !== 'explore' || !activeWorldId || !exploration.active || dialog || overlayPanel) return;
  immersive = !immersive;
  closePersonalMenu();
  updateImmersionUI();
  document.querySelector('.game-stage')?.focus({ preventScroll: true });
  toast(immersive ? '已隐藏界面 · 按 H 恢复' : '已恢复界面');
}

function studioPage() {
  const characters = charactersFor(selected.theme);
  const character = currentPlayerCharacter();
  return `<main class="content session-content appearance-studio"><div class="subpage-intro"><div><h1>${escapeHTML(selected.title)}</h1><p class="intro-description">选择你的角色，预览在这个世界中的模样。</p></div><span class="studio-location">${icon('pin')}${escapeHTML(selected.spots[scene])}</span></div>
  <div class="studio-layout"><section class="player-video-preview" aria-label="玩家本人的视频预览"><div class="player-preview-grid">
    <div class="player-video-card"><div class="video-card-label"><strong>摄像头预览</strong><span>真人输入</span></div><div class="player-video-surface source-surface"><video muted autoplay playsinline aria-label="你的实时摄像头画面"></video><div class="studio-camera-placeholder"><button type="button" class="studio-camera-enable" data-action="enable-studio-media" ${selected.playerCharacter && !character.referenceImage ? 'disabled' : ''}>${icon('camera')}<span>开启摄像头预览</span></button></div><button type="button" class="studio-camera-close" data-action="stop-studio-media" aria-label="关闭摄像头预览与实时形象" hidden>${icon('close')}<span>关闭预览</span></button><span class="video-surface-label studio-camera-status" role="status">摄像头未开启</span></div></div>
    <div class="player-video-card"><div class="video-card-label"><strong>世界形象</strong><span>角色预览</span></div><div class="player-video-surface output-surface"><div class="studio-editing-video" aria-label="当前世界中的实时角色画面"></div><div class="studio-editing-placeholder">${playerReferenceSource() ? `<img class="character-design-image" src="${playerReferenceSource()}" alt="${escapeHTML(character.name)}设计图预览" width="1280" height="1280" decoding="async"/><span class="character-design-status">加载设计图…</span>` : '<span class="character-design-status">形象尚未生成，可修改描述后重试</span>'}</div><div class="studio-output-label"><strong data-studio-character>${escapeHTML(character.name)}</strong><span class="studio-output-status" role="status">角色设计图</span></div></div></div>
    </div><div class="studio-preview-footer"><p>面向镜头，露出上半身。可随时关闭摄像头预览。</p><button class="text-button" data-action="retry-studio-media" hidden>重试预览 ${icon('arrow')}</button></div></section>
  <aside class="studio-panel"><h2>${selected.playerCharacter ? '梦中的我' : '选择角色'}</h2><p>形象保存在当前世界</p>
  ${selected.playerCharacter ? `<div class="custom-character-summary"><button class="text-button" data-action="adjust-custom-character">${character.referenceImage ? '调整形象' : '生成我的形象'} ${icon('arrow')}</button></div>` : `<div class="character-options" role="group" aria-label="角色形象">${characters.map(item => `<button data-player-gender="${item.gender}" aria-pressed="${gender === item.gender}" class="${gender === item.gender ? 'active' : ''}"><span class="character-design"><img class="character-design-image" src="${apiURL(`/api/editing?theme=${encodeURIComponent(selected.theme)}&gender=${item.gender}`)}" alt="${escapeHTML(item.name)}设计图" width="128" height="172" decoding="async"/><span class="character-design-status">加载设计图…</span></span><span class="character-option-info"><span class="character-option-name">${escapeHTML(item.name)}</span>${icon('check')}</span></button>`).join('')}</div>`}
  <p class="character-description">${escapeHTML(character.description)}</p>
  </aside></div></main>`;
}

const durationLabel = ms => `${String(Math.floor(ms / 60000)).padStart(2, '0')}:${String(Math.floor(ms / 1000) % 60).padStart(2, '0')}`;
function personalMenu() {
  return `<details class="personal-menu"><summary aria-label="账户菜单：${escapeHTML(currentUsername)}" aria-expanded="false" title="${escapeHTML(currentUsername)}"><span class="game-player-avatar" aria-hidden="true">${escapeHTML([...currentUsername][0]?.toUpperCase() || 'U')}</span></summary><div class="personal-dropdown"><div class="personal-identity"><strong>${escapeHTML(currentUsername)}</strong></div><nav aria-label="账户操作"><button data-action="dream-records">${icon('fragments')}<span>旅途日记</span><small data-memory-count>${travelMedia.records.length}</small></button><button data-action="invite">${icon('people')}<span>邀请好友</span></button><button data-action="logout">${icon('logout')}<span>退出登录</span></button></nav></div></details>`;
}
function openDreamRecords() {
  memoryFilters = { theme: '', world: '' };
  if (page === 'explore' && activeWorldId) { openPanel('memories'); return; }
  closePersonalMenu();
  memoryReturnPage = page;
  page = 'memories';
  render();
  window.scrollTo(0, 0);
}
function returnFromDreamRecords() {
  if (memoryReturnPage === 'story') { page = 'story'; render(); }
  else navigate(memoryReturnPage);
}
function invitationDetails() {
  const inWorld = page === 'explore' && !!activeWorldId;
  const title = inWorld ? selected.title : 'Amnis';
  const headline = `来${inWorld ? '' : ' '}${title}，`;
  const promise = inWorld ? '和我一起探索。' : '开启你的世界。';
  return {
    title, headline, promise,
    image: inWorld ? selected.image : new URL('./assets/amnis-world-threshold.webp', import.meta.url).href,
    description: inWorld ? `邀请的世界：${title}。当前为邀请卡预览，多人会话待接入。` : '分享 Amnis 给好友，登录后选择或创建自己的世界。',
    copy: `${headline}${promise}\n来自 ${currentUsername} 的 Amnis 邀请\n${new URL(import.meta.env.BASE_URL, window.location.origin).href}`,
  };
}
function closePersonalMenu() { document.querySelector('.personal-menu')?.removeAttribute('open'); }
document.addEventListener('toggle', event => {
  if (!event.target.matches('.personal-menu')) return;
  event.target.querySelector('summary').setAttribute('aria-expanded', String(event.target.open));
  if (event.target.open) movement.stop();
  else movement.resume();
  seedWorld.setPaused(seedWorldPaused());
}, true);
document.addEventListener('focusin', event => {
  if (!event.target.closest('.personal-menu')) closePersonalMenu();
});
function archiveRecords() {
  return travelMedia.records.map(item => {
    // Only the authored world's stable ID identifies earlier drama records.
    // A legacy/provider map ID alone never assigns a record to a new theme.
    const world = worlds.find(world => world.id === item.worldId && world.themeId === 'rebirth');
    return !item.themeId && !item.themeTitle && world
      ? { ...item, themeId: world.themeId, themeTitle: world.themeTitle, worldLocation: item.worldLocation || world.location }
      : item;
  });
}
function refreshArchive({ force = false, focusFilter } = {}) {
  const container = document.querySelector('.memory-page-content, .memories-game-panel .game-panel-scroll');
  if (!container) return;
  const signature = JSON.stringify([archiveRecords().map(({ blob, url, ...item }) => item), memoryFilters]);
  if (!force && container.dataset.mediaSignature === signature) return;
  const scroll = container.scrollTop;
  container.innerHTML = memoriesPage();
  container.dataset.mediaSignature = signature;
  container.scrollTop = scroll;
  if (focusFilter) container.querySelector(`[data-memory-filter="${focusFilter}"]`)?.focus({ preventScroll: true });
}
function updateTravelUI() {
  seedWorld.setPaused(seedWorldPaused());
  document.querySelectorAll('[data-memory-count]').forEach(el => { el.textContent = travelMedia.records.length; });
  // A successful photo can satisfy a scene quest; video recordings never do.
  if (activeWorldId) {
    captures = [...new Set(travelMedia.records.filter(item => item.kind === 'photo' && item.worldId === activeWorldId &&
      (!item.themeId || item.themeId === selected.themeId) && (!item.branchId || item.branchId === selected.branchId) &&
      (!selected.interactiveDrama || item.createdAt >= drama.snapshot().startedAt)).map(item => item.scene))];
    if (!selected.localDrama && questState === 'active' && captures.includes(npcStory(selected, scene).targetScene)) {
      questState = 'completed';
      document.querySelectorAll('.map-quest-marker').forEach(marker => marker.remove());
    }
    persistSession();
  }
  if (page === 'memories' || overlayPanel === 'memories') {
    refreshArchive();
  }
}
function memoriesPage() {
  const { all, list, stops, themes, worlds: sourceWorlds } = archiveView(archiveRecords(), memoryFilters);
  const options = (sources, current) => sources.map(source => `<option value="${escapeHTML(source.key)}" ${source.key === current ? 'selected' : ''}>${escapeHTML(source.title)} · ${source.count}</option>`).join('');
  const filtered = !!(memoryFilters.theme || memoryFilters.world);
  const filters = `<div class="archive-filters"><label><span>主题</span><select data-memory-filter="theme" aria-label="筛选主题"><option value="">全部主题</option>${options(themes, memoryFilters.theme)}</select></label><label><span>世界</span><select data-memory-filter="world" aria-label="筛选世界"><option value="">全部世界</option>${options(sourceWorlds, memoryFilters.world)}</select></label><span class="archive-filter-summary" role="status">${filtered ? `${list.length} / ${all.length} 条记录` : '全部记录 · 最新在前'}</span>${filtered ? '<button class="archive-reset" data-action="reset-memory-filters">查看全部</button>' : ''}</div>`;
  const counts = items => [
    items.filter(item => item.kind === 'photo').length ? `${items.filter(item => item.kind === 'photo').length} 张照片` : '',
    items.filter(item => item.kind === 'video').length ? `${items.filter(item => item.kind === 'video').length} 段录屏` : '',
  ].filter(Boolean).join(' · ');
  const dateLabel = date => date.toLocaleDateString('zh-CN', { month: 'long', day: 'numeric' });
  const timeline = stops.map((stop, index) => {
    const item = stop.items[0];
    const newDay = index === 0 || stops[index - 1].day !== stop.day;
    return `${newDay ? `<div class="archive-timeline-date"><span>${dateLabel(stop.date)}</span><small>${stop.date.getFullYear()}</small></div>` : ''}<a class="archive-timeline-stop" href="#${stop.id}" data-memory-stop="${stop.id}" ${index === 0 ? 'aria-current="location"' : ''}><span class="archive-timeline-dot"></span><span><small>${escapeHTML(item.sourceLabel)}</small><strong>${escapeHTML(item.spot)}</strong>${item.routeLabel ? `<em>${escapeHTML(item.routeLabel)}</em>` : ''}<em>${stop.items.length} 条记录</em></span></a>`;
  }).join('');
  const mediaItem = item => `<article class="archive-item">${item.kind === 'photo' ? `<button class="memory-photo-thumbnail" data-photo-id="${item.id}" aria-label="放大照片：${escapeHTML(item.sourceLabel)} · ${escapeHTML(item.spot)}" aria-haspopup="dialog"><img src="${item.url}" alt="${escapeHTML(item.sourceLabel)} · ${escapeHTML(item.spot)}的梦境照片" loading="lazy"/></button>` : `<video src="${item.url}" controls playsinline preload="metadata" aria-label="${escapeHTML(item.sourceLabel)} · ${escapeHTML(item.spot)}的录屏"></video>`}<footer><div><strong>${item.kind === 'photo' ? '照片' : '探索录屏'}</strong><small>${new Date(item.createdAt).toLocaleTimeString('zh-CN', { hour:'2-digit', minute:'2-digit' })}${item.kind === 'video' ? ` · ${durationLabel(item.duration)}` : ''}</small></div><div class="archive-item-actions"><a href="${item.url}" download="${escapeHTML([item.sourceLabel, item.spot, item.branchTitle, item.createdAt].filter(Boolean).join('-'))}.${item.kind === 'photo' ? 'png' : item.blob.type.includes('mp4') ? 'mp4' : 'webm'}" aria-label="下载${escapeHTML(item.spot)}的${item.kind === 'photo' ? '照片' : '录屏'}" title="下载${item.kind === 'photo' ? '照片' : '录屏'}">${icon('arrow')}</a>${item.kind === 'photo' ? `<button class="memory-photo-delete" data-delete-photo="${item.id}" aria-label="删除照片：${escapeHTML(item.spot)}" title="删除照片">${icon('trash')}</button>` : ''}</div></footer></article>`;
  return `<main class="travel-archive" data-memory-scope="all"><div class="archive-intro"><div><span class="archive-eyebrow">AMNIS · TRAVEL JOURNAL</span><h1>旅途日记</h1><p>重拾每个世界里，你亲历的片刻。</p></div><span class="archive-total">${all.length} 条记录${all.length ? `<small>${new Set(all.map(item => item.worldKey)).size} 个世界 · ${new Set(all.map(item => new Date(item.createdAt).toDateString())).size} 天探索</small>` : ''}</span></div>${all.length ? filters : ''}${list.length ? `<div class="archive-layout"><aside class="archive-sidebar"><span class="archive-index-label">梦境足迹 <small>最近留下</small></span><nav class="archive-timeline" aria-label="按日期与来源浏览旅途日记">${timeline}</nav></aside><div class="archive-entries">${stops.map(stop => `<section class="archive-world" id="${stop.id}" tabindex="-1" aria-labelledby="${stop.id}-title"><div class="archive-entry-meta"><span>${icon('pin')}${escapeHTML(stop.items[0].sourceLabel)}</span><time datetime="${stop.date.toISOString()}">${stop.date.getFullYear()}年${dateLabel(stop.date)}</time></div><div class="archive-world-heading"><h2 id="${stop.id}-title">${escapeHTML(stop.items[0].spot)}</h2><span>${counts(stop.items)}</span></div>${stop.items[0].routeLabel ? `<p class="archive-route">${escapeHTML(stop.items[0].routeLabel)}</p>` : ''}<div class="archive-grid">${stop.items.map(mediaItem).join('')}</div></section>`).join('')}<p class="archive-storage-note">照片与探索录屏保存在当前浏览器，可下载留存。</p></div></div>` : `<div class="archive-empty">${icon('fragments', 'dream-fragment-icon')}<h2>还没有旅途日记</h2><p>不同世界的探索录屏都会汇集在这里，随时回顾与下载。</p></div>`}</main>`;
}

function memorySurface() {
  return `<div class="memory-page"><header class="memory-page-header"><button class="memory-return" data-action="return-dream-records">${icon('back')}<span>${memoryReturnPage === 'story' ? '返回剧情' : memoryReturnPage === 'explore' ? '返回探索' : '返回主题'}</span></button><span>Amnis · 旅途日记</span></header><div class="memory-page-content">${memoriesPage()}</div></div><div id="photo-root"></div>`;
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
  const item = archiveRecords().find(record => record.id === id && record.kind === 'photo');
  if (!item || (page !== 'memories' && overlayPanel !== 'memories') || dialog) return;
  const source = memorySource(item);
  closePhoto();
  expandedPhotoId = id;
  photoPriorFocus = document.activeElement;
  document.querySelector('.memory-page, .memories-game-panel').inert = true;
  document.querySelector('#photo-root').insertAdjacentHTML('beforeend', `<section class="memory-photo-viewer" role="dialog" aria-modal="true" aria-label="${escapeHTML(source.sourceLabel)} · ${escapeHTML(item.spot)}照片预览"><button class="memory-photo-backdrop" data-action="close-photo" aria-label="缩小照片" tabindex="-1"></button><button class="memory-photo-close" data-action="close-photo" aria-label="关闭照片预览">${icon('close')}</button><button class="memory-photo-expanded" data-action="close-photo" aria-label="缩小照片：${escapeHTML(item.spot)}"><img src="${item.url}" alt="${escapeHTML(source.sourceLabel)} · ${escapeHTML(item.spot)}"/><span>${escapeHTML([source.sourceLabel, item.spot, source.routeLabel].filter(Boolean).join(' · '))}</span><span>点击照片缩小</span></button></section>`);
  document.querySelector('.memory-photo-expanded').focus({ preventScroll: true });
}

function closePhoto() {
  if (!expandedPhotoId) return;
  expandedPhotoId = null;
  document.querySelector('.memory-photo-viewer')?.remove();
  const panel = document.querySelector('.memory-page, .memories-game-panel');
  if (panel) panel.inert = !!dialog;
  if (photoPriorFocus?.isConnected) photoPriorFocus.focus({ preventScroll: true });
  else panel?.focus({ preventScroll: true });
  photoPriorFocus = null;
}

function render({ endedExploration = false, autoStartExploration = false } = {}) {
  if (!loggedIn) return;
  worldVoice.cancel();
  closePhoto();
  npcMedia.stop();
  releaseDialogueScene();
  studioMedia.stop();
  movement.stop();
  if (page === 'story') {
    const progress = drama.snapshot();
    const warmingBranch = selected.worldFirst && progress.phase === 'branch'
      ? dramaBranch(progress.branchId, selected.themeId) : null;
    if (!warmingBranch) discardDramaWorldPreparation();
    exploration.leave();
    if (!dramaWorldPreparation) void seedWorld.leave();
    const options = { brand: brandMark, account: personalMenu(), poster: selected.sceneImages?.[2] || selected.image };
    const stage = document.querySelector('.game-app > .story-stage');
    if (stage) drama.updateStage(stage, options);
    else app.innerHTML = `<div class="game-app">${drama.render(options)}</div><div id="modal-root"></div><div id="exploration-root"></div><div class="toast" role="status" id="toast"></div>`;
    lastSurface = 'story'; lastPanel = null;
    drama.mount(document.querySelector('.story-stage'), selected.sceneImages?.[2] || selected.image);
    if (warmingBranch) prepareDramaWorld(warmingBranch);
    if (dialog) showDialog(dialog);
    return;
  }
  discardDramaWorldPreparation();
  drama.leave();
  document.documentElement.style.setProperty('--accent', activeWorldId?selected.color:'#31584b');
  document.documentElement.style.setProperty('--accent-soft', activeWorldId?selected.light:'#e8eee8');
  const surface = page === 'memories' ? 'memories' : activeWorldId || 'lobby';
  const changed = surface !== lastSurface;
  const panelChanged = overlayPanel !== lastPanel;
  const scroll = document.querySelector('.game-panel-scroll')?.scrollTop || 0;
  const focusedGender = document.activeElement?.dataset?.playerGender;
  app.innerHTML = `<div class="game-app ${changed && !(selected.interactiveDrama && activeWorldId) ? 'surface-arrive' : ''}">${page === 'memories' ? memorySurface() : `${activeWorldId?explorePage({ ended: endedExploration, autoStartExploration }):worldHome()}${gamePanel()}`}</div><div id="modal-root"></div><div id="exploration-root"></div><div class="toast" role="status" id="toast"></div>`;
  updateImmersionUI();
  const themeSelector = document.querySelector('.theme-selector');
  if (themeSelector && themeSelector.scrollWidth > themeSelector.clientWidth) {
    themeSelector.querySelector('.is-selected')?.scrollIntoView({ block: 'nearest', inline: 'nearest' });
  }
  lastSurface = surface;
  lastPanel = overlayPanel;
  updateTravelUI();
  exploration.mount(document.querySelector('.game-stage'), { worldId: activeWorldId, scene,
    immediateEntry: selected.worldFirst === true, revealEntry: selected.worldFirst && dramaEntryReveal, ended: endedExploration });
  movement.mount(document.querySelector('.game-stage'));
  if (autoStartExploration) exploration.start();
  seedWorld.mount(exploration.started && !selected.localDrama && !endedExploration ? document.querySelector('.game-stage') : null, {
    worldId: selected.providerWorldId || activeWorldId, scene, replaySource: selected.sceneReplaySources?.[scene], paused: seedWorldPaused(),
  });
  if (selected.localDrama) exploration.updateSeed({ bound: false, status: 'ready' });
  document.querySelector('.minimap-trigger')?.setAttribute('aria-expanded', String(overlayPanel === 'map'));
  updateMapPanelPosition();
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
  if (overlayPanel && !exploration.blocking) {
    if (!panelChanged) document.querySelector('.game-panel-scroll').scrollTop = scroll;
    if (focusedGender !== undefined && !panelChanged) document.querySelector(`[data-player-gender="${focusedGender}"]`)?.focus();
    else document.querySelector('.game-panel')?.focus();
  }
  if (dialog === 'routes') { dialog = null; showRouteCards(); }
  else if (dialog) showDialog(dialog);
}

function toast(message) {
  const el = document.querySelector('#toast'); el.textContent = message; el.classList.add('show');
  clearTimeout(toastTimer); toastTimer = setTimeout(()=>el.classList.remove('show'),3500);
}
let priorFocus;
function referenceList() {
  return referenceDraft.map(ref => {
    const size = ref.file.size < 1024 * 1024 ? `${Math.max(1, Math.round(ref.file.size / 1024))} KB` : `${(ref.file.size / 1024 / 1024).toFixed(1)} MB`;
    return `<article class="reference-item reference-image"><img src="${ref.url}" alt="参考图：${escapeHTML(ref.file.name)}"/><div><span>参考图片</span><strong title="${escapeHTML(ref.file.name)}">${escapeHTML(ref.file.name)}</strong><small>${size}</small></div><button type="button" data-remove-reference="${ref.id}" aria-label="移除参考图片：${escapeHTML(ref.file.name)}">${icon('close')}</button></article>`;
  }).join('');
}
function clearReferenceDraft() {
  creationRequest?.abort();
  creationRequest = null;
  creationCharacter = null;
  referenceDraft.forEach(ref => URL.revokeObjectURL(ref.url));
  referenceDraft = [];
}
function showDialog(type) {
  if (type === 'chat' && document.querySelector('.route-choice-overlay[data-departing-route]')) return;
  if (type === 'chat' && atDramaOutpost()) unlockDramaPlayback(dramaTheme(selected.themeId).branches[0].responseSource);
  if (activeWorldId && page === 'explore' && exploration.blocking && !(type === 'chat' && canOpenNpcDialogue())) return;
  if (type === 'chat' && !canOpenNpcDialogue()) return;
  if (type === 'chat' && selected.localDrama) { toast('主持人知道大奖的位置，始终打开一扇未选中的空门，再给你换门机会。'); return; }
  if (!['create','invite','help','rename','delete','delete-photo','character'].includes(type) && !activeWorldId) return;
  if (type === 'create' && dialog !== 'create') clearReferenceDraft();
  worldVoice.cancel();
  if (page === 'story') drama.pause();
  dialog = type;
  if (type === 'chat') exploration.pauseForDialogue();
  priorFocus = document.activeElement.closest('.personal-menu')?.querySelector('summary') || document.activeElement;
  closePersonalMenu();
  studioMedia.stop();
  movement.stop();
  seedWorld.setPaused(true);
  const surface = document.querySelector('.game-stage,.world-lobby,.theme-lobby,.story-stage,.memory-page');
  if (surface) surface.inert = true;
  const explorationOverlay = document.querySelector('#exploration-root');
  if (explorationOverlay) explorationOverlay.inert = true;
  const panel = document.querySelector('.game-panel');
  if (panel) panel.inert = true;
  const root = document.querySelector('#modal-root');
  npcMedia.stop();
  if (type === 'chat') {
    releaseDialogueScene();
    const backgroundSource = npcDialogueBackgroundSource();
    // Use the authored clean scene when available; otherwise capture before suspending the world.
    const sceneFrame = selected.playerCharacter?.backgroundSource ? null
      : captureScenePhoto(document.querySelector('.game-stage'), { backgroundOnly: true, pixelRatio: 1 });
    void seedWorld.suspendForDialogue();
    const character = currentNpc();
    const playerCharacter = currentPlayerCharacter();
    root.innerHTML = atDramaOutpost() ? renderRouteDialogue({
      backgroundSource, playerSource: playerReferenceSource(), playerName: playerCharacter.name,
      npcArtwork: npcAvatar(character.avatarTheme || selected.theme, true, scene, character),
      theme: dramaTheme(selected.themeId), icon,
    }) : `<section class="npc-face-view" data-theme="${selected.theme}" role="dialog" aria-modal="true" aria-label="与${escapeHTML(character.npc)}面对面交谈">
      <div class="npc-face-scene"><img src="${escapeHTML(backgroundSource)}" alt=""/><div class="npc-face-shade"></div></div>
      <div class="npc-avatar-source" aria-hidden="true"></div>
      <header class="npc-face-header"><button data-action="close">${icon('back')}<span>返回探索</span></button></header>
      <div class="npc-dialogue-layout">
      <div class="npc-dialogue-stage">
      <div class="npc-character-preview">
        <div class="npc-character-surface">
          <img class="npc-character-background" src="${escapeHTML(backgroundSource)}" alt=""/>
          <div class="npc-avatar-waiting" aria-hidden="true">${npcAvatar(character.avatarTheme || selected.theme, true, scene, character)}</div>
          <div class="npc-avatar-stream" aria-label="角色实时数字人画面"><canvas></canvas></div>
        </div>
        <p class="npc-player-name">${escapeHTML(character.npc)}</p>
        <p class="npc-character-role">${escapeHTML(character.role)}</p>
      </div>
      <aside class="npc-player-preview" aria-label="你的实时角色形象">
        <div class="npc-player-surface">
          <div class="source-surface" aria-hidden="true"><video muted autoplay playsinline></video></div>
          <div class="studio-editing-video" aria-label="你的实时重绘画面"></div>
          <div class="studio-editing-placeholder">${playerReferenceSource() ? `<img class="character-design-image" src="${playerReferenceSource()}" alt="${escapeHTML(playerCharacter.name)}设计图" loading="lazy" decoding="async"/><span class="character-design-status">加载设计图…</span>` : '<span class="character-design-status">专属形象尚未生成</span>'}</div>
          ${selected.playerCharacter ? '' : `<div class="npc-player-back" aria-hidden="true">${playerHeadBack(selected.theme, gender)}</div>`}
          <button class="npc-player-entry" data-action="enable-npc-player-media" disabled aria-label="开启我的实时形象" aria-describedby="npc-player-hint" title="点击可展示玩家形象"></button>
          <button id="npc-player-hint" class="npc-player-hint" data-action="enable-npc-player-media" disabled>点击可展示玩家形象</button>
          <button class="npc-player-stop" data-action="stop-npc-player-media" aria-label="关闭摄像头与实时形象" title="关闭摄像头">${icon('close')}</button>
        </div>
        <p class="npc-player-name">你 · ${escapeHTML(playerCharacter.name)}</p>
        <p class="studio-output-status" role="status">角色设计图</p>
        <span class="studio-camera-status" role="status">摄像头未开启</span>
        <button class="npc-player-enable" data-action="enable-npc-player-media" disabled>${icon('camera')}<span>开启实时形象</span></button>
        <button class="npc-player-retry" data-action="retry-npc-player-media" hidden>${icon('camera')}<span>重试实时形象</span></button>
      </aside>
      </div>
      </div>
      <footer class="npc-face-footer">
        <div class="npc-subtitles" aria-label="对话字幕"><div class="npc-subtitle-line npc-subtitle"><span>${escapeHTML(character.npc)}</span><p data-caption="npc">${escapeHTML(character.greeting)}</p></div><div class="npc-subtitle-line player-subtitle"><span>你</span><p data-caption="player" aria-live="polite">你的语音将在这里显示</p></div></div>
        <div class="npc-audio-meter" aria-label="麦克风音量">${Array.from({length:5},()=>'<i></i>').join('')}</div><button class="npc-media-enable" data-action="enable-npc-media" hidden>重新连入对话</button><p class="npc-media-status" role="status">正在连接麦克风…</p><small class="npc-caption-status" role="status">等待实时对话字幕</small><small class="npc-voiceprint-status" role="status" aria-live="polite" aria-atomic="true" hidden></small><small class="npc-model-note">角色连接后开启实时回应</small>
        ${atDramaOutpost() ? '<button class="npc-outpost-choices" data-drama-choices hidden>选择分支剧情</button>' : `<button class="npc-finish-dialogue" data-action="finish-npc-dialogue" disabled>明白，现在去完成任务${icon('arrow')}</button>`}
      </footer>
    </section>`;
    root.querySelectorAll('img').forEach(img => { if (img.complete) resolveImage(img); });
    root.querySelector('[data-action="exit-npc-dialogue"], [data-action="close"]').focus();
    const chat = root.querySelector('.npc-face-view');
    if (!sceneFrame) {
      void npcMedia.enable(chat, conversationWorld(), npcPlayerSettings());
      return;
    }
    void sceneFrame.then(blob => {
      if (dialog !== 'chat' || !chat.isConnected) return;
      dialogueSceneSource = URL.createObjectURL(blob);
      chat.querySelectorAll('.npc-face-scene img,.npc-character-background').forEach(image => { image.src = dialogueSceneSource; });
    }).catch(() => {
      if (dialog === 'chat' && chat.isConnected) toast('当前世界画面暂时无法读取，已保留地图背景');
    }).finally(() => {
      if (dialog === 'chat' && chat.isConnected) npcMedia.enable(chat, conversationWorld(), npcPlayerSettings());
    });
    return;
  }
  let body = '';
  if(type === 'character') body = characterPicker();
  if(type === 'create') body = `<div class="dialog-copy"><p class="eyebrow">A WORLD OF YOUR OWN</p><h2>一句话，创建你的世界</h2><p>说出你的想象，让梦从这里开始。</p></div><form id="create-form">
    <label class="control-label" for="world-dream">世界设定 <span>一句话就好</span></label><textarea id="world-dream" name="dream" maxlength="3000" placeholder="例如：一座漂浮在云海上的城市，每到夜晚，星星会落在街道上。" rows="3" required></textarea>
    <div class="create-identity-section"><label class="control-label" for="world-appearance">我的形象 <span>选填</span></label><textarea id="world-appearance" name="appearance" maxlength="800" placeholder="例如：我是一个银白短发的女生，穿着深蓝飞行服。" rows="2"></textarea>
    <fieldset class="create-camera"><legend>视角选择</legend><div class="create-camera-options">${[['first','第一人称'],['follow','第三人称']].map(([value, label]) => `<label><input type="radio" name="camera" value="${value}" ${value === 'first' ? 'checked' : ''}/><span>${label}</span></label>`).join('')}</div><p class="create-camera-recommendation" role="status">默认第一人称 · 可以手动选择，生成后视角固定</p></fieldset></div>
    <div class="reference-options"><label class="reference-upload" for="world-references">${icon('upload')}<strong>上传参考图</strong><span>选填 · 支持多张</span><input id="world-references" type="file" accept="image/*" multiple aria-label="上传参考图"/></label><div id="reference-list" class="reference-list">${referenceList()}</div><p id="reference-feedback" class="reference-feedback" role="status"></p><p class="reference-note">参考图会随世界保存，参与世界生成的能力待接入。</p></div>
    <p class="create-generation-status" role="status"></p>
    <button class="primary full" type="submit">${icon('wand')}创建世界</button><p class="panel-hint">世界名称根据设定自动生成，创建后可重命名。<br>世界保存在当前浏览器，仅当前账号可见。</p></form>`;
  if(type === 'rename') {
    const world = worlds.find(w => w.id === renamingWorldId);
    if (!world) { closeDialog(); return; }
    body = `<div class="dialog-copy"><h2>给世界换个名字</h2></div><form id="rename-form"><label class="control-label" for="rename-world-name">世界名称</label><input id="rename-world-name" name="name" value="${escapeHTML(world.title)}" maxlength="24" required autocomplete="off" aria-describedby="rename-world-hint rename-world-error"/><p id="rename-world-hint" class="panel-hint">最多 24 个字，保存在当前浏览器的当前账号中。</p><p id="rename-world-error" class="rename-error" role="alert"></p><div class="rename-actions"><button type="button" class="secondary" data-action="close">取消</button><button type="submit" class="primary">保存名称</button></div></form>`;
  }
  if(type === 'delete') {
    const world = worlds.find(w => w.id === deletingWorldId);
    if (!world) { closeDialog(); return; }
    body = `<div class="dialog-copy"><p class="eyebrow">WORLD MANAGEMENT</p><h2>删除「${escapeHTML(world.title)}」？</h2><p>该世界的旅程记录、收藏和参考素材也会一并移除。</p><div class="delete-actions"><button class="secondary" data-action="close">保留世界</button><button class="primary danger-button" data-action="confirm-delete">${icon('trash')}删除世界</button></div></div>`;
  }
  if(type === 'delete-photo') {
    const photo = archiveRecords().find(item => item.id === deletingPhotoId && item.kind === 'photo');
    if (!photo) { closeDialog(); return; }
    const source = memorySource(photo);
    body = `<div class="dialog-copy"><h2>删除这张照片？</h2><p>${escapeHTML([source.sourceLabel, photo.spot, source.routeLabel].filter(Boolean).join(' · '))}<br>删除后无法恢复，你可以先下载保存。</p><div class="delete-actions"><button class="secondary" data-action="close">保留照片</button><button class="primary danger-button" data-action="confirm-delete-photo">${icon('trash')}删除照片</button></div></div>`;
  }
  if(type === 'invite') {
    const invitation = invitationDetails();
    body = `<div class="invite-image"><img src="${invitation.image}" alt="${escapeHTML(invitation.title)}邀请卡"/><div class="hero-shade"></div><div><p>WORLD INVITATION</p><h2>${escapeHTML(invitation.headline)}<br>${escapeHTML(invitation.promise)}</h2><span>来自 ${escapeHTML(currentUsername)} 的邀请</span></div></div><div class="dialog-copy"><h2>邀请好友</h2><p>${escapeHTML(invitation.description)}</p><button class="primary full" data-action="copy">${icon('copy')}复制邀请文案</button></div>`;
  }
  if(type === 'help') body = `<div class="dialog-copy"><p class="eyebrow">AMNIS GUIDE</p><h2>使用说明</h2><p>选择六个主题中的一个，进入主题立即播放主线剧情。结束后从三条分支中选择你的起点；点击分支立即播放分支剧情，播放完成后在分支首页点击「进入开放世界」，也可点击「选择其他路线」返回选择页。准备期间保留分支首页，文字显示「即将开始探索世界」，屏幕中央偏下显示动态加载条，随后自动进入探索。</p><div class="model-list">${[['剧情播放','一念仙途使用文档影片，进入主题即从主线开头播放；未提供影片的主题直接展示选择页，点击分支直接进入分支首页'],['分支选择','每个主题有三条分支，分别通向对应场景与探索线索'],['开放世界','WASD 移动在左下，按住右下 ↑ ↓ ← → 转动视角，松开停止；动作按钮居中'],['语音指令','点击麦克风或按 R 说话，再次点击或按 R 发送；气泡只展示识别文字，开始发送时消失'],['推荐指令','点击画面下方的推荐消息，将指令发送给已连接的世界模型'],['NPC 交谈','探索时按 E 或点击向导的交谈入口，当前主题与分支会带入对话'],['地图探索','按 M 选择地图'],['旅途日记','点击右上角头像，在「旅途日记」中查看、预览和下载探索录屏及已有照片']].map(([title, detail]) => `<div><strong>${title}</strong><span>${detail}</span></div>`).join('')}</div><p class="panel-hint">每张地图可探索 1 分钟。结束后点击「选择其他路线」返回选择页。动作：Space 跳跃 · Ctrl 下蹲 · Shift 冲刺。按 H 切换沉浸模式，Esc 收起面板或恢复界面。</p></div>`;
if (type === 'help' && dramaTheme(drama.snapshot().themeId)?.worldFirst) {
  const theme = dramaTheme(drama.snapshot().themeId);
  body = `<div class="dialog-copy"><p class="eyebrow">AMNIS GUIDE</p><h2>${escapeHTML(theme.title)} · 使用说明</h2><p>启程后直接进入${escapeHTML(theme.introWorld.title)}。你可以自由探索、与${escapeHTML(theme.warden.displayName)}交谈。开场之后，卡片先出现，再介绍三条路线。你可以提问，或直接说出目的地、点击卡片。选定后，角色回应你的选择，画面保留片刻，再进入送行动画。动画中响起祝福，结束后自动进入对应世界。</p><div class="model-list">${[
    ['三条路线', '白石王城、精灵森林与龙栖谷地。分支影片播放 15 秒，也可跳过。'],
    [theme.warden.displayName, '按 E 或点击交谈入口。只询问地点不会出发；明确表达去向即可选定路线。'],
    ['探索操作', '左侧 WASD 移动，右侧方向键转动视角，动作按钮居中。按 H 隐藏或恢复界面。'],
    ['推荐指令', '点击画面下方的推荐消息，向已连接的世界模型发送探索指令。'],
    ['旅途日记', '点击账号菜单中的「旅途日记」查看和下载探索录屏及已有照片。'],
  ].map(([title, detail]) => `<div><strong>${escapeHTML(title)}</strong><span>${detail}</span></div>`).join('')}</div><p class="panel-hint">每张地图可探索 1 分钟。${escapeHTML(theme.introWorld.title)}计时结束或主动结束时弹出路线卡片；目的地探索结束后可选择其他路线。</p></div>`;
}
  if(type==='pause') body = `<div class="dialog-copy pause-copy"><p class="eyebrow">AMNIS</p><h2>${escapeHTML(selected.title)}</h2><p>形象已按世界保存，探索进度在本次会话中保留。</p><button class="primary full" data-action="close">${icon('play')}${exploration.active ? '继续探索' : '返回世界首页'}</button>${exploration.active ? `<button class="secondary full" data-action="world-home">${icon('back')}结束探索，返回世界首页</button>` : ''}<button class="secondary full" data-page="worlds">${icon('back')}返回世界大厅</button></div>`;
  root.innerHTML = `<div class="modal-overlay"><section class="dialog ${type==='create'?'create-dialog':''} ${type==='rename'?'rename-dialog':''} ${type==='character'?'character-picker-dialog':''}" role="dialog" aria-modal="true" ${type==='character'?'aria-labelledby="character-picker-heading" aria-describedby="character-picker-description"':`aria-label="${({create:'创建世界',rename:'重命名世界',delete:'删除世界','delete-photo':'删除照片',invite:'邀请好友',help:'使用说明',pause:'旅程菜单'})[type]}"`}><button class="dialog-close icon-button" data-action="close" aria-label="关闭弹窗">${icon('close')}</button>${body}</section></div>`;
  root.querySelectorAll('img').forEach(img => { if(img.complete) resolveImage(img); });
  (root.querySelector(type === 'character' ? '#character-picker-heading' : type === 'create' ? '#world-dream' : type === 'rename' ? '#rename-world-name' : ['delete', 'delete-photo'].includes(type) ? '.delete-actions .secondary' : 'input, button'))?.focus({ preventScroll: true });
  if (type === 'rename') root.querySelector('#rename-world-name').select();
}
function closeDialog({ exitDialogue = false } = {}) {
  if (!exitDialogue && document.querySelector('.route-choice-overlay') && !document.querySelector('.npc-face-view[data-departing-route]')) { closeRouteCards(); return; }
  const leavingOutpostDialogue = dialog === 'chat' && atDramaOutpost();
  if (leavingOutpostDialogue && exploration.finish({ fromDialogue: true })) return;
  const wasNpcDialogue = dialog === 'chat';
  npcMedia.stop();
  releaseDialogueScene();
  if (dialog === 'create') clearReferenceDraft();
  if (dialog === 'character') characterDraft = null;
  deletingWorldId = null;
  renamingWorldId = null;
  deletingPhotoId = null;
  dialog = null;
  document.querySelector('#modal-root').innerHTML = '';
  const explorationOverlay = document.querySelector('#exploration-root');
  if (explorationOverlay) explorationOverlay.inert = false;
  if (wasNpcDialogue && page === 'explore') exploration.resumeAfterDialogue(seedWorld.snapshot());
  const surface = document.querySelector('.game-stage,.world-lobby,.theme-lobby,.story-stage,.memory-page');
  if (surface) surface.inert = !!overlayPanel || (page === 'explore' && exploration.blocking);
  if (page === 'story') drama.resumePlayback();
  const panel = document.querySelector('.game-panel');
  if (panel) panel.inert = false;
  if (priorFocus?.isConnected) priorFocus.focus({ preventScroll: true });
  else (document.querySelector('.memory-return') || panel || surface)?.focus({ preventScroll: true });
  movement.resume();
  seedWorld.setPaused(seedWorldPaused());
  if (leavingOutpostDialogue) showRouteCards();
}

// A finished recording arrives from the world system with its original world ID.
document.addEventListener('dreamcraft:recording-ready', event => {
  const { blob, worldId, scene: recordingScene = 0, duration, createdAt, themeId, themeTitle, worldTitle, worldLocation, spot, chapter, branchId, branchTitle } = event.detail || {};
  if (!worldId) return;
  const world = worlds.find(item => item.id === worldId &&
    (themeId ? item.themeId === themeId : !item.themeId || item.themeId === 'rebirth')) ||
    createWorlds().find(item => item.id === worldId);
  if (!world && !worldTitle) return;
  const index = Number.isInteger(recordingScene) && recordingScene >= 0 ? recordingScene : 0;
  // Delivered media carries its capture-time route. Never use the route that
  // happens to be selected when a delayed recording finishes.
  const knownBranch = dramaBranch(branchId, themeId || world?.themeId);
  const metadata = world ? memoryMetadata(world, index) : {};
  if (themeId && world?.themeId !== themeId) {
    delete metadata.themeId; delete metadata.themeTitle; delete metadata.chapter;
  }
  travelMedia.addRecording(blob, {
    ...metadata,
    worldId, worldTitle: worldTitle || world?.title, worldLocation: worldLocation || world?.location,
    scene: index, spot: spot || world?.spots[index] || '未标注地点',
    ...(themeId ? { themeId } : {}),
    ...(themeTitle ? { themeTitle } : {}),
    ...(chapter ? { chapter } : {}),
    ...(branchId ? { branchId, branchTitle: branchTitle || knownBranch?.title } : {}),
    ...(branchTitle ? { branchTitle } : {}),
    ...(Number.isFinite(createdAt) ? { createdAt } : {}),
  }, duration);
});

document.addEventListener('click', e => {
  if (!loggedIn) return;
  if (!e.target.closest('.personal-menu')) closePersonalMenu();
  const target = e.target.closest('button, a');
  if (!target) { if(e.target.classList.contains('modal-overlay')) closeDialog(); return; }
  if (target.dataset.dramaTheme && page === 'worlds' && !activeWorldId) {
    drama.selectTheme(target.dataset.dramaTheme);
    selected = worlds.find(world => world.id === drama.snapshot().themeId);
    render();
    document.querySelector(`[data-drama-theme="${selected.id}"]`)?.focus({ preventScroll: true });
    return;
  }
  if (selected.localDrama && page === 'explore' && exploration.active && !dialog && !overlayPanel) {
    if (target.hasAttribute('data-experiment-door') || target.dataset.montyExperiment) {
      drama.experiment(target.hasAttribute('data-experiment-door') ? 'pick' : target.dataset.montyExperiment, Number(target.dataset.experimentDoor), scene);
      questState = drama.snapshot().questState; render();
      return;
    }
    if (target.dataset.action === 'chat') { toast('主持人始终会打开一扇未选中的空门，并给你换门机会。'); return; }
  }
  if (target.hasAttribute('data-drama-enter')) { enterTheme(); return; }
  if (target.hasAttribute('data-drama-back')) { returnFromDrama(); return; }
  if (target.dataset.action === 'return-to-outpost') { returnToOutpost(); return; }
  if (target.dataset.action === 'close-route-choices') { closeRouteCards(); return; }
  if (target.dataset.action === 'exit-npc-dialogue' && dialog === 'chat') { closeDialog({ exitDialogue: true }); return; }
  if (target.dataset.action === 'toggle-npc-microphone' && dialog === 'chat') { npcMedia.toggleMicrophone(); return; }
  if (target.dataset.dramaBranch && target.closest('.route-choice-overlay')) {
    const id = target.dataset.dramaBranch;
    if (!canShowExplorationRoutes() || !dramaBranch(id, selected.themeId)) return;
    if (dialog === 'chat') {
      void npcMedia.selectRoute(id).then(selected => { if (!selected && dialog === 'chat') toast('角色连接完成后即可选择路线'); });
    } else { void chooseRouteWithFeedback(target.closest('.route-choice-overlay'), id); }
    return;
  }
  if (target.hasAttribute('data-drama-choices')) {
    if (canShowExplorationRoutes()) showRouteCards();
    else returnToBranchChoices();
    return;
  }
  if (target.dataset.action === 'dream-records') { openDreamRecords(); return; }
  if (target.dataset.action === 'return-dream-records') { returnFromDreamRecords(); return; }
  if (page === 'story' && selected.worldFirst && target.dataset.dramaBranch) {
    void chooseRouteWithFeedback(target.closest('.story-stage'), target.dataset.dramaBranch);
    return;
  }
  if (page === 'story' && drama.handleClick(target)) return;
  if (dialog === 'chat' && ['enable-npc-player-media', 'retry-npc-player-media'].includes(target.dataset.action)) {
    if (selected.playerCharacter && !selected.playerCharacter.referenceImage) { toast('请先在「我的形象」中生成专属形象。'); return; }
    npcMedia.enablePlayer(playerSettings()); return;
  }
  if (dialog === 'chat' && target.dataset.action === 'stop-npc-player-media') {
    npcMedia.stopPlayer(); return;
  }
  if (target.dataset.action === 'logout') {
    worldVoice.cancel();
    drama.leave();
    target.disabled = true;
    authRequest({ action: 'logout' }).then(() => {
      closePhoto(); npcMedia.stop(); studioMedia.stop(); travelMedia.leave(); movement.stop();
      seedWorld.leave();
      exploration.leave();
      persistSession(); loggedIn = false; currentUsername = ''; activeWorldId = null; page = 'worlds'; dialog = null; overlayPanel = null; immersive = false;
      showLogin(app, finishLogin);
    }).catch(error => { target.disabled = false; toast(error.message); });
    return;
  }
  if(target.classList.contains('brand')) { e.preventDefault(); navigate('worlds'); }
  if(target.dataset.page) navigate(target.dataset.page);
  if(target.dataset.panel) openPanel(target.dataset.panel);
  if (target.dataset.action === 'reset-memory-filters') {
    memoryFilters = { theme: '', world: '' };
    refreshArchive({ force: true, focusFilter: 'theme' });
  }
  if(target.dataset.photoId) showPhoto(target.dataset.photoId);
  if(target.dataset.deletePhoto && (page === 'memories' || overlayPanel === 'memories')) {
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
  if(target.dataset.renameWorld) { renamingWorldId = target.dataset.renameWorld; showDialog('rename'); }
  if(target.dataset.deleteWorld) { deletingWorldId = target.dataset.deleteWorld; showDialog('delete'); }
  if(target.dataset.removeReference) {
    const index = referenceDraft.findIndex(ref => ref.id === target.dataset.removeReference);
    if (index >= 0) { URL.revokeObjectURL(referenceDraft[index].url); referenceDraft.splice(index, 1); }
    document.querySelector('#reference-list').innerHTML = referenceList();
    document.querySelector('#reference-feedback').textContent = `已添加 ${referenceDraft.length} 张参考图片`;
    document.querySelector('#world-references')?.focus();
  }
  if(target.dataset.saveWorld) {
    const id=target.dataset.saveWorld; const i=saved.indexOf(id);
    if(i<0) saved.push(id); else saved.splice(i,1);
    render(); toast(i<0?'已加入我的收藏':'已取消收藏');
  }
  if(target.dataset.tab) { activeTab=target.dataset.tab; render(); }
  if(target.dataset.scene) {
    changeScene(Number(target.dataset.scene), false, selected.interactiveDrama && exploration.started);
  }
  if (target.hasAttribute('data-exploration-next')) {
    changeScene(selected.interactiveDrama ? (scene + 1) % selected.spots.length : scene + 1, false, true);
    return;
  }
  if (target.hasAttribute('data-exploration-retry')) { changeScene(scene, true, true); return; }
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
    if (previousPlayer) {
      const hidden = previousPlayer.getAttribute('aria-hidden');
      previousPlayer.outerHTML = playerBackView();
      stage.querySelector('.follow-player')?.setAttribute('aria-hidden', hidden);
    }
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
  if (action === 'start-exploration') { startExploration(); return; }
  if (action === 'end-exploration') { exploration.finish(); return; }
  if (action === 'world-home') { returnToWorldHome(); return; }
  if (action === 'immersion') toggleImmersion();
  if (action === 'world-text') setWorldTextOpen(document.querySelector('.world-text-command')?.hidden);
  if (action === 'close-world-text') setWorldTextOpen(false);
  if (action === 'world-voice') {
    setWorldTextOpen(false, false);
    worldVoice.toggle(document.querySelector('.game-stage'), { worldId: activeWorldId, scene });
  }
  if (seedWorld.ownsInput && (target.hasAttribute('data-jump') || target.dataset.motion)) {
    void seedWorld.performMotion(target.hasAttribute('data-jump') ? 'jump' : target.dataset.motion);
    return;
  }
  if (action === 'regenerate-character' && document.querySelector('#create-form')?.dataset.adjustWorld) {
    creationCharacter = null;
    document.querySelector('#create-form')?.requestSubmit();
    return;
  }
  if (action === 'adjust-custom-character' && selected.playerCharacter) {
    const world = selected;
    closePanel();
    showDialog('create');
    const form = document.querySelector('#create-form');
    form.dataset.adjustWorld = world.id;
    form.dataset.cameraManual = 'true';
    document.querySelector('.dialog-copy h2').textContent = '调整梦中的形象';
    document.querySelector('.dialog-copy > p:last-child').textContent = '修改描述，生成这个世界中的自己。';
    form.elements.dream.value = world.setting; form.elements.dream.readOnly = true;
    form.elements.appearance.value = world.playerCharacter.description;
    form.querySelector(`input[name="camera"][value="${world.defaultCamera}"]`).checked = true;
    form.querySelector('.create-camera').disabled = true;
    form.querySelector('.reference-options').hidden = true;
    form.elements.appearance.insertAdjacentHTML('afterend', '<p class="create-identity-note">形象会沿用当前世界的风格，确认后保存。</p>');
    form.querySelector('.create-generation-status').insertAdjacentHTML('beforebegin', '<div class="create-character-preview" hidden><img alt="梦中形象预览"/><div><strong>梦中的我</strong><p data-create-description></p><button type="button" data-action="regenerate-character">重新生成形象</button></div></div>');
    form.querySelector('button[type="submit"]').textContent = '预览调整后的形象';
    form.querySelector('.panel-hint').textContent = '调整后保存到当前世界，生成视角和探索进度会保留。';
    updateCreationCamera(form);
    return;
  }
  if (action === 'save-player-appearance' && overlayPanel === 'studio' && activeWorldId) {
    if (selected.playerCharacter) {
      const world = selected, username = currentUsername;
      closePanel();
      saveCustomWorld(world, username).then(() => {
        if (loggedIn && currentUsername === username) toast(world.playerCharacter.referenceImage ? '专属形象已保存' : '人物设定已保存');
      }).catch(() => { if (loggedIn && currentUsername === username) toast('形象保留在本次会话，浏览器暂时无法保存。'); });
      return;
    }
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
  if(action==='chat') showDialog('chat');
  if(action==='seed-start') seedWorld.start();
  if(action==='seed-stop') seedWorld.stop();
  if(action==='enable-npc-media' && dialog==='chat') npcMedia.enable(document.querySelector('.npc-face-view'), conversationWorld(), npcPlayerSettings());
  if(['enable-studio-media','retry-studio-media'].includes(action) && overlayPanel==='studio') studioMedia.enable(document.querySelector('.appearance-studio'), playerSettings());
  if(action==='stop-studio-media' && overlayPanel==='studio') {
    studioMedia.stop();
    document.querySelector('.studio-camera-enable')?.focus({ preventScroll: true });
    return;
  }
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
    if (!world.preset) void removeCustomWorld(world.id).catch(() => toast('本次会话已删除，但浏览器保存的世界未能移除。'));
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
  if (target.dataset.recommendedCommand) void sendRecommendedCommand(target);
  if(action==='copy') {
    const copy = invitationDetails().copy;
    if(navigator.clipboard) navigator.clipboard.writeText(copy).then(()=>toast('邀请文案已复制')).catch(()=>toast('浏览器不支持复制，可直接选取邀请卡文案。'));
    else toast('浏览器不支持复制，可直接选取邀请卡文案。');
  }
});
function updateCreationCamera(form) {
  const manual = form.dataset.cameraManual === 'true';
  const camera = manual ? form.elements.camera.value : recommendedCamera(form.elements.dream.value, form.elements.appearance.value);
  if (!manual) form.querySelector(`input[name="camera"][value="${camera}"]`).checked = true;
  form.querySelector('.create-camera-recommendation').textContent = `${manual ? '已选择' : '默认'}${camera === 'follow' ? '第三人称 · 能看到梦中的自己' : '第一人称 · 从自己的眼睛探索世界'}，生成后固定，可用 ↑ ↓ ← → 转动视角`;
  return camera;
}
document.addEventListener('input', e => {
  if (e.target.closest('.world-text-command')) { updateWorldTextUI(); return; }
  if (e.target.hasAttribute('data-story-seek')) { drama.seek(e.target.value); return; }
  if (e.target.id === 'rename-world-name') {
    e.target.setCustomValidity('');
    e.target.removeAttribute('aria-invalid');
    document.querySelector('#rename-world-error').textContent = '';
    return;
  }
  const form = e.target.closest('#create-form');
  if (!form) return;
  if (e.target.name === 'camera') form.dataset.cameraManual = 'true';
  updateCreationCamera(form);
  if (['dream', 'appearance'].includes(e.target.name)) {
    creationRequest?.abort(); creationRequest = null; creationCharacter = null;
    const preview = form.querySelector('.create-character-preview');
    if (preview) preview.hidden = true;
    form.querySelector('.create-generation-status').textContent = '';
    const submit = form.querySelector('button[type="submit"]');
    submit.disabled = false; submit.textContent = form.dataset.adjustWorld ? '预览调整后的形象' : '创建世界';
  }
});
document.addEventListener('submit', async e=>{
  if (e.target.matches('.world-text-command')) {
    e.preventDefault();
    await sendWorldTextCommand(e.target);
    return;
  }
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
  if(e.target.id === 'rename-form' && dialog === 'rename') {
    const root = e.target, input = root.elements.name, title = input.value.trim();
    const error = root.querySelector('.rename-error'), submit = root.querySelector('[type="submit"]');
    const world = worlds.find(w => w.id === renamingWorldId), username = currentUsername;
    if (!world || submit.disabled) return;
    if (!title || title.length > 24) {
      const message = !title ? '世界名称不能为空。' : '世界名称最多 24 个字。';
      input.setCustomValidity(message); input.setAttribute('aria-invalid', 'true');
      error.textContent = message; input.focus(); input.reportValidity(); return;
    }
    if (title === world.title) { closeDialog(); return; }
    submit.disabled = true; submit.textContent = '正在保存…';
    try {
      await saveWorldName(world, title, username);
      if (!loggedIn || currentUsername !== username || !worlds.includes(world)) return;
      world.title = title;
      if (root.isConnected && dialog === 'rename') {
        const scroll = document.querySelector('.portal-track')?.scrollLeft || 0;
        closeDialog(); render();
        const track = document.querySelector('.portal-track');
        if (track) track.scrollLeft = scroll;
        document.querySelector(`[data-rename-world="${world.id}"]`)?.focus({ preventScroll: true });
      } else render();
      toast('世界名称已保存。');
    } catch {
      if (root.isConnected) {
        error.textContent = '名称未能保存，请稍后重试。';
        submit.disabled = false; submit.textContent = '保存名称';
      }
    }
    return;
  }
  if(e.target.id==='create-form') {
    const root = e.target, form=new FormData(root);
    const setting = String(form.get('dream')).trim(), appearance = String(form.get('appearance')).trim();
    if(!setting) { toast('请填写世界设定。'); return; }
    const submit = root.querySelector('button[type="submit"]'), status = root.querySelector('.create-generation-status');
    if (submit.disabled) return;
    const adjusting = worlds.find(world => world.id === root.dataset.adjustWorld);
    if (root.dataset.adjustWorld && !adjusting) return;
    if (adjusting && !creationCharacter) {
      const request = new AbortController(); creationRequest = request;
      submit.disabled = true; submit.textContent = '正在生成形象…';
      status.textContent = '正在根据你的描述绘制形象…';
      try {
        const character = await generateCustomCharacter({ setting, appearance, signal: request.signal });
        if (creationRequest !== request || !root.isConnected || dialog !== 'create') return;
        creationCharacter = character;
        const preview = root.querySelector('.create-character-preview');
        preview.hidden = false; preview.querySelector('img').src = character.referenceImage;
        preview.querySelector('[data-create-description]').textContent = character.description;
        status.textContent = '确认这就是梦中的你，或修改描述重新生成。';
        submit.textContent = '确认并保存形象';
        preview.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
      } catch (error) {
        if (creationRequest !== request || !root.isConnected) return;
        status.textContent = error.name === 'AbortError' ? '' : error.message;
        submit.textContent = '重试形象预览';
      } finally {
        if (creationRequest === request) { creationRequest = null; submit.disabled = false; }
      }
      return;
    }
    submit.disabled = true;
    submit.textContent = adjusting ? '正在保存形象…' : '正在创建世界…';
    const character = adjusting ? creationCharacter : customCharacterDraft(setting, appearance);
    const custom = adjusting ? { ...adjusting, playerCharacter: character } : createCustomWorld({
      setting, number: worlds.length + 1, references: [...referenceDraft],
      playerCharacter: character, defaultCamera: updateCreationCamera(root),
    });
    if (adjusting) {
      // A separately rendered player needs a clean scene background.
      custom.prompt = customScenePrompt(custom);
      custom.image = imageURL(custom.prompt);
    }
    const username = currentUsername;
    let persisted = true;
    try { await saveCustomWorld(custom, username); } catch { persisted = false; }
    if (!root.isConnected || dialog !== 'create' || !loggedIn || currentUsername !== username) {
      if (!adjusting && persisted) await removeCustomWorld(custom.id).catch(() => {});
      return;
    }
    if (adjusting) {
      Object.assign(adjusting, custom); selected = adjusting;
      gender = character.gender; persistSession();
      closeDialog(); render();
      toast(persisted ? '专属形象已保存' : '形象已保存于本次会话，浏览器暂时无法保存。');
      return;
    }
    referenceDraft = []; closeDialog(); persistSession();
    worlds.push(custom); selected=custom; page='worlds'; activeWorldId=null; overlayPanel=null; activeTab='all'; render();
    enterWorld(custom.id);
    toast(persisted ? `「${custom.title}」已创建` : '世界保留在本次会话，浏览器暂时无法保存。');
  }
});
document.addEventListener('change',e=>{
  const filter = e.target.dataset.memoryFilter;
  if (filter && (page === 'memories' || overlayPanel === 'memories')) {
    memoryFilters[filter] = e.target.value;
    if (filter === 'theme') memoryFilters.world = '';
    refreshArchive({ force: true, focusFilter: filter });
    return;
  }
  if (e.target.id === 'world-references') {
    const files = [...e.target.files];
    const accepted = files.filter(file => file.type.startsWith('image/'));
    for (const file of accepted) {
      if (referenceDraft.some(ref => ref.file.name === file.name && ref.file.size === file.size && ref.file.lastModified === file.lastModified)) continue;
      referenceDraft.push({id:crypto.randomUUID(),file,url:URL.createObjectURL(file)});
    }
    document.querySelector('#reference-list').innerHTML = referenceList();
    document.querySelector('#reference-feedback').textContent = accepted.length !== files.length ? '部分文件格式不支持，请选择图片。' : `已添加 ${referenceDraft.length} 张参考图片`;
    e.target.value = '';
    return;
  }
  persistSession();
});
document.addEventListener('keydown',e=>{
  if (!loggedIn) return;
  if (e.target.closest('.world-text-command') && e.key === 'Enter' && (e.isComposing || e.keyCode === 229)) {
    e.preventDefault(); return;
  }
  if (e.isComposing || e.keyCode === 229) return;
  const key = e.key.toLowerCase();
  const typing = e.target.closest('input,textarea,select,[contenteditable="true"]');
  if (key === 'e' && page === 'explore' && activeWorldId && (!dialog || dialog === 'routes' && atDramaOutpost()) && !overlayPanel && !typing &&
    !e.repeat && !e.ctrlKey && !e.metaKey && !e.altKey &&
    !document.querySelector('.personal-menu[open]') && canOpenNpcDialogue()) {
    e.preventDefault(); showDialog('chat'); return;
  }
  if (page === 'explore' && exploration.blocking && !dialog) {
    if (e.key === 'Tab') {
      const root = document.querySelector('.story-world-preparation, .map-entry-layer, .guide-exploration-ended');
      const buttons = [...(root?.querySelectorAll('button:not(:disabled), summary') || [])].filter(el => el.getClientRects().length);
      const first = buttons[0], last = buttons.at(-1);
      if (e.shiftKey && (document.activeElement === first || document.activeElement === root)) { e.preventDefault(); last?.focus(); }
      else if (!e.shiftKey && (document.activeElement === last || document.activeElement === root)) { e.preventDefault(); first?.focus(); }
    }
    return;
  }
  if(e.key==='Escape') {
    e.preventDefault();
    if(expandedPhotoId) closePhoto();
    else if(document.querySelector('.personal-menu[open]')) { closePersonalMenu(); document.querySelector('.personal-menu summary')?.focus(); }
    else if(dialog) closeDialog();
    else if(overlayPanel) closePanel();
    else if(document.querySelector('.world-text-command:not([hidden])')) setWorldTextOpen(false);
    else if(page === 'memories') returnFromDreamRecords();
    else if(page === 'story') returnFromDrama();
    else if(activeWorldId) {
      if (immersive) toggleImmersion();
      document.querySelector('.game-stage')?.focus({ preventScroll: true });
    }
    return;
  }
  if(e.key==='Tab'&&(expandedPhotoId||dialog||overlayPanel)) {
    const root = document.querySelector(expandedPhotoId?'.memory-photo-viewer':'.route-choice-overlay.branch-choice-surface') || document.querySelector(dialog==='chat'?'.npc-face-view':dialog?'.dialog':'.game-panel');
    const focusable=[...root.querySelectorAll('button:not(:disabled):not([tabindex="-1"]), a[href], input, select, textarea, summary, audio[controls], video[controls]')].filter(el => el.getClientRects().length);
    const first=focusable[0],last=focusable.at(-1);
    if(e.shiftKey&&(document.activeElement===first||document.activeElement===root)) { e.preventDefault();last.focus(); }
    else if(!e.shiftKey&&document.activeElement===last) { e.preventDefault();first.focus(); }
  }
  if (key === 'm' && page === 'explore' && activeWorldId && !dialog && !e.repeat && !e.ctrlKey && !e.metaKey && !e.altKey && !typing && !document.querySelector('.personal-menu[open]')) {
    if (overlayPanel === 'map') { e.preventDefault(); closePanel(); }
    else if (!overlayPanel) { e.preventDefault(); openPanel('map'); }
    return;
  }
  if(page !== 'explore'||!activeWorldId||dialog||overlayPanel||e.repeat||e.ctrlKey||e.metaKey||e.altKey||typing) return;
  if (!exploration.active) return;
  if(key==='h') { e.preventDefault(); toggleImmersion(); }
  if(document.querySelector('.personal-menu[open]')) return;
  if(key==='r') { e.preventDefault(); document.querySelector('.game-dock [data-action="world-voice"]')?.click(); }
  if(key==='t') { e.preventDefault(); document.querySelector('.game-dock [data-action="world-text"]')?.click(); }
});
async function finishLogin(session) {
  loggedIn = true; currentUsername = session.username || '';
  worlds.filter(world => !world.preset).forEach(world => world.references?.forEach(ref => URL.revokeObjectURL(ref.url)));
  worlds.splice(0, worlds.length, ...themeWorlds()); sessions.clear();
  drama.setUser(currentUsername);
  selected = worlds.find(world => world.id === drama.snapshot().themeId); page = 'worlds'; activeWorldId = null; immersive = false;
  render();
}
app.innerHTML = `<div class="login-loading" role="status">${appName}</div>`;
authRequest().then(session => {
  if (session.authenticated) finishLogin(session);
  else showLogin(app, finishLogin);
}).catch(() => showLogin(app, finishLogin));
