import './style.css';
import './qing-theme.css';
import './workspace.css';
import './game.css';
import { createMovement } from './movement.js';
import { playerBack } from './player-avatar.js';
import { npcAvatar } from './npc-avatar.js';
import { createNpcMedia } from './npc-media.js';
import { npcStory } from './npc-info.js';
import { playerCostume } from './player-costume.js';
import { presetsFor } from './player-presets.js';
import { createStudioMedia } from './studio-media.js';
import './studio.css';
import './npc.css';
import { apocalypseScene } from './apocalypse-art.js';
import './apocalypse.css';
import { themedScene, spaceCover } from './themed-scenes.js';
import './world-themes.css';
import { expansionWorlds } from './expansion-worlds.js';
import { expansionScene } from './expansion-scenes.js';
import { fairytaleCover } from './fairytale-scene.js';
import './expansion.css';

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
const imageURL = (prompt, size = 'landscape_16_9') => `https://copilot-cn.bytedance.net/api/ide/v1/text_to_image?prompt=${encodeURIComponent(prompt)}&image_size=${size}`;
const worlds = [
  {
    id: 'baker', title: '贝克街 221B', english: 'THE MYSTERY OF BAKER STREET', short: '迷雾伦敦', tag: '侦探叙事', color: '#31584b', light: '#e8eee8', number: '01',
    line: '推开门，成为故事里的人。', description: '雾气漫过伦敦的街巷，221B 的壁炉依然亮着。<br>一封未署名的信，正等待你的到来。',
    location: '伦敦 · 贝克街', weather: '薄雾 · 12°C', npc: '夏洛克·福尔摩斯', role: '咨询侦探', greeting: '请坐。你注意到这封信上的泥迹了吗？我想，我们的访客刚从泰晤士河边来。',
    spots: ['贝克街 221B', '苏格兰场', '泰晤士河码头'], outfit: ['英伦侦探', '复古礼服', '日常漫游'], vignette: '一封神秘来信',
    prompt: 'Beautiful hand painted animated film background of a Victorian London street at dusk, elegant red brick detective townhouse with a dark green door, warm amber windows, glowing gas lamps, ivy and flower pots, wet cobblestone road disappearing into blue mist, cozy mysterious atmosphere, muted forest green and honey gold, cinematic wide angle composition, highly detailed, no text',
    portrait: 'Hand painted cinematic storybook portrait of Sherlock Holmes, handsome thoughtful lean Victorian male detective with dark wavy hair wearing brown tweed waistcoat white shirt and dark jacket, seated in a leather armchair in a cozy study with glowing fireplace and bookshelves, facing camera medium shot, warm cinematic light, sophisticated charming illustration, no text',
  },
  {
    id: 'palace', title: '云顶天宫', english: 'THE TOMB BENEATH THE SNOW', short: '雪山古墓', tag: '盗墓探险', color: '#736544', light: '#e9e4d7', number: '02',
    line: '雪山之下，有一扇不该打开的门。', description: '沿着冰裂缝深入山腹，失落的古墓在黑暗中显露。<br>青铜门后的机关仍在运转，上一支探险队却杳无音讯。',
    location: '雪山 · 冰封墓门', weather: '风雪 · −18°C', npc: '祁川', role: '古墓探险队的领路人', greeting: '手电照低一点，别踩那块浮雕石。青铜门上的刻痕是前一支队伍留下的，他们进了主墓室就再没回来。跟紧我，听见机关声就停下。',
    spots: ['冰封墓门', '机关甬道', '青铜主墓室'], outfit: ['雪山冲锋衣', '古墓探险装', '轻装勘察服'], vignette: '青铜门后的失踪探险队',
    prompt: 'Cinematic hand painted tomb exploration game environment, vast ancient underground burial chamber inside a snowy mountain, monumental weathered bronze tomb gate with intricate beast reliefs, massive stone pillars carved with funerary patterns, narrow cracked stone walkway with mechanical floor traps, expedition rope and an abandoned lantern in foreground, cold snow light entering from an ice crevasse on left, dim warm flashlight beams and dust in darkness, oxidized bronze charcoal stone and muted amber palette, suspenseful archaeological expedition atmosphere, eye level wide composition, no floating palaces, no celestial fantasy, no people, no gore, no text, no watermark',
    portrait: 'Cinematic hand painted portrait of a young Chinese male tomb expedition guide, short dark hair, alert thoughtful expression, wearing a weathered dark olive mountaineering jacket, canvas backpack straps and a small headlamp, facing camera medium shot inside a dark ancient bronze tomb with stone reliefs and warm lantern light, grounded modern expedition clothing, no robes, no silver hair, no text, no watermark',
  },
  {
    id: 'shanhai', title: '山海长安', english: 'ASCEND INTO THE MOUNTAINS AND SEAS', short: '御剑修仙', tag: '仙途修行', color: '#427f73', light: '#e2efe4', number: '03',
    line: '御剑入云，踏上你的第一段仙途。', description: '长安仙门悬于云海，灵兽在青绿山峦间游走。<br>从一卷入门心法开始，寻找属于你的本命灵剑。',
    location: '长安仙域 · 云海仙门', weather: '灵风 · 22°C', npc: '白泽', role: '长安仙门的引道灵君', greeting: '你的灵息已经醒了。先别急着御剑，山海间的风会试探每一个初入仙途的人。随我去灵兽谷，若神鹿愿意靠近，你便能找到自己的本命灵剑。',
    spots: ['云海仙门', '灵兽谷', '问剑台'], outfit: ['青绿仙袍', '月白剑修服', '朱砂灵纹衣'], vignette: '初醒的灵息与本命灵剑',
    prompt: 'Exquisite cinematic hand painted Chinese immortal cultivation fantasy game landscape, luminous celadon mountain peaks rising above a vast soft white cloud sea, floating immortal sect pavilions with elegant jade roofs and vermilion pillars, long white stone steps leading to a celestial sword cultivation terrace, small mythical white deer with glowing antlers beside a jade pond, distant tiny cultivators flying on swords between peaks, flowing teal spiritual light and peach sunrise, bright airy ethereal atmosphere, beautiful detailed xianxia animated film background, open foreground terrace for exploration, no tombs, no dark underground corridors, no text, no watermark',
    portrait: 'Cinematic hand painted xianxia fantasy portrait of Bai Ze as a charming youthful Chinese male immortal guide, long ivory white hair, elegant small deer antlers, flowing celadon immortal robes with luminous jade spiritual patterns, sword tassel and jade ornaments, facing camera medium shot on a bright floating cultivation terrace above a cloud sea, delicate warm sunrise and teal spiritual light, high quality no text, no watermark',
  },
  {
    id: 'qing', title: '清宫梦回', english: 'A DREAM INSIDE THE FORBIDDEN CITY', short: '清宫穿越', tag: '宫廷穿越', color: '#934842', light: '#f2e5de', number: '04',
    line: '一觉醒来，已是紫禁城的春天。', description: '红墙映着海棠，宫门深处传来一声轻唤。<br>一封来自现代的信，让你卷入另一段人生。',
    location: '紫禁城 · 宫门长街', weather: '春晴 · 18°C', npc: '云岫', role: '御花园的引路人', greeting: '你醒了？方才见你倒在海棠树下，手里还攥着一封奇怪的信。先随我去御花园吧，宫里的规矩，我慢慢讲给你听。',
    spots: ['太和殿前', '红墙宫道', '御花园'], outfit: ['月白旗装', '海棠宫装', '宫廷常服'], vignette: '海棠树下的穿越来信',
    prompt: 'Cinematic hand painted animation background, Qing dynasty Forbidden City palace in spring, magnificent imperial Chinese hall with golden glazed double eaved roofs, vermilion red palace walls and red wooden columns, ornate white marble terraces, long quiet stone courtyard leading into an imperial garden, pink crabapple blossoms over the red walls, warm morning sunlight, dusty cinnabar red antique gold and ivory palette, nostalgic romantic time travel atmosphere, architecture on right and open courtyard on left, detailed historical Qing architecture, no modern skyscrapers, no floating buildings, no text, no watermark',
    portrait: 'Elegant hand painted animated film character portrait, young Chinese Qing dynasty palace attendant with gentle friendly expression, black hair in a modest Manchu court hairstyle with small silk flower ornament, wearing pale celadon long sleeved Qing dynasty banner robe with subtle floral embroidery and ivory collar, facing camera medium shot, standing in a vermilion palace garden with pink crabapple flowers, soft warm spring light, historical court costume, no text, no watermark',
  },
  {
    id: 'apocalypse', title: '末世来临', english: 'WHEN THE WORLD FALLS SILENT', short: '废土余生', tag: '末世求生', color: '#756044', light: '#eae4d8', number: '05',
    line: '世界安静之后，仍有人等你归来。', description: '停电后的城市被灰雨笼罩，废墟里响起一段求救广播。<br>循着微弱的信号，寻找最后一处亮着灯的避难所。',
    location: '旧城 · 避难所入口', weather: '灰雨 · 9°C', npc: '陆沉', role: '避难所的无线电员', greeting: '先把门关上，外面的灰雨还没停。刚才有人从旧广播塔发来求救信号。你愿意陪我去确认一下吗？我们得在天黑之前回来。',
    spots: ['七号避难所', '废墟商业街', '旧广播塔'], outfit: ['旧城工装', '废土风衣', '救援战术服'], vignette: '雨中的最后一段广播',
    prompt: 'Cinematic hand painted post apocalyptic city environment for an immersive exploration game, deserted modern city after a blackout, weathered concrete towers with broken windows, overgrown abandoned avenue, cracked asphalt and a rusted abandoned bus, fortified underground shelter entrance on the left with one warm amber lamp, distant radio tower rising through blue gray rain and low fog, scattered weeds and wet reflections, restrained slate blue charcoal and olive palette with subtle warm amber light, melancholic yet hopeful atmosphere, beautiful detailed animated film concept art, wide eye level composition with open foreground for walking, no people, no gore, no text, no watermark',
    portrait: 'Cinematic hand painted character portrait of a young Chinese male survivor radio operator, short tousled dark hair, calm alert expression, weathered olive field jacket over a charcoal shirt, shoulder radio and canvas equipment straps, facing camera medium shot inside a concrete emergency shelter with warm amber light and old radio equipment, restrained slate blue and olive palette, detailed animated film concept art, no text, no watermark',
  },
  {
    id: 'space', title: '星际穿越', english: 'BEYOND THE LAST HORIZON', short: '深空漫游', tag: '星际探索', color: '#42788e', light: '#e1edf1', number: '06',
    line: '越过星海，去看无人见过的日出。', description: '舷窗外的巨型行星缓缓升起，远处星环闪着银光。<br>登上远航飞船，循着未知坐标，探索宇宙的下一片星海。',
    location: '深空 · 星环空间站', weather: '舱内 · 21°C', npc: '星遥', role: '远航舰的领航员', greeting: '欢迎登舰。看见舷窗外那颗蓝色行星了吗？它的背面传来一段从未记录过的信号。我们可以先去星海观景甲板，再一起确认那片遗迹的坐标。',
    spots: ['星环空间站', '星海观景甲板', '外星遗迹'], outfit: ['星舰航行服', '银白舱外服', '深空探索服'], vignette: '来自未知星域的坐标',
    coverPrompt: 'Photorealistic Gargantua black hole from Interstellar, matching the iconic distant film view, vertical cinematic cover composition, near circular dark charcoal shadow centered in upper half, intensely luminous creamy ivory white upper AND lower gravitationally lensed accretion disk forming a thick almost complete halo, disk crossing diagonally through the shadow from lower left to upper right at about 25 degrees, smooth curved shoulders merging continuously into long tapered copper gold gas streams, broad soft white photographic bloom and subtle grey atmospheric haze within the shadow, fine turbulent light filaments with amber edges, deep green black space background with sparse stars, realistic film exposure rather than sharp vector outlines, one small sleek silver exploration shuttle below and slightly to the right with a pointed compact fuselage short swept wings dark cockpit and two delicate blue engine trails, spacecraft much smaller than the black hole but clearly readable, subject centered for narrow portrait crop, darker lower third behind title, no space station, no circular modular spacecraft, no orbital structures, no solid planet, no cartoon, no flat beige arch, no wireframe, no text, no logo, no watermark',
    prompt: 'Cinematic hand painted interstellar exploration game environment, magnificent orbital space station observation deck with sweeping silver architecture and enormous panoramic windows, vast deep navy star field outside, enormous blue gas giant planet with elegant luminous rings filling the upper right sky, a small sleek expedition spacecraft docked on left, distant nebula and tiny moons, clean ivory metal deck with subtle cyan navigation lights and railings, awe inspiring peaceful space travel atmosphere, wide immersive eye level composition with open foreground for walking, highly detailed animated science fiction concept art, no terrestrial city, no medieval buildings, no text, no watermark',
    portrait: 'Cinematic hand painted portrait of a young Chinese female starship navigator with short dark blue black hair, curious calm expression, wearing an elegant ivory and slate blue futuristic flight suit with subtle cyan seams and a mission badge, facing camera medium shot on a spacecraft bridge with a ringed blue planet beyond the panoramic window, refined science fiction animated film character design, uncovered face, no text, no watermark',
  },
  ...expansionWorlds,
];
worlds.forEach(w => {
  w.theme = w.id; w.preset = true; w.image = imageURL(w.prompt); w.avatar = imageURL(w.portrait, 'portrait_4_3');
  if (w.coverPrompt) w.coverImage = imageURL(w.coverPrompt, 'portrait_16_9');
  if (w.otherScenePrompts) w.sceneImages = [w.image, ...w.otherScenePrompts.map(prompt => imageURL(prompt))];
});
function drawnScene(w, portrait = false, sceneIndex = 0) {
  if (w.otherScenePrompts && !portrait) return expansionScene(w.theme, sceneIndex);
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
  img.parentElement.insertAdjacentHTML('afterbegin', cover && w.id === 'space' ? spaceCover() : cover && w.id === 'fairytale' ? fairytaleCover() : drawnScene(w, portrait, [w.prompt, ...(w.otherScenePrompts || [])].indexOf(prompt)));
}
document.addEventListener('load', e => { if(e.target instanceof HTMLImageElement) resolveImage(e.target); }, true);
document.addEventListener('error', e => { if(e.target instanceof HTMLImageElement) resolveImage(e.target); }, true);

