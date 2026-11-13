class WorldVoiceCapture extends AudioWorkletProcessor {
  constructor() {
    super();
    this.samples = [];
    this.position = 0;
    this.chunk = [];
    this.port.onmessage = ({ data }) => {
      if (data === 'flush') { this.emit(); this.port.postMessage({ flushed: true }); }
    };
  }
  emit() {
    if (!this.chunk.length) return;
    const buffer = new ArrayBuffer(this.chunk.length * 2), view = new DataView(buffer);
    this.chunk.forEach((value, index) => view.setInt16(index * 2, Math.round(Math.max(-1, Math.min(1, value)) * (value < 0 ? 32768 : 32767)), true));
    this.chunk = [];
    this.port.postMessage({ buffer }, [buffer]);
  }
  process(inputs) {
    const input = inputs[0]?.[0];
    if (!input) return true;
    for (const sample of input) this.samples.push(sample);
    const step = sampleRate / 16000;
    while (this.position + 1 < this.samples.length) {
      const index = Math.floor(this.position), fraction = this.position - index;
      this.chunk.push(this.samples[index] * (1 - fraction) + this.samples[index + 1] * fraction);
      this.position += step;
      if (this.chunk.length === 3200) this.emit(); // 200 ms per provider recommendation.
    }
    const consumed = Math.min(Math.floor(this.position), this.samples.length);
    this.samples = this.samples.slice(consumed); this.position -= consumed;
    return true;
  }
}
registerProcessor('world-voice-capture', WorldVoiceCapture);
