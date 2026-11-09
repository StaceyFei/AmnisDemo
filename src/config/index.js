import { worldConfig } from './worlds.js';
import { npcConfig, museumNpcs, customNpc, storyFor } from './npcs.js';

export { npcStory } from './npcs.js';
export { presetsFor } from './player-presets.js';

export const defaultWorldId = 'qing';
export const lobbyOrder = ['qing', 'baker', 'palace', 'shanhai', 'fantasy', 'fairytale', 'apocalypse', 'jurassic', 'space', 'museum', 'art', 'wild', 'extreme'];

export const imageURL = (prompt, size = 'landscape_16_9') =>
  `https://copilot-cn.bytedance.net/api/ide/v1/text_to_image?prompt=${encodeURIComponent(prompt)}&image_size=${size}`;

function withImages(world) {
  return {
    ...world,
    image: imageURL(world.prompt),
    avatar: world.portraitSource || imageURL(world.portrait, 'portrait_4_3'),
    ...(world.coverPrompt ? { coverImage: imageURL(world.coverPrompt, 'portrait_16_9') } : {}),
    ...(world.otherScenePrompts ? { sceneImages: [imageURL(world.prompt), ...world.otherScenePrompts.map(prompt => imageURL(prompt))] } : {}),
  };
}

function withNpc(world, character) {
  const { npc, role, greeting, portrait, portraitSource, characterId } = character;
  return { ...world, npc, role, greeting, portrait, portraitSource, characterId, story: storyFor(character) };
}

export function npcAtScene(world, scene = 0) {
  const character = world.sceneNpcs?.[scene];
  return character ? withImages(withNpc(world, character)) : world;
}

// Return a fresh runtime collection: deleting/creating worlds never mutates config.
export function createWorlds() {
  return worldConfig.map(config => {
    const character = npcConfig[config.id];
    if (!character) throw new Error(`世界 ${config.id} 缺少 NPC 配置`);
    return withImages(withNpc(structuredClone({
      ...config, theme: config.id, preset: true,
      ...(config.id === 'museum' ? { sceneNpcs: museumNpcs } : {}),
    }), character));
  });
}

const escapeHTML = value => String(value).replace(/[&<>"']/g, char =>
  ({ '&':'&amp;', '<':'&lt;', '>':'&gt;', '"':'&quot;', "'":'&#39;' }[char]));

export function createCustomWorld({ name, setting, number, references = [] }) {
  const template = worldConfig.find(world => world.id === defaultWorldId);
  const prompt = `Cinematic hand painted storybook landscape for a world named ${name}. World setting: ${setting}. Beautiful detailed immersive environment, wide composition, no text, no watermark.`;
  return withImages(withNpc({
    ...structuredClone(template), preset: false, theme: template.id,
    id: `custom-${crypto.randomUUID()}`, title: name, number: String(number).padStart(2, '0'),
    short: '我的世界', tag: '自创世界', english: 'A WORLD OF YOUR OWN', setting,
    line: escapeHTML(setting.slice(0, 100)), description: escapeHTML(setting),
    vignette: escapeHTML(setting.slice(0, 36)), prompt, references, otherScenePrompts: undefined,
    spots: ['初见之地', '世界深处', '隐秘角落'], location: name,
    outfit: ['梦境旅装', '幻想礼服', '日常漫游'],
  }, { ...customNpc, portrait: npcConfig[defaultWorldId].portrait }));
}
