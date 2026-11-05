const safari = 'Cinematic hand painted African savanna exploration landscape, immense golden grassland, elegant acacia tree silhouettes, a herd of elephants and distant giraffes walking beside a winding river, amber sunset and hazy mountains, open foreground trail, beautiful detailed animated nature film scenery, no text, no watermark';
const castle = 'Cinematic hand painted epic western high fantasy landscape, ancient white stone castle with tall towers above a lush emerald valley, arched stone bridge and medieval village, majestic dragon flying across a copper sunset sky, waterfalls and distant mountains, open foreground meadow trail, enchanted adventurous atmosphere, highly detailed fantasy game concept art, no text, no watermark';
const escher = 'Immersive original impossible architectural world inspired by M C Escher, monumental endless staircases connecting in contradictory directions, interlocking stone galleries and archways with multiple gravity orientations, intricate black and white lithographic linework and cross hatching, warm ivory charcoal and graphite palette, mysterious elegant geometric perspective illusion, open foreground staircase landing suitable for walking into the artwork, panoramic composition, original arrangement, no colorful night sky, no stars, no gallery frames, no text, no watermark';
const sunflowers = 'Immersive walkable golden dreamscape inspired by Vincent van Gogh Sunflowers, enormous expressive golden sunflower blooms lining a winding ochre path, warm yellow sky and painted hills, rich textured impasto oil brushstrokes, cobalt accents and radiant amber light, imaginative landscape extending from the famous still life, no gallery frames, no text, no watermark';
const waterLilies = 'Immersive walkable garden inspired by Claude Monet Water Lilies, serene lily pond with pink white water lilies, curved Japanese green wooden footbridge, willow reflections and dappled sunlight, impressionist painterly oil brushstrokes and soft pastel greens lavender rose colors, open garden path in foreground, no gallery frames, no text, no watermark';
const snow = 'Cinematic hand painted extreme sports alpine landscape, vast pristine ski slopes high in snowy mountains, groomed winding ski trail and ski lift, colorful tiny paraglider canopy gliding over a distant valley, crisp blue sky and brilliant morning sunlight, open foreground snow ridge, immersive athletic adventure atmosphere, detailed animated film scenery, no text, no watermark';

