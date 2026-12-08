import authored from './cultivation-v2.json' with { type: 'json' };
import voice from './cultivation-voice.json' with { type: 'json' };

const image = name => new URL(`../assets/drama-authored/cultivation-v2-${name}.webp`, import.meta.url).href;
const films = {
  sect: new URL('../assets/drama-authored/cultivation-v2-sect-transition.mp4', import.meta.url).href,
  spirit: new URL('../assets/drama-authored/cultivation-v2-spirit-transition.mp4', import.meta.url).href,
  sword: new URL('../assets/drama-authored/cultivation-v2-sword-transition.mp4', import.meta.url).href,
};
const blessings = {
  sect: new URL('../assets/drama-authored/cultivation-v2-sect-blessing.mp3', import.meta.url).href,
  spirit: new URL('../assets/drama-authored/cultivation-v2-spirit-blessing.mp3', import.meta.url).href,
  sword: new URL('../assets/drama-authored/cultivation-v2-sword-blessing.mp3', import.meta.url).href,
};
const responses = {
  sect: new URL('../assets/drama-authored/cultivation-v2-sect-response.mp3', import.meta.url).href,
  spirit: new URL('../assets/drama-authored/cultivation-v2-spirit-response.mp3', import.meta.url).href,
  sword: new URL('../assets/drama-authored/cultivation-v2-sword-response.mp3', import.meta.url).href,
};
const versioned = source => {
  const url = new URL(source);
  url.searchParams.set('v', voice.blessingRevision);
  return url.href;
};
const prompt = `${authored.warden.prompt}

应用首轮固定流程：数字人准备完成后播放指定开场白。玩家未打断时，应用先展示卡片，再自动播放固定路线介绍。应用已播放的内容不要重复。
指定开场白：${authored.warden.greeting}
指定路线介绍：${authored.warden.introduction}
卡片顺序：${authored.branches.map(branch => `${branch.title}=${branch.toolId}`).join('，')}。
select_branch 成功后，不再生成语音。应用负责结束通话、播放固定选择回应，保留选中画面至少两秒且回应结束后直接播放对应视频，随后进入探索。`;

export const cultivationV2 = {
  id: 'shanhai', title: '一念仙途', genre: '修仙', color: '#a6d9c8',
  version: authored.version, sourceRevision: authored.revision,
  worldFirst: true, autoExploreBranch: true,
  voice,
  narration: {
    opening: { source: new URL('../assets/drama-authored/cultivation-v2-opening.mp3', import.meta.url).href, text: authored.warden.greeting },
    introduction: { source: new URL('../assets/drama-authored/cultivation-v2-introduction.mp3', import.meta.url).href, text: authored.warden.introduction },
  },
  premise: authored.premise, coverCopy: authored.coverCopy,
  cover: image('cover'), choicePoster: image('transition-first'),
  coverPosition: 'center', coverMobilePosition: '53% center', thumbnailPosition: '56% center',
  coverLabel: '东方修仙 · 互动冒险', coverCta: '踏入云海问道',
  choiceCopy: `${authored.choiceHeading}\n${authored.branches.map(branch => `${branch.title}：${branch.line}`).join('\n')}`,
  journeyPrompt: authored.choiceHeading, journeyAction: '开启我的仙途',
  npcInvitation: '与仙师论道，探寻修行去路',
  sceneWeathers: ['山门钟鸣', '灵树微光', '御剑长风', '云海初开'],
  introWorld: { ...authored.outpost, id: 'outpost', startScene: 3, poster: image('outpost') },
  playerCharacter: {
    ...authored.player, gender: 'male',
    // The second player image in the source repeats Yunlan's full-body art.
    // Use the authored male cultivator scene portrait for both preview and editing.
    referenceImage: image('player-full'),
    backgroundSource: image('dialogue-player'),
  },
  warden: {
    ...authored.warden, characterId: 'yunlan', npc: authored.warden.name,
    displayName: authored.warden.name, dialogueLabel: authored.warden.name,
    role: '守候云岫问道台、为修行者指引去路的仙师',
    prompt, background: prompt, traits: authored.warden.description,
    task: '探寻修行去路', objective: authored.outpost.entryCopy, targetScene: 3,
    mapSource: image('warden-portrait'), portraitSource: image('warden-full'),
    portraitIncludesScene: true, preferSceneReference: true,
  },
  branches: authored.branches.map((branch, scene) => ({
    ...branch, poster: image(branch.id), dialogueLine: branch.line,
    blessingSource: versioned(blessings[branch.id]), responseSource: versioned(responses[branch.id]),
    blessingDuration: voice.durations[branch.id],
    source: versioned(films[branch.id]), sourceKind: 'authored-transition',
    duration: branch.videoDuration, lines: [], worldKey: `shanhai:${scene}`,
  })),
};
