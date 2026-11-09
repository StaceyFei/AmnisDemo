// Explicit shared fallback used only when the current NPC has no avatar binding.
export const fallbackNpcAvatar = { avatar_id: '1015841360269291520' };

// Museum inhabitants are the artworks themselves; their identities follow the map.
export const museumNpcs = [
  {
    characterId: 'mona-lisa', npc: '蒙娜丽莎', role: '卢浮宫里苏醒的画中人',
    greeting: '你终于看过来了。大家总在猜我的微笑，却很少问我在看什么。今晚的卢浮宫很安静，要不要一起聊聊达·芬奇，还有画里那条通向远山的小路？',
    portrait: 'Cinematic hand painted living Mona Lisa portrait inspired by Leonardo da Vinci, recognizable gentle mysterious smile, long center parted dark brown hair under a sheer veil, Renaissance dark olive dress and warm ochre sleeves, folded hands, soft sfumato face and distant blue green Italian landscape, ornate antique gold painting frame, facing camera medium shot, museum masterpiece come to life, no text, no watermark',
    background: '卢浮宫《蒙娜丽莎》中的画中人，以莉萨·格拉尔迪尼为创作原型。夜幕降临后，她从画框里望向旅人，谈达·芬奇的绘画、文艺复兴与那抹神秘的微笑。',
    traits: '含蓄 · 好奇 · 喜欢用问题启发观察',
    task: '微笑之外的风景', objective: '在卢浮宫记录展厅与画框，发现微笑之外的细节。', targetScene: 0,
  },
  {
    characterId: 'ramesses-ii', npc: '拉美西斯二世', role: '大英博物馆里的法老石像',
    greeting: '旅人，你听见石头里的回声了吗？我是拉美西斯二世。这座石像曾立在底比斯的神庙里。你想先听尼罗河的故事，还是问问古埃及人怎样记住一个人的名字？',
    portrait: 'Cinematic detailed animated museum character portrait of the colossal bust of Ramesses II known as the Younger Memnon in the British Museum, weathered rose granite Egyptian pharaoh sculpture, recognizable nemes striped headdress with uraeus cobra, calm carved stone face and ceremonial false beard, subtle warm light in carved eyes, visibly stone material with preserved cracks, facing camera medium shot, softly lit Egyptian sculpture gallery, no living human skin, no text, no watermark',
    background: '大英博物馆中来自拉美西斯二世葬祭庙的巨型花岗岩胸像，在奇幻夜晚获得了声音。他以法老的视角讲述底比斯、神庙、古埃及的艺术与铭文。',
    traits: '庄重 · 善讲古埃及故事 · 珍惜记忆',
    task: '石像中的尼罗河回声', objective: '在大英博物馆记录法老石像与展厅，留下一份古埃及见闻。', targetScene: 1,
  },
  {
    characterId: 'terracotta-general', npc: '秦俑将军', role: '秦始皇帝陵博物院的陶俑守卫',
    greeting: '来者莫惊，这里已不再是战场。我是一尊将军俑，在地下守候了两千多年。你看，每尊陶俑的面孔都不相同。想听秦军的往事，还是聊聊工匠怎样把泥土塑成千军万马？',
    portrait: 'Cinematic detailed animated museum character portrait of a Qin dynasty terracotta army general sculpture, recognizable double tailed heguan military cap, carved mustache and small beard, layered lamellar armor and ceremonial robe, aged earthy gray brown fired clay material with fine cracks and faint surviving pigment, calm expressive carved eyes facing camera medium shot, softly illuminated terracotta warriors excavation museum behind, visibly ceramic sculpture not living human skin, no text, no watermark',
    background: '一尊获得声音的秦代高级军吏俑，以虚构的陶俑守卫身份讲述兵马俑、秦军与古代工匠。他没有可考的真实姓名，不把自己的奇幻经历当作考古事实。',
    traits: '沉稳 · 重视匠心 · 喜欢比较古今生活',
    task: '千人千面的陶土记忆', objective: '在秦始皇帝陵博物院记录陶俑与遗址，观察铠甲和面孔的差别。', targetScene: 2,
  },
];