// All preset worlds share this list; their NPCs live in npcs.js under the same ID.
export const worldConfig = [
  {
    id: 'museum', title: '博物奇夜', english: 'WHEN THE MUSEUM COMES ALIVE', short: '文物奇谈', tag: '博物馆奇遇', number: '13', color: '#947b51', light: '#efe7d7',
    line: '灯光暗下来，展品开始讲述自己的故事。',
    description: '在卢浮宫与蒙娜丽莎对视，听法老石像讲述尼罗河。<br>再走进秦俑阵列，与沉睡千年的陶土守卫聊聊古今。',
    location: '巴黎 · 卢浮宫', weather: '夜游 · 暖光', sceneWeathers: ['巴黎 · 展厅夜游', '伦敦 · 埃及展厅', '西安 · 陶俑遗址'],
    spots: ['卢浮宫', '大英博物馆', '秦始皇帝陵博物院'],
    outfit: ['艺术夜游装', '文物研究服', '遗址探访装'], vignette: '今夜，展品有话对你说',
    prompt: 'Cinematic hand painted Louvre museum gallery at night, deep muted burgundy walls and ornate cream vaulted ceiling, warm brass picture lights illuminating a recognizable Mona Lisa painting in an antique gold frame on the central wall, other Renaissance portraits and a quiet polished oak parquet floor, subtle magical golden light around the masterpiece, elegant museum exhibition with open foreground for walking, restrained ivory antique gold and forest brown palette, no visitors, no text, no watermark',
    otherScenePrompts: [
      'Cinematic hand painted British Museum Egyptian sculpture gallery at night, monumental recognizable rose granite colossal bust of Ramesses II Younger Memnon with striped nemes headdress on a dark stone plinth, soaring limestone columns and high skylight, ancient Egyptian relief slabs and vitrines behind, warm spotlights and blue moonlight, open polished stone floor in foreground, quiet magical museum atmosphere, no visitors, no text, no watermark',
      'Cinematic hand painted Qin Shi Huang Mausoleum Museum terracotta warriors excavation hall, long ordered ranks of individually detailed earthy terracotta soldiers in archaeological pits below a vast steel roof, recognizable armored general sculpture in foreground on the visitor walkway, warm museum lamps and cool skylight, atmospheric depth and subtle amber light, respectful archaeological exploration scene, no visitors, no text, no watermark',
    ],
    player: { appearance: ['艺术夜行者', '文物研究员', '历史探访者'], accessory: ['不佩戴', '博物馆纪念章', '观察放大镜'] },
  },
  {
    id: 'baker', title: '贝克街 221B', english: 'THE MYSTERY OF BAKER STREET', short: '迷雾伦敦', tag: '侦探叙事', color: '#31584b', light: '#e8eee8', number: '01',
    line: '推开门，成为故事里的人。', description: '雾气漫过伦敦的街巷，221B 的壁炉依然亮着。<br>一封未署名的信，正等待你的到来。',
    location: '伦敦 · 贝克街', weather: '薄雾 · 12°C',
    spots: ['贝克街 221B', '苏格兰场', '泰晤士河码头'], outfit: ['英伦侦探', '复古礼服', '日常漫游'], vignette: '一封神秘来信',
    otherScenePrompts: [
      'Cinematic hand painted Victorian London Scotland Yard police headquarters, imposing red brick building with pale stone arched entrance and a clock tower, warm lit sash windows, iron gates and gas lanterns, wet cobblestone courtyard fading into blue evening fog, muted forest green and honey gold detective film atmosphere, open foreground, no people, no text, no watermark',
      'Cinematic hand painted Victorian Thames river docks at dusk, old timber pier with moored steam launch and coiled ropes in foreground, warehouses and cranes along the riverbank, Tower Bridge silhouetted through blue mist, warm gas lamps reflected on dark teal water, mysterious London detective film scenery, no people, no text, no watermark',
    ],
    prompt: 'Beautiful hand painted animated film background of a Victorian London street at dusk, elegant red brick detective townhouse with a dark green door, warm amber windows, glowing gas lamps, ivy and flower pots, wet cobblestone road disappearing into blue mist, cozy mysterious atmosphere, muted forest green and honey gold, cinematic wide angle composition, highly detailed, no text',
  },
  {
    id: 'palace', title: '云顶天宫', english: 'THE TOMB BENEATH THE SNOW', short: '雪山古墓', tag: '盗墓探险', color: '#736544', light: '#e9e4d7', number: '02',
    line: '雪山之下，有一扇不该打开的门。', description: '沿着冰裂缝深入山腹，失落的古墓在黑暗中显露。<br>青铜门后的机关仍在运转，上一支探险队却杳无音讯。',
    location: '雪山 · 冰封墓门', weather: '风雪 · −18°C',
    spots: ['冰封墓门', '机关甬道', '青铜主墓室'], outfit: ['雪山冲锋衣', '古墓探险装', '轻装勘察服'], vignette: '青铜门后的失踪探险队',
    otherScenePrompts: [
      'Cinematic hand painted ancient tomb trap corridor inside a snowy mountain, long narrow stone passage in deep perspective, carved walls and heavy pillars, broken mechanical floor tiles above a dark pit, bronze gears and narrow shafts of icy light, abandoned expedition lantern casting warm amber light, oxidized bronze and charcoal palette, suspenseful archaeological adventure, no people, no gore, no text, no watermark',
      'Cinematic hand painted monumental ancient bronze burial chamber, ornate bronze sarcophagus on a stepped stone altar, huge oxidized bronze ritual vessels and beast reliefs, massive carved columns framing the chamber, delicate turquoise patina and amber lantern light in darkness, atmospheric dust and dramatic archaeological adventure composition, no people, no gore, no text, no watermark',
    ],
    prompt: 'Cinematic hand painted tomb exploration game environment, vast ancient underground burial chamber inside a snowy mountain, monumental weathered bronze tomb gate with intricate beast reliefs, massive stone pillars carved with funerary patterns, narrow cracked stone walkway with mechanical floor traps, expedition rope and an abandoned lantern in foreground, cold snow light entering from an ice crevasse on left, dim warm flashlight beams and dust in darkness, oxidized bronze charcoal stone and muted amber palette, suspenseful archaeological expedition atmosphere, eye level wide composition, no floating palaces, no celestial fantasy, no people, no gore, no text, no watermark',
  },
  {
    id: 'shanhai', title: '山海长安', english: 'ASCEND INTO THE MOUNTAINS AND SEAS', short: '御剑修仙', tag: '仙途修行', color: '#427f73', light: '#e2efe4', number: '03',
    line: '御剑入云，踏上你的第一段仙途。', description: '长安仙门悬于云海，灵兽在青绿山峦间游走。<br>从一卷入门心法开始，寻找属于你的本命灵剑。',
    location: '长安仙域 · 云海仙门', weather: '灵风 · 22°C',
    spots: ['云海仙门', '灵兽谷', '问剑台'], outfit: ['青绿仙袍', '月白剑修服', '朱砂灵纹衣'], vignette: '初醒的灵息与本命灵剑',
    otherScenePrompts: [
      'Exquisite hand painted Chinese xianxia spirit beast valley, gentle white mythical deer with branching luminous antlers beside a jade green stream, peach blossoms and layered celadon mountain peaks, graceful waterfall and distant pavilion in sunrise mist, open grassy foreground path, airy teal and peach animated fantasy film palette, no text, no watermark',
      'Exquisite hand painted Chinese xianxia sword cultivation terrace above a sea of clouds, monumental stone sword standing in a circular jade altar with glowing spiritual rings, white marble steps and carved railings, distant floating mountain peaks and graceful jade roof pavilions, radiant peach sunrise and flowing teal light, open foreground terrace, no people, no text, no watermark',
    ],
    prompt: 'Exquisite cinematic hand painted Chinese immortal cultivation fantasy game landscape, luminous celadon mountain peaks rising above a vast soft white cloud sea, floating immortal sect pavilions with elegant jade roofs and vermilion pillars, long white stone steps leading to a celestial sword cultivation terrace, small mythical white deer with glowing antlers beside a jade pond, distant tiny cultivators flying on swords between peaks, flowing teal spiritual light and peach sunrise, bright airy ethereal atmosphere, beautiful detailed xianxia animated film background, open foreground terrace for exploration, no tombs, no dark underground corridors, no text, no watermark',
  },
  {
    id: 'qing', title: '清宫梦回', english: 'A DREAM INSIDE THE FORBIDDEN CITY', short: '清宫穿越', tag: '宫廷穿越', color: '#934842', light: '#f2e5de', number: '04',
    line: '一觉醒来，已是紫禁城的春天。', description: '红墙映着海棠，宫门深处传来一声轻唤。<br>一封来自现代的信，让你卷入另一段人生。',
    location: '紫禁城 · 宫门长街', weather: '春晴 · 18°C',
    spots: ['太和殿前', '红墙宫道', '御花园'], outfit: ['月白旗装', '海棠宫装', '宫廷常服'], vignette: '海棠树下的穿越来信',
    otherScenePrompts: [
      'Cinematic hand painted Qing dynasty Forbidden City quiet red wall corridor, tall vermilion palace walls with golden glazed roof tiles converging toward a distant moon gate, pale stone paving in perspective, pink crabapple blossoms hanging over walls and traditional lanterns, soft spring morning sunlight, dusty cinnabar antique gold and ivory palette, nostalgic historical animation scenery, no people, no text, no watermark',
      'Cinematic hand painted Forbidden City imperial garden in spring, elegant golden roof Chinese pavilion beside a jade pond, sculptural Taihu rockery and ancient cypress trees, flowering pink crabapple branches, winding white stone garden path and vermilion walls, warm morning sunlight, refined dusty cinnabar antique gold and sage palette, detailed historical Qing architecture, no people, no text, no watermark',
    ],
    prompt: 'Cinematic hand painted animation background, Qing dynasty Forbidden City palace in spring, magnificent imperial Chinese hall with golden glazed double eaved roofs, vermilion red palace walls and red wooden columns, ornate white marble terraces, long quiet stone courtyard leading into an imperial garden, pink crabapple blossoms over the red walls, warm morning sunlight, dusty cinnabar red antique gold and ivory palette, nostalgic romantic time travel atmosphere, architecture on right and open courtyard on left, detailed historical Qing architecture, no modern skyscrapers, no floating buildings, no text, no watermark',
  },
  {
    id: 'apocalypse', title: '末世来临', english: 'WHEN THE WORLD FALLS SILENT', short: '废土余生', tag: '末世求生', color: '#756044', light: '#eae4d8', number: '05',
    line: '世界安静之后，仍有人等你归来。', description: '停电后的城市被灰雨笼罩，废墟里响起一段求救广播。<br>循着微弱的信号，寻找最后一处亮着灯的避难所。',
    location: '旧城 · 避难所入口', weather: '灰雨 · 9°C',
    spots: ['七号避难所', '废墟商业街', '旧广播塔'], outfit: ['旧城工装', '废土风衣', '救援战术服'], vignette: '雨中的最后一段广播',
    otherScenePrompts: [
      'Cinematic hand painted deserted post apocalyptic shopping street, abandoned shop fronts with broken glass and sagging metal awnings, rusted bus and cracked asphalt puddles, vines over weathered concrete buildings, slate blue rain and low fog with one small hopeful amber window, open foreground for exploration, no people, no gore, no text, no watermark',
      'Cinematic hand painted post apocalyptic old radio transmission tower on a hill above a silent ruined city, tall rusted lattice antenna and satellite dishes, small concrete broadcasting hut with one warm amber light, loose cables weeds and puddles on the path, blue gray rainy sky and fog, melancholic yet hopeful adventure scenery, no people, no gore, no text, no watermark',
    ],
    prompt: 'Cinematic hand painted post apocalyptic city environment for an immersive exploration game, deserted modern city after a blackout, weathered concrete towers with broken windows, overgrown abandoned avenue, cracked asphalt and a rusted abandoned bus, fortified underground shelter entrance on the left with one warm amber lamp, distant radio tower rising through blue gray rain and low fog, scattered weeds and wet reflections, restrained slate blue charcoal and olive palette with subtle warm amber light, melancholic yet hopeful atmosphere, beautiful detailed animated film concept art, wide eye level composition with open foreground for walking, no people, no gore, no text, no watermark',
  },
  {
    id: 'space', title: '星际穿越', english: 'BEYOND THE LAST HORIZON', short: '深空漫游', tag: '星际探索', color: '#42788e', light: '#e1edf1', number: '06',
    line: '越过星海，去看无人见过的日出。', description: '舷窗外的巨型行星缓缓升起，远处星环闪着银光。<br>登上远航飞船，循着未知坐标，探索宇宙的下一片星海。',
    location: '深空 · 星环空间站', weather: '舱内 · 21°C',
    spots: ['星环空间站', '星海观景甲板', '外星遗迹'], outfit: ['星舰航行服', '银白舱外服', '深空探索服'], vignette: '来自未知星域的坐标',
    otherScenePrompts: [
      'Cinematic hand painted interstellar panoramic observation deck, sweeping silver railings and clean ivory floor beneath a huge transparent dome, luminous nebula and dense deep navy star field with crescent planets, small distant exploration spacecraft, subtle cyan guide lights and open foreground, awe inspiring peaceful science fiction environment, no people, no text, no watermark',
      'Cinematic hand painted ancient alien ruins on a remote rocky planet, immense weathered monoliths and broken geometric stone arch with luminous cyan inscriptions without readable text, violet sand dunes and a path toward a glowing circular portal, enormous crescent planet and two moons above the horizon, mysterious elegant deep space expedition atmosphere, no people, no text, no watermark',
    ],
    coverPrompt: 'Photorealistic Gargantua black hole from Interstellar, matching the iconic distant film view, vertical cinematic cover composition, near circular dark charcoal shadow centered in upper half, intensely luminous creamy ivory white upper AND lower gravitationally lensed accretion disk forming a thick almost complete halo, disk crossing diagonally through the shadow from lower left to upper right at about 25 degrees, smooth curved shoulders merging continuously into long tapered copper gold gas streams, broad soft white photographic bloom and subtle grey atmospheric haze within the shadow, fine turbulent light filaments with amber edges, deep green black space background with sparse stars, realistic film exposure rather than sharp vector outlines, one small sleek silver exploration shuttle below and slightly to the right with a pointed compact fuselage short swept wings dark cockpit and two delicate blue engine trails, spacecraft much smaller than the black hole but clearly readable, subject centered for narrow portrait crop, darker lower third behind title, no space station, no circular modular spacecraft, no orbital structures, no solid planet, no cartoon, no flat beige arch, no wireframe, no text, no logo, no watermark',
    prompt: 'Cinematic hand painted interstellar exploration game environment, magnificent orbital space station observation deck with sweeping silver architecture and enormous panoramic windows, vast deep navy star field outside, enormous blue gas giant planet with elegant luminous rings filling the upper right sky, a small sleek expedition spacecraft docked on left, distant nebula and tiny moons, clean ivory metal deck with subtle cyan navigation lights and railings, awe inspiring peaceful space travel atmosphere, wide immersive eye level composition with open foreground for walking, highly detailed animated science fiction concept art, no terrestrial city, no medieval buildings, no text, no watermark',
  },
  {
    id: 'fairytale', title: '童话秘境', english: 'ONCE UPON A WONDER', short: '迪士尼童话', tag: '梦幻童话', number: '12', color: '#7396bb', light: '#f2e7f0',
    line: '翻过故事的第一页，走进你的从前。', description: '跟随白兔走入爱丽丝的仙境，拜访白雪公主的森林小屋。<br>午夜钟声响起前，去参加灰姑娘的星光舞会。',
    location: '故事之森 · 爱丽丝仙境', weather: '午后微光 · 23°C', sceneWeathers: ['午后微光 · 23°C', '林间晴光 · 20°C', '星夜 · 18°C'],
    spots: ['爱丽丝仙境', '白雪公主森林', '灰姑娘舞会'], outfit: ['仙境漫游裙', '森林童话斗篷', '星光舞会礼服'], vignette: '白兔的怀表与午夜请柬',
    coverPrompt: 'Disney animated fairy tale style cinematic castle key art, beautiful towering pink and ivory princess castle with many slender sapphire blue conical turrets and golden finials, sweeping white marble bridge over a sparkling turquoise moat, lush emerald gardens and pink flowering trees, luminous peach pink clouds in a brilliant sky blue sunset, elegant golden shooting star arc over the castle and delicate sparkling pixie dust, joyful magical romantic atmosphere, rich jewel colors refined hand painted animation background with soft dimensional lighting, central tall castle filling upper two thirds of narrow vertical portrait composition, darker garden foreground for title, no text, no logo, no watermark',
    prompt: 'Disney classic animated Alice in Wonderland style cinematic environment, enormous vibrant rose pink and lavender mushrooms framing a winding cream garden path, whimsical afternoon tea table with elegant porcelain teapot and colorful mismatched cups, charming white rabbit with a golden pocket watch beside the path, floating playing cards and ornate clock in curling branches, bright emerald and mint green gardens peach sunlight and golden pixie dust, joyful expressive animation shapes refined hand painted textures soft dimensional lighting and luminous saturated colors, central composition readable in a narrow cover crop, no text, no logo, no watermark',
    otherScenePrompts: [
      'Disney classic animated Snow White style enchanted forest landscape, charming curving half timbered cottage with moss covered red terracotta roof and seven small wooden stools outside, golden glowing arched windows, friendly woodland deer songbirds and a bright red apple in a wicker basket, rich emerald trees with pink flowering branches and beautiful sunbeams, open winding garden path, warm welcoming fairytale atmosphere, refined hand painted animation texture expressive rounded forms rich luminous colors and soft dimensional lighting, no text, no logo, no watermark',
      'Disney animated Cinderella style magical midnight ballroom landscape, magnificent pink ivory and sapphire blue princess castle with graceful slender turrets tall glowing arched windows and sweeping marble staircase, luminous crystal slipper on a velvet cushion in foreground, elegant golden pumpkin carriage beside pink roses, clock tower approaching midnight, rich royal blue and lavender night sky sparkling stars and a golden shooting star trail, champagne chandeliers visible through ballroom doors, romantic cinematic animation composition with refined painterly detail soft luminous lighting and jewel colors, open terrace for walking into the story, no text, no logo, no watermark',
    ],
    player: { appearance: ['仙境旅人', '故事公主', '森林精灵'], accessory: ['不佩戴', '星光魔法杖', '珍珠蝴蝶结'] },
  },
  {
    id: 'jurassic', title: '侏罗纪公园', english: 'LIFE FINDS A WAY', short: '恐龙秘境', tag: '史前探险', number: '11', color: '#63754b', light: '#edf0da',
    line: '穿过那扇门，听见史前大地的心跳。', description: '热带岛屿的公园大门缓缓打开，腕龙从湖畔抬起长颈。<br>沿着丛林里的车辙，寻找霸王龙留下的巨大足迹。',
    location: '努布拉岛 · 公园大门', weather: '薄雾 · 27°C', sceneWeathers: ['薄雾 · 27°C', '晴暖 · 29°C', '雷雨将至 · 25°C'],
    spots: ['公园大门', '腕龙湖谷', '霸王龙围场'], outfit: ['公园探险服', '古生物研究装', '丛林巡护服'], vignette: '丛林深处的史前巨影',
    prompt: 'Cinematic Jurassic Park inspired tropical dinosaur island, monumental weathered stone park entrance pillars with open timber gates, a magnificent anatomically accurate Tyrannosaurus rex standing beyond the gates in misty prehistoric jungle, massive muscular hind legs long balancing tail and powerful head, lush tree ferns and palms, distant volcanic mountain, shafts of warm amber morning light through emerald foliage, immersive eye level exploration trail in foreground, beautiful detailed premium animated adventure film background, dinosaur centered and clearly visible in narrow vertical cover crop, no people, no text, no logo, no watermark, no gore',
    otherScenePrompts: [
      'Cinematic Jurassic Park inspired prehistoric tropical lake valley, majestic anatomically accurate Brachiosaurus with an extremely long upright neck browsing tall trees beside a luminous turquoise lake, smaller herd in the distance, lush tree ferns and palms, hazy volcanic peaks and waterfalls, warm golden sunlight, open grassy observation path in foreground, beautiful detailed animated dinosaur adventure film background, no text, no watermark, no gore',
      'Cinematic Jurassic Park inspired Tyrannosaurus observation enclosure on a tropical island, imposing anatomically accurate Tyrannosaurus rex walking near giant muddy footprints, long balancing tail muscular hind legs and tiny two fingered forelimbs, weathered steel fence posts and a parked olive expedition jeep to one side, lush ancient ferns, dramatic storm clouds with a shaft of amber light, safe observation platform in foreground, highly detailed animated adventure film background, no people, no text, no watermark, no gore',
    ],
    player: { appearance: ['岛屿探险者', '古生物学者', '恐龙巡护员'], accessory: ['不佩戴', '琥珀吊坠', '肩挂对讲机'] },
  },
  {
    id: 'wild', title: '野性呼唤', english: 'ANSWER THE CALL OF THE WILD', short: '旷野之息', tag: '自然探索', number: '07', color: '#8c6e38', light: '#efe8d7',
    line: '跟随风与河流，走进大地的心跳。', description: '从非洲草原的象群，到亚马逊雨林的晨雾，再到昆仑雪峰。<br>穿过三种截然不同的自然，感受旷野的呼吸。',
    location: '非洲 · 草原营地', weather: '晴暖 · 28°C', sceneWeathers: ['晴暖 · 28°C', '湿热 · 30°C', '高山晴冷 · −6°C'],
    spots: ['非洲大草原', '亚马逊雨林', '昆仑山脉'], outfit: ['草原探险服', '雨林徒步装', '高山防寒服'], vignette: '从草原与雨林，走向昆仑雪峰',
    prompt: safari, otherScenePrompts: [
      'Cinematic hand painted Amazon river expedition landscape, broad winding turquoise river through dense lush tropical rainforest, enormous kapok trees and hanging vines, small wooden canoe moored at an open riverbank, red macaws and distant pink river dolphin, morning mist and warm humid sunlight, beautiful detailed animated nature film scenery, no text, no watermark',
      'Cinematic hand painted Kunlun mountain range nature exploration landscape, immense rugged snow covered peaks and ancient glaciers above a luminous turquoise alpine lake, sparse golden brown high altitude grass and rocky moraine trail in open foreground, a few wild yaks near the lake, crisp pale blue sky and clear cold morning light, vast remote majestic wilderness, realistic geography and natural mountain scenery, beautiful detailed animated nature film background, no tropical rainforest, no temples, no floating palaces, no text, no watermark',
    ],
    player: { appearance: ['草原观察者', '雨林探险家', '高山旅行者'], accessory: ['不佩戴', '观察望远镜', '户外指南针'] },
  },
  {
    id: 'fantasy', title: '中土世界', english: 'WHERE DRAGONS GUARD THE DAWN', short: '龙与魔法', tag: '史诗奇幻', number: '08', color: '#655b81', light: '#e9e5ef',
    line: '穿过城堡的门，听见巨龙的低语。', description: '古老城堡守着群山，精灵的灯火在森林深处闪烁。<br>一枚失落的龙纹符印，将你引向魔法与传说。',
    location: '中土 · 白石王城', weather: '暮晴 · 16°C',
    spots: ['白石王城', '精灵森林', '龙眠山谷'], outfit: ['王城旅装', '精灵法袍', '龙纹轻甲'], vignette: '城堡上空的龙纹符印',
    prompt: castle, otherScenePrompts: [
      'Cinematic hand painted western high fantasy enchanted elven forest, towering ancient trees with elegant lanterns and pale stone archways, luminous turquoise stream and glowing fireflies, distant wooden elven homes among branches, open mossy foreground trail, emerald and antique gold palette, magical epic game concept art, no text, no watermark',
      'Cinematic hand painted western high fantasy dragon valley, majestic emerald dragon resting peacefully beside weathered castle ruins and an ancient carved stone altar, dramatic mountain cliffs and amber mist, open grassy foreground trail, grand magical atmosphere, elegant detailed animated fantasy film scenery, no gore, no text, no watermark',
    ],
    player: { appearance: ['王城游侠', '精灵法师', '龙裔守卫'], accessory: ['不佩戴', '龙纹符印', '魔法水晶'] },
  },
  {
    id: 'art', title: '名画漫游', english: 'STEP INSIDE THE BRUSHSTROKES', short: '画中奇旅', tag: '艺术漫游', number: '09', color: '#638e86', light: '#e4eee1',
    line: '沿着睡莲倒影，越过画布的边缘。', description: '莫奈的睡莲映着柔光，梵高的向日葵盛放。<br>最后走入艾舍尔的无尽阶梯，在三位画家的世界里自由漫游。',
    location: '画境 · 睡莲花园', weather: '画境 · 静谧',
    spots: ['睡莲花园', '向日葵画境', '无尽阶梯'], outfit: ['睡莲漫游装', '金色画境衣', '黑白几何衣'], vignette: '莫奈的柔光睡莲',
    prompt: waterLilies, otherScenePrompts: [
      sunflowers,
      escher,
    ],
    player: { appearance: ['画中旅人', '印象派画家', '逐光收藏家'], accessory: ['不佩戴', '调色盘胸饰', '画笔挂饰'] },
  },
  {
    id: 'extreme', title: '极限征途', english: 'CHASE THE WIND AND RIDE THE WAVES', short: '逐风逐浪', tag: '极限运动', number: '10', color: '#397f9a', light: '#e0edf2',
    line: '从雪山到海岸，追逐风与浪。', description: '滑过雪线，踏上浪尖，沿峡谷乘风滑翔。<br>把每一次出发，变成值得回望的瞬间。',
    location: '阿尔卑斯 · 雪山基地', weather: '晴雪 · −8°C', sceneWeathers: ['晴雪 · −8°C', '海风晴暖 · 26°C', '谷风晴朗 · 17°C'],
    spots: ['雪山滑雪场', '海岸冲浪湾', '峡谷滑翔谷'], outfit: ['雪山滑雪服', '海岸冲浪服', '轻翼滑翔服'], vignette: '从雪线出发，追逐风与浪',
    prompt: snow, otherScenePrompts: [
      'Cinematic hand painted surfing adventure landscape, magnificent curling turquoise ocean wave with luminous translucent water and white sea spray, sunlit golden sand beach and a cream coral surfboard resting beside the shoreline in foreground, distant coastal cliffs and palms, clear bright blue sky and warm summer sunlight, immersive eye level seaside exploration composition, exhilarating beautiful detailed animated sports film background, no aircraft, no parachutes, no snow, no text, no watermark',
      'Cinematic hand painted paragliding adventure landscape, dramatic lush alpine canyon and a turquoise river far below, sweeping mountain ridge launch platform with a colorful paraglider canopy resting at the edge, tiny distant paragliders above the valley, bright airy sky and sunlight, detailed animated sports film scenery, no text, no watermark',
    ],
    player: { appearance: ['雪线滑手', '浪尖冲浪者', '峡谷滑翔者'], accessory: ['不佩戴', '运动计时器', '安全锁扣'] },
  },
];
