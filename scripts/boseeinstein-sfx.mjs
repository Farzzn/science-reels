// Builds the deterministic, voice-synced 48 kHz stereo SFX mix (public/boseeinstein/sfx.flac)
// from CC0 cstack Freesound SFX assets (assets/cstack-sfx/) anchored to words.json & timings.json.
import fs from 'node:fs';
import path from 'node:path';
import { execFileSync, spawn } from 'node:child_process';

const ROOT = process.cwd();
const BEC_DIR = path.join(ROOT, 'public', 'boseeinstein');
const SFX_DIR = path.join(ROOT, 'assets', 'cstack-sfx');
const SR = 48000;

const TIMINGS = JSON.parse(fs.readFileSync(path.join(BEC_DIR, 'timings.json'), 'utf8'));
const WORDS = JSON.parse(fs.readFileSync(path.join(BEC_DIR, 'words.json'), 'utf8'));
const CATALOG = JSON.parse(fs.readFileSync(path.join(SFX_DIR, 'catalog.json'), 'utf8'));
const catalogByFile = new Map(CATALOG.map((c) => [c.file, c]));

const norm = (s) =>
  s
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9']/g, '');

const chStart = (ch) => {
  const c = TIMINGS.chapters.find((x) => x.id === ch);
  if (!c) throw new Error(`Unknown chapter ${ch}`);
  return c.start;
};

const phraseTime = (ch, phrase, offsetSec = 0, nth = 0, edge = 'start') => {
  const target = norm(phrase);
  const list = WORDS.filter((w) => w.ch === ch);
  let found = 0;
  for (let i = 0; i < list.length; i++) {
    let acc = '';
    for (let j = i; j < list.length && acc.length < target.length; j++) {
      acc += norm(list[j].w);
      if (acc === target) {
        if (found === nth) return (edge === 'start' ? list[i].s : list[j].e) + offsetSec;
        found++;
        break;
      }
      if (!target.startsWith(acc)) break;
    }
  }
  throw new Error(`SFX phrase not found in ${ch}: "${phrase}"`);
};

const cache = new Map();
const decodeFlac = (file) => {
  if (cache.has(file)) return cache.get(file);
  const entry = catalogByFile.get(file);
  if (!entry || entry.rights_status !== 'cc0_freesound') {
    throw new Error(`Refusing unverified or missing cstack asset: ${file}`);
  }
  const fullPath = path.join(SFX_DIR, file);
  const raw = execFileSync(
    'ffmpeg',
    ['-v', 'error', '-i', fullPath, '-f', 'f32le', '-ac', '2', '-ar', String(SR), '-'],
    { maxBuffer: 64 * 1024 * 1024 },
  );
  const floats = new Float32Array(raw.buffer, raw.byteOffset, raw.byteLength / 4);
  cache.set(file, floats);
  return floats;
};

const totalSamples = Math.ceil(TIMINGS.total * SR);
const mixBuf = new Float32Array(totalSamples * 2);

const cues = [];
const usageCounts = {};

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

  usageCounts[file] = (usageCounts[file] || 0) + 1;
  cues.push({
    t: +atSec.toFixed(3),
    file,
    gainDb,
    durSec: +(useFrames / SR).toFixed(3),
    note,
  });
};

// ---------------- Chapter 0 (The Coldest Place in the Universe) ----------------
place({ atSec: chStart('ch0') + 0.12, file: 'pop-soft.flac', gainDb: -12.0, note: 'ch0 opening card' });
place({ atSec: phraseTime('ch0', 'solid, liquid, and gas', -0.05), file: 'pop-soft.flac', gainDb: -12.0, pan: -0.38, note: 'ch0 solid card' });
place({ atSec: phraseTime('ch0', 'liquid, and gas', -0.05), file: 'pop-soft.flac', gainDb: -12.0, pan: 0, note: 'ch0 liquid card' });
place({ atSec: phraseTime('ch0', 'and gas.', -0.05), file: 'pop-soft.flac', gainDb: -12.0, pan: 0.38, note: 'ch0 gas card' });
place({ atSec: phraseTime('ch0', 'Heat a gas', -0.10), file: 'whoosh-fast.flac', gainDb: -16.0, durSec: 0.36, fadeOutSec: 0.14, note: 'ch0 heat gas' });
place({ atSec: phraseTime('ch0', 'fourth state called plasma', -0.06), file: 'electric-zap.flac', gainDb: -14.5, durSec: 0.22, pan: 0.45, note: 'ch0 plasma reveal' });

place({ atSec: phraseTime('ch0', 'exact opposite way', -0.08), file: 'whoosh-fast.flac', gainDb: -14.0, durSec: 0.40, note: 'ch0 reverse cooling stage' });
place({ atSec: phraseTime('ch0', 'Cool steam down', -0.05), file: 'pop-soft.flac', gainDb: -12.5, pan: 0.35, note: 'ch0 steam tile' });
place({ atSec: phraseTime('ch0', 'becomes liquid water', -0.05), file: 'water-plunge.flac', gainDb: -13.0, skipSec: 0.98, durSec: 0.65, fadeOutSec: 0.18, pan: 0.05, note: 'ch0 condense water' });
place({ atSec: phraseTime('ch0', 'zero degrees Celsius', -0.05), file: 'glass-ting.flac', gainDb: -15.5, durSec: 0.9, fadeOutSec: 0.35, note: 'ch0 zero C gate' });
place({ atSec: phraseTime('ch0', 'locks into solid ice', -0.04), file: 'padlock-close.flac', gainDb: -13.0, pan: -0.3, note: 'ch0 solid ice lock' });
place({ atSec: phraseTime('ch0', 'story ends there', -0.04), file: 'relay-click.flac', gainDb: -13.5, pan: -0.45, note: 'ch0 limit wall' });

place({ atSec: phraseTime('ch0', 'deep space between galaxies', -0.18), file: 'whoosh-deep.flac', gainDb: -13.5, skipSec: 0.28, durSec: 1.15, fadeOutSec: 0.45, note: 'ch0 deep space backdrop' });
place({ atSec: phraseTime('ch0', 'two point seven kelvin', -0.05), file: 'sonar-ping.flac', gainDb: -16.5, durSec: 0.95, fadeOutSec: 0.35, pan: 0.22, note: 'ch0 2.7 K CMB' });
place({ atSec: phraseTime('ch0', 'Boomerang Nebula', -0.05), file: 'glass-ting.flac', gainDb: -16.0, durSec: 1.0, fadeOutSec: 0.4, pan: 0.22, note: 'ch0 1.0 K boomerang' });
place({ atSec: phraseTime('ch0', 'vacuum labs on Earth', -0.05), file: 'servo-arm.flac', gainDb: -15.5, skipSec: 0.10, durSec: 0.90, fadeOutSec: 0.18, pan: 0.2, note: 'ch0 earth vacuum lab' });
place({ atSec: phraseTime('ch0', 'International Space Station', -0.05), file: 'pop-soft.flac', gainDb: -12.0, pan: 0.25, note: 'ch0 ISS card' });
place({ atSec: phraseTime('ch0', 'billionths of a degree', -0.05), file: 'impact-deep.flac', gainDb: -10.5, durSec: 1.65, fadeOutSec: 0.65, note: 'ch0 nanokelvin drop' });
place({ atSec: phraseTime('ch0', 'minus two hundred seventy-three', -0.05), file: 'glass-ting.flac', gainDb: -15.0, durSec: 1.1, fadeOutSec: 0.45, note: 'ch0 absolute zero floor' });

place({ atSec: phraseTime('ch0', 'Here is the twist', -0.08), file: 'whoosh-fast.flac', gainDb: -14.0, durSec: 0.4, note: 'ch0 twist transition' });
place({ atSec: phraseTime('ch0', 'freeze into an ice cube', -0.04), file: 'relay-click.flac', gainDb: -13.5, note: 'ch0 not ice cube' });
place({ atSec: phraseTime('ch0', 'individual atoms lose', -0.05), file: 'pop-soft.flac', gainDb: -12.0, note: 'ch0 separate atoms' });
place({ atSec: phraseTime('ch0', 'overlapping quantum waves', -0.06), file: 'bubbles-burst.flac', gainDb: -16.5, durSec: 0.9, fadeOutSec: 0.35, note: 'ch0 matter waves expand' });
place({ atSec: phraseTime('ch0', 'merge into one giant', -0.08), file: 'whoosh-deep.flac', gainDb: -12.5, skipSec: 0.28, durSec: 1.2, fadeOutSec: 0.45, note: 'ch0 atoms merge to center' });
place({ atSec: phraseTime('ch0', 'Bose-Einstein condensate', -0.05), file: 'impact-deep.flac', gainDb: -9.5, durSec: 1.85, fadeOutSec: 0.75, note: 'ch0 BEC peak reveal [sub]' });
place({ atSec: phraseTime('ch0', 'Bose-Einstein condensate', -0.04), file: 'glass-ting.flac', gainDb: -14.5, durSec: 1.35, fadeOutSec: 0.55, note: 'ch0 BEC shimmer' });

place({ atSec: phraseTime('ch0', "Why don't they freeze solid", -0.05), file: 'pop-soft.flac', gainDb: -12.5, pan: -0.35, note: 'ch0 Q1' });
place({ atSec: phraseTime('ch0', 'How can laser light', -0.05), file: 'pop-soft.flac', gainDb: -12.5, pan: 0.35, note: 'ch0 Q2' });
place({ atSec: phraseTime('ch0', 'Why do some atoms pile', -0.05), file: 'pop-soft.flac', gainDb: -12.5, pan: -0.35, note: 'ch0 Q3' });
place({ atSec: phraseTime('ch0', 'what weird physics appears', -0.05), file: 'pop-soft.flac', gainDb: -12.5, pan: 0.35, note: 'ch0 Q4' });

