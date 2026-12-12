// Builds the deterministic, voice-synced 48 kHz stereo SFX mix (public/plasma/sfx.flac)
// from CC0 cstack Freesound SFX assets (assets/cstack-sfx/) anchored to words.json & timings.json.
import fs from 'node:fs';
import path from 'node:path';
import { execFileSync } from 'node:child_process';

const ROOT = process.cwd();
const PLASMA_DIR = path.join(ROOT, 'public', 'plasma');
const SFX_DIR = path.join(ROOT, 'assets', 'cstack-sfx');
const SR = 48000;

const TIMINGS = JSON.parse(fs.readFileSync(path.join(PLASMA_DIR, 'timings.json'), 'utf8'));
const WORDS = JSON.parse(fs.readFileSync(path.join(PLASMA_DIR, 'words.json'), 'utf8'));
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

const placeBoom = (atSec, note, strength = 0) => {
  place({
    atSec,
    file: 'impact-deep.flac',
    gainDb: -5.4 + strength,
    durSec: 2.1,
    fadeInSec: 0.005,
    fadeOutSec: 0.85,
    note: `${note} [sub boom]`,
  });
  place({
    atSec: atSec + 0.006,
    file: 'electric-spark-crackle.flac',
    gainDb: -9.5 + strength,
    skipSec: 0.015,
    durSec: 1.05,
    fadeInSec: 0.006,
    fadeOutSec: 0.45,
    note: `${note} [energy crackle]`,
  });
  place({
    atSec: atSec + 0.004,
    file: 'electric-zap.flac',
    gainDb: -9.5 + strength,
    durSec: 0.22,
    fadeInSec: 0.004,
    fadeOutSec: 0.05,
    note: `${note} [snap]`,
  });
};

// ---------------- Chapter 0 (The 99% Blind Spot — Rewritten Script) ----------------
place({ atSec: chStart('ch0') + 0.18, file: 'pop-soft.flac', gainDb: -11.5, note: 'ch0 textbook card enter' });
place({ atSec: phraseTime('ch0', 'solid, liquid, and gas'), file: 'pop-soft.flac', gainDb: -11.5, pan: -0.35, note: 'ch0 solid box' });
place({ atSec: phraseTime('ch0', 'liquid, and gas'), file: 'pop-soft.flac', gainDb: -11.5, pan: 0, note: 'ch0 liquid box' });
place({ atSec: phraseTime('ch0', 'gas.'), file: 'pop-soft.flac', gainDb: -11.5, pan: 0.35, note: 'ch0 gas box' });
place({ atSec: phraseTime('ch0', 'Ice melts into water'), file: 'water-plunge.flac', gainDb: -11, skipSec: 0.2, durSec: 0.85, fadeOutSec: 0.35, note: 'ch0 ice melts to water' });
place({ atSec: phraseTime('ch0', 'Water boils into steam'), file: 'bubbles-burst.flac', gainDb: -12, durSec: 0.85, fadeOutSec: 0.35, note: 'ch0 water boils to steam' });
place({ atSec: phraseTime('ch0', 'tiny footnote'), file: 'tile-clicks.flac', gainDb: -12, durSec: 0.85, fadeOutSec: 0.3, note: 'ch0 footnote strip' });
place({ atSec: phraseTime('ch0', 'fourth state called plasma'), file: 'electric-zap.flac', gainDb: -10.5, durSec: 0.22, note: 'ch0 4. PLASMA highlight' });
place({ atSec: phraseTime('ch0', 'neon signs and sci-fi lasers'), file: 'electric-spark-crackle.flac', gainDb: -11.5, skipSec: 0.015, durSec: 0.9, fadeOutSec: 0.4, note: 'ch0 neon and lasers' });
place({ atSec: phraseTime('ch0', 'most explanations never tell you'), file: 'sonar-ping.flac', gainDb: -12, durSec: 1.25, fadeOutSec: 0.5, note: 'ch0 warning pulse' });
place({ atSec: phraseTime('ch0', "Step outside Earth's thin shell"), file: 'whoosh-deep.flac', gainDb: -12.5, skipSec: 0.1, durSec: 1.45, fadeOutSec: 0.5, note: 'ch0 horizon reveal' });
place({ atSec: phraseTime('ch0', 'flips upside down'), file: 'whoosh-fast.flac', gainDb: -11.5, durSec: 0.42, note: 'ch0 textbook 180 flip' });

place({ atSec: phraseTime('ch0', 'Across the universe'), file: 'sonar-ping.flac', gainDb: -12, durSec: 1.3, fadeOutSec: 0.5, note: 'ch0 matter budget enter' });
place({ atSec: phraseTime('ch0', 'dark energy makes up'), file: 'pop-soft.flac', gainDb: -11.5, pan: -0.3, note: 'ch0 68% dark energy' });
place({ atSec: phraseTime('ch0', 'dark matter twenty-seven'), file: 'pop-soft.flac', gainDb: -11.5, pan: 0.2, note: 'ch0 27% dark matter' });
place({ atSec: phraseTime('ch0', 'ordinary atomic matter'), file: 'glass-ting.flac', gainDb: -8, durSec: 1.25, fadeOutSec: 0.45, pan: 0.45, note: 'ch0 5% ordinary matter' });
place({ atSec: phraseTime('ch0', 'Zoom in on that five percent'), file: 'whoosh-deep.flac', gainDb: -12.5, skipSec: 0.1, durSec: 1.4, fadeOutSec: 0.5, note: 'ch0 zoom into 5% donut' });
placeBoom(phraseTime('ch0', 'More than ninety-nine percent'), 'ch0 >99% plasma dominance ring', -0.4);
place({ atSec: phraseTime('ch0', 'solid rock, oceans, and air'), file: 'pop-soft.flac', gainDb: -11.5, pan: -0.2, note: 'ch0 solid rock row' });
place({ atSec: phraseTime('ch0', 'oceans, and air'), file: 'water-plunge.flac', gainDb: -12, skipSec: 0.25, durSec: 0.6, fadeOutSec: 0.25, pan: 0.1, note: 'ch0 oceans row' });
place({ atSec: phraseTime('ch0', 'and air in'), file: 'whoosh-fast.flac', gainDb: -13, durSec: 0.35, pan: 0.3, note: 'ch0 cool air row' });
place({ atSec: phraseTime('ch0', 'less than one percent'), file: 'padlock-close.flac', gainDb: -11, durSec: 0.32, note: 'ch0 <1% cosmos lock' });

place({ atSec: phraseTime('ch0', 'twist that catches almost everyone'), file: 'sonar-ping.flac', gainDb: -11.5, durSec: 1.35, fadeOutSec: 0.5, note: 'ch0 twist card' });
place({ atSec: phraseTime('ch0', 'ordinary candle flame'), file: 'pop-soft.flac', gainDb: -11.5, pan: -0.25, note: 'ch0 candle card' });
place({ atSec: phraseTime('ch0', 'not even true plasma'), file: 'blade-slice.flac', gainDb: -10.5, skipSec: 0.15, durSec: 0.45, fadeOutSec: 0.16, note: 'ch0 candle NOT PLASMA cross' });
place({ atSec: phraseTime('ch0', 'glowing glass sign'), file: 'electric-zap.flac', gainDb: -11, durSec: 0.22, pan: 0.3, note: 'ch0 neon glass sign' });
place({ atSec: phraseTime('ch0', 'touch with your bare hand'), file: 'glass-ting.flac', gainDb: -7.5, durSec: 1.35, fadeOutSec: 0.5, pan: 0.3, note: 'ch0 cool touch + TRUE PLASMA check' });