let selected = worlds.find(w => w.id === 'qing');
const defaultWorld = selected;
let referenceDraft = [];
let deletingWorldId = null;
let page = 'worlds';
let activeTab = 'all';
let dialog = null;
let scene = 0;
let outfit = 0;
let appearance = 0;
let accessory = 0;
let vlogStyle = '电影感 · 旅途日记';
let vlogLength = '15 秒 · 留住心动';
let generated = false;
let generating = false;
let activeWorldId = null;
let captures = [];
let questState = 'offered';
let overlayPanel = null;
let lastSurface = null;
let lastPanel = null;
const sessions = new Map();
let toastTimer;
const saved = [];
const app = document.querySelector('#app');
const npcMedia = createNpcMedia();
const studioMedia = createStudioMedia();
const playerSettings = () => ({ theme: selected.theme, outfit, appearance, accessory });
const sceneImage = (index = scene) => selected.sceneImages?.[index] || selected.image;
const movement = createMovement({
  canMove: () => !!activeWorldId && !dialog && !overlayPanel && !document.hidden && document.hasFocus(),
  onStop: () => persistSession(),
  getNpcPosition: () => activeWorldId ? { x: .18, z: .58 } : null,
  onEncounter: () => showDialog('chat'),
});
const escapeHTML = s => String(s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));