place({ atSec: phraseTime('ch0', 'No heavy math', -0.05), file: 'relay-click.flac', gainDb: -14.0, note: 'ch0 no math cross' });
place({ atSec: phraseTime('ch0', 'Just four simple pictures', -0.06), file: 'whoosh-fast.flac', gainDb: -14.5, durSec: 0.38, note: 'ch0 4 pictures stage' });
place({ atSec: phraseTime('ch0', 'pond ripples', -0.04), file: 'tile-clicks.flac', gainDb: -14.0, durSec: 0.25, fadeOutSec: 0.08, pan: -0.45, note: 'ch0 pic 1 ripples' });
place({ atSec: phraseTime('ch0', 'theater seats', -0.04), file: 'tile-clicks.flac', gainDb: -14.0, skipSec: 0.35, durSec: 0.25, fadeOutSec: 0.08, pan: -0.15, note: 'ch0 pic 2 seats' });
place({ atSec: phraseTime('ch0', 'hailstorm headwind', -0.04), file: 'tile-clicks.flac', gainDb: -14.0, skipSec: 0.7, durSec: 0.25, fadeOutSec: 0.08, pan: 0.15, note: 'ch0 pic 3 hailstorm' });
place({ atSec: phraseTime('ch0', 'hot soup', -0.04), file: 'tile-clicks.flac', gainDb: -14.0, skipSec: 1.05, durSec: 0.25, fadeOutSec: 0.08, pan: 0.45, note: 'ch0 pic 4 hot soup' });

// ---------------- Chapter 1 (Why Ultracold Atoms Don't Freeze Solid) ----------------
place({ atSec: chStart('ch1') + 0.14, file: 'pop-soft.flac', gainDb: -12.0, note: 'ch1 thermal viewport enter' });
place({ atSec: phraseTime('ch1', 'heat is simply random motion', -0.05), file: 'electric-spark-crackle.flac', gainDb: -14.5, skipSec: 0.85, durSec: 0.55, fadeOutSec: 0.25, note: 'ch1 fast motion burst' });
place({ atSec: phraseTime('ch1', 'five hundred meters per second', -0.05), file: 'pop-soft.flac', gainDb: -12.0, pan: -0.25, note: 'ch1 500 m/s bar' });
place({ atSec: phraseTime('ch1', 'faster than a commercial jet', -0.05), file: 'whoosh-fast.flac', gainDb: -14.5, durSec: 0.36, pan: 0.25, note: 'ch1 jet compare' });

place({ atSec: phraseTime('ch1', 'giant billiard table', -0.08), file: 'whoosh-fast.flac', gainDb: -14.0, durSec: 0.40, note: 'ch1 billiard stage' });
place({ atSec: phraseTime('ch1', 'physically collide', -0.04), file: 'tile-clicks.flac', gainDb: -12.5, skipSec: 0.85, durSec: 0.3, fadeOutSec: 0.1, note: 'ch1 collision clack' });
place({ atSec: phraseTime('ch1', 'slow to a crawl', -0.05), file: 'whoosh-deep.flac', gainDb: -14.0, skipSec: 0.28, durSec: 1.15, fadeOutSec: 0.45, note: 'ch1 cooling slowdown' });
place({ atSec: phraseTime('ch1', 'pull them into a liquid', -0.05), file: 'water-plunge.flac', gainDb: -13.0, skipSec: 0.98, durSec: 0.70, fadeOutSec: 0.25, note: 'ch1 condense liquid' });
place({ atSec: phraseTime('ch1', 'lock them into a solid crystal', -0.04), file: 'padlock-close.flac', gainDb: -12.5, note: 'ch1 crystal lattice lock' });

place({ atSec: phraseTime('ch1', 'Wait a second', -0.06), file: 'relay-click.flac', gainDb: -13.5, note: 'ch1 paradox card' });
place({ atSec: phraseTime('ch1', "why doesn't an ultracold gas", -0.05), file: 'pop-soft.flac', gainDb: -12.5, note: 'ch1 ultracold gas question' });
place({ atSec: phraseTime('ch1', 'stalled physicists for seventy years', -0.05), file: 'padlock-close.flac', gainDb: -13.5, note: 'ch1 70-year lock' });

place({ atSec: phraseTime('ch1', 'Louis de Broglie', -0.06), file: 'glass-ting.flac', gainDb: -15.0, durSec: 1.1, fadeOutSec: 0.4, note: 'ch1 de Broglie 1924' });
place({ atSec: phraseTime('ch1', 'behaves like a wave', -0.05), file: 'whoosh-fast.flac', gainDb: -15.0, durSec: 0.36, note: 'ch1 particle wave trail' });
place({ atSec: phraseTime('ch1', 'tiny wavelength', -0.05), file: 'pop-soft.flac', gainDb: -12.0, note: 'ch1 hot sphere zoom' });
place({ atSec: phraseTime('ch1', 'hard billiard ball', -0.04), file: 'tile-clicks.flac', gainDb: -13.5, skipSec: 0.85, durSec: 0.30, fadeOutSec: 0.08, note: 'ch1 hard sphere badge' });
place({ atSec: phraseTime('ch1', 'Now slow that atom down', -0.08), file: 'whoosh-fast.flac', gainDb: -14.0, durSec: 0.40, note: 'ch1 wave stretch stage' });
place({ atSec: phraseTime('ch1', 'stretches wider and wider', -0.06), file: 'whoosh-deep.flac', gainDb: -14.5, skipSec: 0.25, durSec: 1.35, fadeOutSec: 0.45, note: 'ch1 wave stretches wide' });
place({ atSec: phraseTime('ch1', 'thousands of times wider', -0.05), file: 'glass-ting.flac', gainDb: -15.0, durSec: 1.05, fadeOutSec: 0.4, note: 'ch1 1000x scale bar' });
place({ atSec: phraseTime('ch1', 'spreading ripples on a pond', -0.05), file: 'water-plunge.flac', gainDb: -13.0, skipSec: 0.98, durSec: 0.70, fadeOutSec: 0.25, note: 'ch1 pond ripple morph' });

place({ atSec: phraseTime('ch1', 'Here is the catch', -0.06), file: 'relay-click.flac', gainDb: -13.5, note: 'ch1 density catch' });
place({ atSec: phraseTime('ch1', 'packed tightly together', -0.05), file: 'pop-soft.flac', gainDb: -12.0, note: 'ch1 normal air density' });
place({ atSec: phraseTime('ch1', 'three atoms crash at once', -0.05), file: 'whoosh-fast.flac', gainDb: -14.0, durSec: 0.38, note: 'ch1 3-body collision' });
place({ atSec: phraseTime('ch1', 'Two bind into a molecule', -0.18), file: 'impact-deep.flac', gainDb: -10.5, durSec: 1.4, fadeOutSec: 0.55, note: 'ch1 3-body molecule impact' });
place({ atSec: phraseTime('ch1', 'Two bind into a molecule', -0.04), file: 'electric-zap.flac', gainDb: -15.0, durSec: 0.2, note: 'ch1 dimer lock' });
place({ atSec: phraseTime('ch1', 'third carries away heat', -0.05), file: 'whoosh-fast.flac', gainDb: -14.0, durSec: 0.36, pan: 0.4, note: 'ch1 third atom fling' });
place({ atSec: phraseTime('ch1', 'ordinary frost', -0.04), file: 'glass-ting.flac', gainDb: -15.5, durSec: 0.9, fadeOutSec: 0.35, note: 'ch1 frost needles' });

place({ atSec: phraseTime('ch1', 'pull a clever trick', -0.06), file: 'whoosh-fast.flac', gainDb: -14.0, durSec: 0.4, note: 'ch1 vacuum chamber enter' });
place({ atSec: phraseTime('ch1', 'pump almost everything out', -0.06), file: 'whoosh-deep.flac', gainDb: -12.5, skipSec: 0.28, durSec: 1.35, fadeOutSec: 0.5, pan: 0.35, note: 'ch1 vacuum pump exhaust' });
place({ atSec: phraseTime('ch1', 'one hundred thousand times thinner', -0.05), file: 'glass-ting.flac', gainDb: -15.0, durSec: 1.0, fadeOutSec: 0.4, note: 'ch1 100k thinner badge' });
place({ atSec: phraseTime('ch1', 'three-way crashes become', -0.05), file: 'pop-soft.flac', gainDb: -12.0, note: 'ch1 crashes suppressed' });
place({ atSec: phraseTime('ch1', 'neighboring waves overlap', -0.06), file: 'bubbles-burst.flac', gainDb: -16.0, durSec: 1.0, fadeOutSec: 0.4, note: 'ch1 overlapping pond waves' });
place({ atSec: phraseTime('ch1', 'fragile, gaseous super-wave', -0.05), file: 'glass-ting.flac', gainDb: -14.5, durSec: 1.25, fadeOutSec: 0.5, note: 'ch1 super-wave formed' });
place({ atSec: phraseTime('ch1', 'overlapping waves are not enough', -0.06), file: 'whoosh-fast.flac', gainDb: -14.0, durSec: 0.38, note: 'ch1 gate cliffhanger' });
place({ atSec: phraseTime('ch1', 'Not every atom is allowed', 0.22), file: 'padlock-close.flac', gainDb: -13.0, note: 'ch1 gate blocked' });