place({ atSec: phraseTime('ch0', 'So what is plasma'), file: 'pop-soft.flac', gainDb: -11.5, note: 'ch0 Q1 card' });
place({ atSec: phraseTime('ch0', "Why isn't it just hot gas"), file: 'pop-soft.flac', gainDb: -11.5, note: 'ch0 Q2 glide' });
place({ atSec: phraseTime('ch0', 'cool in a shop window'), file: 'electric-zap.flac', gainDb: -11, durSec: 0.22, pan: -0.35, note: 'ch0 cool window vs' });
place({ atSec: phraseTime('ch0', 'yet power the Sun'), file: 'impact-deep.flac', gainDb: -8.5, durSec: 1.4, fadeOutSec: 0.55, pan: 0.35, note: 'ch0 solar core vs' });
place({ atSec: phraseTime('ch0', 'how do engineers'), file: 'servo-arm.flac', gainDb: -11, durSec: 0.9, fadeOutSec: 0.35, note: 'ch0 tokamak wall appear' });
placeBoom(phraseTime('ch0', 'one hundred fifty million degrees'), 'ch0 150M tokamak ignite', -0.5);
place({ atSec: phraseTime('ch0', 'without touching a wall'), file: 'padlock-close.flac', gainDb: -10.5, durSec: 0.32, note: 'ch0 vacuum gap lock' });

place({ atSec: phraseTime('ch0', 'No equations'), file: 'blade-slice.flac', gainDb: -10.5, skipSec: 0.15, durSec: 0.42, fadeOutSec: 0.16, note: 'ch0 no equations strike' });
place({ atSec: phraseTime('ch0', 'No heavy jargon'), file: 'blade-slice.flac', gainDb: -10.5, skipSec: 0.15, durSec: 0.42, fadeOutSec: 0.16, note: 'ch0 no jargon strike' });
place({ atSec: phraseTime('ch0', 'Just four simple ideas'), file: 'glass-ting.flac', gainDb: -8, durSec: 1.25, fadeOutSec: 0.45, note: 'ch0 four simple ideas header' });
place({ atSec: phraseTime('ch0', 'billiard table'), file: 'relay-click.flac', gainDb: -10.5, durSec: 0.28, pan: -0.55, note: 'ch0 card 1 billiard table' });
place({ atSec: phraseTime('ch0', 'crowded room'), file: 'pop-soft.flac', gainDb: -11, pan: -0.18, note: 'ch0 card 2 crowded room' });
place({ atSec: phraseTime('ch0', 'ping-pong ball'), file: 'pop-soft.flac', gainDb: -11, pan: 0.18, note: 'ch0 card 3 ping-pong ball' });
place({ atSec: phraseTime('ch0', 'beads on a wire'), file: 'glass-ting.flac', gainDb: -7.5, durSec: 1.4, fadeOutSec: 0.5, pan: 0.55, note: 'ch0 card 4 beads on wire' });

// ---------------- Chapter 1 (The Break That Changes Everything) ----------------
place({ atSec: chStart('ch1') + 0.14, file: 'pop-soft.flac', gainDb: -11.5, note: 'ch1 question card enter' });
place({ atSec: phraseTime('ch1', 'What separates solid, liquid, and gas'), file: 'pop-soft.flac', gainDb: -11.5, note: 'ch1 Q1 reveal' });
place({ atSec: phraseTime('ch1', 'what happens when you keep going'), file: 'pop-soft.flac', gainDb: -11.5, note: 'ch1 Q2 glide' });
place({ atSec: phraseTime('ch1', 'one cube of ice'), file: 'pop-soft.flac', gainDb: -11, note: 'ch1 ice cube enter' });
place({ atSec: phraseTime('ch1', 'locked in a neat grid'), file: 'tile-clicks.flac', gainDb: -12, durSec: 0.9, fadeOutSec: 0.35, note: 'ch1 4x4 grid lock' });
place({ atSec: phraseTime('ch1', 'heat is simply motion'), file: 'electric-zap.flac', gainDb: -11.5, durSec: 0.2, note: 'ch1 heat motion gauge' });
place({ atSec: phraseTime('ch1', 'break out of their grid'), file: 'water-plunge.flac', gainDb: -10.5, skipSec: 0.2, durSec: 0.85, fadeOutSec: 0.35, note: 'ch1 ice melts into liquid' });
place({ atSec: phraseTime('ch1', 'marbles in a bowl'), file: 'bubbles-burst.flac', gainDb: -12, durSec: 0.8, fadeOutSec: 0.35, note: 'ch1 liquid marbles bowl' });
place({ atSec: phraseTime('ch1', 'one hundred degrees Celsius'), file: 'whoosh-fast.flac', gainDb: -12, durSec: 0.38, note: 'ch1 100 C boiling point' });
place({ atSec: phraseTime('ch1', 'break free from their neighbors'), file: 'whoosh-deep.flac', gainDb: -12.5, skipSec: 0.1, durSec: 1.2, fadeOutSec: 0.45, note: 'ch1 particles expand to gas' });

place({ atSec: phraseTime('ch1', 'giant billiard table'), file: 'whoosh-deep.flac', gainDb: -12.5, skipSec: 0.1, durSec: 1.3, fadeOutSec: 0.45, note: 'ch1 billiard table enter' });
place({ atSec: phraseTime('ch1', 'intact atom or molecule'), file: 'glass-ting.flac', gainDb: -8.5, durSec: 1.1, fadeOutSec: 0.4, note: 'ch1 intact atom tag' });
place({ atSec: phraseTime('ch1', 'collide and bounce away'), file: 'relay-click.flac', gainDb: -10, durSec: 0.28, note: 'ch1 billiard collision snap' });

place({ atSec: phraseTime('ch1', 'look inside one of those atoms'), file: 'sonar-ping.flac', gainDb: -12, durSec: 1.2, fadeOutSec: 0.45, note: 'ch1 atom zoom enter' });
place({ atSec: phraseTime('ch1', 'positive nucleus'), file: 'pop-soft.flac', gainDb: -11.5, note: 'ch1 positive nucleus' });
place({ atSec: phraseTime('ch1', 'negative electrons'), file: 'electric-zap.flac', gainDb: -11.5, durSec: 0.2, note: 'ch1 negative electrons' });
place({ atSec: phraseTime('ch1', 'cancel out'), file: 'padlock-close.flac', gainDb: -11, durSec: 0.3, note: 'ch1 charges cancel lock' });
place({ atSec: phraseTime('ch1', 'dry air blocks electricity'), file: 'blade-slice.flac', gainDb: -10.5, skipSec: 0.15, durSec: 0.42, fadeOutSec: 0.16, pan: -0.25, note: 'ch1 air blocks electricity' });
place({ atSec: phraseTime('ch1', 'magnet beside a helium balloon'), file: 'whoosh-fast.flac', gainDb: -12.5, durSec: 0.38, pan: 0.3, note: 'ch1 magnet helium balloon' });
place({ atSec: phraseTime('ch1', 'neutral gas is invisible'), file: 'glass-ting.flac', gainDb: -8.5, durSec: 1.2, fadeOutSec: 0.45, note: 'ch1 neutral invisible summary' });