function persistSession() {
  if (!activeWorldId) return;
  sessions.set(activeWorldId, { scene, outfit, appearance, accessory, vlogStyle, vlogLength, generated, generating, movement: movement.snapshot(), captures: [...captures], questState });
}

function enterWorld(id) {
  const world = worlds.find(w => w.id === id);
  if (!world) return;
  persistSession();
  movement.stop();
  selected = world;
  activeWorldId = id;
  const session = sessions.get(id);
  movement.restore(session?.movement);
  scene = session?.scene ?? 0;
  outfit = session?.outfit ?? 0;
  appearance = session?.appearance ?? 0;
  accessory = session?.accessory ?? 0;
  vlogStyle = session?.vlogStyle ?? '电影感 · 旅途日记';
  vlogLength = session?.vlogLength ?? '15 秒 · 留住心动';
  generated = session?.generated ?? false;
  generating = session?.generating ?? false;
  captures = [...(session?.captures ?? [])];
  questState = session?.questState ?? 'offered';
  dialog = null;
  overlayPanel = null;
  page = 'explore';
  persistSession();
  render();
  window.scrollTo(0, 0);
}

function navigate(nextPage) {
  if (nextPage !== 'worlds' && !activeWorldId) return;
  if (['studio','memories'].includes(nextPage)) { openPanel(nextPage); return; }
  persistSession();
  dialog = null;
  overlayPanel = null;
  page = nextPage;
  if (nextPage === 'worlds') activeWorldId = null;
  render();
  window.scrollTo(0, 0);
}

function worldCard(w) {
  const played = sessions.has(w.id);
  return `<article class="portal-card ${w.id==='qing'?'default-portal':''}" data-world-card="${w.id}">
    <img class="portal-image" src="${w.coverImage || w.image}" alt="${escapeHTML(w.title)}的世界风景"/>
    <div class="portal-shade"></div><div class="portal-top"><span>${w.tag}${w.id==='qing'?' / 默认世界':''}</span><div class="portal-tools"><button class="portal-delete" data-delete-world="${w.id}" aria-label="删除世界：${escapeHTML(w.title)}" title="删除世界">${icon('trash')}</button><button class="portal-save ${saved.includes(w.id)?'is-saved':''}" data-save-world="${w.id}" aria-label="${saved.includes(w.id)?'取消收藏':'收藏'}${escapeHTML(w.title)}" aria-pressed="${saved.includes(w.id)}">${icon('heart')}</button></div></div>
    <div class="portal-copy"><span class="portal-number">${w.number} / ${w.short}</span><h2>${escapeHTML(w.title)}</h2><p>${w.vignette}</p><button class="portal-enter" data-enter-world="${w.id}" aria-label="${played?'继续旅程':'进入世界'}：${escapeHTML(w.title)}"><span>${played?'继续旅程':'进入世界'}</span><span class="portal-enter-arrow">${icon('arrow')}</span></button><span class="portal-progress">${played?`已记录 ${sessions.get(w.id).captures.length} 个片段`:w.preset?'预设世界':'我的世界'}</span></div>
  </article>`;
}

