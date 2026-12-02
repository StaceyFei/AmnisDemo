import './monty-hall.css';

export const emptyStats = () => ({ trials: 0, stayWins: 0, switchWins: 0 });
export function pickMontyDoor(picked, random = Math.random) {
  if (![0, 1, 2].includes(picked)) return null;
  const prize = Math.floor(random() * 3);
  const candidates = [0, 1, 2].filter(door => door !== picked && door !== prize);
  const opened = candidates[Math.floor(random() * candidates.length)];
  return { picked, prize, opened, strategy: null, final: null, won: null };
}
export function resolveMontyRound(round, strategy) {
  if (!round || !['stay', 'switch'].includes(strategy)) return null;
  const final = strategy === 'stay' ? round.picked : [0, 1, 2].find(door => door !== round.picked && door !== round.opened);
  return { ...round, strategy, final, won: final === round.prize };
}
export function recordMontyTrial(stats, round) {
  return { trials: stats.trials + 1,
    stayWins: stats.stayWins + Number(round.picked === round.prize),
    switchWins: stats.switchWins + Number(round.picked !== round.prize) };
}
export function simulateMonty(stats, count = 100, random = Math.random) {
  let next = { ...stats };
  for (let i = 0; i < count; i++) next = recordMontyTrial(next, pickMontyDoor(Math.floor(random() * 3), random));
  return next;
}
export function validMontyRound(round) {
  return !!round && [round.picked, round.prize, round.opened].every(n => [0, 1, 2].includes(n)) &&
    round.opened !== round.picked && round.opened !== round.prize &&
    (round.strategy === null || ['stay', 'switch'].includes(round.strategy) &&
      round.final === resolveMontyRound(round, round.strategy).final &&
      round.won === (round.final === round.prize));
}
export function validMontyStats(stats) {
  return !!stats && [stats.trials, stats.stayWins, stats.switchWins].every(n => Number.isSafeInteger(n) && n >= 0) &&
    stats.stayWins + stats.switchWins === stats.trials;
}
const escape = value => String(value).replace(/[&<>"']/g, char => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[char]));
export function montyRoom({ round = null, interactive = false, experiment = false, compact = false } = {}) {
  const revealed = !!round?.strategy;
  return `<div class="monty-room ${compact ? 'monty-room-compact' : ''}" aria-label="三门演播厅">
    <div class="monty-room-light"></div><div class="monty-room-floor"></div>
    <div class="monty-door-row">${[0, 1, 2].map(door => {
      const opened = round?.opened === door || revealed && round.final === door;
      const chosen = round?.picked === door;
      const reward = opened ? revealed && round.prize === door ? '汽车' : '山羊' : '';
      const attribute = interactive ? `data-${experiment ? 'experiment' : 'monty'}-door="${door}"` : '';
      const tag = interactive ? 'button' : 'div';
      return `<${tag} class="monty-door ${chosen ? 'is-picked' : ''} ${opened ? 'is-open' : ''} ${revealed && round.final === door ? 'is-final' : ''}" ${attribute} ${interactive ? `aria-label="选择 ${door + 1} 号门"` : ''}>
        <span class="monty-door-reward">${reward === '汽车' ? '<svg viewBox="0 0 120 80" aria-hidden="true"><path d="M20 45 30 23h53l16 22 10 4v14H11V49Z"/><path d="M37 28h17v15H29Zm24 0h16l11 15H61Z"/><circle cx="31" cy="64" r="10"/><circle cx="88" cy="64" r="10"/></svg>' : '<svg viewBox="0 0 120 100" aria-hidden="true"><path d="M42 36 25 19l7-8 18 19m29 6 17-17-7-8-18 19M42 35l-11 9 10 7 3 28 16 13 17-13 3-28 10-7-11-9Z"/><path d="m47 58 6 1m15-1 6-1m-20 18 7 4 6-4"/></svg>'}<strong>${reward}</strong></span>
        <span class="monty-door-leaf"><span class="monty-door-number">${String(door + 1).padStart(2, '0')}</span><span class="monty-door-handle"></span></span>
        <span class="monty-door-label">${revealed && round.final === door ? '最终选择' : opened ? '主持人打开' : chosen ? '你的初选' : `${door + 1} 号门`}</span>
      </${tag}>`;
    }).join('')}</div>
  </div>`;
}
export function montyResult(round) {
  if (!round?.strategy) return '';
  return `${round.strategy === 'switch' ? '你换到了' : '你坚持了'} ${round.final + 1} 号门，${round.won ? '汽车就在门后。' : '门后是一只山羊。'}`;
}
export function montyExperiment(progress, scene, enabled) {
  const round = progress.experiment || null, stats = progress.stats || emptyStats();
  const resolved = !!round?.strategy;
  const prompt = !round ? '选择一扇门，开始新的一轮。' : resolved ? montyResult(round)
    : `你选了 ${round.picked + 1} 号门，主持人打开 ${round.opened + 1} 号空门。现在坚持还是换门？`;
  return `<section class="monty-experiment" aria-label="三门实验" ${enabled ? '' : 'inert'}>
    <span class="story-overline">${['亲手选择', '概率实验', '揭晓时刻'][scene]}</span><h2>再给直觉一次机会</h2>
    ${montyRoom({ round, interactive: !round, experiment: true })}
    <p class="monty-prompt" role="status">${escape(prompt)}</p>
    <div class="monty-experiment-actions">${!round ? '' : resolved
      ? '<button data-monty-experiment="reset">再试一轮 ↗</button>'
      : '<button data-monty-experiment="stay">坚持初选</button><button data-monty-experiment="switch">改变选择</button>'}
      ${scene === 1 ? '<button data-monty-experiment="simulate">模拟 100 次</button>' : ''}</div>
    ${scene === 1 ? `<div class="monty-statistics"><span>同一批随机门局 · ${stats.trials} 次</span><div><span>坚持初选<strong>${stats.stayWins} / ${stats.trials}</strong></span><span>改变选择<strong>${stats.switchWins} / ${stats.trials}</strong></span></div><small>理论：坚持 1/3，换门 2/3。有限次结果会有波动。</small></div>` : ''}
  </section>`;
}
