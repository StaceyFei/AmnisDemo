// Authored source: https://bytedance.larkoffice.com/wiki/AwS8wyKQEi6veIklHcvcXOwJngf
import { fantasyV2 } from './fantasy-v2.js';
import { cultivationV2 } from './cultivation-v2.js';
import { wuxiaV2 } from './wuxia-v2.js';
import { palaceV2 } from './palace-v2.js';
import { escortV2 } from './escort-v2.js';
const image = name => new URL(`../assets/drama-authored/${name}.webp`, import.meta.url).href;
const numerals = ['壹', '贰', '叁'];

const authoredThemes = [
  escortV2,
  fantasyV2,
  cultivationV2,
  wuxiaV2,
  palaceV2,
];

const themeOrder = ['shanhai', 'qing', 'wuxia', 'fantasy', 'extreme'];
export const dramaThemes = themeOrder.map((id, index) => {
  const authored = authoredThemes.find(theme => theme.id === id);
  const [choiceHeading, ...choices] = authored.choiceCopy.split('\n');
  const branches = authored.branches.map((branch, scene) => {
    const choiceTitle = branch.choiceTitle || branch.title;
    const choice = choices.find(line => line.startsWith(`${choiceTitle}：`));
    const poster = branch.poster || image(`${authored.id}-branch-${String(scene + 1).padStart(2, '0')}`);
    return {
      ...branch, choiceTitle, number: numerals[scene],
      source: branch.source,
      line: choice.slice(choice.indexOf('：') + 1),
      poster, posterAlt: `${authored.title} · ${branch.title}`,
      lines: branch.lines || branch.entryCopy.split('\n'), startScene: scene, targetScene: scene,
      task: branch.title, objective: branch.entryCopy, greeting: branch.entryCopy,
    };
  });
  return {
    ...authored, branches, worldId: authored.id, authored: true,
    number: String(index + 1).padStart(2, '0'),
    titleParts: [authored.title.slice(0, 2), authored.title.slice(2)],
    chapter: authored.genre, choiceHeading, choicePrompt: '',
    // Preserve the order of the authored choice node even when the map rows
    // have a different order (仙门问道 / 御剑凌云 / 秘境寻仙).
    choiceBranchIds: choices.map(line => branches.find(branch => line.startsWith(`${branch.choiceTitle}：`)).id),
    context: `${authored.title}。${authored.premise}\n${branches.map(branch => `${branch.title}：${branch.entryCopy}`).join('\n')}`,
    spots: branches.map(branch => branch.title),
    cover: authored.cover || image(`${authored.id}-${authored.id === 'qing' ? 'opening' : 'choice'}`),
    choicePoster: authored.choicePoster || image(`${authored.id}-choice`),
    opening: {
      title: authored.title,
      poster: authored.cover || image(`${authored.id}-${authored.id === 'qing' ? 'opening' : 'choice'}`),
      posterAlt: `${authored.title}主题开篇`, lines: authored.premise.split('\n'),
    },
  };
});

export const defaultDramaTheme = dramaThemes[0];
export const dramaTheme = id => dramaThemes.find(theme => theme.id === id);
export const dramaBranch = (id, themeId = defaultDramaTheme.id) => dramaTheme(themeId)?.branches.find(branch => branch.id === id);

export function createThemeWorld(base, branchId, themeId = defaultDramaTheme.id) {
  const theme = dramaTheme(themeId);
  if (!theme || !base) throw new Error('剧情主题缺少对应世界');
  const branch = dramaBranch(branchId, themeId);
  const scenes = theme.introWorld ? [...theme.branches, theme.introWorld] : theme.branches;
  const sceneImages = scenes.map(item => item.poster);
  return {
    ...base, id: theme.id, providerWorldId: theme.worldId,
    interactiveDrama: true, localDrama: false, themeId: theme.id,
    themeTitle: theme.title, chapter: theme.chapter, title: theme.title,
    short: `${theme.genre}互动剧`, tag: theme.genre, number: theme.number,
    coverImage: theme.cover, image: sceneImages[0], sceneImages,
    sceneArtworkIncludesPlayer: true,
    sceneSource: sceneImages[0], otherSceneSources: sceneImages.slice(1),
    line: branch?.title || theme.title, description: branch?.entryCopy || theme.premise,
    location: theme.title, spots: scenes.map(item => item.title),
    sceneEntryCopies: scenes.map(item => item.entryCopy),
    role: theme.role || base.role,
    greeting: branch?.entryCopy || theme.premise,
    // Reuse existing characters and transports, with authored scene images.
    // Wuxia has its own provider identity; no live World ID was supplied.
    sceneReplaySources: undefined, sceneNpcs: undefined,
    ...(['wuxia', 'qing', 'extreme'].includes(theme.id) ? {
      sceneThemes: undefined,
      conversationFirstFrameSource: undefined,
      conversationBackgroundSource: undefined,
    } : {}),
    ...(theme.worldFirst ? {
      worldFirst: true, introScene: theme.introWorld.startScene,
      playerCharacter: theme.playerCharacter,
      ...theme.warden,
      sceneNpcs: scenes.map(item => item.id === theme.introWorld.id ? theme.warden : null),
      sceneThemes: undefined,
      sceneWeathers: theme.sceneWeathers,
      sceneWorldPrompts: scenes.map(item => item.worldPrompt),
      // This NPC stays at the outpost; destination inhabitants are scenery.
      npcScenes: [theme.introWorld.startScene],
    } : {}),
    branchId: branch?.id,
    story: {
      background: theme.context, traits: theme.traits || theme.warden?.description || base.story.traits,
      task: branch?.title || theme.title, objective: branch?.entryCopy || theme.premise,
      targetScene: branch?.targetScene ?? 0,
    },
  };
}
