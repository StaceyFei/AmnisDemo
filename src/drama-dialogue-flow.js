import { selectedDramaRoute, uncertainDramaChoice } from './drama-route-confirmation.js';
import { internalRouteId, routeIds } from './config/drama-tools.js';
import { introducesDramaRoutes } from './drama-route-introduction.js';

const key = value => value === undefined || value === null ? null : String(value);

export function createDramaDialogueFlow({
  branches, playNarration, cancelNarration, sendToolResult,
  onOffer, onSelection, onError, introductionSilenceMs = 2000,
}) {
  let stopped = false, ready = false, offered = false, selected = null;
  let latestPlayer = '', playerRound = null;
  let playerInterrupted = false, narration = null, introduction = 'not_started';
  let response = null, offerRequested = false;
  let introductionTimer = null;
  const handled = new Map();
  function clearIntroductionWait() {
    clearTimeout(introductionTimer); introductionTimer = null;
  }
  function stop() { stopped = true; clearIntroductionWait(); cancelNarration(); }
  const status = () => ({ status: selected ? 'selected' : offered ? 'shown' : offerRequested ? 'queued' : 'prepared',
    branch_id: selected ? branches.find(branch => branch.id === selected)?.toolId || routeIds[selected] : null,
    introduction, cards_offered: offered,
    instruction: offered
      ? '路线已引出，卡片已自动展示过。不要再总览、推荐一遍或重开卡片；只回答玩家尚未回答的新问题。选择成功后停止生成语音。'
      : playerInterrupted && !narration
        ? '先回应玩家，再自然引出可去的路线或邀请选路。卡片跟随这段回应的实际播放展开，已表达过的引导不要复述，应用不会再补播同义介绍。工具结果不是新问题。'
        : '应用正在负责固定问候或路线介绍，在介绍实际起播时展开卡片。不要补说或重复生成介绍，等待玩家开口。' });
  function offer() { if (!stopped && !offered) { offered = true; onOffer(); } }
  function currentResponse(round) {
    round = key(round) ?? 'legacy';
    if (response?.round !== round) response = { round, audible: false, introduces: false };
    return response;
  }
  function offerNaturalIntroduction() {
    if (stopped || selected || narration || introduction !== 'not_started' ||
      !response?.audible || !(response.introduces || offerRequested)) return;
    // "Introduced" means the route invitation has been heard, not that a
    // particular recording or exact wording has played to completion.
    clearIntroductionWait();
    introduction = 'completed'; offerRequested = false; offer();
  }
  function introduce() {
    if (stopped || selected || narration || introduction !== 'not_started') return;
    clearIntroductionWait();
    narration = 'introduction'; introduction = 'queued';
    // PCM submission precedes the audible avatar response in every theme.
    // narrationStarted reveals the cards when the returned audio begins.
    void playNarration('introduction');
  }
  function waitToIntroduce() {
    if (stopped || selected || narration || introduction !== 'not_started') return;
    clearIntroductionWait();
    // Start the pause after the avatar's audible turn ends, so the player
    // gets time to speak before the fixed fallback takes another turn.
    introductionTimer = setTimeout(() => {
      introductionTimer = null;
      introduce();
    }, introductionSilenceMs);
  }
  function interrupt() {
    clearIntroductionWait();
    playerInterrupted = true;
    response = null; offerRequested = false;
    // Queued PCM has not yet been heard. It may be introduced after the reply;
    // an introduction already heard must never restart after an interruption.
    if (narration === 'introduction') introduction = introduction === 'queued' ? 'not_started' : 'interrupted';
    narration = null;
    cancelNarration();
  }
  async function selectRoute(id, acknowledge) {
    if (stopped || !branches.some(branch => branch.id === id)) return false;
    if (selected) return selected === id;
    clearIntroductionWait();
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
      if (data.text) interrupt();
      if (!data.definite) return;
      const round = key(data.roundId), text = String(data.text || '');
      if (round !== playerRound) { playerRound = round; latestPlayer = ''; }
      latestPlayer = text.startsWith(latestPlayer) ? text : latestPlayer.endsWith(text) ? latestPlayer : latestPlayer + text;
      // Let the FC evaluate the complete turn, including a late correction.
      // A final ASR fragment is not necessarily the end of the player's turn.
      return;
    }
    if (narration || introduction !== 'not_started') return;
    const record = currentResponse(data.roundId);
    record.introduces ||= introducesDramaRoutes(data.text, branches);
    // Subtitles can lead Vidu audio by seconds. Hold the cue until this
    // response is actually audible, including when audio arrives first.
    offerNaturalIntroduction();
  }
  function stage(data) {
    if (stopped || selected) return;
    const code = data.Stage?.Code;
    if (code === 4) interrupt();
    // The service can begin thinking/responding before subtitles or returned
    // avatar audio arrive. Do not fire a pending fallback during that gap.
    if ([2, 3].includes(code)) clearIntroductionWait();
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
            // Treat this as the model's semantic signal, while still waiting
            // for actual playback. Tool retries cannot reopen dismissed cards.
            if (!narration && introduction === 'not_started') {
              offerRequested = true; offerNaturalIntroduction();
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
    start() {
      if (ready || stopped) return;
      ready = true;
      if (!playerInterrupted) { narration = 'opening'; void playNarration(narration); }
    },
    narrationStarted(kind) {
      if (!stopped && !selected && narration === kind && kind === 'introduction') {
        introduction = 'speaking'; offer();
      }
    },
    narrationEnded(kind) {
      if (stopped || selected || narration !== kind) return;
      narration = null;
      if (kind === 'introduction') introduction = 'completed';
      if (kind === 'opening' && !playerInterrupted) waitToIntroduce();
    },
    responseStarted(round) {
      if (stopped || selected || narration) return;
      clearIntroductionWait();
      currentResponse(round).audible = true;
      offerNaturalIntroduction();
    },
    responseEnded(round) {
      if (response && round !== undefined && response.round !== key(round)) return;
      // Fixed narration is only a fallback when the reply did not already
      // introduce the routes in its own words.
      if (ready && playerInterrupted) waitToIntroduce();
    },
    narrationError(error) { if (!stopped) { clearIntroductionWait(); narration = null; onError(error); } },
    stop, selectRoute, subtitle, stage, tools,
    get narrating() { return narration !== null; },
    get awaitingResponse() { return playerInterrupted && introduction === 'not_started' && !narration && !selected && !stopped; },
    get selecting() { return selected !== null; } };
}
