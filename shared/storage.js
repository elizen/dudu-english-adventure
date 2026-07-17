(function () {
  const STORE_KEY = 'duduEnglishEventsV2';
  const LEGACY_KEY = 'duduEnglishEventsV1';
  const CATEGORY_ALIASES = {
    vocabulary: 'word',
    etymology: 'word',
    story: 'reading',
    module: 'reading'
  };

  function readJson(key) {
    try {
      const value = JSON.parse(localStorage.getItem(key) || '[]');
      return Array.isArray(value) ? value : [];
    } catch {
      return [];
    }
  }

  function readEvents() {
    return readJson(STORE_KEY);
  }

  function normalizeCategory(category) {
    return CATEGORY_ALIASES[category] || category || 'word';
  }

  function saveEvent(event = {}) {
    const list = readEvents();
    const moduleId = event.moduleId || event.module || 'unknown';
    const knowledgePoint = event.knowledgePoint || event.skill || 'general';
    const itemId = event.itemId || event.item || event.eventType || event.type || 'event';
    const previousAttempts = list.filter(item =>
      item.moduleId === moduleId && item.knowledgePoint === knowledgePoint && item.itemId === itemId
    ).length;
    const normalized = {
      id: globalThis.crypto?.randomUUID?.() || String(Date.now() + Math.random()),
      moduleId,
      category: normalizeCategory(event.category),
      knowledgePoint,
      itemId,
      prompt: event.prompt ?? null,
      answer: event.answer ?? null,
      correctAnswer: event.correctAnswer ?? null,
      isCorrect: event.isCorrect ?? event.correct ?? null,
      attemptCount: event.attemptCount ?? previousAttempts + 1,
      timestamp: event.timestamp || new Date().toISOString(),
      responseTimeMs: event.responseTimeMs ?? null,
      eventType: event.eventType || event.type || 'interaction'
    };
    list.push(normalized);
    localStorage.setItem(STORE_KEY, JSON.stringify(list.slice(-3000)));
    return normalized;
  }

  function summary() {
    const events = readEvents();
    const attempts = events.filter(event => event.eventType === 'attempt' && typeof event.isCorrect === 'boolean');
    return {
      attempts: attempts.length,
      correct: attempts.filter(event => event.isCorrect).length,
      modules: [...new Set(events.map(event => event.moduleId).filter(Boolean))].length
    };
  }

  function exportEvents() {
    return JSON.stringify(readEvents(), null, 2);
  }

  window.DuduLearning = { STORE_KEY, LEGACY_KEY, readEvents, saveEvent, summary, exportEvents };
})();