// ---------------- Chapter 2 (Bosons vs. Fermions: The Seating Rule of Reality) ----------------
place({ atSec: chStart('ch2') + 0.14, file: 'pop-soft.flac', gainDb: -12.0, note: 'ch2 chronometer enter' });
place({ atSec: phraseTime('ch2', 'wind the clock back to nineteen twenty-four', -0.05), file: 'clock-tick.flac', gainDb: -16.0, durSec: 2.0, fadeOutSec: 0.4, note: 'ch2 chronometer rewind' });
place({ atSec: phraseTime('ch2', 'In Dhaka', -0.06), file: 'whoosh-fast.flac', gainDb: -14.0, durSec: 0.38, pan: -0.35, note: 'ch2 Dhaka node' });
place({ atSec: phraseTime('ch2', 'Satyendra Nath Bose', -0.05), file: 'pop-soft.flac', gainDb: -12.0, pan: -0.35, note: 'ch2 Bose card' });
place({ atSec: phraseTime('ch2', 'four-page paper', -0.05), file: 'card-riffle.flac', gainDb: -14.5, durSec: 0.85, fadeOutSec: 0.25, note: 'ch2 4-page paper send' });
place({ atSec: phraseTime('ch2', 'Albert Einstein', -0.05), file: 'glass-ting.flac', gainDb: -15.0, durSec: 1.0, fadeOutSec: 0.4, pan: 0.35, note: 'ch2 Berlin Einstein' });
place({ atSec: phraseTime('ch2', 'particles of light', -0.06), file: 'whoosh-fast.flac', gainDb: -14.0, durSec: 0.38, note: 'ch2 photons chamber' });
place({ atSec: phraseTime('ch2', 'truly indistinguishable', -0.05), file: 'glass-ting.flac', gainDb: -15.5, durSec: 0.9, fadeOutSec: 0.35, note: 'ch2 indistinguishable glow' });
place({ atSec: phraseTime('ch2', 'cannot label one photon', 0.12), file: 'relay-click.flac', gainDb: -13.5, note: 'ch2 tags rejected' });
place({ atSec: phraseTime('ch2', 'Einstein translated the paper', -0.05), file: 'rubber-stamp.flac', gainDb: -13.5, pan: -0.25, note: 'ch2 translation card' });
place({ atSec: phraseTime('ch2', 'pushed the idea further', -0.05), file: 'whoosh-fast.flac', gainDb: -15.0, durSec: 0.36, note: 'ch2 Einstein idea extend' });
place({ atSec: phraseTime('ch2', 'twenty-five', -0.05), file: 'pop-soft.flac', gainDb: -12.0, pan: 0.25, note: 'ch2 1924-25 extension' });
place({ atSec: phraseTime('ch2', 'ordinary atoms', -0.05), file: 'glass-ting.flac', gainDb: -15.5, durSec: 0.90, fadeOutSec: 0.35, pan: 0.25, note: 'ch2 ordinary atoms' });
place({ atSec: phraseTime('ch2', 'Cool the right gas low enough', -0.18), file: 'whoosh-deep.flac', gainDb: -13.5, skipSec: 0.28, durSec: 1.25, fadeOutSec: 0.45, note: 'ch2 energy ladder cool' });
place({ atSec: phraseTime('ch2', 'shared lowest-energy state', -0.05), file: 'impact-deep.flac', gainDb: -10.5, durSec: 1.5, fadeOutSec: 0.6, note: 'ch2 E0 wave' });

place({ atSec: phraseTime('ch2', 'Notice the catch', -0.06), file: 'relay-click.flac', gainDb: -13.5, note: 'ch2 selection gate' });
place({ atSec: phraseTime('ch2', 'only the right kind of atom', -0.50), file: 'padlock-close.flac', gainDb: -13.0, note: 'ch2 blocked atom' });
place({ atSec: phraseTime('ch2', 'two tribes', -0.06), file: 'whoosh-fast.flac', gainDb: -14.0, durSec: 0.38, note: 'ch2 two tribes enter' });
place({ atSec: phraseTime('ch2', 'fermions and bosons', 0.30), file: 'pop-soft.flac', gainDb: -12.0, pan: 0.28, note: 'ch2 tribe split' });
place({ atSec: phraseTime('ch2', 'Picture a concert theater', -0.18), file: 'whoosh-deep.flac', gainDb: -13.5, skipSec: 0.28, durSec: 1.2, fadeOutSec: 0.45, note: 'ch2 concert theater arcs' });

place({ atSec: phraseTime('ch2', "Fermions obey Wolfgang Pauli's", -0.05), file: 'pop-soft.flac', gainDb: -12.0, note: 'ch2 Pauli grid' });
place({ atSec: phraseTime('ch2', 'assigned-seating theater', -0.04), file: 'tile-clicks.flac', gainDb: -13.0, durSec: 0.45, fadeOutSec: 0.15, note: 'ch2 seats filled' });
place({ atSec: phraseTime('ch2', 'Only one particle gets', 0.60), file: 'padlock-close.flac', gainDb: -12.5, pan: -0.25, note: 'ch2 fermion bounce lock' });
place({ atSec: phraseTime('ch2', 'Electrons, protons, and neutrons are all fermions. That rule', -0.06), file: 'whoosh-fast.flac', gainDb: -14.0, durSec: 0.38, note: 'ch2 e p n badges' });
place({ atSec: phraseTime('ch2', 'stacks electrons into shells', -0.05), file: 'servo-arm.flac', gainDb: -15.5, skipSec: 0.08, durSec: 1.05, fadeOutSec: 0.25, note: 'ch2 orbital shells build' });
place({ atSec: phraseTime('ch2', 'solid matter from collapsing', -0.05), file: 'glass-ting.flac', gainDb: -15.0, durSec: 1.0, fadeOutSec: 0.4, note: 'ch2 Pauli solid pressure' });

place({ atSec: phraseTime('ch2', 'Bosons follow the opposite rule', -0.06), file: 'whoosh-fast.flac', gainDb: -14.0, durSec: 0.4, note: 'ch2 boson rules' });
place({ atSec: phraseTime('ch2', 'pile-in VIP front row', -0.05), file: 'padlock-open.flac', gainDb: -13.0, note: 'ch2 VIP sanctuary open' });
place({ atSec: phraseTime('ch2', 'Unlimited bosons can pack', -0.05), file: 'wing-flutter.flac', gainDb: -13.5, skipSec: 0.14, durSec: 0.95, fadeOutSec: 0.35, note: 'ch2 16 bosons rush E0' });
place({ atSec: phraseTime('ch2', 'prefer joining an already occupied', -0.05), file: 'impact-deep.flac', gainDb: -10.5, durSec: 1.45, fadeOutSec: 0.55, note: 'ch2 Bose enhancement' });

place({ atSec: phraseTime('ch2', 'Hold on', -0.05), file: 'relay-click.flac', gainDb: -13.0, note: 'ch2 objection sting' });
place({ atSec: phraseTime('ch2', 'If electrons, protons, and neutrons are all fermions', -0.05), file: 'pop-soft.flac', gainDb: -12.5, note: 'ch2 fermion constituent recap' });
place({ atSec: phraseTime('ch2', 'how can a whole atom act like a boson', -0.05), file: 'glass-ting.flac', gainDb: -15.5, durSec: 0.9, fadeOutSec: 0.35, pan: 0.25, note: 'ch2 paradox arrow' });
place({ atSec: phraseTime('ch2', 'count the total fermions inside', -0.06), file: 'whoosh-fast.flac', gainDb: -14.0, durSec: 0.38, note: 'ch2 Rb-87 tally' });
place({ atSec: phraseTime('ch2', 'rubidium eighty-seven', -0.05), file: 'pop-soft.flac', gainDb: -12.5, note: 'ch2 Rb-87 card' });
place({ atSec: phraseTime('ch2', 'thirty-seven protons', -0.03), file: 'screen-tap.flac', gainDb: -13.0, note: 'ch2 Rb protons' });
place({ atSec: phraseTime('ch2', 'fifty neutrons', -0.03), file: 'screen-tap.flac', gainDb: -13.0, note: 'ch2 Rb neutrons' });
place({ atSec: phraseTime('ch2', 'thirty-seven electrons', -0.03), file: 'screen-tap.flac', gainDb: -13.0, note: 'ch2 Rb electrons' });
place({ atSec: phraseTime('ch2', 'one hundred twenty-four', -0.05), file: 'glass-ting.flac', gainDb: -14.5, durSec: 0.95, fadeOutSec: 0.35, note: 'ch2 124 even total' });
place({ atSec: phraseTime('ch2', 'whole integer', -0.05), file: 'pop-soft.flac', gainDb: -12.5, note: 'ch2 whole integer spin' });
place({ atSec: phraseTime('ch2', 'composite boson', -0.05), file: 'electric-zap.flac', gainDb: -15.0, durSec: 0.22, note: 'ch2 Rb boson halo' });
place({ atSec: phraseTime('ch2', 'Sodium twenty-three', -0.05), file: 'pop-soft.flac', gainDb: -12.0, pan: 0.2, note: 'ch2 Na-23 card' });
place({ atSec: phraseTime('ch2', 'eleven protons', -0.03), file: 'screen-tap.flac', gainDb: -13.0, note: 'ch2 Na protons' });
place({ atSec: phraseTime('ch2', 'twelve neutrons', -0.03), file: 'screen-tap.flac', gainDb: -13.0, note: 'ch2 Na neutrons' });
place({ atSec: phraseTime('ch2', 'eleven electrons', -0.03), file: 'screen-tap.flac', gainDb: -13.0, note: 'ch2 Na electrons' });
place({ atSec: phraseTime('ch2', 'thirty-four total', -0.05), file: 'glass-ting.flac', gainDb: -15.0, durSec: 0.9, fadeOutSec: 0.35, note: 'ch2 34 even total' });
place({ atSec: phraseTime('ch2', 'Odd-numbered fermion atoms', -0.06), file: 'whoosh-fast.flac', gainDb: -14.0, durSec: 0.38, pan: -0.25, note: 'ch2 odd card' });
place({ atSec: phraseTime('ch2', 'refuse to condense alone', 0.30), file: 'vault-clank.flac', gainDb: -14.5, durSec: 0.65, fadeOutSec: 0.25, pan: -0.25, note: 'ch2 odd rebound' });
place({ atSec: phraseTime('ch2', 'pair two fermions tightly', -0.05), file: 'pop-soft.flac', gainDb: -12.0, pan: 0.25, note: 'ch2 pair bond' });
place({ atSec: phraseTime('ch2', 'even duo can condense', 0.36), file: 'padlock-open.flac', gainDb: -12.5, pan: 0.25, note: 'ch2 duo pass gate' });

place({ atSec: phraseTime('ch2', 'Einstein doubted anyone', -0.18), file: 'whoosh-deep.flac', gainDb: -13.5, skipSec: 0.28, durSec: 1.25, fadeOutSec: 0.45, note: 'ch2 doubt barrier' });
place({ atSec: phraseTime('ch2', 'Reaching nanokelvins', -0.05), file: 'electric-zap.flac', gainDb: -15.0, durSec: 0.22, pan: 0.25, note: 'ch2 nanokelvin card' });
place({ atSec: phraseTime('ch2', 'sounds completely backwards', -0.05), file: 'impact-deep.flac', gainDb: -10.5, durSec: 1.5, fadeOutSec: 0.6, note: 'ch2 cliffhanger' });

