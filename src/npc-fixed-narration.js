const buffers = new Map();
async function decode(track) {
  if (!track?.source) throw new Error('角色语音尚未配置');
  if (!buffers.has(track.source)) {
    const pending = fetch(track.source).then(async response => {
      if (!response.ok) throw new Error('角色语音未能加载');
      const context = new OfflineAudioContext(1, 24000, 24000);
      return context.decodeAudioData(await response.arrayBuffer());
    }).catch(error => { buffers.delete(track.source); throw error; });
    buffers.set(track.source, pending);
  }
  return buffers.get(track.source);
}

export function prepareNpcFixedNarration(tracks) {
  return Promise.all(Object.values(tracks).map(decode));
}

// Feed complete, ordered PCM into Vidu. Its returned RTC audio and video share
// the playback clock; local MP3 playback would lead the generated mouth motion.
export function createNpcFixedNarration({ tracks, onStart, onEnd, onPcm, onInputEnd, onPrepare, onText, onState, onError }) {
  let current = null;
  function clear() {
    const record = current;
    current = null;
    if (!record) return null;
    clearTimeout(record.inputTimer);
    clearInterval(record.drainTimer);
    clearTimeout(record.deadline);
    onState(false);
    return record;
  }
  const cancel = () => { clear(); };
  async function play(kind) {
    cancel();
    const track = tracks[kind];
    const record = current = { kind, started: false, inputEnded: false, receivedAt: -Infinity, lastVoiceAt: -Infinity };
    const valid = () => current === record;
    try {
      record.buffer = await decode(track);
      if (!valid()) return;
      onState(true);
      record.id = `amnis_fixed_${crypto.randomUUID()}`;
      onPrepare?.(track.text, record.id);
      let position = 0, nextSendAt = performance.now();
      const channels = Array.from({ length: record.buffer.numberOfChannels }, (_, index) => record.buffer.getChannelData(index));
      function pump() {
        if (!valid()) return;
        const now = performance.now();
        if (now - nextSendAt > 100) nextSendAt = now - 80;
        // Catch up a brief scheduling delay without skipping any samples.
        // Limit each burst to 100ms so a long stall cannot flood the renderer.
        for (let sent = 0; position < record.buffer.length && nextSendAt <= now && sent < 5; sent++) {
          const end = Math.min(record.buffer.length, position + 480);
          onPcm({ channels: channels.map(channel => channel.subarray(position, end)), sampleRate: record.buffer.sampleRate });
          nextSendAt += (end - position) / record.buffer.sampleRate * 1000;
          position = end;
        }
        if (!valid()) return;
        if (position === record.buffer.length) {
          onInputEnd?.();
          record.inputEnded = true;
          record.deadline = setTimeout(() => {
            if (valid()) { clear(); onError(new Error('角色语音未能返回，请重新连接')); }
          }, 30000);
        } else record.inputTimer = setTimeout(pump, Math.max(0, nextSendAt - performance.now()));
      }
      record.drainTimer = setInterval(() => {
        if (!valid() || !record.inputEnded || !record.started) return;
        const now = performance.now();
        // Never end on input completion or a missing network packet. Wait for
        // the returned audible tail and continuing silence on its playback clock.
        if (now - record.startedAt < (record.buffer.duration - .25) * 1000
          || now - record.lastVoiceAt < 650 || now - record.receivedAt > 250) return;
        clear(); onEnd(kind);
      }, 40);
      pump();
    } catch (error) { if (valid()) { cancel(); onError(error); } }
  }
  function observeAudio(data) {
    const record = current;
    if (!record) return false;
    let sum = 0, count = 0;
    for (const channel of data.channels || []) {
      for (let i = 0; i < channel.length; i += 8) { sum += channel[i] ** 2; count++; }
    }
    if (!count || !record.buffer) return true;
    const now = performance.now();
    record.receivedAt = now;
    if (Math.sqrt(sum / count) > .008) {
      record.lastVoiceAt = now;
      if (!record.started) {
        record.started = true; record.startedAt = now;
        onText(tracks[record.kind].text, record.id);
        onStart(record.kind);
      }
    }
    return true;
  }
  return { play, cancel, observeAudio, prepare: () => prepareNpcFixedNarration(tracks), get playing() { return !!current; } };
}
