import { execFileSync } from 'node:child_process';
import { createHash } from 'node:crypto';
import { mkdirSync, mkdtempSync, readFileSync, rmSync, statSync, writeFileSync, existsSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const projectRoot = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const outputDir = join(projectRoot, 'assets', 'audio');
const html = readFileSync(join(projectRoot, 'modules', 'tain', 'index.html'), 'utf8');
const htmlTexts = [...html.matchAll(/data-say="([^"]+)"/g)].map(match => match[1]);
const dynamicTexts = [
  'contain, mountain, retain, curtain',
  'contains', 'attains', 'detains', 'retain', 'obtain', 'sustain',
  'attained', 'contained', 'entertained', 'ascertain', 'maintain', 'mountain', 'detain',
  'This box has ten cards.',
  'I want to keep this card.',
  'I finally reached my goal.',
  'Choose the sound neighbor.',
  'Choose the weak ending.'
];

const texts = [...new Set([...htmlTexts, ...dynamicTexts].map(text => text.replace(/\s+/g, ' ').trim()).filter(Boolean))].sort();
mkdirSync(outputDir, { recursive: true });
const temporaryDir = mkdtempSync(join(tmpdir(), 'dudu-audio-'));

const manifest = {};
for (const text of texts) {
  const id = createHash('sha1').update(text).digest('hex').slice(0, 12);
  const filename = `${id}.mp3`;
  const output = join(outputDir, filename);
  manifest[text] = filename;
  if (existsSync(output) && statSync(output).size > 1000) continue;
  const temporary = join(temporaryDir, `${id}.aiff`);
  execFileSync('/usr/bin/say', ['-v', 'Samantha', '-r', '145', '-o', temporary, text]);
  execFileSync('/opt/homebrew/bin/ffmpeg', [
    '-hide_banner', '-loglevel', 'error', '-y', '-i', temporary,
    '-codec:a', 'libmp3lame', '-b:a', '64k', '-ar', '24000', '-ac', '1', output
  ]);
  rmSync(temporary);
}

writeFileSync(
  join(outputDir, 'manifest.js'),
  `window.DuduAudioManifest = ${JSON.stringify(manifest, null, 2)};\n`
);
rmSync(temporaryDir, { recursive: true, force: true });
console.log(`Generated ${texts.length} bundled audio clips in ${outputDir}`);
