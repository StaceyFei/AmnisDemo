// Authored source: https://bytedance.larkoffice.com/wiki/AwS8wyKQEi6veIklHcvcXOwJngf
// Document revision 1261 includes four 一念仙途 videos; World ID cells are empty.
const image = name => new URL(`../assets/drama-authored/${name}.webp`, import.meta.url).href;
const video = name => new URL(`../assets/drama-authored/${name}.mp4`, import.meta.url).href;
const numerals = ['壹', '贰', '叁'];

const authoredThemes = [
  {
    id: 'extreme', title: '极速狂飙', genre: '竞技', color: '#a7d6e8', thumbnailPosition: '20% center',
    premise: '海风掠过弯道，雪峰铺开坡线，浮空古塔点亮赛道。\n三种装备，三片天地，同一次心跳加速。',
    choiceCopy: '选择你的起点，把接下来的路交给自己。\n海岸追风：拧动油门，沿海岸弯道一路追风。\n雪域速降：踏上雪板，向群峰之间俯冲而下。\n浮空竞速：启动悬浮板，驶向云瀑之间的古塔。',
    branches: [
      { id: 'coast', title: '海岸追风', entryCopy: '引擎已热，海岸公路在前方展开。\n左侧是闪着金光的海面，前方是沿山转折的连续弯道。\n握稳车把，找准入弯的节奏，从这里开始加速。' },
      { id: 'snow', title: '雪域速降', entryCopy: '雪板划过坡顶，整片山谷在脚下展开。\n彩色旗门沿雪坡延伸，松林与冰瀑从两侧掠过。\n压低重心，选择你的滑行路线，迎着雪风出发。' },
      { id: 'hover', title: '浮空竞速', entryCopy: '悬浮引擎亮起，脚下的滑板轻轻离地。\n云瀑奔流，浮岛环绕，远方古塔正泛起蓝色光环。\n调整重心，沿宽阔赛道向前，让速度带你看见这个世界。' },
    ],
  },
  {
    id: 'fantasy', title: '黎明誓约', genre: '奇幻', color: '#c1b1df', thumbnailPosition: '0% center',
    premise: '沉寂百年的烽火，再次照亮群山。白石王城响起号角，古老森林传来低语，巨龙的身影重现天际。你循着一份被遗忘的盟约踏上旅途，而新的传说，将从你的选择开始。',
    choiceCopy: '烽火已燃。你将循着哪一道回响，踏上旅程？\n白石王城：循钟声入王城，寻找守誓之人。\n精灵森林：走入古林，倾听被遗忘的誓言。\n龙栖谷地：唤醒旧日盟友，乘龙飞越群山。',
    branches: [
      { id: 'city', title: '白石王城', entryCopy: '白石城门已在晨光中显现。钟声穿过群山，有人仍在等待盟约的归来。' },
      { id: 'forest', title: '精灵森林', entryCopy: '古树记得人类遗忘的往事。循着溪流与微光，精灵的国度正向你敞开。' },
      { id: 'dragon', title: '龙栖谷地', entryCopy: '巨龙回应了烽火的召唤。登上龙背，让山河在脚下展开，去寻找天际的答案。' },
    ],
  },
  {
    id: 'shanhai', title: '一念仙途', genre: '修仙', color: '#a6d9c8',
    premise: '一枚沉寂多年的玉佩，忽然传来失踪师父的声音。\n仙门、秘境、云海天关，三条线索指向尘封的往事。',
    choiceCopy: '这一程，你将往何处寻？\n仙门问道：持佩叩仙门，探寻师门旧事\n御剑凌云：御剑赴天关，追寻云中传音\n秘境寻仙：循光入秘境，唤醒灵树残忆',
    branches: [
      { id: 'sect', title: '仙门问道', entryCopy: '玉佩微亮，山门深处传来一声钟鸣。\n“此佩终于回来了。”\n循着钟声前行，问道殿中，或许有人知道师父的下落。' },
      { id: 'spirit', title: '秘境寻仙', entryCopy: '灵树的枝叶随玉佩亮起，一道熟悉的身影在光中浮现，又悄然消散。\n师父曾来过这里。\n走近那些古老石碑，寻找他未说完的话。' },
      { id: 'sword', title: '御剑凌云', entryCopy: '长剑出鞘，群峰退向身后。\n云海尽头，一座天关正缓缓亮起。\n师父的传音从那里传来——御剑前行，去寻那道熟悉的声音。' },
    ],
  },
  {
    id: 'wuxia', baseWorldId: 'shanhai', title: '快意江湖', genre: '武侠', color: '#c7d4a0',
    role: '江湖中的引路人',
    premise: '一支镖队离奇失踪，一封密信将你卷入江湖疑局。\n竹海中有人候剑，大漠里镖踪未远，孤城灯下暗藏玄机。',
    choiceCopy: '剑在身侧，这一程，你往何处去？\n竹海剑影：赴竹海之约，探神秘剑客的口风。\n大漠歌行：循失镖旧道，策马追踪出关之人。\n灯火孤城：趁夜入孤城，查灯火深处的隐情。',
    branches: [
      { id: 'bamboo', title: '竹海剑影', entryCopy: '竹叶微动，候你的人已立在林间。\n他认得失踪镖队的镖牌，却不肯轻易开口。\n走近些，听听这场邀约背后，究竟藏着什么。' },
      { id: 'desert', title: '大漠歌行', entryCopy: '风沙未歇，旧辙犹存。\n客栈中的旅人说，失踪镖队曾从这里出关。\n策马前行，循着古道，找回被风沙掩埋的线索。' },
      { id: 'city', title: '灯火孤城', entryCopy: '雨停了，城中的灯还亮着。\n密信中的一句告诫犹在耳边：“别信镖局的人。”\n沿长街查探，这座看似平静的城里，谁在等你，谁又在躲你？' },
    ],
  },
  {
    id: 'qing', title: '宫阙惊梦', genre: '宫廷', color: '#d8be8a', thumbnailPosition: '30% center',
    premise: '一觉醒来，你已身在深宫，腕上的手表成了唯一熟悉的东西。\n殿前传召、红墙密约、御苑遗物——所有人都记得你的昨夜，唯独你不记得。',
    choiceCopy: '这重身份背后，究竟藏着谁的秘密？\n丹陛传召：赴殿前之召，听一听他们究竟要问什么。\n红墙密语：赴无人之约，寻找认得你秘密的人。\n御苑遗香：循香囊旧迹，拼起昨夜遗失的记忆。',
    branches: [
      { id: 'summons', title: '丹陛传召', entryCopy: '宫门层层敞开，众人的目光落在你身上。\n一封昨夜呈上的书信，让你成了今日被传召的人。\n沿丹陛前行，先弄清楚，他们口中的“你”究竟做过什么。' },
      { id: 'whispers', title: '红墙密语', entryCopy: '红墙深处，有人认出了你腕上的手表。\n她只留下一句提醒，便退入宫道转角。\n循着来声查探，这宫里，或许不止你一个人知道另一个世界。' },
      { id: 'garden', title: '御苑遗香', entryCopy: '春花如旧，石阶上却落着一只与你衣纹相同的香囊。\n宫女说，这是你昨夜遗失的东西。\n走近看看，御苑中的一草一木，或许都见过那个你不记得的自己。' },
    ],
  },
  {
    id: 'apocalypse', title: '末世余声', genre: '末世', color: '#d7bc8b', thumbnailPosition: '0% center',
    premise: '丧尸游荡在街头，城市早已失去回应。\n直到今天，对讲机里突然传来七号避难所的呼叫，紧接着，却有人低声警告：“别去那里。”',
    choiceCopy: '废街、山岗、地下车站——哪里还有活人，哪里又藏着陷阱？\n死寂长街：避开游荡尸群，寻找商业街里的接应。\n七号避难所：循着广播上山，确认围栏后的安全承诺。\n末班回响：深入废弃车站，追查黑暗中的异常信号。',
    branches: [
      { id: 'street', title: '死寂长街', entryCopy: '丧尸在废车之间游荡，横倒的公交挡住了视线。\n你刚发出呼叫，街边商店的灯便闪了三下，一只丧尸随即转过头。\n放轻脚步，观察街巷。那道回应，究竟是在求救，还是在引你过去？' },
      { id: 'shelter', title: '七号避难所', entryCopy: '铁门虚掩，门框留着抓痕，避难广播仍在循环。\n你喊了一声，楼内回应的却是拖拽声与低吼。\n先看清院内的动静，再决定是否深入。这里的危险，或许早已越过围栏。' },
      { id: 'subway', title: '末班回响', entryCopy: '停运的车站突然响起乘车广播。\n列车灯亮起，一道僵硬的人影立在车窗之后，缓缓转向你的手电。\n停下来，辨清声音与退路。这座车站里，仍有什么在等待乘客。' },
    ],
  },
];