place({ atSec: phraseTime('ch1', 'keep turning up the heat'), file: 'pop-soft.flac', gainDb: -11.5, note: 'ch1 100 C compare enter' });
place({ atSec: phraseTime('ch1', 'Breaking an atom takes far more energy'), file: 'impact-deep.flac', gainDb: -9, durSec: 1.4, fadeOutSec: 0.55, note: 'ch1 atom break energy leap' });
place({ atSec: phraseTime('ch1', 'Past ten thousand degrees Celsius'), file: 'whoosh-fast.flac', gainDb: -12, durSec: 0.4, note: 'ch1 > 10,000 C approach' });
placeBoom(phraseTime('ch1', 'electrons get knocked clean off'), 'ch1 10,000 C ionization crash', -0.3);
place({ atSec: phraseTime('ch1', 'thirteen-point-six electron-volts'), file: 'glass-ting.flac', gainDb: -8, durSec: 1.35, fadeOutSec: 0.5, note: 'ch1 13.6 eV threshold' });
place({ atSec: phraseTime('ch1', 'no sharp boiling point'), file: 'blade-slice.flac', gainDb: -10.5, skipSec: 0.15, durSec: 0.42, fadeOutSec: 0.16, note: 'ch1 no sharp cliff cross' });
place({ atSec: phraseTime('ch1', 'As heat climbs, more atoms break apart'), file: 'whoosh-deep.flac', gainDb: -12.5, skipSec: 0.1, durSec: 1.35, fadeOutSec: 0.5, note: 'ch1 gradual S-curve climb' });
place({ atSec: phraseTime('ch1', 'tiny, fast negative electrons'), file: 'electric-spark-crackle.flac', gainDb: -11.5, skipSec: 0.015, durSec: 0.9, fadeOutSec: 0.4, pan: -0.2, note: 'ch1 fast electrons lane' });
place({ atSec: phraseTime('ch1', 'heavier positive leftovers called ions'), file: 'vault-clank.flac', gainDb: -11, durSec: 0.5, fadeOutSec: 0.22, pan: 0.2, note: 'ch1 heavy ions lane' });

place({ atSec: phraseTime('ch1', 'eighteen seventy-nine'), file: 'rubber-stamp.flac', gainDb: -9.5, durSec: 0.42, pan: -0.25, note: 'ch1 1879 William Crookes' });
place({ atSec: phraseTime('ch1', 'bend near magnets'), file: 'electric-zap.flac', gainDb: -11, durSec: 0.22, note: 'ch1 Crookes beam bends' });
place({ atSec: phraseTime('ch1', 'nineteen twenty-eight'), file: 'rubber-stamp.flac', gainDb: -9.5, durSec: 0.42, pan: 0.35, note: 'ch1 1928 Irving Langmuir' });
place({ atSec: phraseTime('ch1', 'named it plasma'), file: 'glass-ting.flac', gainDb: -8, durSec: 1.3, fadeOutSec: 0.45, pan: 0.35, note: 'ch1 coined plasma' });
place({ atSec: phraseTime('ch1', 'blood plasma carries cells'), file: 'whoosh-deep.flac', gainDb: -12.5, skipSec: 0.1, durSec: 1.2, fadeOutSec: 0.45, note: 'ch1 blood plasma analogy' });

place({ atSec: phraseTime('ch1', 'Now pause, because a fair objection'), file: 'relay-click.flac', gainDb: -10, durSec: 0.28, note: 'ch1 pause objection' });
place({ atSec: phraseTime('ch1', "Isn't plasma still just really hot gas"), file: 'sonar-ping.flac', gainDb: -11.5, durSec: 1.4, fadeOutSec: 0.5, note: 'ch1 handoff question to ch2' });

// ---------------- Chapter 2 (Why Plasma Isn't Just Hot Gas) ----------------
place({ atSec: chStart('ch2') + 0.14, file: 'pop-soft.flac', gainDb: -11.5, note: 'ch2 fair question pill' });
place({ atSec: phraseTime('ch2', 'how particles notice each other'), file: 'glass-ting.flac', gainDb: -8.5, durSec: 1.2, fadeOutSec: 0.45, note: 'ch2 simple shift card' });
place({ atSec: phraseTime('ch2', 'Think back to our billiard table'), file: 'whoosh-deep.flac', gainDb: -12.5, skipSec: 0.1, durSec: 1.3, fadeOutSec: 0.45, note: 'ch2 billiard table enter' });
place({ atSec: phraseTime('ch2', 'forces are touch-only'), file: 'padlock-close.flac', gainDb: -11, durSec: 0.32, note: 'ch2 touch-only badge' });
place({ atSec: phraseTime('ch2', 'physically hit'), file: 'relay-click.flac', gainDb: -9.5, durSec: 0.28, note: 'ch2 billiard collision' });
placeBoom(phraseTime('ch2', 'Break the electrons free'), 'ch2 break electrons free', -0.4);
place({ atSec: phraseTime('ch2', 'Every free electron is negative'), file: 'pop-soft.flac', gainDb: -11.5, pan: 0.35, note: 'ch2 electron minus' });
place({ atSec: phraseTime('ch2', 'Every bare ion is positive'), file: 'pop-soft.flac', gainDb: -11.5, pan: -0.35, note: 'ch2 ion plus' });
place({ atSec: phraseTime('ch2', 'do not need to touch'), file: 'sonar-ping.flac', gainDb: -12, durSec: 1.2, fadeOutSec: 0.45, note: 'ch2 feel across space waves' });
place({ atSec: phraseTime('ch2', 'Opposite charges pull across empty space'), file: 'whoosh-fast.flac', gainDb: -12, durSec: 0.4, pan: -0.3, note: 'ch2 opposite pull card' });
place({ atSec: phraseTime('ch2', 'Matching charges push across empty space'), file: 'blade-slice.flac', gainDb: -10.5, skipSec: 0.15, durSec: 0.42, fadeOutSec: 0.16, pan: 0.3, note: 'ch2 matching push card' });
place({ atSec: phraseTime('ch2', 'thousands of distant neighbors'), file: 'electric-spark-crackle.flac', gainDb: -11.5, skipSec: 0.015, durSec: 1.0, fadeOutSec: 0.45, note: 'ch2 collective network' });
place({ atSec: phraseTime('ch2', 'three behaviors neutral gas can never match'), file: 'glass-ting.flac', gainDb: -8, durSec: 1.3, fadeOutSec: 0.5, note: 'ch2 3 behaviors card' });

place({ atSec: phraseTime('ch2', 'First is shielding'), file: 'pop-soft.flac', gainDb: -11, note: 'ch2 shielding beat enter' });
place({ atSec: phraseTime('ch2', 'crowded room full of people'), file: 'tile-clicks.flac', gainDb: -12, durSec: 0.9, fadeOutSec: 0.35, note: 'ch2 crowded room grid' });
place({ atSec: phraseTime('ch2', 'extra positive charge right in the middle'), file: 'sonar-ping.flac', gainDb: -11.5, durSec: 1.2, fadeOutSec: 0.45, note: 'ch2 drop + charge' });
place({ atSec: phraseTime('ch2', 'fast negative electrons rush in'), file: 'whoosh-fast.flac', gainDb: -12, durSec: 0.42, note: 'ch2 electrons rush huddle' });
place({ atSec: phraseTime('ch2', 'called the Debye length'), file: 'glass-ting.flac', gainDb: -8, durSec: 1.3, fadeOutSec: 0.45, note: 'ch2 Debye circle' });
place({ atSec: phraseTime('ch2', "extra charge's pull disappears"), file: 'padlock-close.flac', gainDb: -11, durSec: 0.32, note: 'ch2 cloaked pull zero' });
place({ atSec: phraseTime('ch2', 'Zoom out past that bubble'), file: 'whoosh-deep.flac', gainDb: -12.5, skipSec: 0.1, durSec: 1.35, fadeOutSec: 0.5, note: 'ch2 zoom out quasineutral' });
place({ atSec: phraseTime('ch2', 'called quasineutral'), file: 'pop-soft.flac', gainDb: -11, pan: -0.35, note: 'ch2 quasineutral pill' });
place({ atSec: phraseTime('ch2', 'alive with free charges inside'), file: 'electric-spark-crackle.flac', gainDb: -11.5, skipSec: 0.015, durSec: 0.95, fadeOutSec: 0.4, pan: 0.35, note: 'ch2 live charges lens' });

