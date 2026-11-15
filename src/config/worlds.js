import { raphaelSchoolOfAthensSource, escherEndlessStaircaseSource } from './artwork-sources.js';
import { realisticScenes, realisticWildCover, realisticPrompt } from './realistic-assets.js';

const prehistoric = 'Cinematic realistic prehistoric expedition landscape, majestic anatomically accurate Brachiosaurus with an extremely long upright neck browsing tall trees beside a luminous turquoise lake, smaller dinosaur herd in the distance, lush tree ferns and palms, hazy volcanic peaks and waterfalls, warm golden sunlight, open grassy observation path in foreground, emerald sand and lake blue palette, premium adventure film environment, no modern park gates, no people, no text, no watermark, no gore';
const mars = 'Photorealistic live action Lonely Mars expedition landscape, vast silent rust red rocky plain and layered ochre canyon cliffs beneath a pale dusty peach sky, small practical ivory research habitat with airlock antenna and solar panels, six wheeled Mars rover with paired wheel tracks, spacious rocky foreground for exploration, believable iron oxide dust basalt and sedimentary geology, long amber low sun shadows, restrained red ochre and ivory palette, isolated frontier atmosphere, eye level cinematic wide shot, no ringed planet, no space station deck, no ocean, no plants, no people, no text, no watermark';
const underwater = 'Cinematic photorealistic first person scuba diving exploration of an ancient city sunken on the ocean floor, submerged entirely in open deep blue water, monumental weathered limestone arch and broken colonnade framing an ancient temple and stepped terraces in turquoise haze, collapsed stone streets and carved ruins partly buried in pale sand, natural coral and sea fans growing over masonry, a sea turtle and schools of silver fish swimming between the columns, distant manta ray above the ruins, soft shafts of sunlight and realistic underwater caustics, suspended particles and small exhaled bubbles at the edge of the view, immersive eye level diving perspective, expansive clear foreground, coherent ancient Mediterranean architecture, no glass enclosure, no observation tunnel, no dry interior, no modern buildings, no science fiction structures, no people, no text, no watermark';
const castle = 'Cinematic hand painted epic western high fantasy landscape, ancient white stone castle with tall towers above a lush emerald valley, arched stone bridge and medieval village, majestic dragon flying across a copper sunset sky, waterfalls and distant mountains, open foreground meadow trail, enchanted adventurous atmosphere, highly detailed fantasy game concept art, no text, no watermark';
const escher = 'Immersive original impossible architectural world inspired by M C Escher, monumental endless staircases connecting in contradictory directions, interlocking stone galleries and archways with multiple gravity orientations, intricate black and white lithographic linework and cross hatching, warm ivory charcoal and graphite palette, mysterious elegant geometric perspective illusion, open foreground staircase landing suitable for walking into the artwork, panoramic composition, original arrangement, no colorful night sky, no stars, no gallery frames, no text, no watermark';
const schoolOfAthens = 'Raphael, The School of Athens, Renaissance fresco, faithful original composition with Plato and Aristotle at the center, groups of ancient Greek philosophers gathered on broad marble steps, monumental classical arches and coffered vaults, balanced linear perspective, warm ivory stone and muted terracotta blue robes, original fresco colors and detail, no added people, no modern objects, no text, no watermark';
const waterLilies = 'Immersive walkable garden inspired by Claude Monet Water Lilies, serene lily pond with pink white water lilies, curved Japanese green wooden footbridge, willow reflections and dappled sunlight, impressionist painterly oil brushstrokes and soft pastel greens lavender rose colors, open garden path in foreground, no gallery frames, no text, no watermark';
const snow = 'Cinematic hand painted extreme sports alpine landscape, vast pristine ski slopes high in snowy mountains, groomed winding ski trail and ski lift, colorful tiny paraglider canopy gliding over a distant valley, crisp blue sky and brilliant morning sunlight, open foreground snow ridge, immersive athletic adventure atmosphere, detailed animated film scenery, no text, no watermark';