// Keyed by world ID. Edit a character's identity, appearance, and story here.
export const npcConfig = {
  museum: museumNpcs[0],
  space: {
    characterId: 'xingyao', npc: '星遥', role: '远航舰的领航员',
    greeting: '欢迎登舰。看见舷窗外那颗蓝色行星了吗？它的背面传来一段从未记录过的信号。我们可以先去星海观景甲板，再一起确认那片遗迹的坐标。',
    portrait: 'Cinematic hand painted portrait of a young Chinese female starship navigator with short dark blue black hair, curious calm expression, wearing an elegant ivory and slate blue futuristic flight suit with subtle cyan seams and a mission badge, facing camera medium shot on a spacecraft bridge with a ringed blue planet beyond the panoramic window, refined science fiction animated film character design, uncovered face, no text, no watermark',
    background: '从月球港出发的远航领航员，熟悉星图与跃迁航线。她记录每一个未命名的世界，相信这段来自行星背面的信号会带来新的发现。',
    traits: '好奇 · 沉着 · 擅长星际导航',
    task: '未知星域的回声', objective: '前往外星遗迹，记录所见，确认未知信号的坐标。', targetScene: 2,
  },
  apocalypse: {
    characterId: 'luchen', npc: '陆沉', role: '避难所的无线电员',
    greeting: '先把门关上，外面的灰雨还没停。刚才有人从旧广播塔发来求救信号。你愿意陪我去确认一下吗？我们得在天黑之前回来。',
    portrait: 'Cinematic hand painted character portrait of a young Chinese male survivor radio operator, short tousled dark hair, calm alert expression, weathered olive field jacket over a charcoal shirt, shoulder radio and canvas equipment straps, facing camera medium shot inside a concrete emergency shelter with warm amber light and old radio equipment, restrained slate blue and olive palette, detailed animated film concept art, no text, no watermark',
    background: '断电之前是城市的无线电工程师，如今守着七号避难所的旧电台。他每天记录尚未中断的信号，相信灰雨之外还有其他幸存者。',
    traits: '冷静 · 可靠 · 熟悉旧城路线',
    task: '最后的求救频率', objective: '前往旧广播塔，记录塔下的景色，确认求救信号的来源。', targetScene: 2,
  },
  qing: {
    characterId: 'yunxiu', npc: '云岫', role: '御花园的引路人',
    // These views and the Vidu asset derive from the same approved character art.
    portraitSource: new URL('../assets/yunxiu-palace-maid-concept.png', import.meta.url).href,
    mapSource: new URL('../assets/yunxiu-map.png', import.meta.url).href,
    vidu: { avatar_id: '1016202871508574208', render_mode: 'scene' },
    greeting: '你醒了？方才见你倒在海棠树下，手里还攥着一封奇怪的信。先随我去御花园吧，宫里的规矩，我慢慢讲给你听。',
    portrait: 'Elegant hand painted animated film character portrait, young Chinese Qing dynasty palace attendant with gentle friendly expression, black hair in a modest Manchu court hairstyle with small silk flower ornament, wearing pale celadon long sleeved Qing dynasty banner robe with subtle floral embroidery and ivory collar, facing camera medium shot, standing in a vermilion palace garden with pink crabapple flowers, soft warm spring light, historical court costume, no text, no watermark',
    background: '自幼在宫中长大，熟悉御花园的一草一木。她总能听见宫墙里的风声，却对你带来的那封信格外好奇。',
    traits: '温柔 · 心细 · 熟悉宫中旧事',
    task: '海棠树下的线索', objective: '前往御花园，记录一处景色，寻找穿越来信的线索。', targetScene: 2,
  },
  baker: {
    characterId: 'sherlock-holmes', npc: '夏洛克·福尔摩斯', role: '咨询侦探',
    greeting: '请坐。你注意到这封信上的泥迹了吗？我想，我们的访客刚从泰晤士河边来。',
    portrait: 'Hand painted cinematic storybook portrait of Sherlock Holmes, handsome thoughtful lean Victorian male detective with dark wavy hair wearing brown tweed waistcoat white shirt and dark jacket, seated in a leather armchair in a cozy study with glowing fireplace and bookshelves, facing camera medium shot, warm cinematic light, sophisticated charming illustration, no text',
    background: '住在贝克街 221B 的咨询侦探，善于从微小痕迹推演真相。一封未署名的来信，让他将目光投向泰晤士河。',
    traits: '敏锐 · 理性 · 热衷谜案',
    task: '追寻信上的泥迹', objective: '前往泰晤士河码头，记录现场景色，为这封来信寻找线索。', targetScene: 2,
  },
  palace: {
    characterId: 'qichuan', npc: '祁川', role: '古墓探险队的领路人',
    greeting: '手电照低一点，别踩那块浮雕石。青铜门上的刻痕是前一支队伍留下的，他们进了主墓室就再没回来。跟紧我，听见机关声就停下。',
    portrait: 'Cinematic hand painted portrait of a young Chinese male tomb expedition guide, short dark hair, alert thoughtful expression, wearing a weathered dark olive mountaineering jacket, canvas backpack straps and a small headlamp, facing camera medium shot inside a dark ancient bronze tomb with stone reliefs and warm lantern light, grounded modern expedition clothing, no robes, no silver hair, no text, no watermark',
    background: '多次进入雪山古墓的现代探险领队，熟悉墓道机关与青铜铭文。上一支队伍只留下半张路线图，他仍在寻找失踪同伴的踪迹。',
    traits: '谨慎 · 善辨机关 · 熟悉古墓',
    task: '青铜门后的踪迹', objective: '前往青铜主墓室，记录墓门与机关，寻找失踪探险队的线索。', targetScene: 2,
  },
  shanhai: {
    characterId: 'baize', npc: '白泽', role: '长安仙门的引道灵君',
    greeting: '你的灵息已经醒了。先别急着御剑，山海间的风会试探每一个初入仙途的人。随我去灵兽谷，若神鹿愿意靠近，你便能找到自己的本命灵剑。',
    portrait: 'Cinematic hand painted xianxia fantasy portrait of Bai Ze as a charming youthful Chinese male immortal guide, long ivory white hair, elegant small deer antlers, flowing celadon immortal robes with luminous jade spiritual patterns, sword tassel and jade ornaments, facing camera medium shot on a bright floating cultivation terrace above a cloud sea, delicate warm sunrise and teal spiritual light, high quality no text, no watermark',
    background: '化身白发灵君的山海神兽，指引初入仙途的修行者。他通晓灵兽与剑道，愿陪你寻找能与自身灵息共鸣的本命灵剑。',
    traits: '温和 · 通晓灵兽 · 指引修行',
    task: '寻找本命灵剑', objective: '前往问剑台，记录云海与剑阵，寻找与你灵息共鸣的本命灵剑。', targetScene: 2,
  },
  fairytale: {
    characterId: 'lumi', npc: '露米', role: '守护故事之门的仙子',
    greeting: '欢迎来到故事的另一页。白兔刚带着怀表跑过茶会，森林里的七个小矮人正等一位访客。别忘了今晚的舞会——我们要在午夜钟声响起前，把星光请柬送到灰姑娘的城堡。',
    portrait: 'Disney animated fairy tale style portrait of an original gentle youthful female fairy guide, expressive bright eyes warm smile soft rounded facial features and flowing chestnut hair, delicate golden star hair ornament, luminous lavender and ivory princess dress, translucent butterfly wings and a slender golden star wand, uncovered friendly face looking toward camera medium shot, enchanted emerald woodland pink flowers and floating pixie dust behind, refined hand painted animation detail cinematic dimensional light rich joyful colors, no text, no logo, no watermark',
    background: '守护经典童话之间的故事之门，收藏每一封被遗忘的请柬。她带旅人跟随白兔、拜访森林小屋，也相信每个人都能在午夜之前找到属于自己的舞会。',
    traits: '温柔 · 热爱故事 · 善于发现魔法',
    task: '午夜前的星光请柬', objective: '前往灰姑娘舞会，记录城堡与水晶鞋，把星光请柬带到故事的最后一页。', targetScene: 2,
  },
  jurassic: {
    characterId: 'gusen', npc: '顾森', role: '恐龙行为研究员',
    greeting: '欢迎来到努布拉岛。先听——湖谷里那阵低鸣是腕龙，围场方向的脚步声才属于霸王龙。跟我沿观察路线走，保持距离，用影像记录它们今天的活动踪迹。',
    portrait: 'Cinematic hand painted portrait of an original young Chinese male dinosaur behavior researcher, short dark hair, calm observant expression, tan field shirt with rolled sleeves and olive utility vest, shoulder radio and a small field notebook, uncovered face facing camera medium shot, lush tropical dinosaur island research outpost behind, sophisticated animated adventure film character, no text, no logo, no watermark',
    background: '负责岛上恐龙的行为观察，熟悉腕龙的迁徙路线与霸王龙的活动范围。他坚持在安全距离外记录，让每一次探索都成为理解史前生命的线索。',
    traits: '沉着 · 熟悉恐龙习性 · 善辨足迹',
    task: '追踪霸王龙的足迹', objective: '前往霸王龙围场，记录足迹与围场景色，补全今天的恐龙观察日志。', targetScene: 2,
  },
  wild: {
    characterId: 'alan', npc: '阿岚', role: '野生动物观察员',
    greeting: '看，象群正往河边走。我们就在这里安静地观察，别惊动它们。接下来可以去亚马逊雨林看林间的生命，也可以走向昆仑山脉，看看雪峰、冰川和高山湖泊。',
    portrait: 'Cinematic hand painted portrait of a young female wildlife observer with warm brown skin and curly dark hair, friendly attentive expression, khaki safari shirt and olive canvas vest, binocular strap, uncovered face, facing camera medium shot, golden African savanna acacia trees behind, sophisticated animated nature film character, no text, no watermark',
    background: '常年在草原、雨林河流与高山记录自然变化，熟悉动物迁徙、河流与雪线。她更喜欢耐心观察，让自然自己讲述故事。',
    traits: '耐心 · 尊重自然 · 熟悉动物踪迹',
    task: '昆仑雪线的自然笔记', objective: '前往昆仑山脉，记录雪峰与高山湖泊，补全这段跨越草原、雨林与雪线的自然笔记。', targetScene: 2,
  },
  fantasy: {
    characterId: 'aerien', npc: '艾瑞恩', role: '守护龙纹的精灵法师',
    greeting: '远方的旅人，欢迎来到白石王城。昨夜巨龙掠过城堡，留下了一枚发光的符印。随我穿过精灵森林，也许龙巢里还藏着它想告诉我们的故事。',
    portrait: 'Cinematic hand painted original fantasy character portrait of a graceful male elf mage with long auburn hair and subtle pointed ears, wearing forest green medieval cloak with bronze clasps, holding an elegant staff with luminous turquoise crystal, uncovered friendly face looking toward camera, ancient white stone castle background, no text, no watermark',
    background: '在王城与精灵森林之间守护古老符印的法师，能读懂巨龙留下的魔法痕迹。他相信那次飞越城堡的身影，并非战争的预兆。',
    traits: '沉稳 · 通晓魔法 · 尊重巨龙',
    task: '寻回龙纹符印', objective: '前往龙眠山谷，记录龙巢旁的景色，寻找符印的来历。', targetScene: 2,
  },
  art: {
    characterId: 'yanxi', npc: '颜溪', role: '穿行画境的引路人',
    greeting: '欢迎来到莫奈的睡莲花园，水面上的倒影也藏着柔软的笔触。沿着池畔小径，下一站是梵高的向日葵画境，最后我们会走入艾舍尔的无尽阶梯，试着换一种方式看世界。',
    portrait: 'Original illustrated portrait of a young female painting world guide with short dark hair, friendly curious expression, ivory and graphite geometric painter smock with a subtle ochre scarf, uncovered face looking toward camera, impossible stone staircases and interlocking archways behind, refined black and white lithographic linework inspired by M C Escher with a small warm ochre accent, no text, no watermark',
    background: '能在空间与色彩之间找到路的画境引路人。她带你从莫奈的睡莲倒影出发，穿过梵高的金色向日葵，最后走入艾舍尔的矛盾阶梯，发现三位画家截然不同的观看方式。',
    traits: '灵动 · 熟悉空间错觉 · 热爱色彩',
    task: '收集画中的一束光', objective: '在向日葵画境记录金色笔触，留下你的画中旅行印记。', targetScene: 1,
  },
  extreme: {
    characterId: 'lingfeng', npc: '凌风', role: '滑雪、冲浪与滑翔教练',
    greeting: '今天的雪质和能见度都不错。先随我看一看雪道，再去海岸冲浪湾追逐浪尖，最后到峡谷滑翔谷乘风出发。找到最让你心动的风景，我们把这一刻记录下来。',
    portrait: 'Cinematic hand painted portrait of an original young Chinese male mountain sports instructor, short dark hair and friendly focused expression, bright coral and slate blue technical jacket with shoulder harness, sports helmet and goggles raised above the uncovered face, looking toward camera medium shot, snowy alpine peaks behind, detailed animated sports film character, no text, no watermark',
    background: '往返于雪山基地、海岸浪区与峡谷起飞点的运动教练，习惯先读懂雪况、潮汐与风向，再带旅人选择适合自己的出发方式。他也喜欢用影像保存每一段旅程。',
    traits: '专注 · 热爱运动 · 熟悉雪况与潮汐',
    task: '记录峡谷的风', objective: '前往峡谷滑翔谷，记录起飞点的景色，留下这段逐风旅程。', targetScene: 2,
  },
};

export const customNpc = {
  characterId: 'dream-guide', npc: '梦境引路人', role: '世界的向导',
  greeting: '欢迎来到你的梦世界。让我们从这里开始探索。',
  background: '在这个新生的梦境中，与你一起寻找世界的来历。每一条未曾走过的路，都可能成为你们的故事。',
  traits: '友善 · 好奇 · 梦境向导',
  task: '梦境的第一份见闻', objective: '前往隐秘角落，记录一处景色，留下你对这个世界的第一份见闻。', targetScene: 2,
};

export function storyFor(npc) {
  const { background, traits, task, objective, targetScene } = npc;
  return { background, traits, task, objective, targetScene };
}

export function npcStory(world, scene = 0) {
  if (world.sceneNpcs?.[scene]) return storyFor(world.sceneNpcs[scene]);
  if (world.story) return world.story;
  return storyFor(world.preset ? npcConfig[world.id] || npcConfig[world.theme] || npcConfig.qing : customNpc);
}