place({ atSec: phraseTime('ch2', 'Second: moving as one'), file: 'pop-soft.flac', gainDb: -11, note: 'ch2 moving as one enter' });
place({ atSec: phraseTime('ch2', 'Nudge a patch of electrons'), file: 'whoosh-fast.flac', gainDb: -12, durSec: 0.38, note: 'ch2 nudge patch' });
place({ atSec: phraseTime('ch2', 'Heavy positive ions left behind yank them back'), file: 'servo-arm.flac', gainDb: -11, durSec: 0.85, fadeOutSec: 0.35, note: 'ch2 ions yank back' });
place({ atSec: phraseTime('ch2', 'ripple sweeps through the whole swarm'), file: 'whoosh-deep.flac', gainDb: -12, skipSec: 0.1, durSec: 1.4, fadeOutSec: 0.5, note: 'ch2 swarm ripple wave' });
place({ atSec: phraseTime('ch2', 'eighty thousand fans doing a wave'), file: 'glass-ting.flac', gainDb: -8, durSec: 1.35, fadeOutSec: 0.5, note: 'ch2 stadium wave contrast' });

place({ atSec: phraseTime('ch2', 'Third: extraordinary conductivity'), file: 'pop-soft.flac', gainDb: -11, note: 'ch2 conductivity beat enter' });
place({ atSec: phraseTime('ch2', 'Dry air blocks electricity'), file: 'blade-slice.flac', gainDb: -10.5, skipSec: 0.15, durSec: 0.42, fadeOutSec: 0.16, pan: -0.3, note: 'ch2 dry air blocks' });
place({ atSec: phraseTime('ch2', 'carries current even better than copper'), file: 'electric-zap.flac', gainDb: -10.5, durSec: 0.22, pan: 0.35, note: 'ch2 plasma > copper' });
place({ atSec: phraseTime('ch2', 'build magnetic fields'), file: 'whoosh-deep.flac', gainDb: -12.5, skipSec: 0.1, durSec: 1.3, fadeOutSec: 0.45, note: 'ch2 magnetic B rings' });
place({ atSec: phraseTime('ch2', 'glowing threads and sheets'), file: 'electric-spark-crackle.flac', gainDb: -11.5, skipSec: 0.015, durSec: 1.0, fadeOutSec: 0.45, note: 'ch2 braided filaments' });

place({ atSec: phraseTime('ch2', 'Pause and let that land'), file: 'relay-click.flac', gainDb: -10, durSec: 0.28, note: 'ch2 pause land' });
place({ atSec: phraseTime('ch2', 'did not just make hotter gas'), file: 'blade-slice.flac', gainDb: -10.5, skipSec: 0.15, durSec: 0.42, fadeOutSec: 0.16, note: 'ch2 not hotter gas cross' });
place({ atSec: phraseTime('ch2', 'blind billiard balls'), file: 'pop-soft.flac', gainDb: -11.5, pan: -0.35, note: 'ch2 blind balls vs medium' });
place({ atSec: phraseTime('ch2', 'shields itself'), file: 'pop-soft.flac', gainDb: -11.5, pan: 0.25, note: 'ch2 check shields itself' });
place({ atSec: phraseTime('ch2', 'ripples as one'), file: 'pop-soft.flac', gainDb: -11.5, pan: 0.25, note: 'ch2 check ripples as one' });
place({ atSec: phraseTime('ch2', 'conducts like metal'), file: 'electric-zap.flac', gainDb: -11, durSec: 0.22, pan: 0.25, note: 'ch2 check conducts metal' });
place({ atSec: phraseTime('ch2', 'take a second to hit the like button'), file: 'pop-soft.flac', gainDb: -10.5, pan: 0.45, note: 'ch2 like toast enter' });
place({ atSec: phraseTime('ch2', 'hit the like button'), file: 'glass-ting.flac', gainDb: -7.5, durSec: 1.35, fadeOutSec: 0.45, pan: 0.45, note: 'ch2 like toast click' });

place({ atSec: phraseTime('ch2', 'real test for plasma'), file: 'sonar-ping.flac', gainDb: -11.5, durSec: 1.25, fadeOutSec: 0.45, note: 'ch2 real test handoff' });
place({ atSec: phraseTime('ch2', "Why isn't a candle flame plasma"), file: 'pop-soft.flac', gainDb: -11, pan: -0.35, note: 'ch2 twist 1 candle card' });
place({ atSec: phraseTime('ch2', 'how can a cool glass sign be'), file: 'electric-zap.flac', gainDb: -10.5, durSec: 0.22, pan: 0.35, note: 'ch2 twist 2 neon sign card' });

// ---------------- Chapter 3 (The Earth Twist: Fire, Cold Neon, and Lightning) ----------------
place({ atSec: chStart('ch3') + 0.14, file: 'pop-soft.flac', gainDb: -11.5, note: 'ch3 candle enter' });
place({ atSec: phraseTime('ch3', 'heard that fire is plasma'), file: 'sonar-ping.flac', gainDb: -12, durSec: 1.25, fadeOutSec: 0.45, note: 'ch3 fire myth pill' });
place({ atSec: phraseTime('ch3', 'confirmed verdict'), file: 'rubber-stamp.flac', gainDb: -9.5, durSec: 0.42, note: 'ch3 confirmed verdict stamp' });
place({ atSec: phraseTime('ch3', 'mostly hot neutral gas, not true plasma'), file: 'blade-slice.flac', gainDb: -10.5, skipSec: 0.15, durSec: 0.42, fadeOutSec: 0.16, pan: 0.3, note: 'ch3 not true plasma cross' });
place({ atSec: phraseTime('ch3', 'one thousand to fourteen hundred degrees Celsius'), file: 'pop-soft.flac', gainDb: -11.5, pan: -0.35, note: 'ch3 1400 C card' });
place({ atSec: phraseTime('ch3', 'specks of hot carbon soot'), file: 'bubbles-burst.flac', gainDb: -12.5, durSec: 0.85, fadeOutSec: 0.35, pan: 0.35, note: 'ch3 carbon soot glow' });
place({ atSec: phraseTime('ch3', 'Fewer than one molecule in ten million'), file: 'glass-ting.flac', gainDb: -8, durSec: 1.35, fadeOutSec: 0.5, note: 'ch3 < 1 in 10M ratio card' });