// ---------------- Chapter 3 (Laser Cooling: How Light Becomes a Brake) ----------------
place({ atSec: chStart('ch3') + 0.14, file: 'pop-soft.flac', gainDb: -12.0, note: 'ch3 wait card' });
place({ atSec: phraseTime('ch3', 'blasting an atom with a laser', -0.05), file: 'electric-zap.flac', gainDb: -14.5, durSec: 0.22, pan: -0.25, note: 'ch3 laser blast beam' });
place({ atSec: phraseTime('ch3', 'Lasers cut steel', -0.10), file: 'blade-slice.flac', gainDb: -13.5, skipSec: 0.14, durSec: 0.55, fadeOutSec: 0.18, pan: -0.35, note: 'ch3 cut steel' });
place({ atSec: phraseTime('ch3', 'pop balloons', 0.22), file: 'pop-soft.flac', gainDb: -11.5, pan: 0.35, note: 'ch3 pop balloon' });
place({ atSec: phraseTime('ch3', 'Light carries energy', -0.05), file: 'electric-spark-crackle.flac', gainDb: -14.5, skipSec: 0.85, durSec: 0.55, fadeOutSec: 0.22, note: 'ch3 heat up badge' });
place({ atSec: phraseTime('ch3', 'remember two facts', -0.06), file: 'whoosh-fast.flac', gainDb: -14.5, durSec: 0.38, note: 'ch3 two facts transition' });
place({ atSec: phraseTime('ch3', 'Temperature is just atomic speed', -0.06), file: 'whoosh-fast.flac', gainDb: -14.0, durSec: 0.38, pan: -0.3, note: 'ch3 fact 1 speed' });
place({ atSec: phraseTime('ch3', 'tiny kicks of momentum', -0.04), file: 'tile-clicks.flac', gainDb: -13.0, durSec: 0.32, fadeOutSec: 0.1, pan: 0.3, note: 'ch3 fact 2 photon kick' });
place({ atSec: phraseTime('ch3', 'Shine regular lasers', -0.06), file: 'whoosh-fast.flac', gainDb: -14.0, durSec: 0.38, note: 'ch3 regular lasers enter' });
place({ atSec: phraseTime('ch3', 'jiggled hotter', -0.05), file: 'electric-spark-crackle.flac', gainDb: -14.5, skipSec: 0.85, durSec: 0.55, fadeOutSec: 0.22, note: 'ch3 thermal jitter' });

place({ atSec: phraseTime('ch3', 'nineteen seventy-five', -0.06), file: 'whoosh-fast.flac', gainDb: -14.0, durSec: 0.40, pan: -0.3, note: 'ch3 1975 proposal' });
place({ atSec: phraseTime('ch3', 'Theodor Haensch', -0.04), file: 'pop-soft.flac', gainDb: -12.0, pan: -0.3, note: 'ch3 Haensch Schawlow' });
place({ atSec: phraseTime('ch3', 'Steven Chu', -0.04), file: 'pop-soft.flac', gainDb: -12.0, pan: 0.3, note: 'ch3 Chu trio' });
place({ atSec: phraseTime('ch3', 'nineteen ninety-seven Nobel Prize', -0.05), file: 'glass-ting.flac', gainDb: -14.5, durSec: 1.15, fadeOutSec: 0.45, pan: 0.3, note: 'ch3 1997 Nobel badge' });
place({ atSec: phraseTime('ch3', 'Tune the lasers slightly below', -0.06), file: 'servo-arm.flac', gainDb: -15.5, skipSec: 0.10, durSec: 1.10, fadeOutSec: 0.25, note: 'ch3 tune below peak' });
place({ atSec: phraseTime('ch3', 'natural absorption frequency', -0.05), file: 'glass-ting.flac', gainDb: -15.5, durSec: 0.9, fadeOutSec: 0.35, note: 'ch3 resonance curve' });
place({ atSec: phraseTime('ch3', 'red-detuned light', -0.05), file: 'rubber-stamp.flac', gainDb: -13.5, note: 'ch3 red-detuned stamp' });
place({ atSec: phraseTime('ch3', 'When an atom stands still', -0.05), file: 'pop-soft.flac', gainDb: -12.0, note: 'ch3 stationary chamber' });
place({ atSec: phraseTime('ch3', 'pass right through it', -0.06), file: 'whoosh-fast.flac', gainDb: -14.5, durSec: 0.38, note: 'ch3 photons pass through' });

place({ atSec: phraseTime('ch3', 'fly toward a laser beam', -0.06), file: 'whoosh-fast.flac', gainDb: -14.0, durSec: 0.40, note: 'ch3 moving atom track' });
place({ atSec: phraseTime('ch3', 'running head-on into a hailstorm', -0.06), file: 'whoosh-deep.flac', gainDb: -13.5, skipSec: 0.28, durSec: 1.15, fadeOutSec: 0.45, note: 'ch3 hailstorm stage' });
place({ atSec: phraseTime('ch3', 'Standing still, hail barely', -0.04), file: 'pop-soft.flac', gainDb: -12.0, pan: -0.3, note: 'ch3 hail still card' });
place({ atSec: phraseTime('ch3', 'smacks your face faster', -0.04), file: 'tile-clicks.flac', gainDb: -12.5, durSec: 0.48, fadeOutSec: 0.16, pan: 0.3, note: 'ch3 hail head-on hits' });
place({ atSec: phraseTime('ch3', 'Doppler effect does the same', -0.06), file: 'whoosh-fast.flac', gainDb: -14.0, durSec: 0.40, note: 'ch3 Doppler hero stage' });
place({ atSec: phraseTime('ch3', 'squeeze higher in frequency', -0.05), file: 'glass-ting.flac', gainDb: -15.0, durSec: 1.0, fadeOutSec: 0.4, pan: 0.35, note: 'ch3 front beam blueshift' });
place({ atSec: phraseTime('ch3', 'absorbs a head-on photon', -0.04), file: 'pop-soft.flac', gainDb: -12.0, pan: -0.15, note: 'ch3 head-on braking kick' });
place({ atSec: phraseTime('ch3', 'beam behind it shifts', -0.04), file: 'relay-click.flac', gainDb: -14.0, pan: -0.35, note: 'ch3 rear beam ignored' });

place({ atSec: phraseTime('ch3', 'spit that photon right back out', -0.06), file: 'whoosh-fast.flac', gainDb: -14.0, durSec: 0.38, note: 'ch3 re-emission stage' });
place({ atSec: phraseTime('ch3', 'completely random direction', -0.05), file: 'wing-flutter.flac', gainDb: -13.5, skipSec: 0.14, durSec: 0.9, fadeOutSec: 0.35, pan: -0.25, note: 'ch3 random compass emit' });
place({ atSec: phraseTime('ch3', 'tens of thousands of times', -0.04), file: 'tile-clicks.flac', gainDb: -13.5, skipSec: 0.35, durSec: 0.65, fadeOutSec: 0.25, pan: -0.25, note: 'ch3 10k cycles badge' });
place({ atSec: phraseTime('ch3', 'average to zero', -0.05), file: 'pop-soft.flac', gainDb: -12.0, pan: 0.3, note: 'ch3 random sum 0' });
place({ atSec: phraseTime('ch3', 'head-on braking kicks add up', -0.05), file: 'impact-deep.flac', gainDb: -10.5, durSec: 1.45, fadeOutSec: 0.55, pan: 0.3, note: 'ch3 net braking add up' });

place({ atSec: phraseTime('ch3', 'Cross six beams', -0.18), file: 'whoosh-deep.flac', gainDb: -13.0, skipSec: 0.28, durSec: 1.25, fadeOutSec: 0.45, note: 'ch3 6-beam molasses enter' });
place({ atSec: phraseTime('ch3', 'optical molasses', -0.05), file: 'bubbles-burst.flac', gainDb: -16.0, durSec: 0.95, fadeOutSec: 0.38, pan: -0.2, note: 'ch3 molasses cloud' });
place({ atSec: phraseTime('ch3', 'gentle stroll', -0.05), file: 'pop-soft.flac', gainDb: -12.0, pan: 0.3, note: 'ch3 speed gauge stroll' });
place({ atSec: phraseTime('ch3', 'millionths of a degree', -0.05), file: 'glass-ting.flac', gainDb: -14.5, durSec: 1.15, fadeOutSec: 0.45, pan: 0.3, note: 'ch3 microkelvin drop' });
place({ atSec: phraseTime('ch3', 'take a second to hit the like button', -0.18), file: 'pop-soft.flac', gainDb: -11.5, pan: 0.45, note: 'ch3 LikePromptToast enter' });
place({ atSec: phraseTime('ch3', 'take a second to hit the like button', 0.62), file: 'screen-tap.flac', gainDb: -11.5, pan: 0.45, note: 'ch3 LikePromptToast click' });
place({ atSec: phraseTime('ch3', 'random photon recoils set a hard floor', -0.05), file: 'padlock-close.flac', gainDb: -12.5, note: 'ch3 photon recoil floor' });
place({ atSec: phraseTime('ch3', 'thousand times colder', -0.05), file: 'pop-soft.flac', gainDb: -12.0, pan: 0.3, note: 'ch3 lasers off card' });
place({ atSec: phraseTime('ch3', 'turn the lasers off', -0.04), file: 'relay-click.flac', gainDb: -12.5, pan: 0.3, note: 'ch3 lasers switch off' });
place({ atSec: phraseTime('ch3', 'turn the lasers off', 0.08), file: 'impact-deep.flac', gainDb: -10.5, durSec: 1.55, fadeOutSec: 0.65, note: 'ch3 nK plunge cliffhanger' });