function worldHome() {
  const lobbyOrder = ['qing', 'baker', 'palace', 'shanhai', 'fantasy', 'fairytale', 'apocalypse', 'wild', 'jurassic', 'extreme', 'space'];
  const rank = w => w.id === 'art' ? Infinity : lobbyOrder.includes(w.id) ? lobbyOrder.indexOf(w.id) : lobbyOrder.length;
  const ordered = [...worlds].sort((a, b) => rank(a) - rank(b));
  const list = activeTab === 'favorites' ? ordered.filter(w => saved.includes(w.id)) : ordered;
  return `<main class="world-lobby" ${dialog?'inert':''}>
    <div class="lobby-backdrop" aria-hidden="true"></div>
    <header class="lobby-header"><div class="game-brand"><span>${icon('spark')}</span><div>dream<span>craft</span><small>造梦空间</small></div></div><div class="lobby-actions"><button class="lobby-create" data-action="create">${icon('plus')}创建世界</button><button class="game-icon-button" data-action="settings" aria-label="设置与帮助">${icon('settings')}</button><span class="game-player-avatar" title="玩家 Stacey">S</span></div></header>
    <section class="lobby-content"><div class="lobby-heading"><div><p>WORLD SELECT</p><h1>选择你的世界</h1></div><div class="lobby-filters" role="tablist" aria-label="世界筛选"><button role="tab" aria-selected="${activeTab==='all'}" class="${activeTab==='all'?'active':''}" data-tab="all">全部世界 <span>${worlds.length}</span></button><button role="tab" aria-selected="${activeTab==='favorites'}" class="${activeTab==='favorites'?'active':''}" data-tab="favorites">${icon('heart')}收藏 <span>${saved.length}</span></button></div></div>
    <div class="portal-track">${list.length?list.map(worldCard).join(''):`<div class="lobby-empty">${icon(activeTab==='favorites'?'heart':'globe')}${activeTab==='favorites'?'还没有收藏的世界。':'还没有世界，创建一个属于你的梦世界吧。'}</div>`}</div>
    <div class="lobby-bottom"><span>选择一个世界，开启或继续你的旅程</span>${list.length>4?`<div><button class="game-icon-button" data-action="portal-prev" aria-label="查看前面的世界">${icon('back')}</button><button class="game-icon-button" data-action="portal-next" aria-label="查看后面的世界">${icon('arrow')}</button></div>`:'<span>✧</span>'}</div>
    </section>
    <span class="lobby-prototype">概念体验 · 世界模型待接入</span>
    <footer class="lobby-powered"><span>POWERED BY AMNIS</span><small>世界模型的实时传输与渲染，由 火山引擎 Amnis 实时多模态平台支持</small></footer>
  </main>`;
}

function explorePage() {
  return `<main class="game-stage" data-world-id="${selected.id}" data-player-theme="${selected.theme}" aria-label="${escapeHTML(selected.title)}探索场景" tabindex="0" ${overlayPanel||dialog?'inert':''}>
    <div class="game-scene-view"><img class="game-scene-image" src="${sceneImage()}" alt="${escapeHTML(selected.title)}场景"/></div><div class="game-scene-shade"></div>
    <header class="game-hud-top"><div class="hud-world"><button class="game-icon-button" data-page="worlds" aria-label="返回世界大厅">${icon('back')}</button><div><span>${selected.short}</span><h1>${escapeHTML(selected.title)}</h1></div></div><div class="hud-right"><span class="hud-weather">${icon(['qing','shanhai'].includes(selected.theme)?'sun':'cloud')}${selected.sceneWeathers?.[scene] || selected.weather}</span><button class="hud-invite" data-action="invite">${icon('people')}<span>邀请好友</span></button><button class="game-icon-button" data-action="settings" aria-label="设置与帮助">${icon('settings')}</button><span class="game-player-avatar" title="玩家 Stacey">S</span></div></header>
    <div class="view-switch" role="group" aria-label="视角模式"><div class="view-options">${[['follow','追随视角','从玩家背后探索世界'],['first','第一视角','贴近玩家视线'],['cinematic','电影运镜','自动缓慢推移与构图'],['free','自由视角','显示玩家，拖动画面取景']].map(([mode,label,description])=>`<button data-camera="${mode}" aria-pressed="false" title="${description}"><span>${label}</span></button>`).join('')}</div></div><span class="free-view-hint">拖动画面 · 自由取景</span>
    <section class="story-hud"><span>${icon('book')}${questState==='active'?'当前任务':questState==='completed'?'委托已完成':'当前故事'}</span><h2>${questState==='offered'?selected.vignette:escapeHTML(npcStory(selected).task)}</h2><p>${questState==='active'?escapeHTML(npcStory(selected).objective):questState==='completed'?'你已记录目的地的景色，继续探索新的故事吧。':scene===0?'与'+selected.npc+'交谈，了解这里发生的故事。':'探索'+selected.spots[scene]+'，或记录沿途的瞬间。'}</p></section>
    <button class="npc-presence" data-action="chat" aria-label="上前和${escapeHTML(selected.npc)}攀谈"><span class="npc-standing">${npcAvatar(selected.theme)}</span><span class="npc-ground-shadow"></span><span class="npc-name">${escapeHTML(selected.npc)}<small class="npc-approach-hint">上前攀谈 · E</small></span></button>
    ${playerBack(selected.theme)}
    <button class="minimap-trigger" data-panel="map" aria-label="打开场景地图"><span class="minimap-orbit">${icon('compass')}</span><span class="minimap-label"><small>当前地点</small><strong>${selected.spots[scene]}</strong><span><kbd>M</kbd>地图</span></span></button>
    <div class="game-dock" role="group" aria-label="游戏快捷操作"><button data-panel="studio" aria-keyshortcuts="c"><span class="dock-icon">${icon('wand')}</span><span>我的形象</span><kbd aria-hidden="true">C</kbd></button><button data-action="capture" class="${captures.includes(scene)?'is-captured':''}" aria-keyshortcuts="f"><span class="dock-icon">${icon('camera')}${captures.includes(scene)?`<b class="dock-status">${icon('check')}</b>`:''}</span><span>${captures.includes(scene)?'瞬间已记录':'记录瞬间'}</span><kbd aria-hidden="true">F</kbd></button><button data-panel="memories" aria-keyshortcuts="v" aria-label="旅行 Vlog，已记录 ${captures.length} 个片段"><span class="dock-icon">${icon('film')}${captures.length?`<b>${captures.length}</b>`:''}</span><span>旅行 Vlog</span><kbd aria-hidden="true">V</kbd></button></div>
    <div class="movement-hud"><div class="movement-keyboard"><div class="movement-keys" role="group" aria-label="按住方向按钮移动">${[['w','前进','↑'],['a','左移','←'],['s','后退','↓'],['d','右移','→']].map(([key,label,arrow])=>`<button data-move="${key}" aria-label="${label}" aria-keyshortcuts="${key}"><span>${arrow}</span><kbd>${key.toUpperCase()}</kbd></button>`).join('')}</div></div><div class="virtual-joystick" data-move-pad role="group" aria-label="拖动摇杆前后左右移动"><span class="joystick-thumb"></span><span class="joystick-label">移动</span></div><div class="action-controls" role="group" aria-label="角色动作"><button class="jump-control" data-jump aria-label="跳跃" aria-keyshortcuts="Space"><span>跳跃</span><kbd>SPACE</kbd></button>${[['crouch','下蹲','Z'],['dodge','闪避','Q'],['sprint','加速','Shift']].map(([kind,label,key])=>`<button class="motion-control" data-motion="${kind}" aria-label="${label}" aria-keyshortcuts="${key}" ${['crouch','sprint'].includes(kind)?'aria-pressed="false"':''}><span>${label}</span><kbd>${key.toUpperCase()}</kbd></button>`).join('')}<span class="motion-status" role="status"></span></div></div>
    <div class="game-bottom-meta"><span>Dream Craft</span><span>场景操作预览</span></div>
  </main>`;
}

