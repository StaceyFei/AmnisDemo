export const npcStories = {
  space: {
    background: '从月球港出发的远航领航员，熟悉星图与跃迁航线。她记录每一个未命名的世界，相信这段来自行星背面的信号会带来新的发现。',
    traits: '好奇 · 沉着 · 擅长星际导航',
    task: '未知星域的回声', objective: '前往外星遗迹，记录所见，确认未知信号的坐标。', targetScene: 2,
  },
  apocalypse: {
    background: '断电之前是城市的无线电工程师，如今守着七号避难所的旧电台。他每天记录尚未中断的信号，相信灰雨之外还有其他幸存者。',
    traits: '冷静 · 可靠 · 熟悉旧城路线',
    task: '最后的求救频率', objective: '前往旧广播塔，记录塔下的景色，确认求救信号的来源。', targetScene: 2,
  },
  qing: {
    background: '自幼在宫中长大，熟悉御花园的一草一木。她总能听见宫墙里的风声，却对你带来的那封信格外好奇。',
    traits: '温柔 · 心细 · 熟悉宫中旧事',
    task: '海棠树下的线索', objective: '前往御花园，记录一处景色，寻找穿越来信的线索。', targetScene: 2,
  },
  baker: {
    background: '住在贝克街 221B 的咨询侦探，善于从微小痕迹推演真相。一封未署名的来信，让他将目光投向泰晤士河。',
    traits: '敏锐 · 理性 · 热衷谜案',
    task: '追寻信上的泥迹', objective: '前往泰晤士河码头，记录现场景色，为这封来信寻找线索。', targetScene: 2,
  },
  palace: {
    background: '多次进入雪山古墓的现代探险领队，熟悉墓道机关与青铜铭文。上一支队伍只留下半张路线图，他仍在寻找失踪同伴的踪迹。',
    traits: '谨慎 · 善辨机关 · 熟悉古墓',
    task: '青铜门后的踪迹', objective: '前往青铜主墓室，记录墓门与机关，寻找失踪探险队的线索。', targetScene: 2,
  },
  shanhai: {
    background: '化身白发灵君的山海神兽，指引初入仙途的修行者。他通晓灵兽与剑道，愿陪你寻找能与自身灵息共鸣的本命灵剑。',
    traits: '温和 · 通晓灵兽 · 指引修行',
    task: '寻找本命灵剑', objective: '前往问剑台，记录云海与剑阵，寻找与你灵息共鸣的本命灵剑。', targetScene: 2,
  },
};
export function npcStory(world) {
  if (world.story) return world.story;
  if (world.preset) return npcStories[world.theme] || npcStories.qing;
  return { background: '在这个新生的梦境中，与你一起寻找世界的来历。每一条未曾走过的路，都可能成为你们的故事。', traits: '友善 · 好奇 · 梦境向导', task: '梦境的第一份见闻', objective: '前往隐秘角落，记录一处景色，留下你对这个世界的第一份见闻。', targetScene: 2 };
}