// ---------------- Chapter 4 (Blowing on Hot Soup: The 1995 Breakthrough) ----------------
place({ atSec: chStart('ch4') + 0.14, file: 'pop-soft.flac', gainDb: -12.0, note: 'ch4 opening bridge card' });
place({ atSec: phraseTime('ch4', 'turned off the lasers', -0.16), file: 'relay-click.flac', gainDb: -13.0, pan: -0.25, note: 'ch4 lasers off toggle' });
place({ atSec: phraseTime('ch4', 'dinner-table trick', -0.17), file: 'pop-soft.flac', gainDb: -12.0, pan: 0.25, note: 'ch4 dinner trick card' });
place({ atSec: phraseTime('ch4', 'steaming bowl of hot soup', -0.18), file: 'whoosh-fast.flac', gainDb: -14.0, durSec: 0.40, note: 'ch4 hot soup stage' });
place({ atSec: phraseTime('ch4', 'blow across the top', -0.18), file: 'whoosh-deep.flac', gainDb: -14.5, skipSec: 0.28, durSec: 1.10, fadeOutSec: 0.45, note: 'ch4 soup breeze' });
place({ atSec: phraseTime('ch4', 'fastest, hottest molecules', -0.17), file: 'bubbles-burst.flac', gainDb: -16.5, durSec: 0.90, fadeOutSec: 0.35, note: 'ch4 steam escape' });
place({ atSec: phraseTime('ch4', 'Blow them away', -0.18), file: 'whoosh-fast.flac', gainDb: -14.0, durSec: 0.42, pan: 0.25, note: 'ch4 blow steam away' });
place({ atSec: phraseTime('ch4', 'slower survivors collide', -0.16), file: 'tile-clicks.flac', gainDb: -13.5, skipSec: 0.38, durSec: 0.45, fadeOutSec: 0.16, pan: -0.20, note: 'ch4 survivor collisions' });
place({ atSec: phraseTime('ch4', 'lower average temperature', -0.17), file: 'glass-ting.flac', gainDb: -15.0, durSec: 1.00, fadeOutSec: 0.40, pan: 0.30, note: 'ch4 lower avg temp' });
place({ atSec: phraseTime('ch4', 'evaporative cooling', -0.17), file: 'rubber-stamp.flac', gainDb: -13.5, note: 'ch4 evap cooling stamp' });

place({ atSec: phraseTime('ch4', 'Wait:', -0.16), file: 'relay-click.flac', gainDb: -13.0, note: 'ch4 wait container' });
place({ atSec: phraseTime('ch4', 'millionths of a degree', -0.16), file: 'pop-soft.flac', gainDb: -12.5, note: 'ch4 microkelvin cup card' });
place({ atSec: phraseTime('ch4', 'Any solid glass wall', -0.18), file: 'whoosh-fast.flac', gainDb: -14.0, durSec: 0.38, note: 'ch4 glass wall stage' });
place({ atSec: phraseTime('ch4', 'boil the cloud on contact', -0.17), file: 'electric-spark-crackle.flac', gainDb: -14.5, skipSec: 0.65, durSec: 0.65, fadeOutSec: 0.28, note: 'ch4 wall contact boil' });
place({ atSec: phraseTime('ch4', 'suspend the cloud in vacuum', -0.18), file: 'whoosh-deep.flac', gainDb: -13.5, skipSec: 0.28, durSec: 1.20, fadeOutSec: 0.45, note: 'ch4 vacuum suspend stage' });
place({ atSec: phraseTime('ch4', 'invisible magnetic bowl', -0.17), file: 'glass-ting.flac', gainDb: -15.0, durSec: 1.05, fadeOutSec: 0.42, note: 'ch4 magnetic bowl curve' });
place({ atSec: phraseTime('ch4', 'Atomic magnets naturally settle', -0.17), file: 'pop-soft.flac', gainDb: -12.0, note: 'ch4 dipole settle' });
place({ atSec: phraseTime('ch4', 'without ever touching a wall', -0.16), file: 'padlock-open.flac', gainDb: -13.0, note: 'ch4 zero wall touch' });

place({ atSec: phraseTime('ch4', 'tuned radio waves gently lower', -0.18), file: 'servo-arm.flac', gainDb: -15.5, skipSec: 0.10, durSec: 0.90, fadeOutSec: 0.30, pan: 0.25, note: 'ch4 RF rim lower' });
place({ atSec: phraseTime('ch4', 'tuned radio waves gently lower', 0.03), file: 'radio-static.flac', gainDb: -24.5, durSec: 1.60, fadeInSec: 0.20, fadeOutSec: 0.55, pan: 0.35, note: 'ch4 RF wave tone' });
place({ atSec: phraseTime('ch4', 'flip the magnetic poles', -0.16), file: 'electric-zap.flac', gainDb: -15.0, durSec: 0.22, note: 'ch4 pole flip sting' });
place({ atSec: phraseTime('ch4', 'spill cleanly out of the trap', -0.17), file: 'whoosh-fast.flac', gainDb: -14.5, durSec: 0.42, pan: 0.30, note: 'ch4 hot spill out' });
place({ atSec: phraseTime('ch4', 'sacrifice over ninety-nine percent', -0.18), file: 'whoosh-fast.flac', gainDb: -14.0, durSec: 0.40, pan: 0.25, note: 'ch4 sacrifice card' });
place({ atSec: phraseTime('ch4', 'survivors share their dwindling energy', -0.16), file: 'tile-clicks.flac', gainDb: -14.0, skipSec: 0.38, durSec: 0.42, fadeOutSec: 0.16, pan: -0.25, note: 'ch4 survivors share' });
place({ atSec: phraseTime('ch4', 'tens of nanokelvins', -0.17), file: 'impact-deep.flac', gainDb: -10.5, durSec: 1.55, fadeOutSec: 0.65, note: 'ch4 tens of nK drop' });
place({ atSec: phraseTime('ch4', 'tens of nanokelvins', -0.16), file: 'glass-ting.flac', gainDb: -14.5, durSec: 1.15, fadeOutSec: 0.45, note: 'ch4 tens of nK ring' });

place({ atSec: phraseTime('ch4', 'June fifth, nineteen ninety-five', -0.18), file: 'whoosh-deep.flac', gainDb: -13.5, skipSec: 0.28, durSec: 1.15, fadeOutSec: 0.45, note: 'ch4 June 5 1995 JILA' });
place({ atSec: phraseTime('ch4', 'Eric Cornell and Carl Wieman', -0.16), file: 'pop-soft.flac', gainDb: -12.0, note: 'ch4 Cornell Wieman' });
place({ atSec: phraseTime('ch4', 'rubidium eighty-seven', -0.16), file: 'pop-soft.flac', gainDb: -12.5, note: 'ch4 Rb-87 species card' });
place({ atSec: phraseTime('ch4', 'below one hundred seventy nanokelvins', -0.16), file: 'screen-tap.flac', gainDb: -12.5, note: 'ch4 170 nK stat' });
place({ atSec: phraseTime('ch4', 'roughly two thousand atoms', -0.16), file: 'pop-soft.flac', gainDb: -12.0, note: 'ch4 2000 atoms' });
place({ atSec: phraseTime('ch4', 'first gaseous Bose-Einstein condensate', -0.17), file: 'glass-ting.flac', gainDb: -14.5, durSec: 1.15, fadeOutSec: 0.45, note: 'ch4 first BEC' });
place({ atSec: phraseTime('ch4', 'Four months later at MIT', -0.18), file: 'whoosh-fast.flac', gainDb: -14.0, durSec: 0.40, pan: 0.30, note: 'ch4 MIT card glide' });
place({ atSec: phraseTime('ch4', 'Wolfgang Ketterle', -0.16), file: 'pop-soft.flac', gainDb: -12.5, pan: 0.30, note: 'ch4 Ketterle name card' });
place({ atSec: phraseTime('ch4', 'half a million sodium twenty-three', -0.17), file: 'bubbles-burst.flac', gainDb: -16.0, durSec: 0.90, fadeOutSec: 0.35, pan: 0.30, note: 'ch4 500k Na atoms' });
place({ atSec: phraseTime('ch4', 'two thousand one Nobel Prize', -0.17), file: 'impact-deep.flac', gainDb: -11.0, durSec: 1.45, fadeOutSec: 0.55, note: 'ch4 2001 Nobel sub' });
place({ atSec: phraseTime('ch4', 'two thousand one Nobel Prize', -0.16), file: 'glass-ting.flac', gainDb: -14.5, durSec: 1.25, fadeOutSec: 0.50, note: 'ch4 2001 Nobel chime' });

place({ atSec: phraseTime('ch4', 'To prove it', -0.18), file: 'whoosh-fast.flac', gainDb: -14.0, durSec: 0.38, note: 'ch4 proof stage' });
place({ atSec: phraseTime('ch4', 'switched the magnetic bowl off', -0.16), file: 'relay-click.flac', gainDb: -12.5, pan: -0.25, note: 'ch4 bowl switched off' });
place({ atSec: phraseTime('ch4', 'let the cloud fall and expand', -0.17), file: 'whoosh-deep.flac', gainDb: -14.5, skipSec: 0.28, durSec: 1.05, fadeOutSec: 0.40, note: 'ch4 fall expand' });
place({ atSec: phraseTime('ch4', 'snapped a shadow photo', -0.16), file: 'dslr-shutter.flac', gainDb: -12.5, pan: 0.25, note: 'ch4 shadow camera' });
place({ atSec: phraseTime('ch4', 'Just above the threshold', -0.18), file: 'whoosh-fast.flac', gainDb: -14.0, durSec: 0.40, note: 'ch4 thermal hill plot' });
place({ atSec: phraseTime('ch4', 'wide, blurry hill of random speeds', -0.17), file: 'pop-soft.flac', gainDb: -12.0, note: 'ch4 blurry hill label' });
place({ atSec: phraseTime('ch4', 'Drop a hair colder', -0.17), file: 'servo-arm.flac', gainDb: -16.0, skipSec: 0.10, durSec: 0.65, fadeOutSec: 0.25, note: 'ch4 drop colder' });
place({ atSec: phraseTime('ch4', 'razor-sharp spike shot straight up', -0.17), file: 'impact-deep.flac', gainDb: -9.5, durSec: 1.85, fadeOutSec: 0.75, note: 'ch4 spike shoot up sub' });
place({ atSec: phraseTime('ch4', 'razor-sharp spike shot straight up', -0.16), file: 'glass-ting.flac', gainDb: -14.0, durSec: 1.45, fadeOutSec: 0.60, note: 'ch4 spike chime' });
place({ atSec: phraseTime('ch4', 'virtually the same near-zero speed', -0.16), file: 'pop-soft.flac', gainDb: -12.0, note: 'ch4 near-zero box' });
place({ atSec: phraseTime('ch4', "Seventy years after Einstein's math", -0.17), file: 'clock-tick.flac', gainDb: -16.5, durSec: 1.45, fadeOutSec: 0.20, note: 'ch4 70 years bar' });
place({ atSec: phraseTime('ch4', 'fifth state of matter stood before a camera', -0.16), file: 'dslr-shutter.flac', gainDb: -13.5, note: 'ch4 closing camera click' });

