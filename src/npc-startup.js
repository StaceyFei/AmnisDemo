import { preloadNpcSceneReference } from './npc-reference.js';
import { prepareNpcFixedNarration } from './npc-fixed-narration.js';
import { dramaTheme } from './config/interactive-drama.js';

let rtcModule;
export function loadNpcRtc() {
  return rtcModule ||= import('@volcengine/rtc').catch(error => {
    rtcModule = null;
    throw error;
  });
}

// Only warm local assets and code. Live sessions still begin on entering chat.
export function preloadNpcConversation(world) {
  return Promise.allSettled([
    loadNpcRtc(),
    preloadNpcSceneReference(world),
    ...(world.departureBranches ? [prepareNpcFixedNarration(dramaTheme(world.themeId).narration)] : []),
  ]);
}

export function createNpcStartupTimings(world) {
  const started = performance.now(), stages = {};
  let finished = false;
  return {
    async track(name, operation) {
      const start = performance.now();
      try { return await operation(); }
      finally { stages[name] = { startMs: start - started, durationMs: performance.now() - start }; }
    },
    mark(name) { stages[name] = { startMs: performance.now() - started, durationMs: 0 }; },
    finish(outcome) {
      if (finished) return;
      finished = true;
      // A small, bounded browser performance entry; no transcripts or credentials.
      const name = 'amnis:npc:startup';
      if (performance.getEntriesByName(name).length >= 20) performance.clearMeasures(name);
      performance.measure(name, { start: started, end: performance.now(),
        detail: { worldId: world.id, characterId: world.characterId, scene: world.scene, outcome, stages } });
    },
  };
}
