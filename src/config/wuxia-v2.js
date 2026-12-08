import authored from './wuxia-v2.json' with { type: 'json' };
import voice from './wuxia-voice.json' with { type: 'json' };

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
// Keep the document as source material, but give the runtime one opening
// sequence. Its older recommendation repeats the introduction's first line.
const characterPrompt = authored.warden.prompt
  .replace(/【推荐开场流程】[\s\S]*?(?=【推荐与追问策略】)/, '')
  .replace(/正常开场时，说到“你有三个选择”后，\n立即调用 show_branch_options，\n再继续介绍各条路线。/,
    '正常开场的卡片由应用随固定介绍语音展示，你不要主动调用此工具。\n说到“三件稀奇事”时不展示卡片；实际开始说“你有三个选择”时才展示。')
  .replace('成功后再说对应的确认与送别语。', '成功后停止生成语音，由应用播放确认与送别语。');
const prompt = `${characterPrompt}

【唯一的首轮开场流程】
开场问候和路线介绍都由应用播放固定语音。你等待玩家开口，不要另行生成、改写或补说开场与介绍，也不要在自动开场中调用 show_branch_options。
固定问候：${authored.warden.greeting}
固定介绍：${authored.warden.introduction}
“你有三个选择”只在固定介绍开头说一次，不接在问候末尾，也不在工具返回后重复。
卡片以固定介绍实际播出的声音为准：问候中提到“三件稀奇事”时不展示，开始说“你有三个选择”时由应用展示。不要根据提前收到的文字或语音生成状态展示卡片。
玩家打断或提前询问路线时，直接回应玩家；明确要求查看路线时可以调用 show_branch_options，不重新播放整段开场。
卡片顺序：${authored.branches.map(branch => `${branch.title}=${branch.toolId}`).join('，')}。
select_branch 成功后，不再生成语音。应用负责结束通话、播放固定选择回应，保留选中画面至少两秒且回应结束后直接播放对应视频，随后进入探索。`;

export const wuxiaV2 = {
  id: 'wuxia', baseWorldId: 'shanhai', title: '快意江湖', genre: '武侠', color: '#c7d4a0',
  version: authored.version, sourceRevision: authored.revision,
  worldFirst: true, autoExploreBranch: true,
  revealRoutesOnIntroductionStart: true,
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
    fullBodySource: image('player-portrait'), backImage: image('player-full'),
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
