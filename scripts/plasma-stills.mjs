// Renders staged stills of PlasmaSFX at given composition frame numbers (fast temp publicDir, never bundling 2GB+ public/).
// Usage: node scripts/plasma-stills.mjs out/plasma/stills-ch0 32 207 312 ...
import path from 'node:path';
import fs from 'node:fs';
import { execFileSync } from 'node:child_process';
import { bundle } from '@remotion/bundler';
import { renderStill, selectComposition } from '@remotion/renderer';

const [outArg, ...frameArgs] = process.argv.slice(2);
if (!outArg || !frameArgs.length) {
  console.error('Usage: node scripts/plasma-stills.mjs <outDir> <frame1> <frame2> ...');
  process.exit(1);
}

const outDir = path.resolve(outArg);
fs.mkdirSync(outDir, { recursive: true });

// Stage tiny public dir with ONLY public/plasma/media/* + 0.1s silent dummy audio
const tinyPub = path.resolve('temp/plasma-public');
const tinyPlasma = path.join(tinyPub, 'plasma');
const tinyMedia = path.join(tinyPlasma, 'media');
fs.mkdirSync(tinyMedia, { recursive: true });

const srcMedia = path.resolve('public/plasma/media');
if (fs.existsSync(srcMedia)) {
  for (const f of fs.readdirSync(srcMedia)) {
    fs.copyFileSync(path.join(srcMedia, f), path.join(tinyMedia, f));
  }
}

const dummyWav = path.join(tinyPlasma, 'voiceover.wav');
const dummyFlac = path.join(tinyPlasma, 'sfx.flac');
execFileSync('ffmpeg', ['-hide_banner', '-loglevel', 'error', '-y', '-f', 'lavfi', '-i', 'anullsrc=r=24000:cl=mono', '-t', '0.1', '-c:a', 'pcm_s16le', dummyWav]);
execFileSync('ffmpeg', ['-hide_banner', '-loglevel', 'error', '-y', '-f', 'lavfi', '-i', 'anullsrc=r=48000:cl=stereo', '-t', '0.1', '-c:a', 'flac', dummyFlac]);

const serveUrl = await bundle({ entryPoint: path.resolve('src/index.ts'), publicDir: tinyPub });
const composition = await selectComposition({ serveUrl, id: 'PlasmaSFX' });

for (const raw of frameArgs) {
  const frame = Math.min(composition.durationInFrames - 1, Math.max(0, parseInt(raw, 10)));
  const output = path.join(outDir, `f${String(frame).padStart(5, '0')}.png`);
  await renderStill({ serveUrl, composition, frame, output, scale: 0.75 });
  console.log(output);
}
