const safari = 'Cinematic hand painted African savanna exploration landscape, immense golden grassland, elegant acacia tree silhouettes, a herd of elephants and distant giraffes walking beside a winding river, amber sunset and hazy mountains, open foreground trail, beautiful detailed animated nature film scenery, no text, no watermark';
const castle = 'Cinematic hand painted epic western high fantasy landscape, ancient white stone castle with tall towers above a lush emerald valley, arched stone bridge and medieval village, majestic dragon flying across a copper sunset sky, waterfalls and distant mountains, open foreground meadow trail, enchanted adventurous atmosphere, highly detailed fantasy game concept art, no text, no watermark';
const escher = 'Immersive original impossible architectural world inspired by M C Escher, monumental endless staircases connecting in contradictory directions, interlocking stone galleries and archways with multiple gravity orientations, intricate black and white lithographic linework and cross hatching, warm ivory charcoal and graphite palette, mysterious elegant geometric perspective illusion, open foreground staircase landing suitable for walking into the artwork, panoramic composition, original arrangement, no colorful night sky, no stars, no gallery frames, no text, no watermark';
const sunflowers = 'Immersive walkable golden dreamscape inspired by Vincent van Gogh Sunflowers, enormous expressive golden sunflower blooms lining a winding ochre path, warm yellow sky and painted hills, rich textured impasto oil brushstrokes, cobalt accents and radiant amber light, imaginative landscape extending from the famous still life, no gallery frames, no text, no watermark';
const waterLilies = 'Immersive walkable garden inspired by Claude Monet Water Lilies, serene lily pond with pink white water lilies, curved Japanese green wooden footbridge, willow reflections and dappled sunlight, impressionist painterly oil brushstrokes and soft pastel greens lavender rose colors, open garden path in foreground, no gallery frames, no text, no watermark';
const snow = 'Cinematic hand painted extreme sports alpine landscape, vast pristine ski slopes high in snowy mountains, groomed winding ski trail and ski lift, colorful tiny paraglider canopy gliding over a distant valley, crisp blue sky and brilliant morning sunlight, open foreground snow ridge, immersive athletic adventure atmosphere, detailed animated film scenery, no text, no watermark';