place({ atSec: phraseTime('ch3', 'Apply our crowded-room test'), file: 'whoosh-deep.flac', gainDb: -12.5, skipSec: 0.1, durSec: 1.3, fadeOutSec: 0.45, note: 'ch3 crowded-room flame test' });
place({ atSec: phraseTime('ch3', 'electrons cannot form a shielding huddle'), file: 'padlock-open.flac', gainDb: -11.5, durSec: 0.26, note: 'ch3 too sparse no huddle' });
place({ atSec: phraseTime('ch3', 'Debye distance grows wider than the flame'), file: 'whoosh-fast.flac', gainDb: -12, durSec: 0.4, note: 'ch3 Debye sphere expands' });
place({ atSec: phraseTime('ch3', 'behaves like hot gas'), file: 'blade-slice.flac', gainDb: -10.5, skipSec: 0.15, durSec: 0.42, fadeOutSec: 0.16, note: 'ch3 behaves like hot gas' });
place({ atSec: phraseTime('ch3', 'Industrial torches seeded with metals'), file: 'electric-spark-crackle.flac', gainDb: -11.5, skipSec: 0.015, durSec: 0.9, fadeOutSec: 0.4, pan: -0.35, note: 'ch3 metal-seeded torch' });
place({ atSec: phraseTime('ch3', 'dinner candle fails the test'), file: 'blade-slice.flac', gainDb: -10.5, skipSec: 0.15, durSec: 0.42, fadeOutSec: 0.16, pan: 0.35, note: 'ch3 dinner candle fails' });

place({ atSec: phraseTime('ch3', 'second twist, which feels backwards'), file: 'sonar-ping.flac', gainDb: -12, durSec: 1.3, fadeOutSec: 0.45, note: 'ch3 twist 2 backwards' });
place({ atSec: phraseTime('ch3', 'glowing neon sign in a shop window'), file: 'electric-zap.flac', gainDb: -10.5, durSec: 0.22, note: 'ch3 neon tube lights up' });
place({ atSec: phraseTime('ch3', 'Touch the glass, and it feels barely warm'), file: 'pop-soft.flac', gainDb: -11.5, pan: -0.3, note: 'ch3 glass barely warm' });
place({ atSec: phraseTime('ch3', 'what glows inside is genuine plasma'), file: 'glass-ting.flac', gainDb: -8, durSec: 1.25, fadeOutSec: 0.45, pan: 0.3, note: 'ch3 genuine plasma check' });
place({ atSec: phraseTime('ch3', 'live inside a cool glass tube'), file: 'sonar-ping.flac', gainDb: -12, durSec: 1.2, fadeOutSec: 0.45, note: 'ch3 cool tube paradox' });
place({ atSec: phraseTime('ch3', 'heat is not the only way'), file: 'blade-slice.flac', gainDb: -10.5, skipSec: 0.15, durSec: 0.42, fadeOutSec: 0.16, pan: -0.35, note: 'ch3 not only heat' });
place({ atSec: phraseTime('ch3', 'pull it loose with electricity'), file: 'electric-zap.flac', gainDb: -10.5, durSec: 0.22, pan: 0.35, note: 'ch3 pull loose with electricity' });
place({ atSec: phraseTime('ch3', 'High voltage pulls straight down the tube'), file: 'whoosh-deep.flac', gainDb: -12.5, skipSec: 0.1, durSec: 1.35, fadeOutSec: 0.45, note: 'ch3 HV discharge tube' });
place({ atSec: phraseTime('ch3', 'slam into neon atoms'), file: 'electric-spark-crackle.flac', gainDb: -11.5, skipSec: 0.015, durSec: 0.95, fadeOutSec: 0.4, note: 'ch3 neon avalanche' });
place({ atSec: phraseTime('ch3', 'glow bright crimson-orange'), file: 'glass-ting.flac', gainDb: -8, durSec: 1.25, fadeOutSec: 0.45, note: 'ch3 crimson glow' });
place({ atSec: phraseTime('ch3', 'ten thousand to twenty thousand degrees'), file: 'pop-soft.flac', gainDb: -11, note: 'ch3 10k-20k C electrons' });
place({ atSec: phraseTime('ch3', "Why don't they melt the glass"), file: 'sonar-ping.flac', gainDb: -11.5, durSec: 1.3, fadeOutSec: 0.5, note: 'ch3 why no melt' });

place({ atSec: phraseTime('ch3', 'ping-pong ball and a bowling ball'), file: 'whoosh-fast.flac', gainDb: -12, durSec: 0.4, note: 'ch3 ping-pong bowling arena' });
place({ atSec: phraseTime('ch3', 'ping-pong ball bounces straight back'), file: 'relay-click.flac', gainDb: -9, durSec: 0.28, note: 'ch3 ping-pong rebound' });
place({ atSec: phraseTime('ch3', 'light electrons stay blazing hot'), file: 'electric-zap.flac', gainDb: -11, durSec: 0.22, pan: -0.35, note: 'ch3 blazing hot electrons' });
place({ atSec: phraseTime('ch3', 'heavy neon atoms stay near room temperature'), file: 'padlock-close.flac', gainDb: -11, durSec: 0.3, pan: 0.35, note: 'ch3 room temp neon atoms' });
place({ atSec: phraseTime('ch3', 'cold, non-equilibrium plasma'), file: 'glass-ting.flac', gainDb: -8, durSec: 1.3, fadeOutSec: 0.45, note: 'ch3 cold plasma badge' });
place({ atSec: phraseTime('ch3', 'etch billion-transistor microchips'), file: 'tile-clicks.flac', gainDb: -12, durSec: 0.9, fadeOutSec: 0.35, note: 'ch3 microchip etching' });
place({ atSec: phraseTime('ch3', 'without melting the silicon'), file: 'glass-ting.flac', gainDb: -8.5, durSec: 1.2, fadeOutSec: 0.45, note: 'ch3 no melting check' });

place({ atSec: phraseTime('ch3', 'Heat electrons and heavy ions together'), file: 'whoosh-deep.flac', gainDb: -12.5, skipSec: 0.1, durSec: 1.2, fadeOutSec: 0.45, note: 'ch3 heat both together' });
placeBoom(phraseTime('ch3', 'thermal plasma: lightning'), 'ch3 thermal lightning strike', -0.2);
place({ atSec: phraseTime('ch3', 'thirty thousand degrees Celsius'), file: 'electric-spark-crackle.flac', gainDb: -11.5, skipSec: 0.015, durSec: 0.9, fadeOutSec: 0.4, pan: 0.35, note: 'ch3 30000 C air' });
place({ atSec: phraseTime('ch3', "five times hotter than the Sun's surface"), file: 'impact-deep.flac', gainDb: -9.5, durSec: 1.35, fadeOutSec: 0.55, pan: 0.35, note: 'ch3 5x sun bar' });
place({ atSec: phraseTime('ch3', 'blasting outward as thunder'), file: 'whoosh-deep.flac', gainDb: -11.5, skipSec: 0.1, durSec: 1.5, fadeOutSec: 0.55, note: 'ch3 thunder shockwave' });

place({ atSec: phraseTime('ch3', 'Sixty kilometers up'), file: 'whoosh-fast.flac', gainDb: -12, durSec: 0.42, note: 'ch3 60 km up limb' });
place({ atSec: phraseTime('ch3', 'solar ultraviolet light ionizes thin air'), file: 'electric-spark-crackle.flac', gainDb: -11.5, skipSec: 0.015, durSec: 0.9, fadeOutSec: 0.4, pan: -0.3, note: 'ch3 solar UV rays' });
place({ atSec: phraseTime('ch3', 'into the ionosphere'), file: 'glass-ting.flac', gainDb: -8, durSec: 1.3, fadeOutSec: 0.45, note: 'ch3 ionosphere shell' });
place({ atSec: phraseTime('ch3', 'plasma mirror bouncing radio waves'), file: 'sonar-ping.flac', gainDb: -11.5, durSec: 1.35, fadeOutSec: 0.5, note: 'ch3 radio mirror bounce' });
place({ atSec: phraseTime('ch3', 'shell is only the doorway'), file: 'whoosh-deep.flac', gainDb: -12, skipSec: 0.1, durSec: 1.4, fadeOutSec: 0.5, note: 'ch3 space doorway handoff' });

