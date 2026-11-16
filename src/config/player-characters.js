const themes = {
  qing: ['宫苑佳人', '清雅公子', '月白与淡青旗装，海棠点缀，温雅清宫气质', 'Qing dynasty Chinese palace', 'pale jade silk Manchu robe with ivory trim and subtle begonia embroidery', 'neat elegant Manchu updo with a small begonia hairpin', 'historically plausible Qing male hairstyle and restrained dark silk cap'],
  baker: ['伦敦侦探', '贝克街探员', '雾绿英伦大衣，沉静敏锐的维多利亚侦探', 'Victorian London detective', 'forest green wool detective coat over ivory shirt and brown waistcoat', 'chestnut hair in a neat low Victorian bun', 'short dark brown hair, clean shaven'],
  palace: ['雪山探险家', '古墓探险家', '青灰冲锋衣与探险装备，冷静坚定', 'modern snowy mountain archaeological expedition', 'slate teal expedition jacket with harness and a compact backpack', 'dark hair tied into a practical low ponytail', 'short dark hair'],
  shanhai: ['青莲剑仙', '云海剑修', '青绿仙袍与流云衣袖，清逸御剑气质', 'Chinese xianxia immortal sword cultivator', 'layered celadon and ivory flowing silk robes with a jade waist sash', 'long black hair in a graceful half updo with a jade pin', 'long black hair tied in a high half topknot with a jade hair ornament'],
  fantasy: ['月林精灵', '白城游侠', '森林绿轻甲与月白披风，精灵世界的旅人', 'original western high fantasy elf', 'muted forest green fitted leather armor with a light ivory cloak', 'long ash brown hair in a loose braided half updo', 'shoulder length ash brown hair partly tied back'],
  fairytale: ['星光公主', '童话王子', '蓝白童话礼服与星光细节，明亮柔和', 'original whimsical animated fairytale', 'powder blue and pearl white fairytale attire with small gold star embroidery', 'soft wavy brown hair with a tiny star ornament', 'soft neatly styled brown hair'],
  apocalypse: ['废土行者', '末世游侠', '旧军绿外套与灰蓝工装，坚韧而温暖', 'post apocalyptic survivor', 'weathered olive utility jacket and slate blue layers with a compact shoulder radio', 'dark hair in a practical low braid', 'short tousled dark hair, clean shaven'],
  space: ['星海领航员', '星舰航行者', '银白航行服与青蓝光带，简洁未来感', 'interstellar science fiction navigator', 'sleek ivory and slate blue spacecraft flight suit with subtle cyan seam lights, no helmet', 'dark hair in a tidy low ponytail', 'short neatly styled dark hair'],
  museum: ['博物夜行者', '文物研究员', '暖白衬衫与深棕外套，优雅的博物馆夜游客', 'museum explorer and art historian', 'warm ivory shirt and dark cocoa brown tailored jacket, understated museum visitor clothes', 'dark brown hair in a neat low bun', 'short dark brown hair, clean shaven'],
  art: ['睡莲漫游者', '画境旅人', '浅绿与米白画境衣，带有柔和油画笔触', 'original impressionist garden traveler', 'soft sage green and ivory linen layers with a pale lavender scarf', 'soft wavy dark hair loosely pinned back', 'short softly waved dark hair'],
  wild: ['生命观察员', '远古探险家', '卡其探险服与苔绿背心，追寻恐龙、冰河与沉没古城的探索者', 'adventure expedition explorer of prehistoric worlds, ice age wilderness and sunken ancient cities', 'sand khaki field shirt and moss green lightweight vest with binoculars on a strap', 'dark hair tied into a simple ponytail', 'short dark hair, clean shaven'],
  jurassic: ['恐龙研究员', '岛屿巡护员', '沙色研究服与深绿工作衣，热带岛屿探险家', 'tropical dinosaur island researcher', 'sand colored field shirt and dark green practical ranger vest with a small amber pendant', 'dark hair in a practical ponytail', 'short dark hair, clean shaven'],
  extreme: ['雪峰挑战者', '极限领航员', '冰蓝运动外套与橙色细节，轻盈有力量', 'alpine extreme sports adventurer', 'ice blue technical sports jacket with restrained burnt orange trim, no helmet', 'dark hair in a low sporty ponytail', 'short neat dark hair'],
  shanhe: ['山河旅人', '山野行者', '卡其旅行装与苔绿背心，轻便的山水旅行者', 'modern Chinese landscape traveler and outdoor explorer', 'sand khaki field shirt and moss green lightweight vest with binoculars on a strap', 'dark hair tied into a simple ponytail', 'short dark hair, clean shaven'],
};

