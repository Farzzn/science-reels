// Synthesizes the voice-synced CC0 stereo SFX track (public/antimatter/short-sfx.flac)
// for AntimatterShort from assets/cstack-sfx/ anchored to public/antimatter/short-words.json.
import fs from 'node:fs';
import path from 'node:path';
import { execFileSync, spawnSync } from 'node:child_process';

const ROOT = process.cwd();
const AM_DIR = path.join(ROOT, 'public', 'antimatter');
const SFX_DIR = path.join(ROOT, 'assets', 'cstack-sfx');
const SR = 48000;

const shortData = JSON.parse(fs.readFileSync(path.join(AM_DIR, 'short-words.json'), 'utf8'));
const WORDS = shortData.words;
const CATALOG = JSON.parse(fs.readFileSync(path.join(SFX_DIR, 'catalog.json'), 'utf8'));
const catalogByFile = new Map(CATALOG.map((c) => [c.file, c]));

const norm = (s) =>
  s
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/[’']/g, "'")
    .replace(/[^a-z0-9']/g, '');

const phraseTime = (phrase, offsetSec = 0) => {
  const target = norm(phrase);
  for (let i = 0; i < WORDS.length; i++) {
    let acc = '';
    for (let j = i; j < WORDS.length && acc.length < target.length; j++) {
      acc += norm(WORDS[j].w);
      if (acc === target) return WORDS[i].s + offsetSec;
      if (!target.startsWith(acc)) break;
    }
  }
  throw new Error(`SFX phrase not found in short-words.json: "${phrase}"`);
};

const cache = new Map();
const decodeFlac = (file) => {
  if (cache.has(file)) return cache.get(file);
  const entry = catalogByFile.get(file);
  if (!entry || entry.rights_status !== 'cc0_freesound') {
    throw new Error(`Refusing unverified or missing cstack asset: ${file}`);
  }
  const raw = execFileSync(
    'ffmpeg',
    ['-v', 'error', '-i', path.join(SFX_DIR, file), '-f', 'f32le', '-ac', '2', '-ar', String(SR), '-'],
    { maxBuffer: 64 * 1024 * 1024 },
  );
  const floats = new Float32Array(raw.buffer, raw.byteOffset, raw.byteLength / 4);
  cache.set(file, floats);
  return floats;
};

const totalSamples = Math.ceil((shortData.duration + 0.4) * SR);
const mixBuf = new Float32Array(totalSamples * 2);
const cues = [];

const place = ({
  atSec,
  file,
  gainDb = -10,
  skipSec = 0,
  durSec = null,
  fadeInSec = 0.008,
  fadeOutSec = 0.06,
  pan = 0,
  note = '',
}) => {
  const src = decodeFlac(file);
  const srcFrames = Math.floor(src.length / 2);
  const startSrc = Math.max(0, Math.round(skipSec * SR));
  const maxFrames = Math.max(0, srcFrames - startSrc);
  const useFrames = durSec != null ? Math.min(maxFrames, Math.round(durSec * SR)) : maxFrames;
  if (useFrames <= 0) return;

  const startDst = Math.round(atSec * SR);
  const linGain = Math.pow(10, gainDb / 20);
  const angle = (Math.max(-1, Math.min(1, pan)) + 1) * (Math.PI / 4);
  const panL = Math.cos(angle) * Math.SQRT2;
  const panR = Math.sin(angle) * Math.SQRT2;
  const nIn = Math.min(useFrames, Math.round(fadeInSec * SR));
  const nOut = Math.min(useFrames, Math.round(fadeOutSec * SR));

  for (let i = 0; i < useFrames; i++) {
    const dstIdx = startDst + i;
    if (dstIdx < 0 || dstIdx >= totalSamples) continue;
    let env = 1;
    if (nIn > 0 && i < nIn) env *= 0.5 - 0.5 * Math.cos((Math.PI * i) / nIn);
    if (nOut > 0 && i >= useFrames - nOut) {
      const rem = useFrames - 1 - i;
      env *= 0.5 - 0.5 * Math.cos((Math.PI * rem) / nOut);
    }
    const si = (startSrc + i) * 2;
    const di = dstIdx * 2;
    mixBuf[di] += src[si] * env * linGain * panL;
    mixBuf[di + 1] += src[si + 1] * env * linGain * panR;
  }

  cues.push({ t: +atSec.toFixed(3), file, gainDb, durSec: +(useFrames / SR).toFixed(3), note });
};

const placeBoom = (atSec, note, strength = 0) => {
  place({ atSec, file: 'impact-deep.flac', gainDb: -5.8 + strength, durSec: 1.9, fadeInSec: 0.005, fadeOutSec: 0.75, note: `${note} [sub boom]` });
  place({ atSec: atSec + 0.006, file: 'electric-spark-crackle.flac', gainDb: -9.8 + strength, skipSec: 0.015, durSec: 0.95, fadeInSec: 0.006, fadeOutSec: 0.4, note: `${note} [crackle]` });
  place({ atSec: atSec + 0.004, file: 'electric-zap.flac', gainDb: -9.8 + strength, durSec: 0.22, fadeInSec: 0.004, fadeOutSec: 0.05, note: `${note} [snap]` });
};

// Beat 0: Hook annihilation inside human body -> PET scan badge
placeBoom(phraseTime('antimatter annihilation', 0.2), 'beat0 hook annihilation', -1.0);
place({ atSec: phraseTime('PET scan'), file: 'relay-click.flac', gainDb: -12, durSec: 0.28, note: 'beat0 PET scanner' });

// Beat 1: Radioactive glucose trapped in tumor
place({ atSec: phraseTime('radioactive sugar'), file: 'pop-soft.flac', gainDb: -12.5, note: 'beat1 glucose inject' });
place({ atSec: phraseTime('soaking up'), file: 'bubbles-burst.flac', gainDb: -13, durSec: 1.1, fadeOutSec: 0.35, note: 'beat1 tumor metabolizing' });

// Beat 2: Positrons < 1mm annihilation
place({ atSec: phraseTime('real positrons'), file: 'electric-zap.flac', gainDb: -11, durSec: 0.22, note: 'beat2 positron emitted' });
placeBoom(phraseTime('and annihilates'), 'beat2 cellular annihilation', 0.4);

// Beat 3: Momentum & back-to-back 511 keV gamma photons
place({ atSec: phraseTime('two identical'), file: 'electric-zap.flac', gainDb: -11, pan: -0.6, durSec: 0.22, note: 'beat3 gamma left' });
place({ atSec: phraseTime('two identical', 0.13), file: 'electric-zap.flac', gainDb: -11, pan: 0.6, durSec: 0.22, note: 'beat3 gamma right' });
place({ atSec: phraseTime('two identical', 0.16), file: 'glass-ting.flac', gainDb: -7.5, durSec: 1.25, fadeOutSec: 0.45, note: 'beat3 E=mc2 chime' });
place({ atSec: phraseTime('dead-opposite directions'), file: 'whoosh-fast.flac', gainDb: -12.5, durSec: 0.38, note: 'beat3 photons exit body' });

// Beat 4: Detector ring triangulation
place({ atSec: phraseTime('A ring of detectors'), file: 'relay-click.flac', gainDb: -12, durSec: 0.28, note: 'beat4 detector ring lock' });
place({ atSec: phraseTime('Draw straight lines'), file: 'tile-clicks.flac', gainDb: -12, durSec: 1.35, fadeOutSec: 0.4, note: 'beat4 reconstruction lines' });
place({ atSec: phraseTime('reveals the hidden tumor'), file: 'sonar-ping.flac', gainDb: -10.5, durSec: 1.6, fadeOutSec: 0.5, note: 'beat4 tumor pinpointed' });

// Beat 5: Full Video Title Card CTA
place({ atSec: phraseTime('Want to know'), file: 'whoosh-fast.flac', gainDb: -12.5, durSec: 0.38, note: 'beat5 CTA whoosh' });
place({ atSec: phraseTime('I covered the whole story'), file: 'pop-soft.flac', gainDb: -12, note: 'beat5 card focus' });
place({ atSec: phraseTime('full video on antimatter'), file: 'glass-ting.flac', gainDb: -7.5, durSec: 1.45, fadeOutSec: 0.55, note: 'beat5 channel CTA shimmer' });

// Global -2.5 dB trim + smooth voice-aware True-Peak guard against short-voiceover.wav
const globalScale = Math.pow(10, -2.5 / 20);
const knee = 0.52;
const sfxCeiling = Math.pow(10, -5.5 / 20);
for (let i = 0; i < mixBuf.length; i++) {
  const x = mixBuf[i] * globalScale;
  const ax = Math.abs(x);
  let y = x;
  if (ax > knee) {
    const excess = (ax - knee) / Math.max(1e-6, sfxCeiling - knee);
    y = Math.sign(x) * (knee + (sfxCeiling - knee) * Math.tanh(excess));
  }
  if (Math.abs(y) > sfxCeiling) y = Math.sign(y) * sfxCeiling;
  mixBuf[i] = y;
}

const voxRaw = execFileSync(
  'ffmpeg',
  ['-v', 'error', '-i', path.join(AM_DIR, 'short-voiceover.wav'), '-f', 'f32le', '-ac', '1', '-ar', String(SR), '-'],
  { maxBuffer: 64 * 1024 * 1024 },
);
const voxMono = new Float32Array(voxRaw.buffer, voxRaw.byteOffset, voxRaw.byteLength / 4);
const combinedCap = Math.pow(10, -1.6 / 20); // 0.832 linear -> combined True Peak <= -1.0 dBTP
const lookahead = Math.round(0.004 * SR);
const minAhead = new Float32Array(totalSamples).fill(1);
for (let i = 0; i < totalSamples; i++) {
  const vAbs = i < voxMono.length ? Math.abs(voxMono[i]) : 0;
  const sMax = Math.max(Math.abs(mixBuf[i * 2]), Math.abs(mixBuf[i * 2 + 1]));
  if (vAbs + sMax > combinedCap && sMax > 1e-6) {
    const req = Math.max(0.04, (combinedCap - vAbs) / sMax);
    const k0 = Math.max(0, i - lookahead);
    for (let k = k0; k <= i; k++) if (req < minAhead[k]) minAhead[k] = req;
  }
}
const atkAlpha = 1 - Math.exp(-1 / (0.004 * SR));
const relAlpha = 1 - Math.exp(-1 / (0.075 * SR));
let g = 1;
for (let i = 0; i < totalSamples; i++) {
  g += (minAhead[i] < g ? atkAlpha : relAlpha) * (minAhead[i] - g);
  const vAbs = i < voxMono.length ? Math.abs(voxMono[i]) : 0;
  const sMax = Math.max(Math.abs(mixBuf[i * 2]), Math.abs(mixBuf[i * 2 + 1]));
  let applied = g;
  if (vAbs + sMax * applied > combinedCap && sMax > 1e-6) {
    applied = Math.max(0, (combinedCap - vAbs) / sMax);
  }
  mixBuf[i * 2] *= applied;
  mixBuf[i * 2 + 1] *= applied;
}

fs.mkdirSync(path.join(ROOT, 'temp'), { recursive: true });
const rawTmp = path.join(ROOT, 'temp', 'antimatter-short-sfx-f32.raw');
const outFlac = path.join(AM_DIR, 'short-sfx.flac');
fs.writeFileSync(rawTmp, Buffer.from(mixBuf.buffer, mixBuf.byteOffset, mixBuf.byteLength));
execFileSync(
  'ffmpeg',
  ['-hide_banner', '-loglevel', 'error', '-y', '-f', 'f32le', '-ar', String(SR), '-ac', '2', '-i', rawTmp, '-c:a', 'flac', '-compression_level', '8', outFlac],
  { stdio: 'inherit' },
);
fs.unlinkSync(rawTmp);

cues.sort((a, b) => a.t - b.t);
fs.writeFileSync(path.join(AM_DIR, 'short-sfx-cues.json'), JSON.stringify({ duration: shortData.duration, cues }, null, 2));

const ebur = (args) => {
  const r = spawnSync('ffmpeg', ['-hide_banner', '-nostats', ...args, '-f', 'null', '-'], { encoding: 'utf8', maxBuffer: 32 * 1024 * 1024 });
  const tail = (r.stderr || '').slice((r.stderr || '').lastIndexOf('Summary:'));
  const gVal = (re) => tail.match(re)?.[1] ?? '?';
  return { I: gVal(/I:\s*([-\d.]+)\s*LUFS/), LRA: gVal(/LRA:\s*([-\d.]+)\s*LU/), peak: gVal(/Peak:\s*([-\d.]+)\s*dBFS/) };
};

console.log(`Built public/antimatter/short-sfx.flac (${(fs.statSync(outFlac).size / 1024).toFixed(1)} KB), ${cues.length} placements.`);
console.log('short-voiceover.wav:', ebur(['-i', path.join(AM_DIR, 'short-voiceover.wav'), '-af', 'ebur128=peak=true']));
console.log('short-sfx.flac     :', ebur(['-i', outFlac, '-af', 'ebur128=peak=true']));
console.log('combined mix       :', ebur(['-i', path.join(AM_DIR, 'short-voiceover.wav'), '-i', outFlac, '-filter_complex', 'amix=inputs=2:duration=first:normalize=0,ebur128=peak=true']));