// ---------------- Chapter 5 (When Millions of Atoms Act as One Giant Wave) ----------------
place({ atSec: chStart('ch5') + 0.14, file: 'pop-soft.flac', gainDb: -12.0, note: 'ch5 ripples bridge enter' });
place({ atSec: phraseTime('ch5', 'pond ripples lock in step', -0.05), file: 'bubbles-burst.flac', gainDb: -16.5, durSec: 0.90, fadeOutSec: 0.35, note: 'ch5 ripples phase lock' });
place({ atSec: phraseTime('ch5', 'steps off the chalkboard', -0.06), file: 'whoosh-fast.flac', gainDb: -14.0, durSec: 0.38, pan: -0.25, note: 'ch5 chalkboard enter' });
place({ atSec: phraseTime('ch5', 'onto a camera sensor', -0.04), file: 'dslr-shutter.flac', gainDb: -12.5, pan: 0.30, note: 'ch5 camera sensor shutter' });
place({ atSec: phraseTime('ch5', 'confirmed lab experiment', -0.05), file: 'glass-ting.flac', gainDb: -14.5, durSec: 1.05, fadeOutSec: 0.42, note: 'ch5 four experiments lock' });

place({ atSec: phraseTime('ch5', 'First:', -0.05), file: 'whoosh-fast.flac', gainDb: -14.0, durSec: 0.38, note: 'ch5 exp1 intro' });
place({ atSec: phraseTime('ch5', 'nineteen ninety-seven', -0.06), file: 'screen-tap.flac', gainDb: -12.5, note: 'ch5 MIT 1997 card' });
place({ atSec: phraseTime('ch5', 'sliced one sodium condensate', -0.06), file: 'blade-slice.flac', gainDb: -13.5, skipSec: 0.14, durSec: 0.55, fadeOutSec: 0.18, note: 'ch5 laser light slice' });
place({ atSec: phraseTime('ch5', 'dropped both clouds', -0.06), file: 'whoosh-deep.flac', gainDb: -13.5, skipSec: 0.28, durSec: 1.15, fadeOutSec: 0.45, note: 'ch5 clouds drop' });
place({ atSec: phraseTime('ch5', 'they overlapped', -0.05), file: 'bubbles-burst.flac', gainDb: -16.0, durSec: 0.95, fadeOutSec: 0.38, note: 'ch5 wave overlap' });
place({ atSec: phraseTime('ch5', 'Hard billiard balls', -0.04), file: 'tile-clicks.flac', gainDb: -13.0, skipSec: 0.38, durSec: 0.45, fadeOutSec: 0.15, pan: -0.25, note: 'ch5 billiard balls mix' });
place({ atSec: phraseTime('ch5', 'Instead, the camera', -0.04), file: 'dslr-shutter.flac', gainDb: -12.5, pan: 0.25, note: 'ch5 MIT camera capture' });
place({ atSec: phraseTime('ch5', 'dark and bright stripes', -0.05), file: 'glass-ting.flac', gainDb: -15.0, durSec: 1.00, fadeOutSec: 0.40, pan: 0.25, note: 'ch5 bright dark stripes' });
place({ atSec: phraseTime('ch5', 'wave crests doubled up', -0.04), file: 'pop-soft.flac', gainDb: -12.0, pan: 0.25, note: 'ch5 crests doubled' });
place({ atSec: phraseTime('ch5', 'canceled out', -0.04), file: 'relay-click.flac', gainDb: -13.0, pan: 0.25, note: 'ch5 crests cancel' });
place({ atSec: phraseTime('ch5', 'atoms plus atoms literally', -0.05), file: 'rubber-stamp.flac', gainDb: -13.5, note: 'ch5 matter cancel stamp' });
place({ atSec: phraseTime('ch5', 'zero atoms', -0.05), file: 'impact-deep.flac', gainDb: -10.5, durSec: 1.50, fadeOutSec: 0.60, note: 'ch5 zero atoms badge sub' });
place({ atSec: phraseTime('ch5', 'zero atoms', -0.04), file: 'glass-ting.flac', gainDb: -14.5, durSec: 1.15, fadeOutSec: 0.45, note: 'ch5 zero atoms badge chime' });

place({ atSec: phraseTime('ch5', 'Second: frictionless', -0.06), file: 'whoosh-fast.flac', gainDb: -14.0, durSec: 0.38, note: 'ch5 exp2 enter' });
place({ atSec: phraseTime('ch5', 'Stir hot coffee', -0.05), file: 'whoosh-fast.flac', gainDb: -15.0, durSec: 0.40, note: 'ch5 stir hot coffee' });
place({ atSec: phraseTime('ch5', 'drag stops it', -0.04), file: 'padlock-close.flac', gainDb: -13.0, pan: -0.25, note: 'ch5 coffee drag lock' });
place({ atSec: phraseTime('ch5', 'Stir a Bose-Einstein', -0.18), file: 'whoosh-deep.flac', gainDb: -13.5, skipSec: 0.28, durSec: 1.15, fadeOutSec: 0.45, pan: 0.25, note: 'ch5 BEC stir glide' });
place({ atSec: phraseTime('ch5', 'smooth swirling becomes impossible', -0.04), file: 'relay-click.flac', gainDb: -13.0, pan: 0.25, note: 'ch5 smooth swirl forbidden' });
place({ atSec: phraseTime('ch5', 'one unbroken quantum wave', -0.05), file: 'pop-soft.flac', gainDb: -12.5, pan: 0.25, note: 'ch5 unbroken quantum wave' });
place({ atSec: phraseTime('ch5', 'punches tiny, identical whirlpools', -0.05), file: 'pop-soft.flac', gainDb: -12.0, pan: 0.25, note: 'ch5 punch vortices' });
place({ atSec: phraseTime('ch5', 'punches tiny, identical whirlpools', 0.08), file: 'bubbles-burst.flac', gainDb: -16.0, durSec: 0.90, fadeOutSec: 0.35, pan: 0.25, note: 'ch5 vortex swirl' });
place({ atSec: phraseTime('ch5', 'quantized vortices', -0.05), file: 'screen-tap.flac', gainDb: -13.0, pan: 0.25, note: 'ch5 quantized vortices badge' });
place({ atSec: phraseTime('ch5', 'neat triangular grids', -0.05), file: 'glass-ting.flac', gainDb: -14.5, durSec: 1.10, fadeOutSec: 0.42, pan: 0.25, note: 'ch5 triangular grid lock' });
place({ atSec: phraseTime('ch5', 'spin without ordinary friction', -0.05), file: 'impact-deep.flac', gainDb: -11.0, durSec: 1.40, fadeOutSec: 0.55, note: 'ch5 frictionless badge' });

place({ atSec: phraseTime('ch5', 'Third:', -0.06), file: 'whoosh-fast.flac', gainDb: -14.0, durSec: 0.38, note: 'ch5 exp3 atom laser' });
place({ atSec: phraseTime('ch5', 'Tap a small leak', -0.05), file: 'pop-soft.flac', gainDb: -12.5, note: 'ch5 tap small leak' });
place({ atSec: phraseTime('ch5', 'radio waves', -0.06), file: 'servo-arm.flac', gainDb: -15.5, skipSec: 0.10, durSec: 0.75, fadeOutSec: 0.25, pan: 0.20, note: 'ch5 RF tap valve' });
place({ atSec: phraseTime('ch5', 'radio waves', 0.12), file: 'radio-static.flac', gainDb: -24.5, durSec: 1.20, fadeInSec: 0.15, fadeOutSec: 0.45, pan: 0.25, note: 'ch5 RF tap carrier' });
place({ atSec: phraseTime('ch5', 'random droplets from a showerhead', -0.04), file: 'tile-clicks.flac', gainDb: -13.5, skipSec: 0.38, durSec: 0.50, fadeOutSec: 0.18, pan: -0.30, note: 'ch5 showerhead drops' });
place({ atSec: phraseTime('ch5', 'synchronized beam of matter waves', -0.05), file: 'glass-ting.flac', gainDb: -14.5, durSec: 1.15, fadeOutSec: 0.45, pan: 0.30, note: 'ch5 synchronized beam' });
place({ atSec: phraseTime('ch5', 'optical laser aligns light', -0.04), file: 'screen-tap.flac', gainDb: -12.5, pan: -0.28, note: 'ch5 optical laser pill' });
place({ atSec: phraseTime('ch5', 'atom laser aligns whole atoms', -0.05), file: 'pop-soft.flac', gainDb: -12.0, pan: 0.28, note: 'ch5 atom laser pill' });
place({ atSec: phraseTime('ch5', 'atom laser aligns whole atoms', 0.04), file: 'glass-ting.flac', gainDb: -15.0, durSec: 1.00, fadeOutSec: 0.40, pan: 0.28, note: 'ch5 atom laser chime' });

