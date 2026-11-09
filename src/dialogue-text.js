// Keep this list in sync with RTC TTSConfig.IgnoreBracketText.
export const ignoredBracketTypes = [1, 2, 3, 4, 5];
const brackets = { '（': '）', '(': ')', '【': '】', '[': ']', '{': '}' };

export function splitDialogueText(text = '') {
  let spoken = '', directive = '';
  const stack = [], actions = [];
  for (const char of String(text)) {
    if (Object.hasOwn(brackets, char)) {
      if (stack.length) directive += char;
      stack.push(brackets[char]);
    } else if (stack.length) {
      if (char === stack.at(-1)) {
        stack.pop();
        if (stack.length) directive += char;
        else {
          const action = directive.replace(/^\s*(?:动作|表情|神态)\s*[:：]\s*/, '').trim();
          if (action) actions.push(action);
          directive = '';
        }
      } else directive += char;
    } else spoken += char;
  }
  // An unfinished bracket is withheld while subtitles are still streaming.
  return { spoken: spoken.trim(), actions };
}

// RTC user ASR is cumulative; NPC subtitles are independent sentences followed
// by an optional full-turn paragraph. That paragraph can also repair missing
// sentences, but only its unsent suffix should be forwarded to Vidu.
export function createDialogueCaptions({ player = false } = {}) {
  let round, latest = -1, completed = '', pending = '', actionCount = 0, spokenText = '';
  let serial = 0, closedRound;
  const sent = new Set();
  function reset(nextRound) {
    round = nextRound; latest = -1; completed = ''; pending = '';
    actionCount = 0; spokenText = ''; sent.clear(); serial++;
  }
  return {
    interrupt() {
      if (round === 'legacy') reset('legacy');
      else closedRound = round;
    },
    push(data) {
      if (typeof data.text !== 'string' || !data.text) return null;
      const roundId = data.roundId;
      const nextRound = typeof roundId === 'string' && /^\d+$/.test(roundId)
        ? Number(roundId) : roundId ?? 'legacy';
      if (!player && closedRound !== undefined && nextRound === closedRound) return null;
      if (round !== nextRound) {
        if (typeof round === 'number' && typeof nextRound === 'number' && nextRound < round) return null;
        reset(nextRound);
      }
      const sequence = Number.isFinite(data.sequence) ? data.sequence : latest + 1;
      if (sequence < latest) return null;
      latest = sequence;
      const id = `${data.userId}_${nextRound}_${serial}_${sequence}_${data.paragraph ? 'paragraph' : 'sentence'}`;
      // A full-turn paragraph may reuse the final sentence's sequence.
      if (sent.has(sequence) && (player || !data.paragraph)) return null;
      if (player) {
        if (data.definite) sent.add(sequence);
        return { caption: data.text, speech: data.definite ? data.text : '', actions: [], id };
      }
      const previous = splitDialogueText(completed + pending);
      if (data.paragraph) {
        const paragraph = splitDialogueText(data.text);
        // A late shorter summary must not erase text already displayed.
        if (previous.spoken.startsWith(paragraph.spoken) && paragraph.spoken.length < previous.spoken.length) return null;
        completed = data.text; pending = '';
      } else {
        pending = data.text;
        if (data.definite) { completed += pending; pending = ''; }
      }
      if (data.definite) sent.add(sequence);
      const parsed = splitDialogueText(completed + pending);
      let speech = '', actions = [];
      if (data.definite) {
        // Corrections can refresh the UI without replaying earlier speech.
        if (parsed.spoken.startsWith(spokenText)) speech = parsed.spoken.slice(spokenText.length);
        actions = parsed.actions.slice(actionCount);
        spokenText += speech; actionCount = Math.max(actionCount, parsed.actions.length);
      }
      if (data.paragraph && parsed.spoken === previous.spoken && !speech && !actions.length) return null;
      return { caption: parsed.spoken, speech, actions, id };
    },
  };
}
