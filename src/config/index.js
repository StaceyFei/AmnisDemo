import { worldConfig } from './worlds.js';
import { npcConfig, museumNpcs, shanheNpcs, lostEraNpcs, spaceNpcs, customNpc, storyFor } from './npcs.js';
import { generatedWorldName } from './world-name.js';

export { npcStory } from './npcs.js';
export { presetsFor } from './player-presets.js';
export { mapSynopsis } from './map-synopses.js';

export const defaultWorldId = 'qing';
export const lobbyOrder = ['shanhai', 'fantasy', 'qing', 'palace', 'apocalypse', 'extreme', 'wild', 'space', 'shanhe', 'art', 'fairytale', 'baker'];

export const imageURL = (prompt, size = 'landscape_16_9') =>
  `https://copilot-cn.bytedance.net/api/ide/v1/text_to_image?prompt=${encodeURIComponent(prompt)}&image_size=${size}`;

function withImages(world) {
  return {
    ...world,
    image: world.sceneSource || imageURL(world.prompt),
    avatar: world.portraitSource || imageURL(world.portrait, 'portrait_4_3'),
    ...(world.coverSource || world.coverPrompt ? { coverImage: world.coverSource || imageURL(world.coverPrompt, 'portrait_16_9') } : {}),
    ...(world.otherScenePrompts ? { sceneImages: [world.sceneSource || imageURL(world.prompt),
      ...world.otherScenePrompts.map((prompt, index) => world.otherSceneSources?.[index] || imageURL(prompt))] } : {}),
  };
}

function withNpc(world, character) {
  const { npc, role, greeting, portrait, portraitSource, mapSource, characterId, avatarTheme, conversationBackgroundSource, conversationFirstFrameSource } = character;
  return { ...world, npc, role, greeting, portrait, portraitSource, mapSource, characterId, avatarTheme, conversationBackgroundSource, conversationFirstFrameSource, story: storyFor(character) };
}

export function npcAtScene(world, scene = 0) {
  const character = world.sceneNpcs?.[scene];
  return character ? withImages(withNpc(world, character)) : world;
}

// Return a fresh runtime collection: deleting/creating worlds never mutates config.
export function createWorlds() {
  return worldConfig.map(config => {
    const sceneNpcs = config.id === 'wild' ? lostEraNpcs : config.id === 'space' ? spaceNpcs
      : config.id === 'museum' ? museumNpcs : config.id === 'shanhe' ? shanheNpcs : undefined;
    const character = sceneNpcs?.[0] || npcConfig[config.id];
    if (!character) throw new Error(`世界 ${config.id} 缺少 NPC 配置`);
    return withImages(withNpc(structuredClone({
      ...config, theme: config.id, preset: true,
      ...(sceneNpcs ? { sceneNpcs } : {}),
    }), character));
  });
}

const escapeHTML = value => String(value).replace(/[&<>"']/g, char =>
  ({ '&':'&amp;', '<':'&lt;', '>':'&gt;', '"':'&quot;', "'":'&#39;' }[char]));

export function customScenePrompt({ title, setting, playerCharacter, defaultCamera }) {
  const perspective = defaultCamera === 'follow'
    ? playerCharacter?.backImage
      ? 'Third-person exploration environment, camera behind the player. The player will be composited separately; no player figure in this background.'
      : `Third-person exploration view, show the player from behind in the foreground, full body within the scene. Player appearance: ${playerCharacter?.description || 'a traveler dressed to match this world'}.`
    : 'First-person exploration view from the player’s eyes, no player body or third-person player figure in the frame.';
  return `Hand painted storybook landscape for a world named ${title}. World setting: ${setting}. ${perspective} These camera instructions override any perspective mentioned in the world setting. Beautiful detailed immersive environment, wide composition, no text, no watermark.`;
}

export function createCustomWorld({ name, setting, number, references = [], playerCharacter, defaultCamera = 'first' }) {
  const template = worldConfig.find(world => world.id === defaultWorldId);
  const title = name || generatedWorldName(setting);
  const camera = defaultCamera === 'follow' ? 'follow' : 'first';
  const prompt = customScenePrompt({ title, setting, playerCharacter, defaultCamera: camera });
  return withImages(withNpc({
    ...structuredClone(template), preset: false, theme: 'custom', playerCharacter,
    defaultCamera: camera, sceneCameraModes: undefined,
    sceneReplaySources: undefined,
    id: `custom-${crypto.randomUUID()}`, createdAt: Date.now(), title, number: String(number).padStart(2, '0'),
    short: '我的世界', tag: '自创世界', english: 'A WORLD OF YOUR OWN', setting,
    line: escapeHTML(setting.slice(0, 100)), description: escapeHTML(setting),
    vignette: escapeHTML(setting.slice(0, 36)), prompt, references, otherScenePrompts: undefined,
    sceneSource: undefined, otherSceneSources: undefined, coverSource: undefined, coverPrompt: undefined, artStyle: undefined,
    spots: ['初见之地', '世界深处', '隐秘角落'], location: title,
    outfit: ['梦境旅装', '幻想礼服', '日常漫游'], weather: '梦境时分',
  }, { ...customNpc, portrait: npcConfig[defaultWorldId].portrait }));
}