// ---------------- Chapter 4 (Beads on Invisible Wires: How Magnetism Sculpts Space) ----------------
place({ atSec: chStart('ch4') + 0.14, file: 'whoosh-deep.flac', gainDb: -12.5, skipSec: 0.1, durSec: 1.3, fadeOutSec: 0.45, note: 'ch4 step outside earth air' });
place({ atSec: phraseTime('ch4', 'glowing beads threaded onto invisible wires'), file: 'glass-ting.flac', gainDb: -8, durSec: 1.3, fadeOutSec: 0.45, note: 'ch4 anchor 4 beads wires' });
place({ atSec: phraseTime('ch4', 'helium balloon beside a magnet'), file: 'pop-soft.flac', gainDb: -11.5, pan: -0.35, note: 'ch4 helium balloon enter' });
place({ atSec: phraseTime('ch4', 'Neutral gas glides right through'), file: 'whoosh-fast.flac', gainDb: -12, durSec: 0.42, note: 'ch4 neutral glide pass' });
place({ atSec: phraseTime('ch4', 'Plasma cannot'), file: 'blade-slice.flac', gainDb: -10.5, skipSec: 0.15, durSec: 0.42, fadeOutSec: 0.16, note: 'ch4 plasma cannot cut' });
place({ atSec: phraseTime('ch4', 'the field nudges it sideways'), file: 'servo-arm.flac', gainDb: -11, durSec: 0.85, fadeOutSec: 0.35, note: 'ch4 lorentz sideways nudge' });
place({ atSec: phraseTime('ch4', 'call this the Lorentz force'), file: 'glass-ting.flac', gainDb: -8, durSec: 1.25, fadeOutSec: 0.45, note: 'ch4 lorentz force badge' });
place({ atSec: phraseTime('ch4', 'tight corkscrew spirals locked onto magnetic field lines'), file: 'electric-spark-crackle.flac', gainDb: -11.5, skipSec: 0.015, durSec: 1.0, fadeOutSec: 0.45, note: 'ch4 3d corkscrew helices' });
place({ atSec: phraseTime('ch4', 'Picture beads threaded onto invisible wires'), file: 'pop-soft.flac', gainDb: -11, note: 'ch4 picture beads banner' });
place({ atSec: phraseTime('ch4', 'slide freely along the wire'), file: 'whoosh-fast.flac', gainDb: -12, durSec: 0.4, pan: -0.3, note: 'ch4 slide freely check' });
place({ atSec: phraseTime('ch4', 'Push them sideways off the track'), file: 'padlock-close.flac', gainDb: -11, durSec: 0.32, pan: 0.3, note: 'ch4 locked sideways track' });
place({ atSec: phraseTime('ch4', 'zoom out step by step'), file: 'whoosh-deep.flac', gainDb: -12, skipSec: 0.1, durSec: 1.35, fadeOutSec: 0.5, note: 'ch4 zoom step out' });

place({ atSec: phraseTime('ch4', "Start above Earth's poles"), file: 'sonar-ping.flac', gainDb: -11.5, durSec: 1.25, fadeOutSec: 0.45, note: 'ch4 earth poles magnetosphere' });
place({ atSec: phraseTime('ch4', 'supersonic plasma stream past us called the solar wind'), file: 'whoosh-deep.flac', gainDb: -12, skipSec: 0.1, durSec: 1.4, fadeOutSec: 0.5, note: 'ch4 solar wind stream' });
place({ atSec: phraseTime('ch4', 'four hundred to eight hundred kilometers per second'), file: 'pop-soft.flac', gainDb: -11.5, pan: -0.35, note: 'ch4 solar wind telemetry' });
place({ atSec: phraseTime('ch4', "Earth's magnetic field deflects most of that storm"), file: 'padlock-close.flac', gainDb: -11, durSec: 0.32, note: 'ch4 bow shock shield' });
place({ atSec: phraseTime('ch4', 'Near the poles, however, field lines plunge straight down'), file: 'whoosh-fast.flac', gainDb: -11.5, durSec: 0.45, note: 'ch4 polar cusp plunge' });
place({ atSec: phraseTime('ch4', 'spiraling electrons funnel into our upper air'), file: 'electric-spark-crackle.flac', gainDb: -11.5, skipSec: 0.015, durSec: 0.95, fadeOutSec: 0.4, note: 'ch4 polar funnel electrons' });
place({ atSec: phraseTime('ch4', 'One hundred to one hundred fifty kilometers up'), file: 'relay-click.flac', gainDb: -10.5, durSec: 0.25, note: 'ch4 aurora altitude axis' });
place({ atSec: phraseTime('ch4', 'paint glowing green curtains'), file: 'glass-ting.flac', gainDb: -8, durSec: 1.3, fadeOutSec: 0.45, note: 'ch4 green oxygen aurora' });
place({ atSec: phraseTime('ch4', 'Higher oxygen glows crimson'), file: 'pop-soft.flac', gainDb: -11.5, pan: -0.25, note: 'ch4 crimson aurora' });
place({ atSec: phraseTime('ch4', 'lower nitrogen flashes violet'), file: 'pop-soft.flac', gainDb: -11.5, pan: 0.25, note: 'ch4 violet aurora' });
place({ atSec: phraseTime('ch4', 'planetary neon sign powered by the Sun'), file: 'electric-zap.flac', gainDb: -10.5, durSec: 0.22, note: 'ch4 planetary neon sign' });

place({ atSec: phraseTime('ch4', 'Trace that wind back to its source'), file: 'whoosh-deep.flac', gainDb: -12, skipSec: 0.1, durSec: 1.35, fadeOutSec: 0.5, note: 'ch4 trace to sun' });
place({ atSec: phraseTime('ch4', 'core burns at fifteen million degrees'), file: 'impact-deep.flac', gainDb: -10.5, durSec: 1.3, fadeOutSec: 0.5, note: 'ch4 sun core 15M' });
place({ atSec: phraseTime('ch4', 'glowing surface cools to five thousand five hundred degrees'), file: 'pop-soft.flac', gainDb: -11.5, pan: 0.3, note: 'ch4 sun surface 5500 C' });
place({ atSec: phraseTime('ch4', 'Step above that surface into the solar corona'), file: 'tile-clicks.flac', gainDb: -12, durSec: 0.85, fadeOutSec: 0.35, note: 'ch4 corona chart enter' });
place({ atSec: phraseTime('ch4', 'Temperatures suddenly jump past one million degrees'), file: 'electric-zap.flac', gainDb: -10, durSec: 0.22, note: 'ch4 corona temperature spike' });
place({ atSec: phraseTime('ch4', 'exact heating balance remains unsolved'), file: 'sonar-ping.flac', gainDb: -11.5, durSec: 1.25, fadeOutSec: 0.45, note: 'ch4 coronal frontier mystery' });

place({ atSec: phraseTime('ch4', 'towering coronal loops big enough to swallow dozens of Earths'), file: 'whoosh-deep.flac', gainDb: -12, skipSec: 0.1, durSec: 1.4, fadeOutSec: 0.5, note: 'ch4 towering coronal loops' });
placeBoom(phraseTime('ch4', 'When twisted lines snap'), 'ch4 reconnection snap', -0.2);
place({ atSec: phraseTime('ch4', 'fling billion-ton clouds into space'), file: 'whoosh-fast.flac', gainDb: -11, durSec: 0.48, pan: 0.35, note: 'ch4 cme cloud launch' });

