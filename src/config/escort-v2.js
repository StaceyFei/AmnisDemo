import authored from './escort-v2.json' with { type: 'json' };
import voice from './escort-voice.json' with { type: 'json' };

const image = name => new URL(`../assets/drama-authored/escort-v2-${name}.webp`, import.meta.url).href;
const films = {
  truck: new URL('../assets/drama-authored/escort-v2-truck-transition.mp4', import.meta.url).href,
  board: new URL('../assets/drama-authored/escort-v2-board-transition.mp4', import.meta.url).href,
  flight: new URL('../assets/drama-authored/escort-v2-flight-transition.mp4', import.meta.url).href,
};
const responses = {
  truck: new URL('../assets/drama-authored/escort-v2-truck-response.mp3', import.meta.url).href,
  board: new URL('../assets/drama-authored/escort-v2-board-response.mp3', import.meta.url).href,
  flight: new URL('../assets/drama-authored/escort-v2-flight-response.mp3', import.meta.url).href,
};
const blessings = {
  truck: new URL('../assets/drama-authored/escort-v2-truck-blessing.mp3', import.meta.url).href,
  board: new URL('../assets/drama-authored/escort-v2-board-blessing.mp3', import.meta.url).href,
  flight: new URL('../assets/drama-authored/escort-v2-flight-blessing.mp3', import.meta.url).href,
};
const versioned = (source, revision = voice.revision) => {
  const url = new URL(source);
  url.searchParams.set('v', revision);
  return url.href;
};
// The document's choice heading was copied from the fantasy theme. Keep its
// source in JSON, but use the escort premise for the application invitation.
const choiceHeading = '城里的灯还在等你。带上核心，你将从哪条路出发？';
const characterPrompt = authored.warden.prompt
  .replaceAll('峡谷飞行', '峡谷巡航')
  .replace(/【开场】[\s\S]*?(?=【select_branch】)/, '')
  .replace('只有收到工具或前端选路成功结果，才说对应送行台词。', '选路成功后停止生成语音，确认与送行由应用播放。')
  .replace(/【送行】[\s\S]*?(?=【边界】)/, '');
const prompt = `${characterPrompt}

【唯一的开场与路线介绍】
开场白与路线介绍都由应用播放固定语音，你等待玩家开口，不再生成、改写或补说问候和介绍。
固定问候：${authored.warden.greeting}
固定介绍：${authored.warden.introduction}
介绍在问候后自动开始；开始实际说出“你有三个选择”时，应用同步展示卡片。不要提前调用 show_branch_options 或再说一遍介绍。
玩家可以随时打断或提前选路。被打断后直接回应当前问题，不重新播放整段开场。玩家明确要求再看路线时可以调用 show_branch_options。
卡片顺序：${authored.branches.map(branch => `${branch.title}=${branch.toolId}`).join('，')}。

【选路后的应用流程】
select_branch 成功后停止生成语音。应用播放简短确认，保留选中画面至少两秒，随后对应转场视频与老周的祝福同时开始，视频结束自动进入所选路线。
祝福语已混入视频音轨，应用统一控制播放、进度、静音与字幕，不再生成或重复送行。
点击卡片与语音选择执行相同流程。不要重复确认或祝福，不声称已经到达能源塔或完成护送。`;

export const escortV2 = {
  id: 'extreme', title: '极限护送', genre: '科幻', color: '#d8bd92',
  version: authored.version, sourceRevision: authored.revision,
  worldFirst: true, autoExploreBranch: true,
  autoIntroduceAfterOpening: true, revealRoutesOnIntroductionStart: true,
  voice,
  narration: {
    opening: { source: versioned(new URL('../assets/drama-authored/escort-v2-opening.mp3', import.meta.url).href), text: authored.warden.greeting },
    introduction: { source: versioned(new URL('../assets/drama-authored/escort-v2-introduction.mp3', import.meta.url).href), text: authored.warden.introduction },
  },
  premise: authored.premise, coverCopy: authored.coverCopy,
  cover: image('cover'), choicePoster: image('transition-first'),
  coverPosition: 'center', coverMobilePosition: '62% center', thumbnailPosition: 'center',
  coverLabel: '科幻未来 · 互动冒险', coverCta: '踏上护送之路',
  choiceCopy: `${choiceHeading}\n${authored.branches.map(branch => `${branch.title}：${branch.line}`).join('\n')}`,
  journeyPrompt: choiceHeading, journeyAction: '带上核心，向城里出发',
  npcInvitation: '问清护送路线，把希望送回城中',
  sceneWeathers: ['雪原晨光', '冰封街区', '峡谷寒风', '风雪将歇'],
  introWorld: { ...authored.outpost, id: 'outpost', startScene: 3, poster: image('outpost') },
  playerCharacter: {
    ...authored.player, gender: 'male',
    referenceImage: image('player-scene'), fullBodySource: image('player-turnaround'),
    backgroundSource: image('dialogue-a'),
  },
  warden: {
    ...authored.warden, characterId: 'beishan-laozhou', npc: authored.warden.name,
    displayName: authored.warden.name, dialogueLabel: authored.warden.name,
    role: '北山转运站的老运输员，准备装备、指引护送路线并留守转运站',
    prompt, background: prompt, traits: authored.warden.description,
    task: '护送曙光核心', objective: authored.outpost.entryCopy, targetScene: 3,
    mapSource: image('warden-full'), portraitSource: image('warden-scene'),
    portraitIncludesScene: true, preferSceneReference: true,
  },
  branches: authored.branches.map((branch, scene) => ({
    ...branch, poster: image(branch.id), dialogueLine: branch.line,
    responseSource: versioned(responses[branch.id]), blessingSource: versioned(blessings[branch.id]),
    blessingDuration: voice.durations[branch.id],
    // A single video clock keeps the mixed farewell, captions and seeking
    // together. Browser-compatible H.264 retains the full 1080p picture.
    source: versioned(films[branch.id], voice.filmRevision), sourceKind: 'authored-transition',
    duration: branch.videoDuration, lines: [], worldKey: `extreme:${scene}`,
  })),
};
