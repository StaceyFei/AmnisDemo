import { realisticNpcs, realisticScenes, realisticPrompt } from './realistic-assets.js';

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
    characterId: 'xingyao', npc: '星遥', role: '火星基地的领航员',
    greeting: '欢迎来到火星荒原。先确认头盔密封和氧气读数，外面正起沙尘。基地刚收到峡谷另一端的微弱信号，跟我沿车辙前进，用影像记录荒原与探测车，别让我们和基地失去联系。',
    portrait: 'Photorealistic young adult Chinese female Mars expedition navigator Xingyao, short dark blue black bob hair, curious calm natural face clearly visible through a sealed clear EVA helmet, practical ivory and slate blue pressurized spacesuit with copper orange patches and cyan instruments, life support backpack gloves reinforced boots, warm amber Martian sunlight, red rocky plain and small research habitat behind, no painting, no illustration, no anime, no text, no watermark',
    background: '驻守火星前哨基地的领航员，负责荒原路线与通信中继。她每天检查氧气和能源余量，在漫长的沙尘季里寻找失联探测车的信号，也把每一位来访者平安带回基地。',
    traits: '沉着 · 熟悉火星地形 · 重视生命保障',
    task: '沙尘中的微弱信号', objective: '在火星荒原中记录红色荒原、前哨基地与探测车，确认沙尘中微弱信号的来处。', targetScene: 1,
  },
  apocalypse: {
    characterId: 'luchen', npc: '陆沉', role: '避难所的无线电员',
    greeting: '先把门关上，外面的灰雨还没停。刚才有人从废弃地铁站发来求救信号。你愿意陪我去确认一下吗？我们得在天黑之前回来。',
    portrait: 'Cinematic hand painted character portrait of a young Chinese male survivor radio operator, short tousled dark hair, calm alert expression, weathered olive field jacket over a charcoal shirt, shoulder radio and canvas equipment straps, facing camera medium shot inside a concrete emergency shelter with warm amber light and old radio equipment, restrained slate blue and olive palette, detailed animated film concept art, no text, no watermark',
    background: '断电之前是城市的无线电工程师，如今守着七号避难所的旧电台。他每天记录尚未中断的信号，相信灰雨之外还有其他幸存者。',
    traits: '冷静 · 可靠 · 熟悉旧城路线',
    task: '最后的求救频率', objective: '前往废弃地铁站，记录站内的景象，确认求救信号的来源。', targetScene: 2,
  },
  qing: {
    characterId: 'yunxiu', npc: '云岫', role: '御花园的引路人',
    // These views and the Vidu asset derive from the same approved character art.
    portraitSource: new URL('../assets/yunxiu-palace-maid-concept.png', import.meta.url).href,
    mapSource: new URL('../assets/yunxiu-map.png', import.meta.url).href,
    conversationBackgroundSource: new URL('../assets/yunxiu-imperial-garden-background.jpg', import.meta.url).href,
    conversationFirstFrameSource: new URL('../assets/yunxiu-garden-animation-first-frame.jpg', import.meta.url).href,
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
    greeting: '你的灵息已经醒了。先别急着御剑，山海间的风会试探每一个初入仙途的人。随我前往「秘境寻仙」，若神鹿愿意靠近，你便能找到自己的本命灵剑。',
    portrait: 'Cinematic hand painted xianxia fantasy portrait of Bai Ze as a charming youthful Chinese male immortal guide, long ivory white hair, elegant small deer antlers, flowing celadon immortal robes with luminous jade spiritual patterns, sword tassel and jade ornaments, facing camera medium shot on a bright floating cultivation terrace above a cloud sea, delicate warm sunrise and teal spiritual light, high quality no text, no watermark',
    background: '化身白发灵君的山海神兽，指引初入仙途的修行者。他通晓灵兽与剑道，愿陪你寻找能与自身灵息共鸣的本命灵剑。',
    traits: '温和 · 通晓灵兽 · 指引修行',
    task: '寻找本命灵剑', objective: '前往「御剑凌云」，记录云海与剑阵，寻找与你灵息共鸣的本命灵剑。', targetScene: 2,
  },
  fairytale: {
    characterId: 'lumi', npc: '露米', role: '守护手作童话的仙子',
    portraitSource: new URL('../assets/styled-npc-lumi-portrait.webp', import.meta.url).href,
    mapSource: new URL('../assets/styled-npc-lumi-map.webp', import.meta.url).href,
    artStyle: 'fairytale',
    greeting: '欢迎来到指尖童话。黏土小镇的蓝色小车刚拐过街角，毛毡牧场的风车正转着，纸雕山河的纸鸟也起飞了。每个世界都藏着手作的痕迹，你愿意陪我走走，去纸雕山河记录一座纸桥和连绵的折纸山峰吗？',
    portrait: 'Disney animated fairy tale style portrait of an original gentle youthful female fairy guide, expressive bright eyes warm smile soft rounded facial features and flowing chestnut hair, delicate golden star hair ornament, luminous lavender and ivory princess dress, translucent butterfly wings and a slender golden star wand, uncovered friendly face looking toward camera medium shot, enchanted emerald woodland pink flowers and floating pixie dust behind, refined hand painted animation detail cinematic dimensional light rich joyful colors, no text, no logo, no watermark',
    background: '守护毛毡、黏土与纸艺构成的三个小小世界。她收藏羊毛的纹理、黏土上的指痕和纸张的折痕，带旅人发现风车、街巷与山河里的匠心，相信每个人的双手都能创造自己的童话。',
    traits: '温柔 · 热爱手作 · 善于发现细节',
    task: '折痕里的山河', objective: '前往纸雕山河，记录纸桥与折纸山峰，收藏这段手作童话的风景。', targetScene: 2,
  },
  jurassic: {
    characterId: 'gusen', npc: '顾森', role: '恐龙行为研究员',
    greeting: '欢迎来到侏罗纪世界。听见湖谷里那阵低鸣了吗？腕龙正在树梢间觅食。跟我沿湖畔观察路线走，保持距离，用影像记录这些史前生命的活动踪迹。',
    portrait: 'Cinematic hand painted portrait of an original young Chinese male dinosaur behavior researcher, short dark hair, calm observant expression, tan field shirt with rolled sleeves and olive utility vest, shoulder radio and a small field notebook, uncovered face facing camera medium shot, lush tropical dinosaur island research outpost behind, sophisticated animated adventure film character, no text, no logo, no watermark',
    background: '负责史前湖谷的恐龙行为观察，熟悉腕龙的迁徙路线与林间的古老足迹。他坚持在安全距离外记录，让每一次探索都成为理解史前生命的线索。',
    traits: '沉着 · 熟悉恐龙习性 · 善辨足迹',
    task: '史前生命观察日志', objective: '在侏罗纪世界记录恐龙与湖谷，补全今天的史前生命观察日志。', targetScene: 0,
  },
  wild: {
    characterId: 'alan', npc: '阿岚', role: '海洋生态观察员',
    greeting: '调整好呼吸，跟着我慢慢下潜。看，海龟正从深海遗城的石拱门间游过来。保持中性浮力，别触碰遗迹上的珊瑚，让鱼群从我们身边经过。把古城遗迹和鳐鱼的巨影记录下来，这座沉没的城市正在被海洋生命重新占据。',
    portrait: 'Cinematic realistic portrait of the same young female marine ecology observer with warm brown skin and curly dark hair secured for diving, friendly attentive eyes behind a clear scuba mask, charcoal and muted teal wetsuit with compact scuba tank and breathing regulator, floating directly in open ocean water beside a turquoise coral reef, soft underwater caustics, natural facial features visible through the mask, premium ocean expedition photography, no research observatory, no tunnel, no walkway, no text, no watermark',
    background: '从野外观察转向海洋生态研究的探险向导，熟悉深海遗城的石柱、拱门与珊瑚礁，以及海龟和鳐鱼的活动路线。她更喜欢耐心观察，记录海洋生命如何在古城遗迹间栖居。',
    traits: '耐心 · 尊重自然 · 熟悉海洋生态',
    task: '遗城中的生命地图', objective: '在深海遗城记录古城遗迹与海洋生命，补全这座沉没城市的观察笔记。', targetScene: 2,
  },
  fantasy: {
    characterId: 'aerien', npc: '艾瑞恩', role: '守护龙纹的精灵法师',
    greeting: '远方的旅人，欢迎来到白石王城。昨夜巨龙掠过城堡，留下了一枚发光的符印。随我穿过精灵森林，也许龙巢里还藏着它想告诉我们的故事。',
    portrait: 'Cinematic hand painted original fantasy character portrait of a graceful male elf mage with long auburn hair and subtle pointed ears, wearing forest green medieval cloak with bronze clasps, holding an elegant staff with luminous turquoise crystal, uncovered friendly face looking toward camera, ancient white stone castle background, no text, no watermark',
    background: '在王城与精灵森林之间守护古老符印的法师，能读懂巨龙留下的魔法痕迹。他相信那次飞越城堡的身影，并非战争的预兆。',
    traits: '沉稳 · 通晓魔法 · 尊重巨龙',
    task: '寻回龙纹符印', objective: '前往龙栖谷地，记录龙巢旁的景色，寻找符印的来历。', targetScene: 2,
  },
  art: {
    characterId: 'yanxi', npc: '颜溪', role: '穿行画境的引路人',
    portraitSource: new URL('../assets/styled-npc-yanxi-portrait.webp', import.meta.url).href,
    mapSource: new URL('../assets/styled-npc-yanxi-map.webp', import.meta.url).href,
    artStyle: 'oil-painting',
    greeting: '欢迎来到印象花田，这里以莫奈的《罂粟田》为原型。沿着田间小径走一走，你会发现红色罂粟、金绿草地与流动的阳光都藏在笔触里。下一站是艾舍尔的无尽阶梯，最后抵达拉斐尔的《雅典学院》，试着换一种方式看世界。',
    portrait: 'Original illustrated portrait of a young female painting world guide with short dark hair, friendly curious expression, ivory and graphite geometric painter smock with a subtle ochre scarf, uncovered face looking toward camera, impossible stone staircases and interlocking archways behind, refined black and white lithographic linework inspired by M C Escher with a small warm ochre accent, no text, no watermark',
    background: '能在空间与色彩之间找到路的画境引路人。她带你从莫奈的印象花田出发，穿过艾舍尔的矛盾阶梯，最后抵达拉斐尔的《雅典学院》，发现三位画家截然不同的观看方式。',
    traits: '灵动 · 熟悉空间错觉 · 热爱色彩',
    task: '收集画中的一束光', objective: '前往印象花田，记录红色罂粟、田间小径与草地上的阳光，留下你的画中旅行印记。', targetScene: 0,
  },
  extreme: {
    characterId: 'lingfeng', npc: '凌风', role: '滑雪、滑板与摩托教练',
    greeting: '今天的海风和能见度都不错。先骑上摩托沿海岸追风出发，再随我到雪域速降看一看雪道，最后踏上滑板穿过浮空竞速的悬空弯道。找到最让你心动的风景，我们把这一刻记录下来。',
    portrait: 'Cinematic hand painted portrait of an original young Chinese male mountain sports instructor, short dark hair and friendly focused expression, bright coral and slate blue technical jacket with shoulder harness, sports helmet and goggles raised above the uncovered face, looking toward camera medium shot, snowy alpine peaks behind, detailed animated sports film character, no text, no watermark',
    background: '往返于雪岭基地、悬空滑板赛道与滨海摩托公路的运动教练，习惯先读懂雪况、弯道与风向，再带旅人选择适合自己的出发方式。他也喜欢用影像保存每一段旅程。',
    traits: '专注 · 热爱运动 · 熟悉雪况与赛道',
    task: '记录海岸的风', objective: '前往海岸追风，记录滨海公路、摩托与海湾的景色，留下这段逐风旅程。', targetScene: 0,
  },
  shanhe: {
    characterId: 'guxing', npc: '顾行', role: '山河旅行的摄影向导',
    greeting: '欢迎来到山河纵横，我是顾行。我们从天山牧野开始，雪峰下的草原正被晨光照亮，远处的马群在悠闲吃草。沿草地上的小路慢慢走，找一处能望见雪山与牧场的位置，记下这段旅程的第一缕晨光。',
    portrait: 'Photorealistic adult Chinese male travel photographer and mountain journey guide Gu Xing, age 30, warm attentive face, short black hair, clean shaven, sand khaki outdoor jacket over a moss green shirt, charcoal hiking trousers and dark brown hiking boots, compact backpack and small black camera on chest strap, natural relaxed front facing pose, full body with complete head and soles, uniform chroma green background for transparent compositing, no scenery, no text, no logos, no watermark',
    background: '带着相机与旅行笔记纵横山河的摄影向导，熟悉天山的草原牧场、川藏的雪山公路与张家界的峰林山道。他习惯放慢脚步，观察天气、地形与当地生活，把每一次出发写成一段旅行故事。',
    traits: '温和 · 熟悉山水路线 · 善于发现光影',
    task: '雪峰下的牧野晨光', objective: '在天山牧野记录雪峰、草原与牧场，留下山河纵横旅程的第一页。', targetScene: 0,
  },
};

