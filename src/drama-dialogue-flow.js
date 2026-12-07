import { selectedDramaRoute, uncertainDramaChoice } from './drama-route-confirmation.js';
import { internalRouteId, routeIds } from './config/drama-tools.js';

const key = value => value === undefined || value === null ? null : String(value);

export function createDramaDialogueFlow({
  branches, playNarration, cancelNarration, sendToolResult,
  onOffer, onSelection, onError, revealRoutesOnIntroductionStart = false,
  autoIntroduceAfterOpening = true,
}) {
  let stopped = false, ready = false, offered = false, selected = null;
  let latestPlayer = '', playerRound = null;
  let playerInterrupted = false, narration = null, introduced = false;
  const handled = new Map();
  function stop() { stopped = true; cancelNarration(); }
  const status = () => ({ status: selected ? 'selected' : offered ? 'shown' : 'prepared',
    branch_id: selected ? branches.find(branch => branch.id === selected)?.toolId || routeIds[selected] : null,
    instruction: revealRoutesOnIntroductionStart && !offered && !playerInterrupted
      ? '固定开场尚未到展示时刻。应用会在实际开始说“你有三个选择”时展示卡片；不要提前展示，也不要重复生成开场或路线介绍，等待玩家提问或选择。'
      : '应用负责固定路线介绍语音、卡片展示和转场。不要重复生成路线介绍或告别，等待玩家提问或选择。' });
  function offer() { if (!stopped) { offered = true; onOffer(); } }
  function introduce() {
    if (stopped || selected || narration) return;
    narration = 'introduction'; introduced = true;
    if (revealRoutesOnIntroductionStart) {
      // PCM submission precedes the audible avatar response. Reveal only
      // when narrationStarted reports that the returned audio has begun.
      void playNarration('introduction');
      return;
    }
    // The application renders the cards before it starts this fixed track.
    offer();
    void (async () => {
      await new Promise(resolve => setTimeout(resolve, 300));
      if (!stopped && !selected && narration === 'introduction') void playNarration('introduction');
    })();
  }
  async function selectRoute(id, acknowledge) {
    if (stopped || !branches.some(branch => branch.id === id)) return false;
    if (selected) return selected === id;
    selected = id; cancelNarration(); narration = null;
    offer();
    try {
      // Send the acknowledgement before the app tears down RTC. Departure
      // preparation happens independently on the retained selected screen.
      void acknowledge?.(status())?.catch(onError);
      onSelection(id);
      return true;
    } catch (error) {
      if (stopped) return false;
      selected = null; onError(error); return false;
    }
  }
  function subtitle(speaker, data) {
    if (stopped || selected) return;
    if (speaker === 'player') {
      if (data.text) {
        playerInterrupted = true;
        cancelNarration(); narration = null;
      }
      if (!data.definite) return;
      const round = key(data.roundId), text = String(data.text || '');
      if (round !== playerRound) { playerRound = round; latestPlayer = ''; }
      latestPlayer = text.startsWith(latestPlayer) ? text : latestPlayer.endsWith(text) ? latestPlayer : latestPlayer + text;
      if ((autoIntroduceAfterOpening || introduced) &&
        /看看(?:选项|路线|卡片)|有哪些(?:地方|目的地|路线|选项)|有什么(?:地方|路线|选项)|展示(?:选项|卡片)|看(?:一下)?选项/.test(latestPlayer)) offer();
      // Let the FC evaluate the complete turn, including a late correction.
      // A final ASR fragment is not necessarily the end of the player's turn.
      return;
    }
    // Model subtitles can arrive ahead of sound and include the whole turn.
    // They must not advance the application's fixed opening sequence.
    if (narration || !autoIntroduceAfterOpening && !introduced ||
      revealRoutesOnIntroductionStart && !ready && !playerInterrupted) return;
    const text = String(data.text || '');
    if (branches.some(branch => text.includes(branch.title)) ||
      /三条路|三个选择|选择目的地|这三张卡片/.test(text)) offer();
  }
  function stage(data) {
    if (stopped || selected) return;
    const code = data.Stage?.Code;
    if (code === 4) {
      playerInterrupted = true;
      cancelNarration(); narration = null;
    }
  }
  async function tools(payload, userId) {
    if (stopped || !payload || payload.subscriber_user_id && payload.subscriber_user_id !== userId || !Array.isArray(payload.tool_calls)) return;
    for (const call of payload.tool_calls.slice(0, 8)) {
      if (!call || typeof call.id !== 'string' || call.id.length > 200) continue;
      if (handled.has(call.id)) { await handled.get(call.id); continue; }
      const task = (async () => {
        try {
          const args = typeof call.function?.arguments === 'string' ? JSON.parse(call.function.arguments) : call.function?.arguments || {};
          if (!args || typeof args !== 'object' || Array.isArray(args)) throw new Error('函数参数无效');
          if (call.function?.name === 'show_branch_options') {
            if (Object.keys(args).length) throw new Error('展示选项不接受参数');
            const awaitingIntroduction = revealRoutesOnIntroductionStart && !offered
              && (narration === 'introduction' || !playerInterrupted && (!ready || narration !== null));
            if (!selected && !awaitingIntroduction) {
              // Some authored stories leave a response after the greeting.
              // The model requests the first introduction; the app owns its
              // exact voice and reveals cards on the returned audible track.
              if (!autoIntroduceAfterOpening && !introduced) introduce();
              else offer();
            }
            await sendToolResult(call.id, status()); return;
          }
          if (call.function?.name === 'select_branch') {
            if (Object.keys(args).length !== 1 || !Object.hasOwn(args, 'branch_id')) throw new Error('选择路线只接受 branch_id');
            const id = branches.some(branch => branch.toolId)
              ? internalRouteId(args.branch_id, branches) : internalRouteId(args.branch_id);
            if (!id || !branches.some(branch => branch.id === id)) throw new Error('目的地不存在');
            if (latestPlayer && uncertainDramaChoice(latestPlayer)) throw new Error('玩家尚未明确选择，请继续回答问题');
            const explicit = selectedDramaRoute(latestPlayer, branches, offered);
            if (explicit && explicit !== id) throw new Error('目的地与玩家最终表达不一致');
            if (selected) { await sendToolResult(call.id, status()); return; }
            const accepted = await selectRoute(id, result => sendToolResult(call.id, result));
            if (!accepted && !stopped) throw new Error('路线尚未准备好，玩家尚未启程');
            return;
          }
          throw new Error('不支持的路线函数');
        } catch (error) {
          if (!stopped) try { await sendToolResult(call.id, { status: 'error', error: error.message }); }
          catch (failure) { if (!stopped) onError(failure); }
        }
      })();
      handled.set(call.id, task);
      if (handled.size > 128) handled.delete(handled.keys().next().value);
      await task;
    }
  }
  return {
    start() { if (ready || stopped) return; ready = true; narration = 'opening'; void playNarration(narration); },
    narrationStarted(kind) {
      if (!stopped && !selected && narration === kind && kind === 'introduction'
        && revealRoutesOnIntroductionStart) offer();
    },
    narrationEnded(kind) {
      if (stopped || selected || narration !== kind) return;
      narration = null;
      if (kind === 'opening' && !playerInterrupted && autoIntroduceAfterOpening) introduce();
    },
    narrationError(error) { if (!stopped) { narration = null; onError(error); } },
    stop, selectRoute, subtitle, stage, tools,
    get narrating() { return narration !== null; },
    get selecting() { return selected !== null; } };
}
