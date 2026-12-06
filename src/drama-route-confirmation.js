// Check clear ASR intent against FC decisions; other phrasing belongs to the model.
export const uncertainDramaChoice = text => /取消|等等|等一下|再想|没决定|没想好|犹豫|先别|先不|暂时不|或者|要不要|是否|能否|能不能|可以吗|有什么|有哪些|哪里|怎么样|好玩吗|看看(?:选项|路线|卡片)|展示(?:选项|卡片)|介绍|推荐|如果|[?？]|吗[。！!\s]*$/.test(String(text || ''));
export function selectedDramaRoute(text, branches, offered = false) {
  text = String(text || '').trim();
  if (uncertainDramaChoice(text)) return null;
  if (/还是/.test(text) && !/不[，,\s]*还是|[，,].*还是|还是.*(?:吧|出发|就这样)|改成|改去/.test(text)) return null;
  // A correction replaces the previous intention; it is not a second choice.
  const corrections = text.split(/(?:不[，,\s]*还是|不对[，,\s]*|改成|改去|还是)/);
  text = corrections.at(-1);
  const aliases = { city: ['王城', '白石王城'], forest: ['森林', '古林', '精灵森林'], dragon: ['骑龙', '乘龙', '巨龙', '龙栖谷地'],
    sect: ['仙门', '问道'], spirit: ['秘境', '古境'], sword: ['御剑', '御剑云游', '御剑飞行'] };
  let choice = null;
  for (const clause of text.split(/[，,。；;！!]/)) {
    for (const branch of branches) {
      for (const name of [branch.title, ...(aliases[branch.id] || [])]) {
        const index = clause.indexOf(name);
        if (index < 0) continue;
        const before = clause.slice(0, index);
        if (/不(?:想|要|打算)?去|别去|不要|不选/.test(before)) continue;
        if (/(?:去|前往|走入|深入|选择|选|带我|我要)/.test(before) ||
          /^(?:我)?(?:要|想)?(?:骑龙|乘龙|御剑)/.test(clause.trim()) ||
          (offered || corrections.length > 1) && clause.trim().replace(/(?:吧|出发|就它了|了)$/, '') === name) {
          if (choice && choice !== branch.id) return null;
          choice = branch.id;
        }
      }
    }
  }
  if (!choice && offered && /^(?:我)?(?:选|选择|去|就|我要)?第?[一二三123]个(?:吧|出发)?[。！!\s]*$/.test(text)) {
    const index = { 一: 0, 二: 1, 三: 2, 1: 0, 2: 1, 3: 2 }[text.match(/[一二三123]/)[0]];
    choice = branches[index]?.id || null;
  }
  return choice;
}