// All preset worlds share this list; their NPCs live in npcs.js under the same ID.
export const worldConfig = [
  {
    id: 'baker', title: '雾都疑案', english: 'THE MYSTERY OF LONDON', short: '迷雾伦敦', tag: '侦探叙事', color: '#31584b', light: '#e8eee8', number: '01',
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
    id: 'palace', title: '九重幽陵', english: 'THE TOMB BENEATH THE SNOW', short: '雪山古墓', tag: '盗墓探险', color: '#736544', light: '#e9e4d7', number: '02',
    line: '雪山之下，有一扇不该打开的门。', description: '沿着冰裂缝深入山腹，失落的古墓在黑暗中显露。<br>青铜门后的机关仍在运转，上一支探险队却杳无音讯。',
    location: '雪山 · 冰封墓门', weather: '风雪 · −18°C',
    spots: ['冰封墓门', '机关甬道', '青铜主墓室'], outfit: ['雪山冲锋衣', '古墓探险装', '轻装勘察服'], vignette: '青铜门后的失踪探险队',
    sceneReplaySources: [
      new URL('../assets/palace-gate-exploration.mp4', import.meta.url).href,
      new URL('../assets/palace-corridor-exploration.mp4', import.meta.url).href,
      new URL('../assets/palace-chamber-exploration.mp4', import.meta.url).href,
    ],
    otherScenePrompts: [
      'Cinematic hand painted ancient tomb trap corridor inside a snowy mountain, long narrow stone passage in deep perspective, carved walls and heavy pillars, broken mechanical floor tiles above a dark pit, bronze gears and narrow shafts of icy light, abandoned expedition lantern casting warm amber light, oxidized bronze and charcoal palette, suspenseful archaeological adventure, no people, no gore, no text, no watermark',
      'Cinematic hand painted monumental ancient bronze burial chamber, ornate bronze sarcophagus on a stepped stone altar, huge oxidized bronze ritual vessels and beast reliefs, massive carved columns framing the chamber, delicate turquoise patina and amber lantern light in darkness, atmospheric dust and dramatic archaeological adventure composition, no people, no gore, no text, no watermark',
    ],
    prompt: 'Cinematic hand painted tomb exploration game environment, vast ancient underground burial chamber inside a snowy mountain, monumental weathered bronze tomb gate with intricate beast reliefs, massive stone pillars carved with funerary patterns, narrow cracked stone walkway with mechanical floor traps, expedition rope and an abandoned lantern in foreground, cold snow light entering from an ice crevasse on left, dim warm flashlight beams and dust in darkness, oxidized bronze charcoal stone and muted amber palette, suspenseful archaeological expedition atmosphere, eye level wide composition, no floating palaces, no celestial fantasy, no people, no gore, no text, no watermark',
  },
  {
    id: 'shanhai', title: '云海仙途', english: 'ASCEND INTO THE MOUNTAINS AND SEAS', short: '仙踪问道', tag: '仙踪问道', color: '#427f73', light: '#e2efe4', number: '03',
    line: '御剑入云，踏上你的第一段仙途。', description: '长安仙门悬于云海，灵兽在青绿山峦间游走。<br>从一卷入门心法开始，寻找属于你的本命灵剑。',
    location: '长安仙域 · 仙踪问道', weather: '灵风 · 22°C',
    spots: ['仙踪问道', '秘境寻仙', '御剑凌云'], outfit: ['青绿仙袍', '月白剑修服', '朱砂灵纹衣'], vignette: '初醒的灵息与本命灵剑',
    sceneReplaySources: [
      new URL('../assets/shanhai-sect-exploration.mp4', import.meta.url).href,
      new URL('../assets/shanhai-valley-exploration.mp4', import.meta.url).href,
      new URL('../assets/shanhai-sword-exploration.mp4', import.meta.url).href,
    ],
    otherScenePrompts: [
      'Exquisite hand painted Chinese xianxia spirit beast valley, gentle white mythical deer with branching luminous antlers beside a jade green stream, peach blossoms and layered celadon mountain peaks, graceful waterfall and distant pavilion in sunrise mist, open grassy foreground path, airy teal and peach animated fantasy film palette, no text, no watermark',
      'Exquisite hand painted Chinese xianxia sword cultivation terrace above a sea of clouds, monumental stone sword standing in a circular jade altar with glowing spiritual rings, white marble steps and carved railings, distant floating mountain peaks and graceful jade roof pavilions, radiant peach sunrise and flowing teal light, open foreground terrace, no people, no text, no watermark',
    ],
    prompt: 'Exquisite cinematic hand painted Chinese immortal cultivation fantasy game landscape, luminous celadon mountain peaks rising above a vast soft white cloud sea, floating immortal sect pavilions with elegant jade roofs and vermilion pillars, long white stone steps leading to a celestial sword cultivation terrace, small mythical white deer with glowing antlers beside a jade pond, distant tiny cultivators flying on swords between peaks, flowing teal spiritual light and peach sunrise, bright airy ethereal atmosphere, beautiful detailed xianxia animated film background, open foreground terrace for exploration, no tombs, no dark underground corridors, no text, no watermark',
  },
  {
    id: 'qing', title: '清宫一梦', english: 'A DREAM INSIDE THE FORBIDDEN CITY', short: '清宫穿越', tag: '宫廷穿越', color: '#934842', light: '#f2e5de', number: '04',
    line: '一觉醒来，已是紫禁城的春天。', description: '红墙映着海棠，宫门深处传来一声轻唤。<br>一封来自现代的信，让你卷入另一段人生。',
    location: '紫禁城 · 宫门长街', weather: '春晴 · 18°C',
    spots: ['太和殿前', '红墙宫道', '御花园'], outfit: ['月白旗装', '海棠宫装', '宫廷常服'], vignette: '海棠树下的穿越来信',
    sceneReplaySources: [
      new URL('../assets/qing-taihe-exploration.mp4', import.meta.url).href,
      new URL('../assets/qing-corridor-exploration.mp4', import.meta.url).href,
      new URL('../assets/qing-garden-exploration.mp4', import.meta.url).href,
    ],
    otherScenePrompts: [
      'Cinematic hand painted Qing dynasty Forbidden City quiet red wall corridor, tall vermilion palace walls with golden glazed roof tiles converging toward a distant moon gate, pale stone paving in perspective, pink crabapple blossoms hanging over walls and traditional lanterns, soft spring morning sunlight, dusty cinnabar antique gold and ivory palette, nostalgic historical animation scenery, no people, no text, no watermark',
      'Cinematic hand painted Forbidden City imperial garden in spring, elegant golden roof Chinese pavilion beside a jade pond, sculptural Taihu rockery and ancient cypress trees, flowering pink crabapple branches, winding white stone garden path and vermilion walls, warm morning sunlight, refined dusty cinnabar antique gold and sage palette, detailed historical Qing architecture, no people, no text, no watermark',
    ],
    prompt: 'Cinematic hand painted animation background, Qing dynasty Forbidden City palace in spring, magnificent imperial Chinese hall with golden glazed double eaved roofs, vermilion red palace walls and red wooden columns, ornate white marble terraces, long quiet stone courtyard leading into an imperial garden, pink crabapple blossoms over the red walls, warm morning sunlight, dusty cinnabar red antique gold and ivory palette, nostalgic romantic time travel atmosphere, architecture on right and open courtyard on left, detailed historical Qing architecture, no modern skyscrapers, no floating buildings, no text, no watermark',
  },
  {
    id: 'apocalypse', title: '末世求生', english: 'WHEN THE WORLD FALLS SILENT', short: '废土余生', tag: '末世求生', color: '#756044', light: '#eae4d8', number: '05',
    line: '世界安静之后，仍有人等你归来。', description: '停电后的城市被灰雨笼罩，废墟里响起一段求救广播。<br>循着微弱的信号，寻找最后一处亮着灯的避难所。',
    location: '旧城 · 避难所入口', weather: '灰雨 · 9°C',
    spots: ['七号避难所', '废墟商业街', '废弃地铁站'], outfit: ['旧城工装', '废土风衣', '救援战术服'], vignette: '雨中的最后一段广播',
    sceneReplaySources: [
      new URL('../assets/apocalypse-shelter-exploration.mp4', import.meta.url).href,
      new URL('../assets/apocalypse-street-exploration.mp4', import.meta.url).href,
      new URL('../assets/apocalypse-subway-exploration.mp4', import.meta.url).href,
    ],
    otherScenePrompts: [
      'Cinematic hand painted deserted post apocalyptic shopping street, abandoned shop fronts with broken glass and sagging metal awnings, rusted bus and cracked asphalt puddles, vines over weathered concrete buildings, slate blue rain and low fog with one small hopeful amber window, open foreground for exploration, no people, no gore, no text, no watermark',
      'Cinematic post apocalyptic abandoned underground subway station, spacious walkable platform, weathered concrete pillars and flaking pale gray tiled walls receding into a dark arched tunnel, derelict olive gray metro train with broken windows along the right side tracks, rusted rails and cracked platform tiles with shallow puddles, abandoned benches and scattered cables, cold slate blue daylight from a distant stairwell and small warm amber emergency lamps, restrained slate blue charcoal and muted olive palette, melancholic yet hopeful survival atmosphere, eye level wide composition with clear open foreground, no people, no gore, no signs, no readable text, no logos, no watermark',
    ],
    prompt: 'Cinematic hand painted post apocalyptic city environment for an immersive exploration game, deserted modern city after a blackout, weathered concrete towers with broken windows, overgrown abandoned avenue, cracked asphalt and a rusted abandoned bus, fortified underground shelter entrance on the left with one warm amber lamp, distant radio tower rising through blue gray rain and low fog, scattered weeds and wet reflections, restrained slate blue charcoal and olive palette with subtle warm amber light, melancholic yet hopeful atmosphere, beautiful detailed animated film concept art, wide eye level composition with open foreground for walking, no people, no gore, no text, no watermark',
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
    id: 'wild', title: '无界奇境', english: 'BEYOND THE KNOWN WORLD', short: '探索未知', tag: '沉浸探险', number: '07', color: '#42788e', light: '#e1edf1',
    line: '踏过史前大地，开启火星孤旅，再潜入深海遗城。', description: '在史前湖谷追寻恐龙的足迹，驶过火星红色荒原，寻找沙尘中的基地信号。<br>潜入深海遗城，与海龟和鳐鱼一同穿行覆满珊瑚的古老遗迹。',
    location: '史前 · 恐龙湖谷', weather: '晨雾 · 27°C', sceneWeathers: ['晨雾 · 27°C', '沙尘 · −55°C', '水下 · 24°C'],
    spots: ['史前世界', '火星孤旅', '深海遗城'], sceneThemes: ['jurassic', 'mars', 'underwater'],
    sceneReplaySources: [
      new URL('../assets/wild-prehistoric-exploration.mp4', import.meta.url).href,
      new URL('../assets/wild-mars-exploration.mp4', import.meta.url).href,
      new URL('../assets/wild-underwater-exploration.mp4', import.meta.url).href,
    ],
    sceneCameraModes: ['follow', 'follow', 'first'],
    outfit: ['探险观察服', '火星舱外服', '水下潜水服'], vignette: '史前世界 · 火星孤旅 · 深海遗城',
    prompt: prehistoric, otherScenePrompts: [mars, underwater],
    coverPrompt: 'Photorealistic vertical expedition cover montage of three destinations: prehistoric emerald lake valley with a Brachiosaurus above, rust red Martian canyon with a small research habitat and rover in the middle, ancient submerged stone city with coral covered arches, a sea turtle and manta ray in deep turquoise water below. Cinematic natural light, gently blended transitions, clear central landmarks, darker lower foreground for title, no people, no text, no watermark',
    player: { appearance: ['未知探索者', '远航探险家', '生命观察员'], accessory: ['不佩戴', '观察望远镜', '探险指南针'] },
  },
  {
    id: 'fantasy', title: '中土世界', english: 'WHERE DRAGONS GUARD THE DAWN', short: '龙与魔法', tag: '史诗奇幻', number: '08', color: '#655b81', light: '#e9e5ef',
    line: '穿过城堡的门，听见巨龙的低语。', description: '古老城堡守着群山，精灵的灯火在森林深处闪烁。<br>一枚失落的龙纹符印，将你引向魔法与传说。',
    location: '中土 · 白石王城', weather: '暮晴 · 16°C',
    spots: ['白石王城', '精灵森林', '龙眠山谷'], outfit: ['王城旅装', '精灵法袍', '龙纹轻甲'], vignette: '城堡上空的龙纹符印',
    sceneReplaySources: [
      new URL('../assets/fantasy-castle-exploration.mp4', import.meta.url).href,
      new URL('../assets/fantasy-forest-exploration.mp4', import.meta.url).href,
      new URL('../assets/fantasy-dragon-exploration.mp4', import.meta.url).href,
    ],
    prompt: castle, otherScenePrompts: [
      'Cinematic hand painted western high fantasy enchanted elven forest, towering ancient trees with elegant lanterns and pale stone archways, luminous turquoise stream and glowing fireflies, distant wooden elven homes among branches, open mossy foreground trail, emerald and antique gold palette, magical epic game concept art, no text, no watermark',
      'Cinematic hand painted western high fantasy dragon valley, majestic emerald dragon resting peacefully beside weathered castle ruins and an ancient carved stone altar, dramatic mountain cliffs and amber mist, open grassy foreground trail, grand magical atmosphere, elegant detailed animated fantasy film scenery, no gore, no text, no watermark',
    ],
    player: { appearance: ['王城游侠', '精灵法师', '龙裔守卫'], accessory: ['不佩戴', '龙纹符印', '魔法水晶'] },
  },
  {
    id: 'art', title: '名画漫游', english: 'STEP INSIDE THE BRUSHSTROKES', short: '画中奇旅', tag: '艺术漫游', number: '09', color: '#638e86', light: '#e4eee1',
    line: '越过画框，走入思想与光影交汇的长廊。', description: '从拉斐尔《雅典学院》的长廊出发，走近莫奈的睡莲倒影。<br>最后进入艾舍尔的无尽阶梯，漫游三位画家的世界。',
    location: '画境 · 雅典学院', weather: '画境 · 静谧',
    spots: ['雅典学院', '睡莲花园', '无尽阶梯'], outfit: ['古典画境衣', '睡莲漫游装', '黑白几何衣'], vignette: '拉斐尔《雅典学院》',
    sceneReplaySources: [
      new URL('../assets/art-athens-exploration.mp4', import.meta.url).href,
      new URL('../assets/art-lilies-exploration.mp4', import.meta.url).href,
      new URL('../assets/art-stairs-exploration.mp4', import.meta.url).href,
    ],
    prompt: schoolOfAthens, sceneSource: raphaelSchoolOfAthensSource,
    coverPrompt: schoolOfAthens, coverSource: raphaelSchoolOfAthensSource,
    otherSceneSources: [null, escherEndlessStaircaseSource], otherScenePrompts: [
      waterLilies,
      escher,
    ],
    player: { appearance: ['画中旅人', '印象派画家', '逐光收藏家'], accessory: ['不佩戴', '调色盘胸饰', '画笔挂饰'] },
  },
  {
    id: 'extreme', title: '极限征途', english: 'CHASE THE WIND, FEEL THE SPEED', short: '疾速逐风', tag: '极限运动', number: '10', color: '#397f9a', light: '#e0edf2',
    line: '滑过雪线，驰骋赛道，飞越峡谷。', description: '从雪山的急速滑降，到引擎轰鸣的赛车赛道，再沿峡谷乘风滑翔。<br>把每一次出发，变成值得回望的瞬间。',
    location: '阿尔卑斯 · 雪山基地', weather: '晴雪 · −8°C', sceneWeathers: ['晴雪 · −8°C', '赛道晴暖 · 23°C', '谷风晴朗 · 17°C'],
    spots: ['雪山滑雪场', '极速赛车场', '峡谷滑翔谷'], sceneThemes: ['extreme', 'racing', 'extreme'],
    sceneReplaySources: [
      new URL('../assets/extreme-snow-exploration.mp4', import.meta.url).href,
      new URL('../assets/extreme-racing-exploration.mp4', import.meta.url).href,
      new URL('../assets/extreme-gliding-exploration.mp4', import.meta.url).href,
    ],
    outfit: ['雪山滑雪服', '赛车驾驶服', '轻翼滑翔服'], vignette: '雪山滑雪 · 赛道竞速 · 峡谷滑翔',
    prompt: snow, otherScenePrompts: [
      'Cinematic photorealistic motorsport racing circuit, sweeping smooth asphalt S bend with red and ivory painted kerbs, a sleek low burnt orange GT racing sports car with aerodynamic rear wing clearly visible on the near section of the track, smaller silver race car approaching the distant bend, elegant pit garages and grandstand to one side, safety barriers and forested hills beyond, warm late afternoon sunlight glinting on glossy bodywork and rubber tires, eye level trackside composition with open foreground and the main car near the center for mobile cropping, exhilarating premium racing film environment, no beach, no surfboard, no snow, no people, no brand logo, no text, no watermark',
      'Cinematic hand painted paragliding adventure landscape, dramatic lush alpine canyon and a turquoise river far below, sweeping mountain ridge launch platform with a colorful paraglider canopy resting at the edge, tiny distant paragliders above the valley, bright airy sky and sunlight, detailed animated sports film scenery, no text, no watermark',
    ],
    player: { appearance: ['雪线滑手', '赛道车手', '峡谷滑翔者'], accessory: ['不佩戴', '运动计时器', '安全锁扣'] },
  },
  {
    id: 'shanhe', title: '山河行记', english: 'A JOURNEY THROUGH MOUNTAINS AND RIVERS', short: '山水漫游', tag: '山河旅行', number: '11', color: '#527e72', light: '#e6eee7',
    line: '听漓江雨声，看黄山云起，向川藏雪山出发。',
    description: '沿漓江的烟雨与竹影漫步，在黄山松石间等待云海翻涌。<br>再驶向川藏的雪山公路，把一路山河写进自己的行记。',
    location: '桂林 · 漓江', weather: '烟雨 · 19°C', sceneWeathers: ['烟雨 · 19°C', '云海初晴 · 10°C', '高原晴朗 · 8°C'],
    spots: ['漓江烟雨', '黄山云海', '川藏越野'],
    sceneReplaySources: [
      null,
      null,
      new URL('../assets/shanhe-overland-exploration.mp4', import.meta.url).href,
    ],
    sceneThemes: ['shanhe', 'shanhe-huangshan', 'shanhe-overland'],
    outfit: ['轻便旅行装', '山间徒步装', '高原越野装'], vignette: '漓江烟雨 · 黄山云海 · 川藏越野',
    prompt: 'Photorealistic cinematic travel photography of the Li River near Xingping Guilin China on a softly rainy spring dawn, iconic steep layered limestone karst peaks above calm jade green river, bamboo groves and lush riverside vegetation, low drifting white mist, an empty bamboo raft beside an old stone landing, wide eye level view from a spacious wet pale stone riverside path, delicate diffused silver daylight, muted celadon jade and charcoal palette, main river bend and peaks centered for mobile crop, coherent realistic scale, no people, no modern skyline, no fantasy structures, no text, no logo, no watermark',
    otherScenePrompts: [
      'Photorealistic cinematic landscape photography of Huangshan Yellow Mountain Anhui China at sunrise, distinctive weathered pale granite spires above a vast luminous white sea of clouds, elegant twisting Huangshan pine on the left ridge, layered distant peaks in warm mist, ancient granite hiking path and modest gray stone balustrade across the lower foreground, broad open scenic lookout, pale gold dawn light on pine and granite, cool blue gray clouds, realistic geology, eye level immersive view, main peaks and clouds centered for mobile crop, no people, no buildings, no floating islands, no text, no logo, no watermark',
      'Photorealistic cinematic expedition photography on the Sichuan Tibet plateau road in western China, realistic sand beige unbranded four wheel drive expedition SUV with roof luggage and off road tires parked on a broad safe gravel turnout, winding two lane asphalt mountain road toward huge snow capped mountains, tawny alpine meadow and pale rocks, distant Tibetan stone hamlet and blue valley river, clear cobalt sky and white clouds, clean high altitude afternoon sunlight, slate blue ivory ochre palette, wide eye level view from an uncluttered walkable gravel foreground, mountains and SUV readable in central mobile crop, no people, no traffic congestion, no text, no logos, no watermark',
    ],
    player: { appearance: ['山河旅人', '山野行者', '风景记录者'], accessory: ['不佩戴', '旅行相机', '登山指南针'] },
  },
].map(world => {
  const sources = realisticScenes[world.id];
  if (!sources) return world;
  return {
    ...world,
    artStyle: 'realistic',
    prompt: realisticPrompt(world.prompt),
    otherScenePrompts: world.otherScenePrompts.map(realisticPrompt),
    sceneSource: sources[0],
    otherSceneSources: sources.slice(1),
    ...(world.id === 'wild' ? { coverSource: realisticWildCover } : {}),
  };
});
