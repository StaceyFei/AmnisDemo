function voiced(data) {
  let sum = 0, count = 0;
  for (const channel of data.channels || []) for (let i = 0; i < channel.length; i += 8) {
    sum += channel[i] ** 2; count++;
  }
  return count > 0 && Math.sqrt(sum / count) > .008;
}

// A model/tool completion can precede the avatar's audible reply by seconds.
// Observe both sides of the PCM pipeline before handing off to fixed narration.
export function createNpcResponsePlayback({ onStart, onEnd }) {
  let current = null, timer;
  function cancel() { clearInterval(timer); timer = null; current = null; }
  function start(round, speaking = false) {
    if (current?.round === round) {
      if (speaking) current.inputEnded = false;
      return;
    }
    cancel();
    current = { round, inputEnded: false, inputTime: 0, voiceDuration: 0, lastInputAt: -Infinity,
      startedAt: null, lastVoiceAt: -Infinity, receivedAt: -Infinity };
    timer = setInterval(() => {
      const record = current, now = performance.now();
      if (!record || !record.inputEnded || record.startedAt === null || !record.voiceDuration) return;
      if (now - record.lastInputAt < 650 || now - record.lastVoiceAt < 650 ||
        now - record.receivedAt > 250 || now - record.startedAt < record.voiceDuration - 250) return;
      cancel(); onEnd(record.round);
    }, 40);
  }
  function input(data) {
    if (!current || !data.channels?.[0]?.length || !Number.isFinite(data.sampleRate) || data.sampleRate <= 0) return;
    const hasVoice = voiced(data);
    if (hasVoice || current.inputTime) current.inputTime += data.channels[0].length / data.sampleRate * 1000;
    if (hasVoice) {
      current.lastInputAt = performance.now();
      current.voiceDuration = current.inputTime;
    }
  }
  function observeAudio(data) {
    if (!current) return;
    const now = performance.now();
    current.receivedAt = now;
    if (voiced(data)) {
      const firstVoice = current.startedAt === null;
      current.startedAt ??= now;
      current.lastVoiceAt = now;
      if (firstVoice) onStart?.(current.round);
    }
  }
  return { start, input, observeAudio, cancel,
    finishInput(round) {
      if (current && (round === undefined || current.round === String(round))) current.inputEnded = true;
    } };
}
