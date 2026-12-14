import assert from 'node:assert/strict';
import { createDramaDialogueFlow } from './src/drama-dialogue-flow.js';

const realSetTimeout = globalThis.setTimeout, realClearTimeout = globalThis.clearTimeout;
let now = 0, next = 0;
const timers = new Map();
globalThis.setTimeout = (fn, delay) => {
  const id = ++next; timers.set(id, { fn, at: now + delay }); return id;
};
globalThis.clearTimeout = id => timers.delete(id);
const advance = milliseconds => {
  const end = now + milliseconds;
  while (true) {
    const due = [...timers].filter(([, timer]) => timer.at <= end).sort((a, b) => a[1].at - b[1].at)[0];
    if (!due) break;
    now = due[1].at; timers.delete(due[0]); due[1].fn();
  }
  now = end;
};
function fixture() {
  timers.clear();
  const played = [], offered = [], selected = [];
  const flow = createDramaDialogueFlow({
    branches: [{ id: 'city', toolId: 'white_stone_city', title: '白石王城' },
      { id: 'forest', toolId: 'elven_forest', title: '精灵森林' }],
    playNarration: kind => played.push(kind), cancelNarration() {},
    sendToolResult: async () => {}, onOffer: () => offered.push(now),
    onSelection: id => selected.push(id), onError: error => { throw error; },
  });
  return { flow, played, offered, selected };
}
try {
  let f = fixture();
  f.flow.start(); f.flow.narrationEnded('opening');
  advance(1999); assert.deepEqual(f.played, ['opening']); assert.equal(f.offered.length, 0);
  advance(1); assert.deepEqual(f.played, ['opening', 'introduction']); assert.equal(f.offered.length, 0);
  f.flow.narrationStarted('introduction'); assert.equal(f.offered.length, 1);
  f.flow.narrationEnded('introduction'); advance(10000); assert.equal(f.played.length, 2);

  f = fixture();
  f.flow.start(); f.flow.narrationEnded('opening'); advance(1500);
  f.flow.subtitle('player', { text: '你手里是什么？', definite: true, roundId: 'player-1' });
  advance(10000); assert.deepEqual(f.played, ['opening']);
  f.flow.stage({ Stage: { Code: 2 } }); advance(10000); assert.equal(f.played.length, 1);
  f.flow.subtitle('npc', { text: '这是引路玉简。', roundId: 'reply-1' });
  f.flow.responseStarted('reply-1'); advance(6000); assert.equal(f.played.length, 1);
  f.flow.responseEnded('reply-1'); advance(1999); assert.equal(f.played.length, 1);
  advance(1); assert.deepEqual(f.played, ['opening', 'introduction']);

  f = fixture();
  f.flow.start(); f.flow.narrationEnded('opening'); advance(1900);
  f.flow.stage({ Stage: { Code: 2 } }); advance(10000);
  assert.equal(f.played.length, 1, 'thinking cancels fallback before ASR arrives');

  f = fixture();
  f.flow.start(); f.flow.narrationEnded('opening'); advance(1000);
  f.flow.subtitle('player', { text: '有哪些路线？', definite: true, roundId: 'player-1' });
  f.flow.subtitle('npc', { text: '你可以去白石王城，也可以去精灵森林。', roundId: 'reply-1' });
  assert.equal(f.offered.length, 0);
  f.flow.responseStarted('reply-1'); assert.equal(f.offered.length, 1);
  f.flow.responseEnded('reply-1'); advance(10000);
  assert.equal(f.played.length, 1, 'natural route replies suppress fixed repetition');

  f = fixture();
  f.flow.start(); f.flow.narrationEnded('opening'); advance(1000);
  await f.flow.selectRoute('city'); advance(10000);
  assert.deepEqual(f.selected, ['city']); assert.equal(f.played.length, 1);

  f = fixture();
  f.flow.start(); f.flow.narrationEnded('opening'); f.flow.stop(); advance(10000);
  assert.equal(f.played.length, 1, 'closing cancels timer');

  f = fixture();
  f.flow.start(); f.flow.stage({ Stage: { Code: 4 } });
  f.flow.responseStarted('reply-1'); f.flow.responseEnded('reply-1'); advance(1500);
  f.flow.subtitle('player', { text: '再问一句', definite: true, roundId: 'player-2' });
  advance(6000); assert.equal(f.played.length, 1);
  f.flow.responseStarted('reply-2'); f.flow.responseEnded('reply-2'); advance(1999);
  assert.equal(f.played.length, 1); advance(1); assert.equal(f.played.length, 2);
  assert.equal(timers.size, 0);
  console.log('PASS: 2s after audible opening/reply; speech/thinking cancel; fresh reply restarts; natural routes immediate; selection/exit cancel; no duplicate narration.');
} finally {
  globalThis.setTimeout = realSetTimeout; globalThis.clearTimeout = realClearTimeout;
}
