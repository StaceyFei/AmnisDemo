import authored from './fantasy-v2.json' with { type: 'json' };
import { routeIds, routeOpening, routeIntroduction, routeBlessings, routeResponses, dramaToolPrompt } from './drama-tools.js';
import voice from './fantasy-voice.json' with { type: 'json' };

const image = name => new URL(`../assets/drama-authored/fantasy-v2-${name}.webp`, import.meta.url).href;
const voicedAsset = source => {
  const url = new URL(source);
  url.searchParams.set('v', voice.blessingRevision);
  return url.href;
};
const transitionFilms = {
  city: new URL('../assets/drama-authored/fantasy-v2-city-transition.mp4', import.meta.url).href,
  forest: new URL('../assets/drama-authored/fantasy-v2-forest-transition.mp4', import.meta.url).href,
  dragon: new URL('../assets/drama-authored/fantasy-v2-dragon-transition.mp4', import.meta.url).href,
};
const blessingAudio = {
  city: new URL('../assets/drama-authored/fantasy-v2-city-blessing.mp3', import.meta.url).href,
  forest: new URL('../assets/drama-authored/fantasy-v2-forest-blessing.mp3', import.meta.url).href,
  dragon: new URL('../assets/drama-authored/fantasy-v2-dragon-blessing.mp3', import.meta.url).href,
};
const responseAudio = {
  city: new URL('../assets/drama-authored/fantasy-v2-city-response.mp3', import.meta.url).href,
  forest: new URL('../assets/drama-authored/fantasy-v2-forest-response.mp3', import.meta.url).href,
  dragon: new URL('../assets/drama-authored/fantasy-v2-dragon-response.mp3', import.meta.url).href,
};

export const fantasyV2 = {
  id: 'fantasy', title: '黎明誓约', genre: '奇幻', color: '#c1b1df',
  version: authored.version, sourceRevision: authored.revision,
  voice,
  narration: {
    opening: { source: new URL('../assets/drama-authored/fantasy-v2-opening.mp3', import.meta.url).href, text: routeOpening },
    introduction: { source: new URL('../assets/drama-authored/fantasy-v2-introduction.mp3', import.meta.url).href, text: routeIntroduction },
  },
  journeyPrompt: '烽火已燃，旅人，你将奔赴何方？', journeyAction: '选择我的征途',
  npcInvitation: '问清前路，寻找旅途线索',
  sceneWeathers: ['晨光钟声', '古林微光', '山谷长风', '烽火初燃'],
  worldFirst: true, autoExploreBranch: true, thumbnailPosition: '76% center',
  premise: authored.premise,
  cover: image('cover'), choicePoster: image('transition-first'),
  coverPosition: 'center', coverMobilePosition: '86% center',
  coverLabel: '史诗奇幻 · 互动冒险', coverCta: '回应烽火之召',
  coverCopy: '百年烽火重燃，古老盟约等待回应。\n与守望者交谈，选择你的路，亲自走入传说。',
  choiceCopy: `${authored.choiceHeading}\n${authored.branches.map(branch => `${branch.title}：${branch.line}`).join('\n')}`,
  introWorld: { ...authored.outpost, id: 'outpost', startScene: 3, poster: image('outpost') },
  playerCharacter: {
    ...authored.player, gender: 'male',
    referenceImage: image('player-portrait'), fullBodySource: image('player-full'),
    backgroundSource: image('player-background'),
  },
  warden: {
    ...authored.warden, characterId: 'aedrin', npc: authored.warden.name,
    displayName: '艾德林', dialogueLabel: '艾德林 · 烽火守望者',
    role: '烽火哨站的守望者', prompt: dramaToolPrompt(), background: dramaToolPrompt(), greeting: routeOpening,
    traits: authored.warden.description, task: '了解古老盟约',
    objective: authored.outpost.entryCopy, targetScene: 3,
    mapSource: image('warden-full'), portraitSource: image('warden-portrait'),
    portraitIncludesScene: true, preferSceneReference: true,
  },
  branches: authored.branches.map(branch => ({
    ...branch, poster: image(branch.id), toolId: routeIds[branch.id],
    dialogueLine: branch.line,
    blessing: routeBlessings[branch.id], blessingSource: voicedAsset(blessingAudio[branch.id]),
    response: routeResponses[branch.id], responseSource: responseAudio[branch.id],
    blessingDuration: voice.durations[branch.id],
    // Authored films retain their original pictures and ambience, with the
    // specified NPC blessing mixed into the same track for synchronized playback.
    source: voicedAsset(transitionFilms[branch.id]), sourceKind: 'authored-transition',
    duration: branch.videoDuration, lines: [], worldKey: `fantasy:${branch.startScene ?? ({ city: 0, forest: 1, dragon: 2 })[branch.id]}`,
  })),
};