place({ atSec: phraseTime('ch5', 'Fourth:', -0.06), file: 'whoosh-fast.flac', gainDb: -14.0, durSec: 0.38, note: 'ch5 exp4 slow light' });
place({ atSec: phraseTime('ch5', 'Light normally races', -0.06), file: 'whoosh-fast.flac', gainDb: -14.5, durSec: 0.36, note: 'ch5 light races intro' });
place({ atSec: phraseTime('ch5', 'three hundred thousand kilometers', -0.04), file: 'electric-zap.flac', gainDb: -15.0, durSec: 0.22, note: 'ch5 vacuum light streak' });
place({ atSec: phraseTime('ch5', 'nineteen ninety-nine', -0.04), file: 'pop-soft.flac', gainDb: -12.5, note: 'ch5 1999 Hau milestone' });
place({ atSec: phraseTime('ch5', 'coupling laser', -0.05), file: 'servo-arm.flac', gainDb: -15.5, skipSec: 0.10, durSec: 0.70, fadeOutSec: 0.24, note: 'ch5 coupling laser arm' });
place({ atSec: phraseTime('ch5', 'steer a light pulse', -0.05), file: 'whoosh-deep.flac', gainDb: -14.0, skipSec: 0.28, durSec: 1.10, fadeOutSec: 0.42, note: 'ch5 probe pulse enter' });
place({ atSec: phraseTime('ch5', 'slowed nearly eighteen million times', -0.05), file: 'impact-deep.flac', gainDb: -10.5, durSec: 1.50, fadeOutSec: 0.60, note: 'ch5 18m slower sub' });
place({ atSec: phraseTime('ch5', 'seventeen meters per second', -0.04), file: 'pop-soft.flac', gainDb: -12.0, pan: 0.28, note: 'ch5 17ms bicycle speed' });
place({ atSec: phraseTime('ch5', 'Two years later', -0.06), file: 'whoosh-fast.flac', gainDb: -14.0, durSec: 0.40, note: 'ch5 2001 stopped light stage' });
place({ atSec: phraseTime('ch5', 'paused a light pulse completely', -0.04), file: 'padlock-close.flac', gainDb: -12.5, note: 'ch5 light paused lock' });
place({ atSec: phraseTime('ch5', 'stored it in atomic spins', -0.05), file: 'sonar-ping.flac', gainDb: -15.5, durSec: 1.05, fadeOutSec: 0.40, note: 'ch5 spin wave imprint' });
place({ atSec: phraseTime('ch5', 'released it intact', -0.04), file: 'padlock-open.flac', gainDb: -12.5, note: 'ch5 pulse released' });
place({ atSec: phraseTime('ch5', 'released it intact', 0.06), file: 'glass-ting.flac', gainDb: -14.0, durSec: 1.35, fadeOutSec: 0.55, note: 'ch5 release chime' });

// ---------------- Chapter 6 (Escaping Gravity: Space Labs and the Quantum Frontier) ----------------
place({ atSec: chStart('ch6') + 0.14, file: 'pop-soft.flac', gainDb: -12.0, note: 'ch6 opening trap' });
place({ atSec: phraseTime('ch6', 'gravity. Switch', -0.05), file: 'impact-deep.flac', gainDb: -10.5, durSec: 1.45, fadeOutSec: 0.55, note: 'ch6 gravity obstacle' });
place({ atSec: phraseTime('ch6', 'Switch off the magnetic bowl', -0.04), file: 'relay-click.flac', gainDb: -12.5, note: 'ch6 bowl switched off' });
place({ atSec: phraseTime('ch6', 'yanks the cloud', -0.05), file: 'whoosh-deep.flac', gainDb: -13.5, skipSec: 0.28, durSec: 1.05, fadeOutSec: 0.40, note: 'ch6 gravity yank' });
place({ atSec: phraseTime('ch6', 'tens of milliseconds', -0.04), file: 'padlock-close.flac', gainDb: -12.5, pan: -0.25, note: 'ch6 ms floor hit' });
place({ atSec: phraseTime('ch6', 'Holding it up', -0.06), file: 'whoosh-fast.flac', gainDb: -14.5, durSec: 0.38, note: 'ch6 hold against gravity' });
place({ atSec: phraseTime('ch6', 'tight magnetic fields', -0.05), file: 'servo-arm.flac', gainDb: -15.5, skipSec: 0.10, durSec: 0.80, fadeOutSec: 0.28, pan: 0.25, note: 'ch6 squeeze coils' });
place({ atSec: phraseTime('ch6', 'squeeze and disturb', -0.05), file: 'electric-zap.flac', gainDb: -16.0, durSec: 0.22, note: 'ch6 squeeze disturb zap' });
place({ atSec: phraseTime('ch6', 'sent the lab to space', -0.06), file: 'whoosh-fast.flac', gainDb: -13.5, durSec: 0.42, note: 'ch6 lab to orbit' });
place({ atSec: phraseTime('ch6', 'sent the lab to space', 0.08), file: 'glass-ting.flac', gainDb: -14.5, durSec: 1.15, fadeOutSec: 0.45, note: 'ch6 orbit shimmer' });

place({ atSec: phraseTime('ch6', 'two thousand eighteen', -0.04), file: 'pop-soft.flac', gainDb: -12.0, note: 'ch6 2018 ISS enter' });
place({ atSec: phraseTime('ch6', 'Cold Atom Lab', -0.05), file: 'glass-ting.flac', gainDb: -15.0, durSec: 1.00, fadeOutSec: 0.40, note: 'ch6 Cold Atom Lab' });
place({ atSec: phraseTime('ch6', 'entire optical table', -0.05), file: 'pop-soft.flac', gainDb: -12.5, note: 'ch6 entire optical table' });
place({ atSec: phraseTime('ch6', 'mini-fridge-sized box', -0.04), file: 'screen-tap.flac', gainDb: -12.5, note: 'ch6 mini-fridge shrink' });
place({ atSec: phraseTime('ch6', 'orbital free fall', -0.18), file: 'whoosh-deep.flac', gainDb: -13.5, skipSec: 0.28, durSec: 1.15, fadeOutSec: 0.45, pan: 0.25, note: 'ch6 0g free fall' });
place({ atSec: phraseTime('ch6', 'over a full second', -0.05), file: 'sonar-ping.flac', gainDb: -15.5, durSec: 1.00, fadeOutSec: 0.38, pan: 0.25, note: 'ch6 over 1s float' });
place({ atSec: phraseTime('ch6', 'dual-species rubidium and potassium', -0.05), file: 'bubbles-burst.flac', gainDb: -16.0, durSec: 0.90, fadeOutSec: 0.35, pan: 0.25, note: 'ch6 dual species Rb+K' });
place({ atSec: phraseTime('ch6', 'matter-wave interferometry in orbit', -0.05), file: 'glass-ting.flac', gainDb: -14.5, durSec: 1.15, fadeOutSec: 0.45, pan: 0.25, note: 'ch6 orbit interferometry' });

place({ atSec: phraseTime('ch6', 'Meanwhile, researchers', -0.06), file: 'whoosh-fast.flac', gainDb: -14.0, durSec: 0.38, note: 'ch6 Bremen tower stage' });
place({ atSec: phraseTime('ch6', 'one-hundred-twenty-meter drop tower', -0.06), file: 'pop-soft.flac', gainDb: -12.0, pan: -0.25, note: 'ch6 120m drop tower' });
place({ atSec: phraseTime('ch6', 'lensed a falling rubidium wave', -0.15), file: 'whoosh-deep.flac', gainDb: -13.5, skipSec: 0.28, durSec: 1.25, fadeOutSec: 0.48, note: 'ch6 lensed rubidium wave' });
place({ atSec: phraseTime('ch6', 'thirty-eight picokelvins', -0.05), file: 'impact-deep.flac', gainDb: -10.5, durSec: 1.55, fadeOutSec: 0.62, pan: 0.25, note: 'ch6 38 pK sub' });
place({ atSec: phraseTime('ch6', 'thirty-eight picokelvins', -0.04), file: 'glass-ting.flac', gainDb: -14.0, durSec: 1.25, fadeOutSec: 0.50, pan: 0.25, note: 'ch6 38 pK chime' });
place({ atSec: phraseTime('ch6', 'thirty-eight trillionths', -0.04), file: 'tile-clicks.flac', gainDb: -13.5, skipSec: 0.38, durSec: 0.45, note: 'ch6 38 trillionths tick' });

place({ atSec: phraseTime('ch6', 'separate confirmed milestones', -0.06), file: 'whoosh-fast.flac', gainDb: -14.0, durSec: 0.40, note: 'ch6 confirmed vs frontier' });
place({ atSec: phraseTime('ch6', 'Confirmed today:', -0.05), file: 'rubber-stamp.flac', gainDb: -13.5, note: 'ch6 confirmed stamp' });
place({ atSec: phraseTime('ch6', 'cold-atom sensors', -0.04), file: 'pop-soft.flac', gainDb: -12.0, pan: -0.25, note: 'ch6 gravity sensor pillar' });
place({ atSec: phraseTime('ch6', 'interferometry works in space', -0.05), file: 'glass-ting.flac', gainDb: -15.0, durSec: 1.00, fadeOutSec: 0.40, pan: -0.25, note: 'ch6 space proved check' });
place({ atSec: phraseTime('ch6', 'load condensates into grids', -0.04), file: 'tile-clicks.flac', gainDb: -13.5, skipSec: 0.38, durSec: 0.45, fadeOutSec: 0.16, pan: 0.25, note: 'ch6 optical lattice grid' });
place({ atSec: phraseTime('ch6', 'quantum simulators', -0.04), file: 'electric-zap.flac', gainDb: -15.0, durSec: 0.22, pan: 0.25, note: 'ch6 quantum simulator' });
place({ atSec: phraseTime('ch6', 'complex materials', -0.04), file: 'pop-soft.flac', gainDb: -12.5, pan: 0.25, note: 'ch6 complex materials card' });

place({ atSec: phraseTime('ch6', 'On the live frontier', -0.18), file: 'whoosh-deep.flac', gainDb: -13.5, skipSec: 0.28, durSec: 1.15, fadeOutSec: 0.45, note: 'ch6 live frontier nav' });
place({ atSec: phraseTime('ch6', 'GPS-free quantum navigation', -0.05), file: 'sonar-ping.flac', gainDb: -15.5, durSec: 0.95, fadeOutSec: 0.35, pan: 0.25, note: 'ch6 GPS-free sensing' });
place({ atSec: phraseTime('ch6', 'shift phase whenever', -0.05), file: 'glass-ting.flac', gainDb: -15.0, durSec: 1.00, fadeOutSec: 0.40, pan: -0.25, note: 'ch6 Sagnac phase shift' });
place({ atSec: phraseTime('ch6', 'submarines, ships, and spacecraft', -0.04), file: 'pop-soft.flac', gainDb: -12.0, pan: 0.25, note: 'ch6 craft icons' });
place({ atSec: phraseTime('ch6', 'without satellite signals', -0.04), file: 'relay-click.flac', gainDb: -13.0, pan: 0.25, note: 'ch6 zero satellite lock' });