place({ atSec: phraseTime('ch4', 'Keep zooming out'), file: 'whoosh-deep.flac', gainDb: -12.5, skipSec: 0.1, durSec: 1.2, fadeOutSec: 0.45, note: 'ch4 keep zooming out' });
place({ atSec: phraseTime('ch4', 'glowing plasma nurseries like the Orion Nebula'), file: 'glass-ting.flac', gainDb: -8, durSec: 1.35, fadeOutSec: 0.5, note: 'ch4 orion nebula nursery' });
place({ atSec: phraseTime('ch4', 'Zoom past our Milky Way'), file: 'whoosh-deep.flac', gainDb: -12, skipSec: 0.1, durSec: 1.35, fadeOutSec: 0.5, note: 'ch4 milky way shrink' });
place({ atSec: phraseTime('ch4', 'X-ray telescopes and fast radio bursts confirm'), file: 'sonar-ping.flac', gainDb: -11.5, durSec: 1.3, fadeOutSec: 0.45, note: 'ch4 xray frb probes' });
place({ atSec: phraseTime('ch4', 'over half of all ordinary atoms float in million-degree plasma filaments'), file: 'glass-ting.flac', gainDb: -8, durSec: 1.35, fadeOutSec: 0.5, note: 'ch4 half atoms cosmic web' });

place({ atSec: phraseTime('ch4', 'Ninety-nine percent of visible reality'), file: 'impact-deep.flac', gainDb: -10, durSec: 1.4, fadeOutSec: 0.55, note: 'ch4 99 percent hero' });
place({ atSec: phraseTime('ch4', 'bottle a star on Earth'), file: 'electric-spark-crackle.flac', gainDb: -11, skipSec: 0.015, durSec: 1.0, fadeOutSec: 0.45, note: 'ch4 bottle a star crackle' });
place({ atSec: phraseTime('ch4', 'bottle a star on Earth', 0.12), file: 'glass-ting.flac', gainDb: -8.5, durSec: 1.35, fadeOutSec: 0.5, note: 'ch4 bottle a star chime' });

// ---------------- Chapter 5 (Bottling a Star: Fact, Frontier, and the Big Picture) ----------------
place({ atSec: chStart('ch5') + 0.14, file: 'whoosh-deep.flac', gainDb: -12.5, skipSec: 0.1, durSec: 1.3, fadeOutSec: 0.45, note: 'ch5 intro temp scale' });
place({ atSec: phraseTime('ch5', 'fuses hydrogen at fifteen million degrees'), file: 'pop-soft.flac', gainDb: -11.5, pan: -0.3, note: 'ch5 sun core 15M bar' });
place({ atSec: phraseTime('ch5', 'deuterium and tritium, takes roughly one hundred fifty million degrees'), file: 'impact-deep.flac', gainDb: -10, durSec: 1.35, fadeOutSec: 0.5, note: 'ch5 150M C bar' });
place({ atSec: phraseTime('ch5', 'ten times hotter than the solar core'), file: 'glass-ting.flac', gainDb: -8, durSec: 1.3, fadeOutSec: 0.45, note: 'ch5 10x hotter badge' });
place({ atSec: phraseTime('ch5', 'tungsten melts around three thousand four hundred degrees'), file: 'electric-spark-crackle.flac', gainDb: -11.5, skipSec: 0.015, durSec: 0.95, fadeOutSec: 0.4, note: 'ch5 tungsten melts' });
place({ atSec: phraseTime('ch5', 'None.'), file: 'blade-slice.flac', gainDb: -10, skipSec: 0.15, durSec: 0.42, fadeOutSec: 0.16, note: 'ch5 none solid cross' });
place({ atSec: phraseTime('ch5', 'never let it touch a wall'), file: 'padlock-close.flac', gainDb: -11, durSec: 0.32, note: 'ch5 never touch wall' });
place({ atSec: phraseTime('ch5', 'donut chamber called a tokamak'), file: 'whoosh-deep.flac', gainDb: -12, skipSec: 0.1, durSec: 1.35, fadeOutSec: 0.5, note: 'ch5 tokamak enter' });
place({ atSec: phraseTime('ch5', 'closed corkscrew cage'), file: 'electric-spark-crackle.flac', gainDb: -11.5, skipSec: 0.015, durSec: 0.95, fadeOutSec: 0.4, note: 'ch5 corkscrew cage' });
place({ atSec: phraseTime('ch5', 'hovering centimeters from metal walls without touching them'), file: 'glass-ting.flac', gainDb: -8, durSec: 1.25, fadeOutSec: 0.45, note: 'ch5 zero wall contact' });

place({ atSec: phraseTime('ch5', 'separate confirmed lab milestones from the live engineering frontier'), file: 'relay-click.flac', gainDb: -10, durSec: 0.28, note: 'ch5 milestones vs frontier' });
place({ atSec: phraseTime('ch5', 'First, confirmed laser experiments'), file: 'pop-soft.flac', gainDb: -11, note: 'ch5 nif section enter' });
placeBoom(phraseTime('ch5', 'one hundred ninety-two lasers crush a peppercorn-sized fuel pellet'), 'ch5 nif 192 lasers ignite', -0.3);
place({ atSec: phraseTime('ch5', 'December two thousand twenty-two'), file: 'pop-soft.flac', gainDb: -11.5, pan: -0.25, note: 'ch5 dec 2022 check' });
place({ atSec: phraseTime('ch5', 'April two thousand twenty-five'), file: 'pop-soft.flac', gainDb: -11.5, pan: 0.25, note: 'ch5 apr 2025 check' });
place({ atSec: phraseTime('ch5', 'target gain above four'), file: 'glass-ting.flac', gainDb: -8, durSec: 1.3, fadeOutSec: 0.45, note: 'ch5 q > 4 pill' });
place({ atSec: phraseTime('ch5', 'Here is the catch headlines skip'), file: 'sonar-ping.flac', gainDb: -11.5, durSec: 1.25, fadeOutSec: 0.45, note: 'ch5 wall plug catch' });
place({ atSec: phraseTime('ch5', 'three hundred to four hundred megajoules from the grid'), file: 'impact-deep.flac', gainDb: -10, durSec: 1.35, fadeOutSec: 0.5, note: 'ch5 300-400 MJ grid' });
place({ atSec: phraseTime('ch5', 'Wall-plug efficiency stays under one percent'), file: 'blade-slice.flac', gainDb: -10.5, skipSec: 0.15, durSec: 0.42, fadeOutSec: 0.16, note: 'ch5 under 1 pct' });
place({ atSec: phraseTime('ch5', 'NIF proved ignition works'), file: 'pop-soft.flac', gainDb: -11.5, pan: -0.3, note: 'ch5 nif proved check' });
place({ atSec: phraseTime('ch5', 'rapid-fire power plant is a steeper climb'), file: 'servo-arm.flac', gainDb: -11, durSec: 0.85, fadeOutSec: 0.35, pan: 0.3, note: 'ch5 steeper climb' });