function gamePanel() {
  if (!overlayPanel) return '';
  const title = { studio:'玩家形象', memories:'旅行手记', map:'场景地图' }[overlayPanel];
  const map = `<div class="map-content"><span class="map-subtitle">${escapeHTML(selected.title)} · 选择下一站</span><div class="map-route">${selected.spots.map((spot,i)=>`<button class="map-stop map-stop-${i} ${scene===i?'active':''}" data-scene="${i}"><span>${icon(scene===i?'pin':'compass')}</span><strong>${spot}</strong><small>${scene===i?'当前位置':'前往这里'}</small></button>`).join('')}</div><p>地点切换为场景概念示意</p></div>`;
  const content = overlayPanel==='studio'?studioPage():overlayPanel==='memories'?memoriesPage():map;
  return `<div class="game-panel-layer"><button class="game-panel-backdrop" data-action="close-panel" aria-label="关闭面板，返回探索" tabindex="-1"></button><section class="game-panel ${overlayPanel}-game-panel ${overlayPanel!==lastPanel?'panel-arrive':''}" role="dialog" aria-modal="true" aria-label="${title}" tabindex="-1"><header class="game-panel-header"><span>${icon(overlayPanel==='studio'?'wand':overlayPanel==='map'?'compass':'film')}${title}</span><button class="game-panel-close" data-action="close-panel" aria-label="关闭面板，返回探索">${icon('close')}<kbd>ESC</kbd></button></header><div class="game-panel-scroll">${content}</div></section></div>`;
}

function openPanel(type) {
  if (!activeWorldId) return;
  persistSession();
  overlayPanel = type;
  render();
}

function closePanel() {
  const previous = overlayPanel;
  overlayPanel = null;
  persistSession();
  render();
  document.querySelector(`[data-panel="${previous}"]`)?.focus();
}

function studioPage() {
  const presets = presetsFor(selected);
  const choices = (kind, label, options, value) => `<fieldset class="wardrobe-group"><legend>${label}</legend><div class="wardrobe-options">${options.map((name,i)=>`<button data-player-preset="${kind}" data-preset-index="${i}" aria-pressed="${value===i}" class="${value===i?'active':''}"><span>${escapeHTML(name)}</span>${icon('check')}</button>`).join('')}</div></fieldset>`;
  return `<main class="content session-content appearance-studio"><div class="subpage-intro"><div><h1>我的形象</h1><p class="intro-description">${escapeHTML(selected.title)} · 在这个世界，换一种模样。</p></div><span class="workspace-status">当前世界专属</span></div>
  <div class="studio-layout"><section class="player-video-preview" aria-label="玩家本人的视频预览"><div class="player-preview-grid">
    <div class="player-video-card"><div class="video-card-label"><strong>摄像头预览</strong><span>真人输入</span></div><div class="player-video-surface source-surface"><video muted autoplay playsinline aria-label="你的实时摄像头画面"></video><div class="studio-camera-placeholder">${icon('camera')}<p>让你自己入镜</p></div><span class="video-surface-label studio-camera-status" role="status">正在开启摄像头…</span></div></div>
    <div class="player-video-card"><div class="video-card-label"><strong>重绘预览</strong><span class="studio-mock-label">MOCK</span></div><div class="player-video-surface output-surface"><img class="studio-world-backdrop" src="${sceneImage()}" alt=""/><div class="studio-costume-guide">${playerCostume(selected.theme,outfit,appearance,accessory)}</div><canvas class="studio-player-composite" aria-label="真人面部与世界装扮的合成预览"></canvas><div class="studio-output-label"><strong data-studio-outfit>${escapeHTML(selected.outfit[outfit])}</strong><span class="studio-output-status" role="status">装扮示意</span></div></div></div>
    </div><div class="studio-preview-footer"><p>保留你的脸与表情，换上这个世界的装扮。</p><button class="text-button" data-action="retry-studio-media" hidden>重试预览 ${icon('arrow')}</button></div></section>
  <aside class="studio-panel"><span class="wardrobe-eyebrow">WORLD WARDROBE</span><h2>我的世界装扮</h2><p>选择后即时预览</p>
  ${choices('appearance','形象',presets.appearance,appearance)}
  ${choices('outfit','服装',selected.outfit,outfit)}
  ${choices('accessory','饰品',presets.accessory,accessory)}
  <p class="studio-saved-note">${icon('check')}仅保存于${escapeHTML(selected.title)}</p></aside></div></main>`;
}

function memoriesPage() {
  return `<main class="content session-content"><div class="subpage-intro"><div><h1>旅行 Vlog</h1><p class="intro-description">${escapeHTML(selected.title)} · 使用本次旅程记录的片段制作短片。</p></div><span class="workspace-status">${icon('film')}${captures.length} 个片段</span></div>
  <div class="vlog-layout"><section class="vlog-preview"><img src="${sceneImage(captures[0] ?? scene)}" alt="旅行 Vlog 封面"/><div class="hero-shade"></div><span class="glass-tag">故事板预览</span>${captures.length?`<button class="big-play" data-action="${generated?'play':'generate'}" aria-label="${generated?'播放故事板':'生成故事板'}" ${generating?'disabled':''}>${icon(generating?'film':'play')}</button>`:''}<div class="vlog-title"><p>${captures.length?'TRAVEL JOURNAL':'NO CLIPS YET'}</p><h2>${captures.length?'我在'+selected.title+'的一天':'还没有记录旅程片段'}</h2><span>${generated?'故事板已就绪 · '+vlogStyle+' · '+vlogLength.split(' · ')[0]:captures.length?'已记录 '+captures.length+' 个片段，可整理为旅行故事板。':'在探索场景中点击「记录瞬间」，片段会保存在这里。'}</span></div></section>
  <section class="vlog-panel"><h2>制作短片</h2><label class="control-label">已记录片段 <span>${captures.length}</span></label><div class="timeline">${captures.length?captures.map((spot,i)=>`<div><span>${icon('camera')}</span><p><strong>${selected.spots[spot]}</strong><small>当前世界的场景概念片段</small></p><span class="timeline-time">0${i+1}</span></div>`).join(''):'<div class="clip-empty">尚无片段。记录后即可开始制作。</div>'}</div>
  <label class="control-label" for="vlog-style">短片风格</label><select id="vlog-style">${['电影感 · 旅途日记','轻快感 · 好友分享','氛围感 · 无声漫游'].map(s=>`<option ${s===vlogStyle?'selected':''}>${s}</option>`).join('')}</select><label class="control-label" for="vlog-length">短片时长</label><select id="vlog-length">${['15 秒 · 留住心动','30 秒 · 讲一个故事'].map(s=>`<option ${s===vlogLength?'selected':''}>${s}</option>`).join('')}</select>
  <button class="primary full" data-action="generate" ${generating || !captures.length?'disabled':''}>${icon('spark')}${generating?'正在整理故事板…':generated?'重新生成故事板':'生成旅行故事板'}</button><p class="panel-hint">当前演示故事板流程，视频生成模型待接入。</p></section></div>
  ${generated?`<section class="storyboard"><div class="section-head"><h2>已生成故事板</h2><button class="text-button" data-action="play">预览 ${icon('play')}</button></div><div class="world-grid">${captures.map((spot,i)=>`<article class="story-frame"><img src="${sceneImage(spot)}" alt="${selected.spots[spot]}故事板概念图"/><span>0${i+1} / ${selected.spots[spot]}</span><p>${['我推开了一个世界的门。','有人在故事里，等我很久。','而这段奇遇，现在属于我。'][i]}</p></article>`).join('')}</div></section>`:''}
  </main>`;
}

