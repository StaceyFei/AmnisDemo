// Derive a short name from the setting without delaying world creation.
export function generatedWorldName(setting) {
  const text = String(setting).trim();
  const named = text.match(/(?:名为|叫做|名字是|称为)\s*[「“"'《]?([^」”"'》，,。；;！？!?\n]{2,24})/);
  if (named?.[1].trim()) return named[1].trim().slice(0, 24);

  const mood = [
    [/星星.{0,12}(?:落|坠)|落星|星雨/, '落星'],
    [/云海|云端|漂浮|浮空/, '云海'],
    [/海底|深海|水下/, '深蓝'],
    [/月光|月亮|月色/, '月下'],
    [/雪|冰川|冰封/, '雪境'],
    [/雾|侦探|福尔摩斯/, '雾中'],
    [/星际|宇宙|太空|星空/, '星河'],
    [/废墟|末日|末世/, '余烬'],
    [/魔法|精灵|仙境/, '幻梦'],
    [/夜|暮色|黄昏/, '暮光'],
  ].find(([pattern]) => pattern.test(text))?.[1] || '';
  const place = [
    [/博物馆/, '博物馆'], [/图书馆/, '书馆'], [/列车|火车/, '列车'],
    [/车站/, '车站'], [/伦敦/, '伦敦'], [/城堡/, '古堡'],
    [/宫殿|天宫|皇宫/, '宫阙'], [/城市|都市|小城|城镇/, '之城'],
    [/小镇|镇子/, '小镇'], [/村庄|村落/, '村落'], [/海岛|岛屿|小岛|浮岛/, '之岛'],
    [/森林|树林/, '森林'], [/花园/, '花园'], [/湖泊|湖边|湖畔/, '湖畔'],
    [/沙漠/, '沙海'], [/山|峰/, '群山'], [/海|洋/, '海境'],
    [/飞船|空间站/, '航站'], [/街道|街区/, '长街'],
  ].find(([pattern]) => pattern.test(text))?.[1];
  if (place) return `${mood || '梦中'}${place}`;
  if (mood) return `${mood}梦境`;
  const opening = text.split(/[，,。；;！？!?\n]/)[0]
    .replace(/^(?:我想(?:要)?(?:创建|探索)?|请(?:创建|生成)|这是|这里是|一个|一座|一片|一处|有一个)\s*/, '')
    .replace(/[<>"'&「」“”《》]/g, '').trim();
  return opening ? opening.slice(0, 12) : '未命名的梦境';
}
