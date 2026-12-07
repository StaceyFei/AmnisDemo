const escapeHTML = value => String(value).replace(/[&<>"']/g, char =>
  ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[char]));

// Scene examples for the recommendation UI until model recommendations arrive.
export function mockRecommendedCommands(world, scene) {
  if (world.worldFirst && !world.branchId) {
    return world.themeId === 'shanhai'
      ? ['沿问道台向前探索', '靠近仙师听取指引', '转动视角观察云海']
      : ['沿哨站小径向前走', '靠近艾德林交谈', '抬头观察远处烽火'];
  }
  const examples = {
    shanhai: ['沿山间小径向前探索', '抬头观察云海群山', '放慢脚步环顾四周'],
    fantasy: ['沿前方道路继续探索', '靠近观察远处建筑', '转动视角寻找新线索'],
    wuxia: ['沿旧道探寻镖队踪迹', '放轻脚步靠近前方', '环顾四周寻找线索'],
    qing: ['沿宫道继续向前', '靠近观察门前动静', '环顾四周寻找来声'],
    apocalypse: ['放轻脚步避开尸群', '靠近观察前方入口', '环顾四周确认退路'],
    extreme: ['沿赛道向前加速', '压低重心通过弯道', '转动视角观察前路'],
  };
  return examples[world.themeId] || [
    `向${world.spots?.[scene] || world.location || '前方'}继续探索`,
    '靠近观察眼前景物', '转动视角环顾四周',
  ];
}

export function explorationCommands(world, scene, icon) {
  return `<section class="world-command-panel" aria-label="探索指令">
    <div class="world-command-recommendations" role="group" aria-label="推荐指令" hidden>
      <span class="world-command-label">推荐</span>
      ${mockRecommendedCommands(world, scene).map(command =>
        `<button type="button" class="world-command-message world-command-recommendation" data-recommended-command="${escapeHTML(command)}" aria-pressed="false" title="${escapeHTML(command)}"><span>${escapeHTML(command)}</span>${icon('arrow')}</button>`,
      ).join('')}
    </div>
    <div class="world-command-transcript-slot">
      <div class="world-command-bubble world-command-message" role="status" aria-live="polite" aria-atomic="true" hidden><p data-command-text hidden></p></div>
    </div>
  </section>`;
}
