(function () {
  const scriptUrl = new URL(document.currentScript.src);
  const audioBase = new URL('../assets/audio/', scriptUrl);
  const manifest = window.DuduAudioManifest || {};
  let activeAudio = null;
  let sequenceToken = 0;

  function normalize(text) {
    return String(text || '').replace(/\s+/g, ' ').trim();
  }

  function getStatusElement() {
    return document.getElementById('audioStatus');
  }

  function setStatus(message) {
    const element = getStatusElement();
    if (element) element.textContent = message;
  }

  function stop() {
    sequenceToken += 1;
    if (activeAudio) {
      activeAudio.pause();
      activeAudio.currentTime = 0;
      activeAudio = null;
    }
  }

  function play(text, options = {}) {
    const cleanText = normalize(text);
    const file = manifest[cleanText] || manifest[cleanText.toLowerCase()];
    if (!cleanText || !file) {
      setStatus(`暂时没有这段录音：${cleanText}`);
      return Promise.reject(new Error(`Missing bundled audio: ${cleanText}`));
    }
    if (!options.keepSequence) stop();
    setStatus(`正在播放：${cleanText}`);
    const audio = new Audio(new URL(file, audioBase).href);
    activeAudio = audio;
    audio.preload = 'auto';
    return new Promise((resolve, reject) => {
      audio.onended = () => {
        if (activeAudio === audio) activeAudio = null;
        setStatus('播放完成');
        resolve();
      };
      audio.onerror = () => {
        setStatus('录音加载失败，请检查网络后重试');
        reject(new Error(`Unable to load audio: ${cleanText}`));
      };
      audio.play().catch(error => {
        setStatus('请再点一次播放按钮');
        reject(error);
      });
    });
  }

  async function playSequence(texts) {
    stop();
    const token = sequenceToken;
    for (const text of texts) {
      if (token !== sequenceToken) return;
      try {
        await play(text, { keepSequence: true });
      } catch {
        return;
      }
    }
  }

  window.DuduAudio = { play, playSequence, stop, has: text => Boolean(manifest[normalize(text)]) };
})();
