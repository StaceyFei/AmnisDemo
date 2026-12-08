import voiceWaveURL from './assets/voice-wave-white.gif';

const escapeHTML = value => String(value).replace(/[&<>"']/g, char =>
  ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[char]));

// Scene examples for the recommendation UI until model recommendations arrive.
export function mockRecommendedCommands(world, scene) {
  if (world.worldFirst && !world.branchId) {
    if (world.themeId === 'wuxia') return ['沿石板路走向茶棚', '靠近老船夫听听江湖奇闻', '走上栈桥观察江面'];
    if (world.themeId === 'extreme') return ['走向检修台旁的老周', '观察机库里的运输装备', '沿通道望向远处的城市'];
    return world.themeId === 'shanhai'
      ? ['沿问道台向前探索', '靠近仙师听取指引', '转动视角观察云海']
      : ['沿哨站小径向前走', '靠近艾德林交谈', '抬头观察远处烽火'];
  }
  const examples = {
    shanhai: ['沿山间小径向前探索', '抬头观察云海群山', '放慢脚步环顾四周'],
    fantasy: ['沿前方道路继续探索', '靠近观察远处建筑', '转动视角寻找新线索'],
    wuxia: [
      ['沿石阶寻访试剑坪', '留意剑声与石上热茶', '观察瀑布旁的隐秘山径'],
      ['策马循车辙追寻驼铃', '靠近客栈打听古关旧事', '放慢马步观察前方商队'],
      ['乘舟驶向前方石桥', '留意带红穗的河灯', '转入水巷探寻传信之人'],
    ][scene],
    qing: ['沿前方通路慢慢走', '停下欣赏宫中风景', '环顾四周寻找前路'],
    extreme: [
      ['驾驶重卡沿雪原货运线前进', '循路标缓慢转弯', '观察远处能源塔的方向'],
      ['踩稳滑板沿维护通道前进', '减速通过结冰路面', '留意前方通往能源塔的道路'],
      ['驾驶飞行器沿谷口前进', '保持高度平稳转向', '观察峡谷尽头的城市'],
    ][scene],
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
      <form id="world-text-command" class="world-text-command world-command-message" aria-label="文字指令" hidden>
        <input name="instruction" aria-label="输入文字指令" placeholder="输入文字指令…" maxlength="2000" autocomplete="off" enterkeyhint="send">
        <button class="world-text-send" type="submit" aria-label="发送文字指令" aria-keyshortcuts="Enter" title="发送 · Enter" disabled>${icon('enter')}</button>
        <button class="world-text-close" type="button" data-action="close-world-text" aria-label="关闭文字指令" title="关闭 · Esc">${icon('close')}</button>
      </form>
    </div>
    <div class="world-command-wave" aria-hidden="true" hidden><img src="${voiceWaveURL}" alt="" width="432" height="432" draggable="false"></div>
  </section>`;
}