function render() {
  npcMedia.stop();
  studioMedia.stop();
  movement.stop();
  document.documentElement.style.setProperty('--accent', activeWorldId?selected.color:'#31584b');
  document.documentElement.style.setProperty('--accent-soft', activeWorldId?selected.light:'#e8eee8');
  const surface = activeWorldId || 'lobby';
  const changed = surface !== lastSurface;
  const panelChanged = overlayPanel !== lastPanel;
  const scroll = document.querySelector('.game-panel-scroll')?.scrollTop || 0;
  const focusedOutfit = document.activeElement?.dataset?.outfit;
  app.innerHTML = `<div class="game-app ${changed?'surface-arrive':''}">${activeWorldId?explorePage():worldHome()}${gamePanel()}</div><div id="modal-root"></div><div class="toast" role="status" id="toast"></div>`;
  lastSurface = surface;
  lastPanel = overlayPanel;
  movement.mount(document.querySelector('.game-stage'));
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
    if (focusedOutfit !== undefined && !panelChanged) document.querySelector(`[data-outfit="${focusedOutfit}"]`)?.focus();
    else document.querySelector('.game-panel')?.focus();
  }
  if (dialog) showDialog(dialog);
  if (overlayPanel === 'studio' && !dialog) studioMedia.enable(document.querySelector('.appearance-studio'), playerSettings());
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
  const story = npcStory(selected);
  return `<div class="npc-quest-heading"><span>角色委托</span><small>${{offered:'待接取',active:'进行中',completed:'已完成'}[questState]}</small></div><h3>${escapeHTML(story.task)}</h3><p>${escapeHTML(story.objective)}</p><button data-action="${questState==='offered'?'accept-npc-quest':'track-npc-quest'}" ${questState==='completed'?'disabled':''}>${questState==='offered'?'接下这份委托':questState==='active'?'查看任务地点':'已留下这段见闻'}${icon(questState==='completed'?'check':'arrow')}</button>`;
}
function clearReferenceDraft() {
  referenceDraft.forEach(ref => URL.revokeObjectURL(ref.url));
  referenceDraft = [];
}
function showDialog(type) {
  if (!['create','settings','delete'].includes(type) && !activeWorldId) return;
  if (type === 'create' && dialog !== 'create') clearReferenceDraft();
  dialog = type;
  studioMedia.stop();
  movement.stop();
  priorFocus = document.activeElement;
  const surface = document.querySelector('.game-stage,.world-lobby');
  if (surface) surface.inert = true;
  const panel = document.querySelector('.game-panel');
  if (panel) panel.inert = true;
  const root = document.querySelector('#modal-root');
  npcMedia.stop();
  if (type === 'chat') {
    const story = npcStory(selected);
    root.innerHTML = `<section class="npc-face-view" data-theme="${selected.theme}" role="dialog" aria-modal="true" aria-label="与${escapeHTML(selected.npc)}面对面交谈">
      <div class="npc-face-scene"><img src="${sceneImage()}" alt=""/><div class="npc-face-shade"></div></div>
      <div class="npc-closeup">${npcAvatar(selected.theme, true)}</div>
      <header class="npc-face-header"><button data-action="close">${icon('back')}<span>返回探索</span></button><div><h2>${escapeHTML(selected.npc)}</h2><p>${escapeHTML(selected.role)}</p></div></header>
      <aside class="npc-context">
        <details class="npc-profile" ${matchMedia('(min-width: 961px)').matches?'open':''}><summary>${icon('book')}<span>人物与委托</span>${icon('chevron')}</summary><div class="npc-profile-body"><p class="npc-background">${escapeHTML(story.background)}</p><small class="npc-traits">${escapeHTML(story.traits)}</small><div class="npc-quest" aria-live="polite">${npcQuestCard()}</div></div></details>
      </aside>
      <div class="npc-self-preview" aria-label="你在世界里的形象"><div class="npc-self-scene"><img src="${sceneImage()}" alt=""/></div><div class="npc-costume-guide">${playerCostume(selected.theme,outfit,appearance,accessory)}</div><video class="npc-camera-source" muted autoplay playsinline aria-hidden="true"></video><canvas class="npc-player-composite" aria-label="真人面部与已选服装的实时合成"></canvas><div class="npc-self-label"><strong>你 · ${escapeHTML(selected.outfit[outfit])}</strong><span class="npc-appearance-hint">正在准备你的形象…</span></div></div>
      <footer class="npc-face-footer">
        <div class="npc-subtitles" aria-label="对话字幕"><div class="npc-subtitle-line npc-subtitle"><span>${escapeHTML(selected.npc)}</span><p data-caption="npc">${escapeHTML(selected.greeting)}</p></div><div class="npc-subtitle-line player-subtitle"><span>你</span><p data-caption="player" aria-live="polite">你的语音将在这里显示</p></div></div>
        <div class="npc-audio-meter" aria-label="麦克风音量">${Array.from({length:5},()=>'<i></i>').join('')}</div><button class="npc-media-enable" data-action="enable-npc-media" hidden>重新连入对话</button><p class="npc-media-status" role="status">正在连接麦克风与摄像头…</p><small class="npc-caption-status" role="status">等待语音字幕连接</small><button class="npc-caption-retry" data-action="retry-captions" hidden>重试语音字幕</button><small class="npc-model-note">NPC 开场台词示意 · 实时回应待接入</small>
      </footer>
    </section>`;
    root.querySelectorAll('img').forEach(img => { if (img.complete) resolveImage(img); });
    root.querySelector('[data-action="close"]').focus();
    npcMedia.enable(root.querySelector('.npc-face-view'), playerSettings());
    return;
  }
  let body = '';
  if(type === 'create') body = `<div class="dialog-copy"><p class="eyebrow">A WORLD OF YOUR OWN</p><h2>一句话，创建你的世界</h2><p>说出你的想象，让梦从这里开始。</p></div><form id="create-form"><label class="control-label" for="world-name">世界名称</label><input id="world-name" name="name" maxlength="24" placeholder="给你的世界起个名字" required/><label class="control-label" for="world-dream">世界设定 <span>一句话就好</span></label><textarea id="world-dream" name="dream" maxlength="3000" placeholder="例如：一座漂浮在云海上的城市，每到夜晚，星星会落在街道上。" rows="4" required></textarea><details class="reference-options" ${referenceDraft.length?'open':''}><summary>${icon('plus')}<span>添加参考素材</span><small>选填</small>${icon('chevron')}</summary><label class="reference-upload" for="world-references">${icon('upload')}<strong>选择图片、视频或音频</strong><span>支持多个文件</span><input id="world-references" type="file" accept="image/*,video/*,audio/*" multiple aria-label="上传参考图片、视频或音频"/></label><div id="reference-list" class="reference-list">${referenceList()}</div><p id="reference-feedback" class="reference-feedback" role="status"></p><p class="reference-note">参考素材参与世界生成的能力待接入。</p></details><button class="primary full" type="submit">${icon('plus')}创建世界</button><p class="panel-hint">世界保留在当前页面会话中</p></form>`;
  if(type === 'delete') {
    const world = worlds.find(w => w.id === deletingWorldId);
    if (!world) { closeDialog(); return; }
    body = `<div class="dialog-copy"><p class="eyebrow">WORLD MANAGEMENT</p><h2>删除「${escapeHTML(world.title)}」？</h2><p>该世界的旅程记录、收藏和参考素材也会一并移除。</p><div class="delete-actions"><button class="secondary" data-action="close">保留世界</button><button class="primary danger-button" data-action="confirm-delete">${icon('trash')}删除世界</button></div></div>`;
  }
  if(type === 'invite') body = `<div class="invite-image"><img src="${selected.image}" alt="${selected.title}邀请卡"/><div class="hero-shade"></div><div><p>WORLD INVITATION</p><h2>来${selected.title}，<br>和我一起探索。</h2><span>来自 Stacey 的世界邀请</span></div></div><div class="dialog-copy"><h2>邀请好友</h2><p>邀请的世界：${selected.title}。当前为邀请卡预览，多人会话待接入。</p><button class="primary full" data-action="copy">${icon('copy')}复制邀请文案</button></div>`;
  if(type === 'settings') body = `<div class="dialog-copy"><h2>Dream Craft · 造梦空间</h2><p>${worlds.filter(w=>w.preset).length} 个主题世界的工作台原型。</p><div class="model-list">${[['世界探索','世界模型'],['面对面交谈 · NPC','实时 Avatar 模型'],['我的形象 · 玩家','实时视频重绘模型'],['旅行 Vlog','快速视频生成模型']].map(([t,m])=>`<div><strong>${t}</strong><span>${m} · 待接入</span></div>`).join('')}</div><p>世界库负责创建、收藏与进入；探索、玩家视频和 Vlog 是当前世界内的功能。各世界的旅程、形象设置和 NPC 委托独立保存在当前页面会话，刷新后重置。</p></div>`;
  if(type === 'play') body = `<div class="dialog-copy"><h2>我在${selected.title}的一天</h2><p>${captures.length} 个片段 · ${vlogStyle} · ${vlogLength.split(' · ')[0]}。故事板按记录地点展示场景概念图。</p></div><div class="story-slides">${captures.map((spot,i)=>`<div><img src="${sceneImage(spot)}" alt="${selected.spots[spot]}概念风景"/><span>0${i+1} · ${selected.spots[spot]}</span><p>${['我推开了一个世界的门。','有人在故事里，等我很久。','而这段奇遇，现在属于我。'][i]}</p></div>`).join('')}</div>`;
  if(type === 'pause') body = `<div class="dialog-copy pause-copy"><p class="eyebrow">DREAM CRAFT</p><h2>${escapeHTML(selected.title)}</h2><p>旅程与形象设置将保留在当前会话中。</p><button class="primary full" data-action="close">${icon('play')}继续探索</button><button class="secondary full" data-page="worlds">${icon('back')}返回世界大厅</button></div>`;
  root.innerHTML = `<div class="modal-overlay"><section class="dialog ${type==='create'?'create-dialog':''} ${type==='chat'?'wide-dialog':''} ${type==='play'?'story-dialog':''}" role="dialog" aria-modal="true" aria-label="${({chat:'面对面聊天',create:'创建世界',delete:'删除世界',invite:'邀请好友',settings:'设置与帮助',camera:'摄像头体验',play:'故事板预览',pause:'旅程菜单'})[type]}"><button class="dialog-close icon-button" data-action="close" aria-label="关闭弹窗">${icon('close')}</button>${body}</section></div>`;
  root.querySelectorAll('img').forEach(img => { if(img.complete) resolveImage(img); });
  (root.querySelector(type === 'create' ? '#world-name' : type === 'delete' ? '.delete-actions .secondary' : 'input, button'))?.focus();
}
function closeDialog() {
  npcMedia.stop();
  if (dialog === 'chat' && questState !== 'offered') {
    const story = document.querySelector('.story-hud');
    if (story) {
      story.querySelector('span').innerHTML = `${icon('book')}${questState==='active'?'当前任务':'委托已完成'}`;
      story.querySelector('h2').textContent = npcStory(selected).task;
      story.querySelector('p').textContent = questState==='active'?npcStory(selected).objective:'你已记录目的地的景色，继续探索新的故事吧。';
    }
  }
  if (dialog === 'create') clearReferenceDraft();
  deletingWorldId = null;
  dialog = null;
  document.querySelector('#modal-root').innerHTML = '';
  const surface = document.querySelector('.game-stage,.world-lobby');
  if (surface) surface.inert = !!overlayPanel;
  const panel = document.querySelector('.game-panel');
  if (panel) panel.inert = false;
  if (priorFocus?.isConnected) priorFocus.focus();
  else (panel || surface)?.focus({ preventScroll: true });
  movement.resume();
  if (overlayPanel === 'studio') studioMedia.enable(document.querySelector('.appearance-studio'), playerSettings());
}

