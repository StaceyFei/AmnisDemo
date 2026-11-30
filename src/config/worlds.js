import { raphaelSchoolOfAthensSource, escherEndlessStaircaseSource, monetPoppyFieldSource } from './artwork-sources.js';
import { realisticScenes, realisticWorldCovers, realisticPrompt } from './realistic-assets.js';
import documentScenes from '../assets/lark-scene-sources.json' with { type: 'json' };

// Scene names remain stable even when world groupings or spot order change.
const documentSceneSources = new Map(
  Object.values(documentScenes.scenes).flat().map(scene => [
    scene.name, new URL(`../assets/${scene.file}`, import.meta.url).href,
  ]),
);

const prehistoric = 'Cinematic realistic prehistoric expedition landscape, majestic anatomically accurate Brachiosaurus with an extremely long upright neck browsing tall trees beside a luminous turquoise lake, smaller dinosaur herd in the distance, lush tree ferns and palms, hazy volcanic peaks and waterfalls, warm golden sunlight, open grassy observation path in foreground, emerald sand and lake blue palette, premium adventure film environment, no modern park gates, no people, no text, no watermark, no gore';
const mars = 'Photorealistic live action Lonely Mars expedition landscape, vast silent rust red rocky plain and layered ochre canyon cliffs beneath a pale dusty peach sky, small practical ivory research habitat with airlock antenna and solar panels, six wheeled Mars rover with paired wheel tracks, spacious rocky foreground for exploration, believable iron oxide dust basalt and sedimentary geology, long amber low sun shadows, restrained red ochre and ivory palette, isolated frontier atmosphere, eye level cinematic wide shot, no ringed planet, no space station deck, no ocean, no plants, no people, no text, no watermark';
const underwater = 'Cinematic photorealistic first person scuba diving exploration of an ancient city sunken on the ocean floor, submerged entirely in open deep blue water, monumental weathered limestone arch and broken colonnade framing an ancient temple and stepped terraces in turquoise haze, collapsed stone streets and carved ruins partly buried in pale sand, natural coral and sea fans growing over masonry, a sea turtle and schools of silver fish swimming between the columns, distant manta ray above the ruins, soft shafts of sunlight and realistic underwater caustics, suspended particles and small exhaled bubbles at the edge of the view, immersive eye level diving perspective, expansive clear foreground, coherent ancient Mediterranean architecture, no glass enclosure, no observation tunnel, no dry interior, no modern buildings, no science fiction structures, no people, no text, no watermark';
const iceAge = 'Exploration game scene background for Ice Age Adventure: cinematic photorealistic Pleistocene wilderness, anatomically realistic woolly mammoths beside a frozen turquoise lake, immense blue glacier cliffs and snow covered peaks, frosted grasses and wind sculpted snow, golden sunrise and cool pale blue ice, open snowy foreground, no people, no buildings, no dinosaurs, no text, no watermark';
const alienRuins = 'Exploration game scene background for Alien Ruins: photorealistic science fiction film still, monumental weathered basalt arches and carved alien monoliths with faint cyan engraved seams, ochre rocky plateau beneath an indigo twilight sky and huge pale crescent moon, small white expedition rover, immersive eye level view and clear dusty foreground, believable stone textures, no people, no text, no watermark';
const timeRift = 'Exploration game scene background for Time Rift: cinematic photorealistic multidimensional space, vast midnight blue cosmic void filled with precise nested gold rectangular and cubic lattice frames extending in different directions, suspended cutaway fragments of sunlit ivory rooms with wooden bookshelves, an amber evening study, a doorway and potted plant, orange cosmic filaments and a deep blue ocean horizon existing side by side as different time fragments, realistic wood plaster glass and warm volumetric light, immersive first person view with expansive open foreground, mysterious overlapping memories and deep geometric perspective, no people, no spacecraft, no observation window, no spherical wormhole, no clock faces, no text, no logo, no watermark';
const castle = 'Cinematic hand painted epic western high fantasy landscape, ancient white stone castle with tall towers above a lush emerald valley, arched stone bridge and medieval village, majestic dragon flying across a copper sunset sky, waterfalls and distant mountains, open foreground meadow trail, enchanted adventurous atmosphere, highly detailed fantasy game concept art, no text, no watermark';
const escher = 'Immersive original impossible architectural world inspired by M C Escher, monumental endless staircases connecting in contradictory directions, interlocking stone galleries and archways with multiple gravity orientations, intricate black and white lithographic linework and cross hatching, warm ivory charcoal and graphite palette, mysterious elegant geometric perspective illusion, open foreground staircase landing suitable for walking into the artwork, panoramic composition, original arrangement, no colorful night sky, no stars, no gallery frames, no text, no watermark';
const schoolOfAthens = 'Raphael, The School of Athens, Renaissance fresco, faithful original composition with Plato and Aristotle at the center, groups of ancient Greek philosophers gathered on broad marble steps, monumental classical arches and coffered vaults, balanced linear perspective, warm ivory stone and muted terracotta blue robes, original fresco colors and detail, no added people, no modern objects, no text, no watermark';
const poppyField = 'Immersive original landscape inspired by Claude Monet Poppy Field at Argenteuil, sunlit rolling golden green meadow filled with vivid scarlet red wild poppies, pale ochre footpath winding toward a distant cream and terracotta French village, small golden hay bales, dark cypress trees and soft blue hills, powder blue sky with ivory summer clouds, authentic impressionist oil brushstrokes and tactile impasto, open foreground, no pond, no water lilies, no people, no gallery frames, no text, no watermark';
const snow = 'Cinematic photorealistic alpine snowboard descent, broad groomed downhill snow slope with colorful red blue orange yellow slalom flags and carved snowboard tracks winding into a deep mountain valley, immense jagged snow covered rocky peaks, sparse frosted evergreen trees and granite boulders along the edges, graphite snowboard with two black bindings and a black helmet with red goggles on a snow bank at the right foreground, clear open central track for exploration, crisp blue sky and bright winter morning light with natural cool shadows, sharp clean snow texture and expansive downhill perspective, no people, no ski lift, no skis, no parachutes, no blurred sparkles, no text, no logo, no watermark';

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
    location: '旧城 · 废墟商业街', weather: '灰雨 · 9°C',
    spots: ['废墟商业街', '七号避难所', '废弃地铁站'], outfit: ['废土风衣', '旧城工装', '救援战术服'], vignette: '雨中的最后一段广播',
    sceneReplaySources: [
      new URL('../assets/apocalypse-street-exploration.mp4', import.meta.url).href,
      new URL('../assets/apocalypse-shelter-exploration.mp4', import.meta.url).href,
      new URL('../assets/apocalypse-subway-exploration.mp4', import.meta.url).href,
    ],
    otherScenePrompts: [
      'Cinematic hand painted post apocalyptic city environment for an immersive exploration game, deserted modern city after a blackout, weathered concrete towers with broken windows, overgrown abandoned avenue, cracked asphalt and a rusted abandoned bus, fortified underground shelter entrance on the left with one warm amber lamp, distant radio tower rising through blue gray rain and low fog, scattered weeds and wet reflections, restrained slate blue charcoal and olive palette with subtle warm amber light, melancholic yet hopeful atmosphere, beautiful detailed animated film concept art, wide eye level composition with open foreground for walking, no people, no gore, no text, no watermark',
      'Cinematic post apocalyptic abandoned underground subway station, spacious walkable platform, weathered concrete pillars and flaking pale gray tiled walls receding into a dark arched tunnel, derelict olive gray metro train with broken windows along the right side tracks, rusted rails and cracked platform tiles with shallow puddles, abandoned benches and scattered cables, cold slate blue daylight from a distant stairwell and small warm amber emergency lamps, restrained slate blue charcoal and muted olive palette, melancholic yet hopeful survival atmosphere, eye level wide composition with clear open foreground, no people, no gore, no signs, no readable text, no logos, no watermark',
    ],
    prompt: 'Cinematic hand painted deserted post apocalyptic shopping street, abandoned shop fronts with broken glass and sagging metal awnings, rusted bus and cracked asphalt puddles, vines over weathered concrete buildings, slate blue rain and low fog with one small hopeful amber window, open foreground for exploration, no people, no gore, no text, no watermark',
  },
  {
    id: 'fairytale', title: '指尖童话', english: 'FINGERTIP FAIRY TALES', short: '手作奇境', tag: '手作童话', number: '12', color: '#739b7a', light: '#eef1e3', artStyle: 'fairytale',
    line: '一缕羊毛、一团黏土、一张纸，织出小小世界。', description: '在这里，羊毛织成起伏的牧场，黏土捏出温暖的小镇，一张纸折起连绵山河。<br>跟随露米穿过三个手作世界，寻找藏在纹理、指痕与折痕里的童话。',
    location: '手作世界 · 黏土小镇', weather: '午后晴光 · 24°C', sceneWeathers: ['午后晴光 · 24°C', '暖阳 · 22°C', '山间微风 · 20°C'],
    spots: ['黏土小镇', '毛毡牧场', '纸雕山河'], outfit: ['手作漫游装', '牧场针织披肩', '纸艺旅行斗篷'], vignette: '藏在指尖的三种童话',
    coverSource: new URL('../assets/craft-fairytale-cover.webp', import.meta.url).href,
    sceneSource: new URL('../assets/craft-fairytale-clay.webp', import.meta.url).href,
    otherSceneSources: [
      new URL('../assets/craft-fairytale-felt.webp', import.meta.url).href,
      new URL('../assets/craft-fairytale-paper.webp', import.meta.url).href,
    ],
    sceneReplaySources: [
      new URL('../assets/fairytale-clay-exploration.mp4', import.meta.url).href,
      new URL('../assets/fairytale-felt-exploration.mp4', import.meta.url).href,
      new URL('../assets/fairytale-paper-exploration.mp4', import.meta.url).href,
    ],
    coverPrompt: 'World selection cover for Fingertip Fairy Tales, tactile handcrafted miniature landscape linking a green wool felt sheep pasture and cream crochet windmill, a pastel modeling clay town with terracotta roofs, and layered teal folded paper mountains and curled clouds, a single winding ivory path, warm daylight, vertical macro diorama photography, visible wool fibers clay modeling marks and crisp paper folds, no people, no text, no watermark',
    prompt: 'Exploration game map background for Clay Town, handmade stop motion miniature village sculpted from modeling clay, pastel cream coral mint blue houses and terracotta roofs, rounded doors circular windows and plump clay trees, blue toy car, sandy lane through open foreground, subtle thumb impressions matte clay texture, warm afternoon sun, eye level macro diorama photography, no people, no text, no watermark',
    otherScenePrompts: [
      'Exploration game map background for Felt Pasture, handcrafted stop motion miniature rolling green needle felt and knitted wool hills, cream crochet windmill with dark blades, fluffy white wool sheep by wooden fences, blue felt sky and stitched clouds, winding clear foreground path, warm daylight, visible wool fibers and embroidery, eye level macro diorama photography, no people, no text, no watermark',
      'Exploration game map background for Paper Mountains and Rivers, layered teal jade folded paper mountains, turquoise cut paper river and ivory angular zigzag paper bridge leading from open foreground into a valley, curled white paper clouds and yellow origami birds, visible paper grain crisp folds and layered warm shadows, eye level paper sculpture photography, no people, no text, no watermark',
    ],
    player: { appearance: ['仙境旅人', '故事公主', '森林精灵'], accessory: ['不佩戴', '星光魔法杖', '珍珠蝴蝶结'] },
  },
  {
    id: 'wild', title: '失落纪元', english: 'ECHOES OF LOST EPOCHS', short: '远古寻踪', tag: '远古探险', number: '07', color: '#507c72', light: '#e2eee7',
    line: '循着恐龙的足迹，越过冰河，潜入沉没的古城。', description: '在侏罗纪世界追寻恐龙的足迹，于冰河冒险穿过猛犸与冰川守望的荒野。<br>再潜入深海遗城，沿覆满珊瑚的石拱门，寻找失落纪元留下的生命与文明印记。',
    location: '侏罗纪 · 恐龙湖谷', weather: '晨雾 · 27°C', sceneWeathers: ['晨雾 · 27°C', '冰原晨光 · −22°C', '水下 · 24°C'],
    spots: ['侏罗纪世界', '冰河冒险', '深海遗城'], sceneThemes: ['jurassic', 'ice-age', 'underwater'],
    sceneReplaySources: [
      new URL('../assets/wild-prehistoric-exploration.mp4', import.meta.url).href,
      new URL('../assets/wild-ice-age-exploration.mp4', import.meta.url).href,
      new URL('../assets/wild-underwater-exploration.mp4', import.meta.url).href,
    ],
    sceneCameraModes: ['follow', 'follow', 'first'],
    outfit: ['探险观察服', '冰原防寒服', '水下潜水服'], vignette: '侏罗纪世界 · 冰河冒险 · 深海遗城',
    prompt: prehistoric, otherScenePrompts: [iceAge, underwater],
    player: { appearance: ['远古探索者', '冰原探险家', '生命观察员'], accessory: ['不佩戴', '观察望远镜', '探险指南针'] },
  },
  {
    id: 'space', title: '太空漫步', english: 'AN ODYSSEY BEYOND THE STARS', short: '星际远航', tag: '太空探索', number: '12', color: '#546c91', light: '#e5eaf3',
    line: '踏入异星遗迹，穿行火星荒原，在时间之隙触摸另一刻。', description: '远航星舰收到一段来自异星遗迹的古老信号，火星荒原上的探测车正等待新的坐标。<br>沿着星遥标记的航线进入时间之隙，在重叠的多维空间与悬浮房间之间，寻找那段信号留下的时间回声。',
    location: '深空 · 异星遗迹', weather: '异星暮光 · −12°C', sceneWeathers: ['异星暮光 · −12°C', '沙尘 · −55°C', '维度交叠 · 时间静谧'],
    spots: ['异星遗迹', '火星荒原', '时间之隙'], sceneThemes: ['alien-ruins', 'mars', 'space'],
    sceneReplaySources: [
      new URL('../assets/space-alien-ruins-exploration.mp4', import.meta.url).href,
      new URL('../assets/wild-mars-exploration.mp4', import.meta.url).href,
      new URL('../assets/space-time-rift-exploration.mp4', import.meta.url).href,
    ],
    sceneCameraModes: ['follow', 'follow', 'first'],
    outfit: ['行星勘探服', '火星舱外服', '星舰航行服'], vignette: '异星遗迹 · 火星荒原 · 时间之隙',
    prompt: alienRuins, otherScenePrompts: [mars, timeRift],
    player: { appearance: ['星舰旅人', '行星勘探员', '深空领航员'], accessory: ['不佩戴', '星航徽章', '通讯模块'] },
  },
  {
    id: 'fantasy', title: '中土世界', english: 'WHERE DRAGONS GUARD THE DAWN', short: '龙与魔法', tag: '史诗奇幻', number: '08', color: '#655b81', light: '#e9e5ef',
    line: '穿过城堡的门，听见巨龙的低语。', description: '古老城堡守着群山，精灵的灯火在森林深处闪烁。<br>一枚失落的龙纹符印，将你引向魔法与传说。',
    location: '中土 · 白石王城', weather: '暮晴 · 16°C',
    spots: ['白石王城', '精灵森林', '龙栖谷地'], outfit: ['王城旅装', '精灵法袍', '龙纹轻甲'], vignette: '城堡上空的龙纹符印',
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
    line: '越过画框，走入色彩与光影交汇的世界。', description: '从莫奈《罂粟田》启发的印象花田出发，穿过艾舍尔的无尽阶梯。<br>最后抵达拉斐尔《雅典学院》，漫游三位画家的世界。',
    location: '画境 · 印象花田', weather: '画境 · 静谧',
    spots: ['印象花田', '无尽阶梯', '雅典学院'], outfit: ['印象漫游装', '黑白几何衣', '古典画境衣'], vignette: '印象花田中的一束光',
    sceneReplaySources: [
      new URL('../assets/art-poppy-field-exploration.mp4', import.meta.url).href,
      new URL('../assets/art-stairs-exploration-v2.mp4', import.meta.url).href,
      new URL('../assets/art-athens-exploration-v2.mp4', import.meta.url).href,
    ],
    prompt: poppyField, sceneSource: monetPoppyFieldSource,
    coverPrompt: poppyField, coverSource: monetPoppyFieldSource,
    otherSceneSources: [escherEndlessStaircaseSource, raphaelSchoolOfAthensSource], otherScenePrompts: [
      escher,
      schoolOfAthens,
    ],
    player: { appearance: ['画中旅人', '印象派画家', '逐光收藏家'], accessory: ['不佩戴', '调色盘胸饰', '画笔挂饰'] },
  },
  {
    id: 'extreme', title: '极限逐风', english: 'CHASE THE WIND, FEEL THE SPEED', short: '疾速逐风', tag: '极限运动', number: '10', color: '#397f9a', light: '#e0edf2',
    line: '沿海岸追风，滑过雪岭，竞逐浮空。', description: '骑上摩托沿海岸追风，在雪域速降挑战急速滑降，再踏上滑板穿越浮空竞速的悬空赛道。<br>把每一次出发，变成值得回望的瞬间。',
    location: '地中海 · 滨海公路', weather: '海风晴朗 · 17°C', sceneWeathers: ['海风晴朗 · 17°C', '晴雪 · −8°C', '赛道晴暖 · 23°C'],
    spots: ['海岸追风', '雪域速降', '浮空竞速'], sceneThemes: ['extreme', 'extreme', 'extreme'],
    sceneReplaySources: [
      new URL('../assets/extreme-coastal-wind-exploration.mp4', import.meta.url).href,
      new URL('../assets/extreme-snow-descent-exploration.mp4', import.meta.url).href,
      new URL('../assets/extreme-floating-race-exploration.mp4', import.meta.url).href,
    ],
    outfit: ['摩托骑行服', '雪山滑雪服', '浮空滑板护具'], vignette: '海岸追风 · 雪域速降 · 浮空竞速',
    prompt: 'Cinematic photorealistic coastal motorcycle adventure, sweeping asphalt highway along Mediterranean sea cliffs, turquoise ocean on the left, steel guardrails and red white kerbs, pale stone houses and rock tunnel on the right, distant suspension bridge, black and yellow sports motorcycle on the right shoulder, warm golden sunset and natural sea haze, spacious open central foreground, realistic road and motorcycle proportions, no cars, no skateboards, no parachutes, no people, no text, no watermark',
    otherScenePrompts: [
      snow,
      'Cinematic photorealistic futuristic hover skateboard raceway, broad elevated metallic track with cyan illuminated edges winding through floating rocky islands above clouds, ancient stone temple with a luminous blue circular portal ahead, lush cliffside waterfalls, clear sunny blue sky, recognizable wheel-less hovering skateboard and gray protective helmet at the right edge of the foreground, spacious clear central track for exploration, realistic brushed metal stone and vegetation, no cars, no motorcycles, no parachutes, no people, no text, no watermark',
    ],
    player: { appearance: ['海岸骑手', '雪线滑手', '浮空滑板手'], accessory: ['不佩戴', '运动计时器', '安全锁扣'] },
  },
  {
    id: 'shanhe', title: '山河纵横', english: 'ACROSS MOUNTAINS AND RIVERS', short: '纵横山河', tag: '山河旅行', number: '11', color: '#527e72', light: '#e6eee7',
    line: '漫步天山牧野，越川藏雪山，在张家界峰林间寻路。',
    description: '从天山雪峰下的草原与牧场出发，驶向川藏的雪山公路与高原河谷。<br>再走入张家界云雾环绕的峰林，在一段段未知山路中，留下纵横山河的旅行印记。',
    location: '新疆 · 天山', weather: '草原晴风 · 16°C', sceneWeathers: ['草原晴风 · 16°C', '高原晴朗 · 8°C', '峰林薄雾 · 16°C'],
    spots: ['天山牧野', '川藏越野', '迷失张家界'],
    sceneReplaySources: [
      new URL('../assets/shanhe-tianshan-exploration.mp4', import.meta.url).href,
      new URL('../assets/shanhe-overland-exploration.mp4', import.meta.url).href,
      new URL('../assets/shanhe-zhangjiajie-exploration.mp4', import.meta.url).href,
    ],
    sceneThemes: ['shanhe-tianshan', 'shanhe-overland', 'shanhe-zhangjiajie'],
    outfit: ['轻便旅行装', '高原越野装', '峰林徒步装'], vignette: '天山牧野 · 川藏越野 · 迷失张家界',
    prompt: 'Exploration game scene background for Tianshan Pastoral Journey: photorealistic cinematic alpine pasture in the Tian Shan mountains of Xinjiang China, fresh green rolling meadow with tiny wildflowers, continuous rugged snow capped mountain range, dark spruce forest on a distant hillside, grazing horses and a small sheep flock in the middle distance, a small off-white felt yurt far away, gently curving earth footpath in spacious open grassy foreground, immersive eye level view, crisp early summer morning and pale gold sunlight, soft clouds and blue sky, believable real geology and animal scale, no people, no river gorge, no boat, no wooden deck, no city, no fantasy mountains, no text, no logos, no watermark',
    otherScenePrompts: [
      'Photorealistic cinematic expedition photography on the Sichuan Tibet plateau road in western China, realistic sand beige unbranded four wheel drive expedition SUV with roof luggage and off road tires parked on a broad safe gravel turnout, winding two lane asphalt mountain road toward huge snow capped mountains, tawny alpine meadow and pale rocks, distant Tibetan stone hamlet and blue valley river, clear cobalt sky and white clouds, clean high altitude afternoon sunlight, slate blue ivory ochre palette, wide eye level view from an uncluttered walkable gravel foreground, mountains and SUV readable in central mobile crop, no people, no traffic congestion, no text, no logos, no watermark',
      'Exploration game scene background for Lost in Zhangjiajie: photorealistic cinematic Wulingyuan National Forest Park China, immense slender quartz sandstone pillars above a deep forested gorge, pines on rock summits and white drifting mist, winding damp stone hiking trail and modest weathered stone guardrail in spacious foreground, immersive eye level overlook, mysterious diffuse morning light and pale golden rays, natural moss rock and leaf textures, emerald green sandstone gray and ivory palette, no floating rocks, no fantasy planet, no people, no buildings, no text, no logo, no watermark',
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
    ...(realisticWorldCovers[world.id] ? { coverSource: realisticWorldCovers[world.id] } : {}),
  };
}).map(world => {
  if (world.id === 'baker') return world;
  const previousSources = [world.sceneSource, ...(world.otherSceneSources || [])];
  const sources = world.spots.map((name, index) =>
    documentSceneSources.get(name) || previousSources[index],
  );
  return {
    ...world,
    coverSource: world.coverSource || world.sceneSource,
    sceneSource: sources[0],
    otherSceneSources: sources.slice(1),
  };
});