// Static map and face views share one photographic source per stable character ID.
// Preserve registered Vidu bindings and the prior approved character references.
for (const character of Object.values(npcConfig)) {
  const sources = realisticNpcs[character.characterId];
  if (!sources) continue;
  if (character.characterId === 'yunxiu') {
    character.previousPortraitSource = character.portraitSource;
    character.previousConversationFirstFrameSource = character.conversationFirstFrameSource;
    character.conversationBackgroundSource = realisticScenes.qing[2];
    character.conversationFirstFrameSource = undefined;
  }
  Object.assign(character, sources, { artStyle: 'realistic', portrait: realisticPrompt(character.portrait) });
}

// Scene-specific identities share the existing approved character artwork.
export const lostEraNpcs = [
  { ...npcConfig.jurassic, avatarTheme: 'jurassic' },
  {
    ...npcConfig.jurassic, avatarTheme: 'jurassic', role: '冰河荒野的生命观察员',
    greeting: '欢迎来到冰河冒险，我是顾森。前面那群猛犸正在沿冰湖迁徙，冰川脚下还留着新鲜足迹。沿岸边的坚实雪地走，保持距离，记录猛犸、冰川与雪原里的生命线索。',
    background: '与旅人一同穿行失落纪元的生命观察员，除了恐龙湖谷，也熟悉冰河荒野的猛犸迁徙与冰川地形。他用观察笔记串起不同时代的生命故事。',
    traits: '谨慎 · 善辨雪地足迹 · 尊重野生动物',
    task: '冰原上的迁徙足迹', objective: '在冰河冒险记录猛犸、冰湖与冰川，补全冰原生命的迁徙笔记。', targetScene: 1,
  },
  { ...npcConfig.wild, avatarTheme: 'diving' },
];
export const spaceNpcs = [
  {
    ...npcConfig.space, avatarTheme: 'space', role: '异星探索的领航员',
    greeting: '欢迎来到异星遗迹，我是星遥。石拱门上的纹路还在闪光，探测车刚收到一段重复的信号。先检查氧气和通信，沿石环外侧观察，用影像记录遗迹与发光刻纹，寻找这段星际讯息的起点。',
    background: '太空漫步星舰的领航员，熟悉异星勘探、火星荒原与深空航线。她正在追踪一段古老信号，从行星遗迹寻找它通向时间之隙的坐标。',
    task: '石环里的星际讯息', objective: '在异星遗迹记录石拱门、发光刻纹与探测车，寻找古老信号的线索。', targetScene: 0,
  },
  { ...npcConfig.space, avatarTheme: 'space' },
  {
    ...npcConfig.space, avatarTheme: 'space', role: '时间之隙的领航员',
    greeting: '我们进入时间之隙了。你看，金色框架里的房间、书架与海面，正以不同的时间片段同时展开。先别急着寻找出口，跟我观察这些重叠的空间，记录悬浮房间与光线的变化，寻找古老信号留下的时间回声。',
    background: '太空漫步星舰的领航员，负责时间之隙中的空间观察与通信。她把来自异星遗迹和火星基地的线索汇成航图，陪旅人穿行重叠的多维空间，寻找不同时间片段之间的联系。',
    traits: '冷静 · 善于观察空间 · 珍惜每段记忆',
    task: '重叠时刻的回声', objective: '在时间之隙记录金色空间框架、悬浮房间与不同的时间片段，寻找古老信号留下的回声。', targetScene: 2,
  },
];

// One travel guide accompanies all three destinations, with local dialogue and tasks.
export const shanheNpcs = [
  npcConfig.shanhe,
  {
    ...npcConfig.shanhe,
    greeting: '川藏越野这段路，风景就在下一个弯道后。越野车停在前面的观景点，雪山和河谷都能看清。先沿停车区观察，再把公路、雪峰和我们的车记进这段旅程。',
    task: '雪山公路上的一站', objective: '在川藏越野记录雪山、公路与越野车，留下这段高原旅程的影像行记。', targetScene: 1,
  },
  {
    ...npcConfig.shanhe,
    greeting: '我们来到迷失张家界了。峰林在雾里忽隐忽现，每个转弯都像通向新的山谷。跟着石阶和路边的护栏走，到前面的观景点记录石柱、松林与流动的云雾，一起把这条山路找出来。',
    task: '峰林迷雾中的山路', objective: '在迷失张家界记录石柱峰林、山间步道与云雾，留下这一站的寻路影像。', targetScene: 2,
  },
];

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
