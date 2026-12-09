import authored from './wuxia-v2.json' with { type: 'json' };
import voice from './wuxia-voice.json' with { type: 'json' };
import { dramaPrompt, omitDramaSections } from './drama-prompt.js';

const image = name => new URL(`../assets/drama-authored/wuxia-v2-${name}.webp`, import.meta.url).href;
const films = {
  bamboo: new URL('../assets/drama-authored/wuxia-v2-bamboo-transition.mp4', import.meta.url).href,
  desert: new URL('../assets/drama-authored/wuxia-v2-desert-transition.mp4', import.meta.url).href,
  city: new URL('../assets/drama-authored/wuxia-v2-city-transition.mp4', import.meta.url).href,
};
const responses = {
  bamboo: new URL('../assets/drama-authored/wuxia-v2-bamboo-response.mp3', import.meta.url).href,
  desert: new URL('../assets/drama-authored/wuxia-v2-desert-response.mp3', import.meta.url).href,
  city: new URL('../assets/drama-authored/wuxia-v2-city-response.mp3', import.meta.url).href,
};
const blessings = {
  bamboo: new URL('../assets/drama-authored/wuxia-v2-bamboo-blessing.mp3', import.meta.url).href,
  desert: new URL('../assets/drama-authored/wuxia-v2-desert-blessing.mp3', import.meta.url).href,
  city: new URL('../assets/drama-authored/wuxia-v2-city-blessing.mp3', import.meta.url).href,
};
const versioned = source => {
  const url = new URL(source);
  url.searchParams.set('v', voice.blessingRevision);
  return url.href;
};
const characterPrompt = omitDramaSections(authored.warden.prompt,
  ['推荐开场流程', '对话状态', '工具一：show_branch_options', '选择成功后的送别语', '点击卡片、改选与异常处理'])
  .replace(/玩家表达明确选择后：[\s\S]*?(?=【|$)/, '');
const prompt = dramaPrompt(characterPrompt, authored.branches);

export const wuxiaV2 = {
  id: 'wuxia', baseWorldId: 'shanhai', title: '快意江湖', genre: '武侠', color: '#c7d4a0',
  version: authored.version, sourceRevision: authored.revision,
  worldFirst: true, autoExploreBranch: true,
  voice,
  narration: {
    opening: { source: new URL('../assets/drama-authored/wuxia-v2-opening.mp3', import.meta.url).href, text: authored.warden.greeting },
    introduction: { source: new URL('../assets/drama-authored/wuxia-v2-introduction.mp3', import.meta.url).href, text: authored.warden.introduction },
  },
  premise: authored.premise, coverCopy: authored.coverCopy,
  cover: new URL('../assets/drama-authored/wuxia-cover.webp', import.meta.url).href,
  choicePoster: image('transition-first'),
  coverPosition: 'center', coverMobilePosition: '63% center', thumbnailPosition: '64% center',
  coverLabel: '江湖武侠 · 互动冒险', coverCta: '携剑闯荡江湖',
  choiceCopy: `${authored.choiceHeading}\n${authored.branches.map(branch => `${branch.title}：${branch.line}`).join('\n')}`,
  journeyPrompt: authored.choiceHeading, journeyAction: '启程闯荡江湖',
  npcInvitation: '听渡口奇闻，探问前路',
  sceneWeathers: ['竹叶剑声', '塞外驼铃', '水巷灯火', '雨后初晴'],
  introWorld: { ...authored.outpost, id: 'outpost', startScene: 3, poster: image('outpost') },
  playerCharacter: {
    ...authored.player, gender: 'male',
    referenceImage: image('player-half'),
    backImage: image('player-full'),
    backgroundSource: image('dialogue-player'),
  },
  warden: {
    ...authored.warden, characterId: 'tingyu-ferryman', npc: authored.warden.name,
    displayName: authored.warden.name, dialogueLabel: authored.warden.name,
    role: '听雨渡的老船夫，为独行剑客指点江湖去处',
    prompt, background: prompt, traits: authored.warden.description,
    task: '听闻江湖奇事', objective: authored.outpost.entryCopy, targetScene: 3,
    mapSource: image('warden-full'), portraitSource: image('warden-scene'),
    portraitIncludesScene: true, preferSceneReference: true,
  },
  branches: authored.branches.map((branch, scene) => ({
    ...branch, poster: image(branch.id), dialogueLine: branch.line,
    responseSource: versioned(responses[branch.id]), blessingSource: versioned(blessings[branch.id]),
    blessingDuration: voice.durations[branch.id],
    source: versioned(films[branch.id]), sourceKind: 'authored-transition',
    duration: branch.videoDuration, lines: [], worldKey: `wuxia:${scene}`,
  })),
};
