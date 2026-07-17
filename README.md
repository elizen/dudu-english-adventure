# Dudu English Adventure

A modular, mobile-first English learning site for a young non-native learner.

## Structure

- `index.html`: learning hub and reserved module cards.
- `modules/<module-id>/`: one self-contained lesson module.
- `data/modules.json`: module registry and reserved categories.
- `shared/storage.js`: normalized local learning-event store.
- `shared/audio.js`: browser-safe player for bundled MP3 lessons.
- `assets/audio/`: generated recordings and their manifest.
- `scripts/generate-audio.mjs`: reproducible macOS audio build script.

## Learning event schema

Events are stored in browser `localStorage` under `duduEnglishEventsV2`.

```json
{
  "moduleId": "tain",
  "category": "pronunciation | word | chunk | grammar | reading",
  "knowledgePoint": "specific-skill-id",
  "itemId": "question-or-word-id",
  "prompt": "question shown to the learner",
  "answer": "learner answer",
  "correctAnswer": "expected answer",
  "isCorrect": true,
  "attemptCount": 1,
  "timestamp": "ISO-8601 time",
  "responseTimeMs": null
}
```

This enables a later parent dashboard to aggregate recurring errors by category, skill, item, date, and retry pattern. Current data is device-local only.

## Adding a module

1. Copy a directory under `modules/`.
2. Give the module and its skills stable IDs.
3. Record attempts through `DuduLearning.saveEvent(...)`.
4. Add or activate the matching card in `index.html` and `data/modules.json`.

## Rebuild bundled audio

On macOS with `ffmpeg` installed, run:

```bash
node scripts/generate-audio.mjs
```

The lesson never depends on browser speech synthesis or a third-party TTS endpoint at runtime.