const themeOrder = ['shanhai', 'fantasy', 'wuxia', 'qing', 'apocalypse', 'extreme'];
export const dramaThemes = themeOrder.map((id, index) => {
  const authored = authoredThemes.find(theme => theme.id === id);
  const [choiceHeading, ...choices] = authored.choiceCopy.split('\n');
  const branches = authored.branches.map((branch, scene) => {
    const choiceTitle = branch.choiceTitle || branch.title;
    const choice = choices.find(line => line.startsWith(`${choiceTitle}：`));
    const poster = image(`${authored.id}-branch-${String(scene + 1).padStart(2, '0')}`);
    return {
      ...branch, choiceTitle, number: numerals[scene],
      source: authored.id === 'shanhai' ? video(`shanhai-${branch.id}`) : undefined,
      line: choice.slice(choice.indexOf('：') + 1),
      poster, posterAlt: `${authored.title} · ${branch.title}`,
      lines: branch.entryCopy.split('\n'), startScene: scene, targetScene: scene,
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
    cover: image(`${authored.id}-${authored.id === 'qing' ? 'opening' : 'choice'}`),
    choicePoster: image(`${authored.id}-choice`),
    opening: {
      title: authored.title,
      source: authored.id === 'shanhai' ? video('shanhai-opening') : undefined,
      poster: image(`${authored.id}-${authored.id === 'qing' ? 'opening' : 'choice'}`),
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
  const sceneImages = theme.branches.map(item => item.poster);
  return {
    ...base, id: theme.id, providerWorldId: theme.worldId,
    interactiveDrama: true, localDrama: false, themeId: theme.id,
    themeTitle: theme.title, chapter: theme.chapter, title: theme.title,
    short: `${theme.genre}互动剧`, tag: theme.genre, number: theme.number,
    coverImage: theme.cover, image: sceneImages[0], sceneImages,
    sceneArtworkIncludesPlayer: true,
    sceneSource: sceneImages[0], otherSceneSources: sceneImages.slice(1),
    line: branch?.title || theme.title, description: branch?.entryCopy || theme.premise,
    location: theme.title, spots: theme.spots,
    sceneEntryCopies: theme.branches.map(item => item.entryCopy),
    role: theme.role || base.role,
    greeting: branch?.entryCopy || theme.premise,
    // Reuse existing characters and transports, with authored scene images.
    // Wuxia has its own provider identity; no live World ID was supplied.
    sceneReplaySources: undefined, sceneNpcs: undefined,
    ...(theme.id === 'wuxia' ? {
      sceneThemes: undefined, sceneWeathers: ['竹林微风', '大漠风沙', '雨后灯火'],
      conversationFirstFrameSource: undefined,
    } : {}),
    branchId: branch?.id,
    story: {
      background: theme.context, traits: theme.traits || base.story.traits,
      task: branch?.title || theme.title, objective: branch?.entryCopy || theme.premise,
      targetScene: branch?.targetScene ?? 0,
    },
  };
}