document.addEventListener('click', e => {
  const target = e.target.closest('button, a');
  if (!target) { if(e.target.classList.contains('modal-overlay')) closeDialog(); return; }
  if(target.classList.contains('brand')) { e.preventDefault(); navigate('worlds'); }
  if(target.dataset.page) navigate(target.dataset.page);
  if(target.dataset.panel) openPanel(target.dataset.panel);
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
  if(target.dataset.scene) { scene=Number(target.dataset.scene); overlayPanel=null; persistSession(); render(); document.querySelector('.minimap-trigger')?.focus(); }
  if (target.dataset.playerPreset && overlayPanel === 'studio') {
    const kind = target.dataset.playerPreset;
    const value = Number(target.dataset.presetIndex);
    if (kind === 'appearance') appearance = value;
    if (kind === 'outfit') outfit = value;
    if (kind === 'accessory') accessory = value;
    persistSession();
    document.querySelectorAll(`[data-player-preset="${kind}"]`).forEach(button => {
      const active = Number(button.dataset.presetIndex) === value;
      button.classList.toggle('active', active); button.setAttribute('aria-pressed', String(active));
    });
    document.querySelector('.studio-costume-guide').innerHTML = playerCostume(selected.theme,outfit,appearance,accessory);
    document.querySelector('[data-studio-outfit]').textContent = selected.outfit[outfit];
    studioMedia.update(playerSettings());
  }
  const action=target.dataset.action;
  if(['create','invite','settings','play'].includes(action)) showDialog(action);
  if(action==='chat') movement.approachNpc();
  if(action==='enable-npc-media' && dialog==='chat') npcMedia.enable(document.querySelector('.npc-face-view'), playerSettings());
  if(action==='retry-studio-media' && overlayPanel==='studio') studioMedia.enable(document.querySelector('.appearance-studio'), playerSettings());
  if(action==='retry-captions' && dialog==='chat') npcMedia.retryCaptions();
  if(action==='accept-npc-quest' && dialog==='chat' && questState==='offered') {
    questState=captures.includes(npcStory(selected).targetScene)?'completed':'active';
    persistSession();
    document.querySelector('.npc-quest').innerHTML=npcQuestCard();
    (document.querySelector('.npc-quest button:not(:disabled)') || document.querySelector('.npc-profile summary'))?.focus();
  }
  if(action==='track-npc-quest' && dialog==='chat' && questState==='active') { closeDialog(); openPanel('map'); }
  if(action==='close') closeDialog();
  if(action==='confirm-delete' && dialog === 'delete') {
    const index = worlds.findIndex(w => w.id === deletingWorldId);
    if (index < 0) return;
    const [world] = worlds.splice(index, 1);
    world.references?.forEach(ref => URL.revokeObjectURL(ref.url));
    sessions.delete(world.id);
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
    if(!captures.includes(scene)) {
      captures.push(scene); generated=false;
      const finishedQuest=questState==='active' && scene===npcStory(selected).targetScene;
      if(finishedQuest) questState='completed';
      persistSession(); render(); toast(finishedQuest?`委托「${npcStory(selected).task}」已完成。`:`已记录「${selected.spots[scene]}」，片段已加入当前世界的旅行 Vlog。`);
    }
    else toast('这个场景已经记录。');
  }
  if(action==='copy') {
    const copy=`来${selected.title}，和我一起做个梦。${selected.line}——来自 Stacey 的 Dream Craft 世界邀请（概念预览）`;
    if(navigator.clipboard) navigator.clipboard.writeText(copy).then(()=>toast('邀请文案已复制')).catch(()=>toast('浏览器不支持复制，可直接选取邀请卡文案。'));
    else toast('浏览器不支持复制，可直接选取邀请卡文案。');
  }
  if(action==='generate' && activeWorldId && captures.length && !generating) {
    const worldId=activeWorldId;
    const clipIds=captures.join(',');
    generating=true; persistSession(); render();
    setTimeout(()=>{
      const session=sessions.get(worldId);
      if (!session) return;
      session.generating=false;
      session.generated=session.captures.join(',')===clipIds;
      if(activeWorldId===worldId) {
        generating=false; generated=session.generated;
        if(overlayPanel==='memories') render();
        if(generated) toast('当前世界的旅行故事板已生成。');
      }
    },1100);
  }
});
document.addEventListener('submit', e=>{
  e.preventDefault();
  if(e.target.id==='create-form') {
    const form=new FormData(e.target); const name=String(form.get('name')).replace(/[<>"'&]/g,'').trim();
    const setting = String(form.get('dream')).trim();
    if(!name || !setting) { toast('请填写世界名称和世界设定。'); return; }
    const prompt = `Cinematic hand painted storybook landscape for a world named ${name}. World setting: ${setting}. Beautiful detailed immersive environment, wide composition, no text, no watermark.`;
    const custom={...defaultWorld,preset:false,id:'custom-'+crypto.randomUUID(), title:name,number:String(worlds.length+1).padStart(2,'0'),short:'我的世界',tag:'自创世界',english:'A WORLD OF YOUR OWN',setting,line:escapeHTML(setting.slice(0,100)),description:escapeHTML(setting),vignette:escapeHTML(setting.slice(0,36)),prompt,image:imageURL(prompt),references:referenceDraft,spots:['初见之地','世界深处','隐秘角落'],location:name,npc:'梦境引路人',role:'世界的向导',greeting:'欢迎来到你的梦世界。让我们从这里开始探索。',outfit:['梦境旅装','幻想礼服','日常漫游']};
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
  if(e.target.id==='vlog-style') vlogStyle=e.target.value;
  if(e.target.id==='vlog-length') vlogLength=e.target.value;
  persistSession();
});
document.addEventListener('keydown',e=>{
  if(e.key==='Escape') {
    e.preventDefault();
    if(dialog) closeDialog();
    else if(overlayPanel) closePanel();
    else if(activeWorldId) showDialog('pause');
    return;
  }
  if(e.key==='Tab'&&(dialog||overlayPanel)) {
    const root = document.querySelector(dialog==='chat'?'.npc-face-view':dialog?'.dialog':'.game-panel');
    const focusable=[...root.querySelectorAll('button:not(:disabled), input, select, textarea, summary, audio[controls], video[controls]')].filter(el => el.getClientRects().length);
    const first=focusable[0],last=focusable.at(-1);
    if(e.shiftKey&&(document.activeElement===first||document.activeElement===root)) { e.preventDefault();last.focus(); }
    else if(!e.shiftKey&&document.activeElement===last) { e.preventDefault();first.focus(); }
  }
  if(!activeWorldId||dialog||overlayPanel||e.repeat||e.ctrlKey||e.metaKey||e.altKey||e.target.closest('input,textarea,select,[contenteditable="true"]')) return;
  const key=e.key.toLowerCase();
  if(key==='c') openPanel('studio');
  if(key==='v') openPanel('memories');
  if(key==='m') openPanel('map');
  if(key==='e') movement.approachNpc();
  if(key==='f') document.querySelector('.game-dock [data-action="capture"]')?.click();
});
render();