place({ atSec: phraseTime('ch5', 'Second, confirmed magnetic experiments'), file: 'relay-click.flac', gainDb: -10, durSec: 0.28, note: 'ch5 magnetic milestones enter' });
place({ atSec: phraseTime('ch5', 'sixty-nine megajoules of fusion heat over five seconds'), file: 'glass-ting.flac', gainDb: -8, durSec: 1.3, fadeOutSec: 0.45, pan: -0.3, note: 'ch5 jet 69 MJ' });
place({ atSec: phraseTime('ch5', 'roughly one grain of sand'), file: 'pop-soft.flac', gainDb: -11.5, pan: -0.3, note: 'ch5 grain of sand badge' });
place({ atSec: phraseTime('ch5', 'one thousand sixty-six seconds, nearly eighteen minutes'), file: 'glass-ting.flac', gainDb: -8, durSec: 1.35, fadeOutSec: 0.45, pan: 0.3, note: 'ch5 east 1066s' });
place({ atSec: phraseTime('ch5', "France's ITER reactor is building a giant magnetic bottle"), file: 'whoosh-deep.flac', gainDb: -12, skipSec: 0.1, durSec: 1.35, fadeOutSec: 0.5, pan: -0.3, note: 'ch5 iter card' });
place({ atSec: phraseTime('ch5', 'Compact reactors like SPARC in Massachusetts'), file: 'electric-zap.flac', gainDb: -10.5, durSec: 0.22, pan: 0.3, note: 'ch5 sparc card' });

place({ atSec: phraseTime('ch5', 'Still, three tough hurdles remain'), file: 'sonar-ping.flac', gainDb: -11.5, durSec: 1.25, fadeOutSec: 0.45, note: 'ch5 three hurdles intro' });
place({ atSec: phraseTime('ch5', 'Taming sudden instabilities that hit walls in milliseconds'), file: 'electric-spark-crackle.flac', gainDb: -11.5, skipSec: 0.015, durSec: 0.9, fadeOutSec: 0.4, note: 'ch5 hurdle 1 instabilities' });
place({ atSec: phraseTime('ch5', 'Building armor for relentless neutrons while breeding scarce tritium fuel'), file: 'padlock-close.flac', gainDb: -11, durSec: 0.32, note: 'ch5 hurdle 2 neutron armor' });
place({ atSec: phraseTime('ch5', 'turning lab pulses into affordable round-the-clock power'), file: 'relay-click.flac', gainDb: -10, durSec: 0.28, note: 'ch5 hurdle 3 round clock power' });

place({ atSec: phraseTime('ch5', 'bring it all together'), file: 'whoosh-deep.flac', gainDb: -12, skipSec: 0.1, durSec: 1.3, fadeOutSec: 0.45, note: 'ch5 4-anchor recap enter' });
place({ atSec: phraseTime('ch5', 'bounce like balls on a billiard table'), file: 'tile-clicks.flac', gainDb: -12, durSec: 0.85, fadeOutSec: 0.35, pan: -0.3, note: 'ch5 anchor 1 billiard' });
place({ atSec: phraseTime('ch5', 'cloak charges like a crowded room and ripple as one'), file: 'sonar-ping.flac', gainDb: -11.5, durSec: 1.25, fadeOutSec: 0.45, pan: 0.3, note: 'ch5 anchor 2 crowded room' });
place({ atSec: phraseTime('ch5', 'ping-pong collisions give you cold plasma'), file: 'pop-soft.flac', gainDb: -11.5, pan: -0.3, note: 'ch5 anchor 3 ping-pong' });
place({ atSec: phraseTime('ch5', 'slide like beads on invisible wires'), file: 'electric-spark-crackle.flac', gainDb: -11.5, skipSec: 0.015, durSec: 0.95, fadeOutSec: 0.4, pan: 0.3, note: 'ch5 anchor 4 beads wires' });

place({ atSec: phraseTime('ch5', 'Solid ground, oceans, and air feel normal'), file: 'whoosh-deep.flac', gainDb: -12, skipSec: 0.1, durSec: 1.35, fadeOutSec: 0.5, note: 'ch5 earth oasis zoom' });
place({ atSec: phraseTime('ch5', 'Climb sixty kilometers up, and our quiet oasis ends'), file: 'whoosh-fast.flac', gainDb: -11.5, durSec: 0.45, note: 'ch5 oasis shrinks' });
place({ atSec: phraseTime('ch5', 'We are the rare exception'), file: 'impact-deep.flac', gainDb: -9.5, durSec: 1.5, fadeOutSec: 0.6, note: 'ch5 rare exception boom' });

place({ atSec: phraseTime('ch5', 'Pick A or B in the comments'), file: 'sonar-ping.flac', gainDb: -11.5, durSec: 1.2, fadeOutSec: 0.45, note: 'ch5 ab fork cue' });
place({ atSec: phraseTime('ch5', 'Magnetic bottles, like tokamaks or stellarators'), file: 'pop-soft.flac', gainDb: -11, pan: -0.35, note: 'ch5 option A card' });
place({ atSec: phraseTime('ch5', 'Rapid-fire laser ignition will cross the finish line first'), file: 'pop-soft.flac', gainDb: -11, pan: 0.35, note: 'ch5 option B card' });
place({ atSec: phraseTime('ch5', 'Drop A or B below and tell me why'), file: 'relay-click.flac', gainDb: -10.5, durSec: 0.25, note: 'ch5 drop ab pill' });
place({ atSec: phraseTime('ch5', 'hit subscribe for the next deep dive'), file: 'pop-soft.flac', gainDb: -10, note: 'ch5 subscribe button click' });
place({ atSec: phraseTime('ch5', 'hit subscribe for the next deep dive', 0.12), file: 'glass-ting.flac', gainDb: -7.5, durSec: 1.4, fadeOutSec: 0.5, note: 'ch5 subscribe chime' });

// -2.0 dB global trim + soft knee + voice-aware lookahead True-Peak guard (<= -1.0 dBTP combined)
const globalScale = Math.pow(10, -2.0 / 20);
const knee = 0.56;
const sfxCeiling = Math.pow(10, -5.0 / 20);
let maxBefore = 0;
for (let i = 0; i < mixBuf.length; i++) {
  const x = mixBuf[i] * globalScale;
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
  ['-v', 'error', '-i', path.join(PLASMA_DIR, 'voiceover.wav'), '-f', 'f32le', '-ac', '1', '-ar', String(SR), '-'],
  { maxBuffer: 512 * 1024 * 1024 },
);
const voxMono = new Float32Array(voxRaw.buffer, voxRaw.byteOffset, voxRaw.byteLength / 4);
const combinedCap = Math.pow(10, -2.3 / 20);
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

fs.mkdirSync(path.join(ROOT, 'temp'), { recursive: true });
const rawTmp = path.join(ROOT, 'temp', 'plasma-sfx-f32.raw');
const outFlac = path.join(PLASMA_DIR, 'sfx.flac');
fs.writeFileSync(rawTmp, Buffer.from(mixBuf.buffer, mixBuf.byteOffset, mixBuf.byteLength));
execFileSync(
  'ffmpeg',
  ['-hide_banner', '-loglevel', 'error', '-y', '-f', 'f32le', '-ar', String(SR), '-ac', '2', '-i', rawTmp, '-c:a', 'flac', '-compression_level', '8', outFlac],
  { stdio: 'inherit' },
);
fs.unlinkSync(rawTmp);

cues.sort((a, b) => a.t - b.t);
fs.writeFileSync(
  path.join(PLASMA_DIR, 'sfx-cues.json'),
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
console.log(`Built public/plasma/sfx.flac (${flacMb} MB), ${cues.length} SFX placements.`);
console.log('Asset usage counts:', usageCounts);