place({ atSec: phraseTime('ch6', 'Future orbital interferometers', -0.06), file: 'whoosh-fast.flac', gainDb: -14.0, durSec: 0.38, note: 'ch6 orbital interferometers' });
place({ atSec: phraseTime('ch6', 'hidden groundwater', -0.05), file: 'sonar-ping.flac', gainDb: -15.5, durSec: 0.90, fadeOutSec: 0.35, pan: -0.35, note: 'ch6 groundwater scan' });
place({ atSec: phraseTime('ch6', "Einstein's equivalence principle", -0.05), file: 'glass-ting.flac', gainDb: -15.0, durSec: 1.05, fadeOutSec: 0.42, pan: 0, note: 'ch6 equivalence card' });
place({ atSec: phraseTime('ch6', 'faint dark-matter or gravitational waves', -0.05), file: 'impact-deep.flac', gainDb: -11.0, durSec: 1.35, fadeOutSec: 0.55, pan: 0.35, note: 'ch6 dark matter GW' });

place({ atSec: phraseTime('ch6', 'Be honest about the hurdle', -0.05), file: 'relay-click.flac', gainDb: -13.0, note: 'ch6 hurdle stage' });
place({ atSec: phraseTime('ch6', 'vacuum chambers', -0.03), file: 'screen-tap.flac', gainDb: -13.0, pan: -0.25, note: 'ch6 row1 vacuum' });
place({ atSec: phraseTime('ch6', 'stabilized lasers', -0.03), file: 'screen-tap.flac', gainDb: -13.0, pan: -0.25, note: 'ch6 row2 lasers' });
place({ atSec: phraseTime('ch6', 'magnetic shields', -0.03), file: 'screen-tap.flac', gainDb: -13.0, pan: -0.25, note: 'ch6 row3 shields' });
place({ atSec: phraseTime('ch6', 'rugged field gear', -0.04), file: 'vault-clank.flac', gainDb: -14.0, durSec: 0.65, fadeOutSec: 0.25, pan: 0.25, note: 'ch6 field chassis' });
place({ atSec: phraseTime('ch6', 'steep engineering climb', -0.04), file: 'padlock-close.flac', gainDb: -12.5, note: 'ch6 miniaturization lock' });

place({ atSec: phraseTime('ch6', 'Bring all four pictures home', -0.06), file: 'whoosh-fast.flac', gainDb: -13.5, durSec: 0.42, note: 'ch6 recap stage' });
place({ atSec: phraseTime('ch6', 'Cool billiard-ball atoms', -0.05), file: 'pop-soft.flac', gainDb: -12.5, pan: -0.30, note: 'ch6 recap atoms cool' });
place({ atSec: phraseTime('ch6', 'pond ripples overlap', -0.05), file: 'bubbles-burst.flac', gainDb: -16.0, durSec: 0.85, fadeOutSec: 0.32, pan: -0.30, note: 'ch6 pic1 ripples' });
place({ atSec: phraseTime('ch6', 'VIP front row', -0.04), file: 'padlock-open.flac', gainDb: -13.0, pan: 0.30, note: 'ch6 pic2 VIP seats' });
place({ atSec: phraseTime('ch6', 'laser hailstorm', -0.04), file: 'tile-clicks.flac', gainDb: -13.0, skipSec: 0.38, durSec: 0.40, fadeOutSec: 0.14, pan: -0.30, note: 'ch6 pic3 hailstorm' });
place({ atSec: phraseTime('ch6', 'hot soup', -0.05), file: 'whoosh-deep.flac', gainDb: -14.5, skipSec: 0.28, durSec: 0.90, fadeOutSec: 0.35, pan: 0.30, note: 'ch6 pic4 hot soup' });
place({ atSec: phraseTime('ch6', 'matter was waves all along', -0.05), file: 'impact-deep.flac', gainDb: -10.0, durSec: 1.65, fadeOutSec: 0.68, note: 'ch6 standing wave sub' });
place({ atSec: phraseTime('ch6', 'matter was waves all along', -0.04), file: 'glass-ting.flac', gainDb: -14.0, durSec: 1.35, fadeOutSec: 0.55, note: 'ch6 standing wave chime' });

place({ atSec: phraseTime('ch6', 'Pick A or B in the comments', -0.06), file: 'whoosh-fast.flac', gainDb: -14.0, durSec: 0.38, note: 'ch6 AB fork enter' });
place({ atSec: phraseTime('ch6', 'A: Freezing', -0.04), file: 'pop-soft.flac', gainDb: -12.0, pan: -0.30, note: 'ch6 option A card' });
place({ atSec: phraseTime('ch6', 'Or B: Watching', -0.04), file: 'pop-soft.flac', gainDb: -12.0, pan: 0.30, note: 'ch6 option B card' });
place({ atSec: phraseTime('ch6', 'Drop A or B below', -0.03), file: 'screen-tap.flac', gainDb: -12.5, note: 'ch6 comment CTA pill' });
place({ atSec: phraseTime('ch6', 'hit subscribe', -0.04), file: 'glass-ting.flac', gainDb: -14.0, durSec: 1.35, fadeOutSec: 0.55, note: 'ch6 subscribe chime' });
place({ atSec: phraseTime('ch6', 'hit subscribe', 0.04), file: 'pop-soft.flac', gainDb: -11.5, note: 'ch6 subscribe click' });

// ---- Soft-knee ceiling + voice-aware -2.3 dBFS lookahead peak guard ----
const sfxCeiling = Math.pow(10, -2.5 / 20);
const knee = sfxCeiling * 0.72;
let maxBefore = 0;
for (let i = 0; i < mixBuf.length; i++) {
  const x = mixBuf[i];
  const ax = Math.abs(x);
  if (ax > maxBefore) maxBefore = ax;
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
  ['-v', 'error', '-i', path.join(BEC_DIR, 'voiceover.wav'), '-f', 'f32le', '-ac', '1', '-ar', String(SR), '-'],
  { maxBuffer: 512 * 1024 * 1024 },
);
const voxMono = new Float32Array(voxRaw.buffer, voxRaw.byteOffset, voxRaw.byteLength / 4);
const combinedCap = Math.pow(10, -1.4 / 20);
const lookahead = Math.round(0.008 * SR);
const reqGain = new Float32Array(totalSamples);
reqGain.fill(1);
for (let i = 0; i < totalSamples; i++) {
  const vAbs = i < voxMono.length ? Math.abs(voxMono[i]) : 0;
  const sMax = Math.max(Math.abs(mixBuf[i * 2]), Math.abs(mixBuf[i * 2 + 1]));
  if (vAbs + sMax > combinedCap && sMax > 1e-6) {
    reqGain[i] = Math.max(0.05, (combinedCap - vAbs) / sMax);
  }
}
const minAhead = new Float32Array(totalSamples);
minAhead.fill(1);
for (let i = 0; i < totalSamples; i++) {
  if (reqGain[i] < 0.999) {
    const k0 = Math.max(0, i - lookahead);
    for (let k = k0; k <= i; k++) {
      if (reqGain[i] < minAhead[k]) minAhead[k] = reqGain[i];
    }
  }
}
const atkAlpha = 1 - Math.exp(-1 / (0.004 * SR));
const relAlpha = 1 - Math.exp(-1 / (0.075 * SR));
let g = 1;
let maxAfter = 0;
let minDuckGain = 1;
for (let i = 0; i < totalSamples; i++) {
  const target = minAhead[i];
  g += (target < g ? atkAlpha : relAlpha) * (target - g);
  const vAbs = i < voxMono.length ? Math.abs(voxMono[i]) : 0;
  const sMax = Math.max(Math.abs(mixBuf[i * 2]), Math.abs(mixBuf[i * 2 + 1]));
  let applied = g;
  if (vAbs + sMax * applied > combinedCap && sMax > 1e-6) {
    applied = Math.max(0, (combinedCap - vAbs) / sMax);
  }
  if (applied < minDuckGain) minDuckGain = applied;
  mixBuf[i * 2] *= applied;
  mixBuf[i * 2 + 1] *= applied;
  const pk = Math.max(Math.abs(mixBuf[i * 2]), Math.abs(mixBuf[i * 2 + 1]));
  if (pk > maxAfter) maxAfter = pk;
}
console.log(`Peak guard minDuckGain=${minDuckGain.toFixed(3)} (~${(20 * Math.log10(minDuckGain + 1e-9)).toFixed(1)} dB)`);

const outFlac = path.join(BEC_DIR, 'sfx.flac');
const rawView = Buffer.from(mixBuf.buffer, mixBuf.byteOffset, mixBuf.byteLength);
await new Promise((resolve, reject) => {
  const ff = spawn(
    'ffmpeg',
    ['-hide_banner', '-loglevel', 'error', '-y', '-f', 'f32le', '-ar', String(SR), '-ac', '2', '-i', 'pipe:0', '-c:a', 'flac', '-compression_level', '8', outFlac],
    { stdio: ['pipe', 'inherit', 'inherit'] },
  );
  ff.on('error', reject);
  ff.on('close', (code) => {
    if (code === 0) resolve();
    else reject(new Error(`ffmpeg exited with code ${code}`));
  });
  let off = 0;
  const chunkBytes = 256 * 1024;
  const pump = () => {
    while (off < rawView.length) {
      const end = Math.min(off + chunkBytes, rawView.length);
      const ok = ff.stdin.write(rawView.subarray(off, end));
      off = end;
      if (!ok) {
        ff.stdin.once('drain', pump);
        return;
      }
    }
    ff.stdin.end();
  };
  pump();
});

cues.sort((a, b) => a.t - b.t);
fs.writeFileSync(
  path.join(BEC_DIR, 'sfx-cues.json'),
  JSON.stringify(
    {
      totalSec: TIMINGS.total,
      cueCount: cues.length,
      peakBeforeLimiterDb: +(20 * Math.log10(maxBefore + 1e-9)).toFixed(2),
      peakAfterLimiterDb: +(20 * Math.log10(maxAfter + 1e-9)).toFixed(2),
      usageCounts,
      cues,
    },
    null,
    2,
  ),
);

const flacMb = (fs.statSync(outFlac).size / 1048576).toFixed(2);
console.log(`Built public/boseeinstein/sfx.flac (${flacMb} MB), ${cues.length} SFX placements.`);
console.log('Asset usage counts:', usageCounts);
