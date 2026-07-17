# Codex Task: Publish Dudu English Adventure

## Goal
Turn this project into a durable, modular English-learning website for a 6-year-old child named Dudu, then publish it to GitHub Pages.

## Product structure
- Home page: “嘟嘟英语小岛 / Dudu English Adventure”
- Active module: TAIN pronunciation adventure
- Reserved but non-clickable modules:
  - Words
  - Chunks
  - Grammar
  - Stories / Reading
  - Learning Report
- Future modules must be easy to add as second-level pages.

## Teaching model
Use a non-native-child-friendly structure:
1. Explain a small concept.
2. Give one guided interaction.
3. Show immediate feedback and explanation.
4. Repeat with slightly harder examples.
5. End with story-based transfer.

Do not rely on pure discovery learning.

## TAIN module requirements
- Clearly separate:
  - /teɪn/: contain, maintain, obtain, retain, sustain, attain, detain, pertain, ascertain, abstain, entertain
  - weak endings /tən/ or /tɪn/: mountain, fountain, curtain, certain, captain, chieftain, Britain, plantain
- Include etymology and prefix/root explanations.
- All English words, phrases, and story sentences should be clickable for audio.
- Audio must work on iPhone Safari and normal browsers.
- Prefer hosted audio assets or browser-safe audio files; do not depend only on speechSynthesis.
- Include two easy stories for a 6-year-old, keeping non-target vocabulary simple.

## Learning-data architecture
Create a shared event schema for all modules, stored locally first:
- moduleId
- category: pronunciation | word | chunk | grammar | reading
- knowledgePoint
- itemId
- prompt
- answer
- correctAnswer
- isCorrect
- attemptCount
- timestamp
- responseTimeMs

Use localStorage now, but isolate data access behind a small storage module so a future backend can replace it.

## Suggested project structure
- index.html
- modules/tain/index.html
- assets/
- shared/audio.js
- shared/progress.js
- shared/storage.js
- shared/styles.css
- data/modules.json

## UX requirements
- Cute but not babyish
- Mobile-first
- Large tap targets
- Clear progress and immediate feedback
- Reserved modules show “建设中 / Coming soon” and are not navigable
- No dead links

## GitHub publishing
1. Create or use a repository named `dudu-english-adventure` under the authenticated GitHub account.
2. Commit all project files.
3. Push to the default branch.
4. Enable GitHub Pages from the default branch root (or use a GitHub Actions Pages workflow if needed).
5. Verify both the home page and `/modules/tain/` on the published URL.
6. Return the final public URL.

## Existing materials
The current files are an early prototype. Preserve useful content, but refactor freely where needed for maintainability and reliable audio.