export const expansionWorlds = [
  {
    id: 'fairytale', title: '童话秘境', english: 'ONCE UPON A WONDER', short: '迪士尼童话', tag: '梦幻童话', number: '12', color: '#7396bb', light: '#f2e7f0',
    line: '翻过故事的第一页，走进你的从前。', description: '跟随白兔走入爱丽丝的仙境，拜访白雪公主的森林小屋。<br>午夜钟声响起前，去参加灰姑娘的星光舞会。',
    location: '故事之森 · 爱丽丝仙境', weather: '午后微光 · 23°C', sceneWeathers: ['午后微光 · 23°C', '林间晴光 · 20°C', '星夜 · 18°C'],
    npc: '露米', role: '守护故事之门的仙子', greeting: '欢迎来到故事的另一页。白兔刚带着怀表跑过茶会，森林里的七个小矮人正等一位访客。别忘了今晚的舞会——我们要在午夜钟声响起前，把星光请柬送到灰姑娘的城堡。',
    spots: ['爱丽丝仙境', '白雪公主森林', '灰姑娘舞会'], outfit: ['仙境漫游裙', '森林童话斗篷', '星光舞会礼服'], vignette: '白兔的怀表与午夜请柬',
    coverPrompt: 'Disney animated fairy tale style cinematic castle key art, beautiful towering pink and ivory princess castle with many slender sapphire blue conical turrets and golden finials, sweeping white marble bridge over a sparkling turquoise moat, lush emerald gardens and pink flowering trees, luminous peach pink clouds in a brilliant sky blue sunset, elegant golden shooting star arc over the castle and delicate sparkling pixie dust, joyful magical romantic atmosphere, rich jewel colors refined hand painted animation background with soft dimensional lighting, central tall castle filling upper two thirds of narrow vertical portrait composition, darker garden foreground for title, no text, no logo, no watermark',
    prompt: 'Disney classic animated Alice in Wonderland style cinematic environment, enormous vibrant rose pink and lavender mushrooms framing a winding cream garden path, whimsical afternoon tea table with elegant porcelain teapot and colorful mismatched cups, charming white rabbit with a golden pocket watch beside the path, floating playing cards and ornate clock in curling branches, bright emerald and mint green gardens peach sunlight and golden pixie dust, joyful expressive animation shapes refined hand painted textures soft dimensional lighting and luminous saturated colors, central composition readable in a narrow cover crop, no text, no logo, no watermark',
    otherScenePrompts: [
      'Disney classic animated Snow White style enchanted forest landscape, charming curving half timbered cottage with moss covered red terracotta roof and seven small wooden stools outside, golden glowing arched windows, friendly woodland deer songbirds and a bright red apple in a wicker basket, rich emerald trees with pink flowering branches and beautiful sunbeams, open winding garden path, warm welcoming fairytale atmosphere, refined hand painted animation texture expressive rounded forms rich luminous colors and soft dimensional lighting, no text, no logo, no watermark',
      'Disney animated Cinderella style magical midnight ballroom landscape, magnificent pink ivory and sapphire blue princess castle with graceful slender turrets tall glowing arched windows and sweeping marble staircase, luminous crystal slipper on a velvet cushion in foreground, elegant golden pumpkin carriage beside pink roses, clock tower approaching midnight, rich royal blue and lavender night sky sparkling stars and a golden shooting star trail, champagne chandeliers visible through ballroom doors, romantic cinematic animation composition with refined painterly detail soft luminous lighting and jewel colors, open terrace for walking into the story, no text, no logo, no watermark',
    ],
    portrait: 'Disney animated fairy tale style portrait of an original gentle youthful female fairy guide, expressive bright eyes warm smile soft rounded facial features and flowing chestnut hair, delicate golden star hair ornament, luminous lavender and ivory princess dress, translucent butterfly wings and a slender golden star wand, uncovered friendly face looking toward camera medium shot, enchanted emerald woodland pink flowers and floating pixie dust behind, refined hand painted animation detail cinematic dimensional light rich joyful colors, no text, no logo, no watermark',
    player: { appearance: ['仙境旅人', '故事公主', '森林精灵'], accessory: ['不佩戴', '星光魔法杖', '珍珠蝴蝶结'] },
    story: { background: '守护经典童话之间的故事之门，收藏每一封被遗忘的请柬。她带旅人跟随白兔、拜访森林小屋，也相信每个人都能在午夜之前找到属于自己的舞会。', traits: '温柔 · 热爱故事 · 善于发现魔法', task: '午夜前的星光请柬', objective: '前往灰姑娘舞会，记录城堡与水晶鞋，把星光请柬带到故事的最后一页。', targetScene: 2 },
  },
  {
    id: 'jurassic', title: '侏罗纪公园', english: 'LIFE FINDS A WAY', short: '恐龙秘境', tag: '史前探险', number: '11', color: '#63754b', light: '#edf0da',
    line: '穿过那扇门，听见史前大地的心跳。', description: '热带岛屿的公园大门缓缓打开，腕龙从湖畔抬起长颈。<br>沿着丛林里的车辙，寻找霸王龙留下的巨大足迹。',
    location: '努布拉岛 · 公园大门', weather: '薄雾 · 27°C', sceneWeathers: ['薄雾 · 27°C', '晴暖 · 29°C', '雷雨将至 · 25°C'],
    npc: '顾森', role: '恐龙行为研究员', greeting: '欢迎来到努布拉岛。先听——湖谷里那阵低鸣是腕龙，围场方向的脚步声才属于霸王龙。跟我沿观察路线走，保持距离，用影像记录它们今天的活动踪迹。',
    spots: ['公园大门', '腕龙湖谷', '霸王龙围场'], outfit: ['公园探险服', '古生物研究装', '丛林巡护服'], vignette: '丛林深处的史前巨影',
    prompt: 'Cinematic Jurassic Park inspired tropical dinosaur island, monumental weathered stone park entrance pillars with open timber gates, a magnificent anatomically accurate Tyrannosaurus rex standing beyond the gates in misty prehistoric jungle, massive muscular hind legs long balancing tail and powerful head, lush tree ferns and palms, distant volcanic mountain, shafts of warm amber morning light through emerald foliage, immersive eye level exploration trail in foreground, beautiful detailed premium animated adventure film background, dinosaur centered and clearly visible in narrow vertical cover crop, no people, no text, no logo, no watermark, no gore',
    otherScenePrompts: [
      'Cinematic Jurassic Park inspired prehistoric tropical lake valley, majestic anatomically accurate Brachiosaurus with an extremely long upright neck browsing tall trees beside a luminous turquoise lake, smaller herd in the distance, lush tree ferns and palms, hazy volcanic peaks and waterfalls, warm golden sunlight, open grassy observation path in foreground, beautiful detailed animated dinosaur adventure film background, no text, no watermark, no gore',
      'Cinematic Jurassic Park inspired Tyrannosaurus observation enclosure on a tropical island, imposing anatomically accurate Tyrannosaurus rex walking near giant muddy footprints, long balancing tail muscular hind legs and tiny two fingered forelimbs, weathered steel fence posts and a parked olive expedition jeep to one side, lush ancient ferns, dramatic storm clouds with a shaft of amber light, safe observation platform in foreground, highly detailed animated adventure film background, no people, no text, no watermark, no gore',
    ],
    portrait: 'Cinematic hand painted portrait of an original young Chinese male dinosaur behavior researcher, short dark hair, calm observant expression, tan field shirt with rolled sleeves and olive utility vest, shoulder radio and a small field notebook, uncovered face facing camera medium shot, lush tropical dinosaur island research outpost behind, sophisticated animated adventure film character, no text, no logo, no watermark',
    player: { appearance: ['岛屿探险者', '古生物学者', '恐龙巡护员'], accessory: ['不佩戴', '琥珀吊坠', '肩挂对讲机'] },
    story: { background: '负责岛上恐龙的行为观察，熟悉腕龙的迁徙路线与霸王龙的活动范围。他坚持在安全距离外记录，让每一次探索都成为理解史前生命的线索。', traits: '沉着 · 熟悉恐龙习性 · 善辨足迹', task: '追踪霸王龙的足迹', objective: '前往霸王龙围场，记录足迹与围场景色，补全今天的恐龙观察日志。', targetScene: 2 },
  },
  {
    id: 'wild', title: '野性呼唤', english: 'ANSWER THE CALL OF THE WILD', short: '旷野之息', tag: '自然探索', number: '07', color: '#8c6e38', light: '#efe8d7',
    line: '跟随风与河流，走进大地的心跳。', description: '从非洲草原的象群，到亚马逊雨林的晨雾，再到昆仑雪峰。<br>穿过三种截然不同的自然，感受旷野的呼吸。',
    location: '非洲 · 草原营地', weather: '晴暖 · 28°C', sceneWeathers: ['晴暖 · 28°C', '湿热 · 30°C', '高山晴冷 · −6°C'], npc: '阿岚', role: '野生动物观察员', greeting: '看，象群正往河边走。我们就在这里安静地观察，别惊动它们。接下来可以去亚马逊雨林看林间的生命，也可以走向昆仑山脉，看看雪峰、冰川和高山湖泊。',
    spots: ['非洲大草原', '亚马逊雨林', '昆仑山脉'], outfit: ['草原探险服', '雨林徒步装', '高山防寒服'], vignette: '从草原与雨林，走向昆仑雪峰',
    prompt: safari, otherScenePrompts: [
      'Cinematic hand painted Amazon river expedition landscape, broad winding turquoise river through dense lush tropical rainforest, enormous kapok trees and hanging vines, small wooden canoe moored at an open riverbank, red macaws and distant pink river dolphin, morning mist and warm humid sunlight, beautiful detailed animated nature film scenery, no text, no watermark',
      'Cinematic hand painted Kunlun mountain range nature exploration landscape, immense rugged snow covered peaks and ancient glaciers above a luminous turquoise alpine lake, sparse golden brown high altitude grass and rocky moraine trail in open foreground, a few wild yaks near the lake, crisp pale blue sky and clear cold morning light, vast remote majestic wilderness, realistic geography and natural mountain scenery, beautiful detailed animated nature film background, no tropical rainforest, no temples, no floating palaces, no text, no watermark',
    ],
    portrait: 'Cinematic hand painted portrait of a young female wildlife observer with warm brown skin and curly dark hair, friendly attentive expression, khaki safari shirt and olive canvas vest, binocular strap, uncovered face, facing camera medium shot, golden African savanna acacia trees behind, sophisticated animated nature film character, no text, no watermark',
    player: { appearance: ['草原观察者', '雨林探险家', '高山旅行者'], accessory: ['不佩戴', '观察望远镜', '户外指南针'] },
    story: { background: '常年在草原、雨林河流与高山记录自然变化，熟悉动物迁徙、河流与雪线。她更喜欢耐心观察，让自然自己讲述故事。', traits: '耐心 · 尊重自然 · 熟悉动物踪迹', task: '昆仑雪线的自然笔记', objective: '前往昆仑山脉，记录雪峰与高山湖泊，补全这段跨越草原、雨林与雪线的自然笔记。', targetScene: 2 },
  },
  {
    id: 'fantasy', title: '中土世界', english: 'WHERE DRAGONS GUARD THE DAWN', short: '龙与魔法', tag: '史诗奇幻', number: '08', color: '#655b81', light: '#e9e5ef',
    line: '穿过城堡的门，听见巨龙的低语。', description: '古老城堡守着群山，精灵的灯火在森林深处闪烁。<br>一枚失落的龙纹符印，将你引向魔法与传说。',
    location: '中土 · 白石王城', weather: '暮晴 · 16°C', npc: '艾瑞恩', role: '守护龙纹的精灵法师', greeting: '远方的旅人，欢迎来到白石王城。昨夜巨龙掠过城堡，留下了一枚发光的符印。随我穿过精灵森林，也许龙巢里还藏着它想告诉我们的故事。',
    spots: ['白石王城', '精灵森林', '龙眠山谷'], outfit: ['王城旅装', '精灵法袍', '龙纹轻甲'], vignette: '城堡上空的龙纹符印',
    prompt: castle, otherScenePrompts: [
      'Cinematic hand painted western high fantasy enchanted elven forest, towering ancient trees with elegant lanterns and pale stone archways, luminous turquoise stream and glowing fireflies, distant wooden elven homes among branches, open mossy foreground trail, emerald and antique gold palette, magical epic game concept art, no text, no watermark',
      'Cinematic hand painted western high fantasy dragon valley, majestic emerald dragon resting peacefully beside weathered castle ruins and an ancient carved stone altar, dramatic mountain cliffs and amber mist, open grassy foreground trail, grand magical atmosphere, elegant detailed animated fantasy film scenery, no gore, no text, no watermark',
    ],
    portrait: 'Cinematic hand painted original fantasy character portrait of a graceful male elf mage with long auburn hair and subtle pointed ears, wearing forest green medieval cloak with bronze clasps, holding an elegant staff with luminous turquoise crystal, uncovered friendly face looking toward camera, ancient white stone castle background, no text, no watermark',
    player: { appearance: ['王城游侠', '精灵法师', '龙裔守卫'], accessory: ['不佩戴', '龙纹符印', '魔法水晶'] },
    story: { background: '在王城与精灵森林之间守护古老符印的法师，能读懂巨龙留下的魔法痕迹。他相信那次飞越城堡的身影，并非战争的预兆。', traits: '沉稳 · 通晓魔法 · 尊重巨龙', task: '寻回龙纹符印', objective: '前往龙眠山谷，记录龙巢旁的景色，寻找符印的来历。', targetScene: 2 },
  },
  {
    id: 'art', title: '名画漫游', english: 'STEP INSIDE THE BRUSHSTROKES', short: '画中奇旅', tag: '艺术漫游', number: '09', color: '#638e86', light: '#e4eee1',
    line: '沿着睡莲倒影，越过画布的边缘。', description: '莫奈的睡莲映着柔光，梵高的向日葵盛放。<br>最后走入艾舍尔的无尽阶梯，在三位画家的世界里自由漫游。',
    location: '画境 · 睡莲花园', weather: '画境 · 静谧', npc: '颜溪', role: '穿行画境的引路人', greeting: '欢迎来到莫奈的睡莲花园，水面上的倒影也藏着柔软的笔触。沿着池畔小径，下一站是梵高的向日葵画境，最后我们会走入艾舍尔的无尽阶梯，试着换一种方式看世界。',
    spots: ['睡莲花园', '向日葵画境', '无尽阶梯'], outfit: ['睡莲漫游装', '金色画境衣', '黑白几何衣'], vignette: '莫奈的柔光睡莲',
    prompt: waterLilies, otherScenePrompts: [
      sunflowers,
      escher,
    ],
    portrait: 'Original illustrated portrait of a young female painting world guide with short dark hair, friendly curious expression, ivory and graphite geometric painter smock with a subtle ochre scarf, uncovered face looking toward camera, impossible stone staircases and interlocking archways behind, refined black and white lithographic linework inspired by M C Escher with a small warm ochre accent, no text, no watermark',
    player: { appearance: ['画中旅人', '印象派画家', '逐光收藏家'], accessory: ['不佩戴', '调色盘胸饰', '画笔挂饰'] },
    story: { background: '能在空间与色彩之间找到路的画境引路人。她带你从莫奈的睡莲倒影出发，穿过梵高的金色向日葵，最后走入艾舍尔的矛盾阶梯，发现三位画家截然不同的观看方式。', traits: '灵动 · 熟悉空间错觉 · 热爱色彩', task: '收集画中的一束光', objective: '在向日葵画境记录金色笔触，留下你的画中旅行印记。', targetScene: 1 },
  },
  {
    id: 'extreme', title: '极限征途', english: 'CHASE THE WIND AND RIDE THE WAVES', short: '逐风逐浪', tag: '极限运动', number: '10', color: '#397f9a', light: '#e0edf2',
    line: '从雪山到海岸，追逐风与浪。', description: '滑过雪线，踏上浪尖，沿峡谷乘风滑翔。<br>把每一次出发，变成值得回望的瞬间。',
    location: '阿尔卑斯 · 雪山基地', weather: '晴雪 · −8°C', sceneWeathers: ['晴雪 · −8°C', '海风晴暖 · 26°C', '谷风晴朗 · 17°C'], npc: '凌风', role: '滑雪、冲浪与滑翔教练', greeting: '今天的雪质和能见度都不错。先随我看一看雪道，再去海岸冲浪湾追逐浪尖，最后到峡谷滑翔谷乘风出发。找到最让你心动的风景，我们把这一刻记录下来。',
    spots: ['雪山滑雪场', '海岸冲浪湾', '峡谷滑翔谷'], outfit: ['雪山滑雪服', '海岸冲浪服', '轻翼滑翔服'], vignette: '从雪线出发，追逐风与浪',
    prompt: snow, otherScenePrompts: [
      'Cinematic hand painted surfing adventure landscape, magnificent curling turquoise ocean wave with luminous translucent water and white sea spray, sunlit golden sand beach and a cream coral surfboard resting beside the shoreline in foreground, distant coastal cliffs and palms, clear bright blue sky and warm summer sunlight, immersive eye level seaside exploration composition, exhilarating beautiful detailed animated sports film background, no aircraft, no parachutes, no snow, no text, no watermark',
      'Cinematic hand painted paragliding adventure landscape, dramatic lush alpine canyon and a turquoise river far below, sweeping mountain ridge launch platform with a colorful paraglider canopy resting at the edge, tiny distant paragliders above the valley, bright airy sky and sunlight, detailed animated sports film scenery, no text, no watermark',
    ],
    portrait: 'Cinematic hand painted portrait of an original young Chinese male mountain sports instructor, short dark hair and friendly focused expression, bright coral and slate blue technical jacket with shoulder harness, sports helmet and goggles raised above the uncovered face, looking toward camera medium shot, snowy alpine peaks behind, detailed animated sports film character, no text, no watermark',
    player: { appearance: ['雪线滑手', '浪尖冲浪者', '峡谷滑翔者'], accessory: ['不佩戴', '运动计时器', '安全锁扣'] },
    story: { background: '往返于雪山基地、海岸浪区与峡谷起飞点的运动教练，习惯先读懂雪况、潮汐与风向，再带旅人选择适合自己的出发方式。他也喜欢用影像保存每一段旅程。', traits: '专注 · 热爱运动 · 熟悉雪况与潮汐', task: '记录峡谷的风', objective: '前往峡谷滑翔谷，记录起飞点的景色，留下这段逐风旅程。', targetScene: 2 },
  },
];
