// Browser speech recognition supplies player captions. NPC text is supplied by
// the conversation source; for now the view contains a labelled preset greeting.
export function createNpcCaptions(root) {
  const line = root.querySelector('[data-caption="player"]');
  const status = root.querySelector('.npc-caption-status');
  const retry = root.querySelector('[data-action="retry-captions"]');
  const Recognition = window.SpeechRecognition || window.webkitSpeechRecognition;
  let recognition = null, timer = 0, stopped = false, failed = false, lastText = '';
  function start() {
    if (stopped || !root.isConnected) return;
    retry.hidden = true;
    if (!Recognition) {
      line.textContent = '当前浏览器不支持语音字幕';
      status.textContent = '玩家语音识别不可用';
      return;
    }
    failed = false;
    clearTimeout(timer);
    recognition = new Recognition();
    recognition.lang = 'zh-CN';
    recognition.continuous = true;
    recognition.interimResults = true;
    const current = recognition;
    const alive = () => !stopped && root.isConnected && recognition === current;
    recognition.onstart = () => {
      if (!alive()) return;
      status.textContent = '语音字幕已开启';
      if (!lastText) line.textContent = '正在听你说话…';
    };
    recognition.onresult = event => {
      if (!alive()) return;
      const text = Array.from(event.results).slice(event.resultIndex).map(result => result[0]?.transcript || '').join('').trim();
      if (text) {
        lastText = text.slice(-300);
        line.textContent = lastText;
        line.dataset.interim = String(!event.results[event.results.length - 1].isFinal);
        status.textContent = '语音字幕已开启';
      }
    };
    recognition.onerror = event => {
      if (!alive()) return;
      if (event.error === 'no-speech') return;
      failed = true;
      status.textContent = event.error === 'not-allowed' || event.error === 'service-not-allowed' ? '浏览器未允许语音字幕' : event.error === 'network' ? '语音字幕服务连接失败' : '语音字幕暂不可用';
      if (!lastText) line.textContent = '尚未获得你的语音字幕';
      retry.hidden = false;
    };
    recognition.onend = () => {
      if (!alive() || failed) return;
      recognition = null;
      // Restart only after a normal recognizer end, never after service errors.
      timer = window.setTimeout(start, 300);
    };
    try {
      status.textContent = '正在连接语音字幕…';
      recognition.start();
    } catch {
      failed = true; retry.hidden = false;
      status.textContent = '语音字幕暂不可用';
    }
  }
  function stop() {
    stopped = true; clearTimeout(timer);
    const current = recognition; recognition = null;
    current?.abort();
  }
  function retryRecognition() {
    const current = recognition; recognition = null;
    current?.abort(); start();
  }
  start();
  return { stop, retry: retryRecognition };
}