export const characterThemes = Object.keys(themes);
export const playerEditingType = 'subject_replacement';
// Back silhouettes are drawn from the same approved character reference designs.
const backDesigns = {
  qing: { garment: 'robe', cloth: '#bdc8be', light: '#e5e6d8', dark: '#82998d', trim: '#e7e5d6', trousers: '#a0ada3', hair: '#232722', femaleHair: 'manchu', maleHair: 'cap', detail: 'begonia' },
  baker: { garment: 'coat', cloth: '#3c5545', light: '#617365', dark: '#233a30', trim: '#302d24', trousers: '#373e34', hair: '#49362b', femaleHair: 'low-bun', maleHair: 'short', detail: 'coat' },
  palace: { garment: 'jacket', cloth: '#45636c', light: '#7c969d', dark: '#2c444e', trim: '#3a4240', trousers: '#424b48', hair: '#252824', femaleHair: 'ponytail', maleHair: 'short', detail: 'backpack' },
  shanhai: { garment: 'robe', cloth: '#a2c4b8', light: '#e2ede0', dark: '#739a8e', trim: '#c5d1ab', trousers: '#becdc0', hair: '#232924', femaleHair: 'half-up', maleHair: 'topknot', detail: 'silk', female: { cloth: '#dddcc8', light: '#f2f0df', dark: '#aebaa8' } },
  fantasy: { garment: 'armor', cloth: '#43593c', light: '#6f7d58', dark: '#263e29', trim: '#b8bba1', trousers: '#3b4934', hair: '#685a43', femaleHair: 'braided-half', maleHair: 'shoulder', detail: 'ivory-cloak' },
  fairytale: { garment: 'tunic', cloth: '#9dbdd9', light: '#d8eafa', dark: '#6b91bc', trim: '#f1e7ce', trousers: '#d3dfed', hair: '#80523e', femaleHair: 'waves', maleHair: 'short', detail: 'stars', female: { garment: 'dress' } },
  apocalypse: { garment: 'jacket', cloth: '#646c4c', light: '#8a8e69', dark: '#3d4a37', trim: '#49463a', trousers: '#4f6067', hair: '#3a3028', femaleHair: 'braid', maleHair: 'tousled', detail: 'radio' },
  space: { garment: 'suit', cloth: '#dce3d9', light: '#f4f4e6', dark: '#acbcbc', trim: '#526f82', trousers: '#d3dfd9', hair: '#242a26', femaleHair: 'ponytail', maleHair: 'short', detail: 'cyan' },
  museum: { garment: 'blazer', cloth: '#4e3d30', light: '#766050', dark: '#302c24', trim: '#d9d0b7', trousers: '#39362d', hair: '#342e25', femaleHair: 'low-bun', maleHair: 'short', detail: 'tailored' },
  art: { garment: 'shirt', cloth: '#a3bfa7', light: '#dce4c9', dark: '#7d9f8b', trim: '#ded8c2', trousers: '#e1dfcd', hair: '#3d362a', femaleHair: 'pinned-waves', maleHair: 'tousled', detail: 'scarf', female: { garment: 'dress' } },
  wild: { garment: 'vest', cloth: '#aeb08b', light: '#d9ceb0', dark: '#8b9477', trim: '#4d5b3e', trousers: '#c7bca0', hair: '#2c3028', femaleHair: 'ponytail', maleHair: 'short', detail: 'field' },
  jurassic: { garment: 'vest', cloth: '#b7b193', light: '#d7cbb0', dark: '#8f977a', trim: '#3f5036', trousers: '#a7a489', hair: '#2c2d25', femaleHair: 'ponytail', maleHair: 'short', detail: 'field' },
  extreme: { garment: 'jacket', cloth: '#91b9c7', light: '#c2e0e4', dark: '#527e95', trim: '#ac643d', trousers: '#648d9e', hair: '#242d29', femaleHair: 'ponytail', maleHair: 'short', detail: 'sport' },
  shanhe: { garment: 'vest', cloth: '#aeb08b', light: '#d9ceb0', dark: '#8b9477', trim: '#4d5b3e', trousers: '#c7bca0', hair: '#2c3028', femaleHair: 'ponytail', maleHair: 'short', detail: 'field' },
};
export function characterBackDesign(theme, gender) {
  const design = backDesigns[theme] || backDesigns.qing;
  return { ...design, ...(design[gender] || {}), hairstyle: gender === 'male' ? design.maleHair : design.femaleHair };
}
export function charactersFor(theme) {
  const [female, male, description] = themes[theme] || themes.qing;
  return [{ gender: 'female', name: female, description }, { gender: 'male', name: male, description }];
}
export function characterPrompt(theme, gender) {
  const [, , , setting, attire, femaleHair, maleHair] = themes[theme] || themes.qing;
  const style = theme === 'fairytale' ? 'polished expressive animated film character, smooth clean shapes and delicate soft rendering'
    : theme === 'art' ? 'refined painterly game character, subtle impressionist brushwork, clear facial features'
    : 'cinematic realistic game character portrait, natural detailed face, finely rendered fabric';
  return `One single adult ${gender === 'male' ? 'man' : 'woman'}, age 25, original ${setting} player character. ${style}. ${attire}. ${gender === 'male' ? maleHair : femaleHair}. Calm warm expression, direct eye contact, front facing, neutral relaxed pose, arms naturally down beside torso, hands visible. Full head and hair entirely visible with generous margin above head, portrait from head to just below knees, symmetrical centered composition, person occupies 70 percent of image width. Soft diffuse frontal light, clean light gray seamless studio background, no scenery, no other people, no text, no watermark, no image frames, no split panels, no weapons held in hands.`;
}
