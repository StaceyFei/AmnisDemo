import { dramaThemes } from './interactive-drama.js';

// Match the active catalogue used by main.js, including each entrance map.
// Derive full names from the UI configuration so renames stay in sync.
const themeNames = theme => [
  ...theme.branches.flatMap(branch => [branch.title, branch.choiceTitle]),
  theme.introWorld?.title, theme.title,
];
export const sceneHotwords = Object.freeze([...new Set(
  dramaThemes.flatMap(themeNames).filter(Boolean),
)]);

// Spoken route names are often shorter than the labels on the cards.
// Keep these local to the current theme to limit unrelated recognition hints.
const aliases = {
  shanhai: ['御剑', '仙门', '秘境', '御剑飞行'],
  wuxia: ['竹海', '大漠', '孤城'],
  qing: ['丹陛', '星阁', '雪苑', '梅苑'],
  fantasy: ['王城', '乘龙', '骑龙'],
  extreme: ['重卡', '滑板', '峡谷', '巡航'],
};

export function asrHotwordContext(themeId) {
  const theme = dramaThemes.find(item => item.id === themeId);
  // RTC direct input has a 200-token limit; the streaming recognizer also
  // truncates from the end. Put the current routes and their short forms first.
  // Retain every active map/theme name in the submitted vocabulary.
  const words = [...new Set([
    ...(aliases[theme?.id] || ['御剑']),
    ...(theme ? themeNames(theme) : []),
    ...sceneHotwords,
  ].filter(Boolean))];
  // Both RTC ProviderParams.context and native ASR corpus.context take a
  // JSON STRING, not an object. Do not hard-replace homophones in transcripts.
  // https://docs.volcengine.com/docs/6348/1563620
  return JSON.stringify({ hotwords: words.map(word => ({ word })) });
}
