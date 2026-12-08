import authored from './palace-v2.json' with { type: 'json' };
import voice from './palace-voice.json' with { type: 'json' };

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
// Retain the complete authored prompt in JSON. Normalize only the application
// orchestration, so the alternate embedded introduction cannot be spoken twice.
const characterPrompt = authored.warden.prompt
  .replace(/【开场】[\s\S]*?(?=【三条路线】)/, '')
  .replace(/【展示卡片】[\s\S]*?(?=【选择判断】)/, '')
  .replace(/【结果与送行】[\s\S]*?(?=【改选与异常】)/, '');
const prompt = `${characterPrompt}

【开场与路线介绍的唯一流程】
开场白由应用播放固定语音：${authored.warden.greeting}
开场后留出玩家回应，不要重复问候。先回答玩家的问题；自然闲聊一至两轮后，主动引出宫中三处邀约，不打断其重要表达，不要求玩家必须先问哪里可去。
玩家询问哪里可去、想出发或要求看选项时，立即调用 show_branch_options；主动介绍三处邀约时也调用此工具。不要自己生成路线介绍或在工具前说“你有三个选择”。
首次调用由应用播放唯一的固定介绍：${authored.warden.introduction}
应用在固定介绍实际开始说“你有三个选择”时展示卡片，问候阶段不展示。此时不要再说介绍，不根据提前到达的文字自行重复展示。
介绍已经播放或被玩家打断后，不再从头重播。继续简短回答玩家的问题；明确选择时可以直接 select_branch，不强迫先听完介绍。
卡片顺序：${authored.branches.map(branch => `${branch.title}=${branch.toolId}`).join('，')}。

【选择后的确定流程】
select_branch 成功后停止生成语音。应用保留选中画面至少两秒，播放所选路线的简短确认，随后直接同时播放转场视频与祝福语，再进入世界。
祝福语已混入视频音轨，由应用统一控制声音、进度与字幕，不再生成或重复送行。点击卡片与语音选择执行相同流程，不重复提交。`;

export const palaceV2 = {
  id: 'qing', title: '宫阙旧梦', genre: '宫廷', color: '#d8be8a',
  version: authored.version, sourceRevision: authored.revision,
  worldFirst: true, autoExploreBranch: true,
  autoIntroduceAfterOpening: false, revealRoutesOnIntroductionStart: true,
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
    referenceImage: image('player-scene'), fullBodySource: image('player-portrait'),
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
