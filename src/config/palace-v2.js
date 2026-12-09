import authored from './palace-v2.json' with { type: 'json' };
import voice from './palace-voice.json' with { type: 'json' };
import { dramaPrompt, omitDramaSections } from './drama-prompt.js';

const image = name => new URL(`../assets/drama-authored/palace-v2-${name}.webp`, import.meta.url).href;
const films = {
  summons: new URL('../assets/drama-authored/palace-v2-summons-transition.mp4', import.meta.url).href,
  archive: new URL('../assets/drama-authored/palace-v2-archive-transition.mp4', import.meta.url).href,
  plum: new URL('../assets/drama-authored/palace-v2-plum-transition.mp4', import.meta.url).href,
};
const responses = {
  summons: new URL('../assets/drama-authored/palace-v2-summons-response.mp3', import.meta.url).href,
  archive: new URL('../assets/drama-authored/palace-v2-archive-response.mp3', import.meta.url).href,
  plum: new URL('../assets/drama-authored/palace-v2-plum-response.mp3', import.meta.url).href,
};
const blessings = {
  summons: new URL('../assets/drama-authored/palace-v2-summons-blessing.mp3', import.meta.url).href,
  archive: new URL('../assets/drama-authored/palace-v2-archive-blessing.mp3', import.meta.url).href,
  plum: new URL('../assets/drama-authored/palace-v2-plum-blessing.mp3', import.meta.url).href,
};
const versioned = source => {
  const url = new URL(source);
  url.searchParams.set('v', voice.revision);
  return url.href;
};
const prompt = dramaPrompt(omitDramaSections(authored.warden.prompt,
  ['开场', '何时介绍选项', '展示卡片', '结果与送行', '改选与异常']), authored.branches);

export const palaceV2 = {
  id: 'qing', title: '宫阙旧梦', genre: '宫廷', color: '#d8be8a',
  version: authored.version, sourceRevision: authored.revision,
  worldFirst: true, autoExploreBranch: true,
  voice,
  narration: {
    opening: { source: versioned(new URL('../assets/drama-authored/palace-v2-opening.mp3', import.meta.url).href), text: authored.warden.greeting },
    introduction: { source: versioned(new URL('../assets/drama-authored/palace-v2-introduction.mp3', import.meta.url).href), text: authored.warden.introduction },
  },
  premise: authored.premise, coverCopy: authored.coverCopy,
  cover: image('cover'), choicePoster: image('transition-first'),
  coverPosition: 'center', coverMobilePosition: '82% center', thumbnailPosition: '65% center',
  coverLabel: '古风宫廷 · 互动冒险', coverCta: '应召踏入宫门',
  choiceCopy: `${authored.choiceHeading}\n${authored.branches.map(branch => `${branch.title}：${branch.line}`).join('\n')}`,
  journeyPrompt: authored.choiceHeading, journeyAction: '赴我的宫中之约',
  npcInvitation: '问清宫中邀约，探寻前路',
  sceneWeathers: ['冬日候召', '满城星河', '初雪寻梅', '将雪未雪'],
  introWorld: { ...authored.outpost, id: 'outpost', startScene: 3, poster: image('outpost') },
  playerCharacter: {
    ...authored.player, gender: 'female',
    referenceImage: image('player-scene'),
    backImage: image('player-back'), backgroundSource: image('dialogue-b'),
  },
  warden: {
    ...authored.warden, characterId: 'su-gugu', npc: authored.warden.name,
    displayName: authored.warden.name, dialogueLabel: authored.warden.name,
    role: '在候雪宫门接引初次入宫画师的掌事女官',
    prompt, background: prompt, traits: authored.warden.description,
    task: '探问宫中邀约', objective: authored.outpost.entryCopy, targetScene: 3,
    mapSource: image('warden-full'), portraitSource: image('warden-scene'),
    portraitIncludesScene: true, preferSceneReference: true,
  },
  branches: authored.branches.map((branch, scene) => ({
    ...branch, poster: image(branch.id), dialogueLine: branch.line,
    response: branch.response.slice(0, branch.response.indexOf('。') + 1),
    blessing: branch.response.slice(branch.response.indexOf('。') + 1),
    responseSource: versioned(responses[branch.id]),
    blessingSource: versioned(blessings[branch.id]), blessingDuration: voice.durations[branch.id],
    // The blessing starts with the film in a single audio track, keeping
    // seeking, captions and sound controls on the video's clock.
    source: versioned(films[branch.id]), sourceKind: 'authored-transition',
    duration: branch.videoDuration, lines: [], worldKey: `qing:${scene}`,
  })),
};
