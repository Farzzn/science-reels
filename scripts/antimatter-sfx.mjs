// Builds the deterministic, voice-synced 48 kHz stereo SFX mix (public/antimatter/sfx.flac)
// from CC0 cstack Freesound SFX assets (assets/cstack-sfx/) anchored to words.json & timings.json.
import fs from 'node:fs';
import path from 'node:path';
import { execFileSync } from 'node:child_process';

const ROOT = process.cwd();
const AM_DIR = path.join(ROOT, 'public', 'antimatter');
const SFX_DIR = path.join(ROOT, 'assets', 'cstack-sfx');
const SR = 48000;
const FPS = 30;

const TIMINGS = JSON.parse(fs.readFileSync(path.join(AM_DIR, 'timings.json'), 'utf8'));
const WORDS = JSON.parse(fs.readFileSync(path.join(AM_DIR, 'words.json'), 'utf8'));
const CATALOG = JSON.parse(fs.readFileSync(path.join(SFX_DIR, 'catalog.json'), 'utf8'));
const catalogByFile = new Map(CATALOG.map((c) => [c.file, c]));

const norm = (s) =>
  s
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/[’']/g, "'")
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

// Frame-exact helper matching makeAmCue() math in TSX components
const relFrame = (ch, phrase, offsetSec = 0) =>
  Math.round((phraseTime(ch, phrase, offsetSec) - chStart(ch)) * FPS);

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
    if (nIn > 0 && i < nIn) {
      env *= 0.5 - 0.5 * Math.cos((Math.PI * i) / nIn);
    }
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

// Helper for full-body annihilation / explosion booms (sub-bass + mid crunch so phones hear it clearly)
const placeBoom = (atSec, note, strength = 0) => {
  place({
    atSec,
    file: 'impact-deep.flac',
    gainDb: -5.2 + strength,
    durSec: 2.2,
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

// ---------------- Chapter 0: The Textbook Lie ----------------
place({ atSec: chStart('ch0') + 0.35, file: 'whoosh-fast.flac', gainDb: -13.5, durSec: 0.38, note: 'ch0 prism reveal' });
place({ atSec: phraseTime('ch0', 'Flip the electric charge'), file: 'relay-click.flac', gainDb: -12, durSec: 0.28, note: 'ch0 switch flip' });
place({ atSec: phraseTime('ch0', 'It sounds clean', 0.12), file: 'pop-soft.flac', gainDb: -12, note: 'ch0 CLEAN badge' });
place({ atSec: phraseTime('ch0', 'It sounds tidy', 0.12), file: 'pop-soft.flac', gainDb: -12, note: 'ch0 TIDY badge' });
place({ atSec: phraseTime('ch0', 'misses the real mystery'), file: 'blade-slice.flac', gainDb: -10.5, skipSec: 0.14, durSec: 0.48, note: 'ch0 textbook crack' });
place({ atSec: phraseTime('ch0', 'nineteen fifty-six'), file: 'rubber-stamp.flac', gainDb: -8.5, durSec: 0.42, note: 'ch0 1956 Berkeley stamp' });
placeBoom(phraseTime('ch0', 'violently annihilate', 0.73), 'ch0 neutron-antineutron annihilation');
place({ atSec: phraseTime('ch0', 'three smaller building blocks called quarks'), file: 'whoosh-deep.flac', gainDb: -13, skipSec: 0.12, durSec: 1.4, fadeOutSec: 0.5, note: 'ch0 quark zoom' });
place({ atSec: phraseTime('ch0', 'square root'), file: 'impact-deep.flac', gainDb: -8.5, durSec: 1.6, fadeOutSec: 0.7, note: 'ch0 1928 sqrt weight' });
place({ atSec: phraseTime('ch0', 'nineteen twenty-eight'), file: 'glass-ting.flac', gainDb: -6.5, durSec: 1.4, fadeOutSec: 0.5, note: 'ch0 1928 ping' });

// ---------------- Chapter 1: 1928 Square-Root Accident ----------------
place({ atSec: phraseTime('ch1', 'particle starts moving'), file: 'whoosh-fast.flac', gainDb: -13, durSec: 0.38, note: 'ch1 moving frame' });
place({ atSec: phraseTime('ch1', 'E squared equals'), file: 'glass-ting.flac', gainDb: -7, durSec: 1.3, fadeOutSec: 0.5, note: 'ch1 E^2 equation' });
place({ atSec: phraseTime('ch1', 'plus E, and minus E'), file: 'blade-slice.flac', gainDb: -11, skipSec: 0.14, durSec: 0.48, note: 'ch1 ±E split' });
place({ atSec: phraseTime('ch1', 'crossed out the negative root'), file: 'blade-slice.flac', gainDb: -10.5, skipSec: 0.14, durSec: 0.48, pan: 0.2, note: 'ch1 X crossout' });
place({ atSec: phraseTime('ch1', 'nineteen twenty-eight'), file: 'rubber-stamp.flac', gainDb: -9, durSec: 0.42, note: 'ch1 1928 Dirac' });
place({ atSec: phraseTime('ch1', 'breathtaking new equation'), file: 'glass-ting.flac', gainDb: -6.5, durSec: 1.5, fadeOutSec: 0.6, note: 'ch1 Dirac Eq' });
place({ atSec: phraseTime('ch1', 'spin and magnetism'), file: 'electric-zap.flac', gainDb: -12, durSec: 0.22, note: 'ch1 emergent spin' });
place({ atSec: phraseTime('ch1', 'one terrifying catch'), file: 'impact-deep.flac', gainDb: -7.5, durSec: 1.7, fadeOutSec: 0.7, note: 'ch1 catch rumble' });
place({ atSec: phraseTime('ch1', 'collapsing all of matter'), file: 'whoosh-deep.flac', gainDb: -12, skipSec: 0.12, durSec: 1.6, fadeOutSec: 0.6, note: 'ch1 cascade plunge' });
place({ atSec: phraseTime('ch1', 'collapsing all of matter', 0.2), file: 'electric-spark-crackle.flac', gainDb: -11, skipSec: 0.02, durSec: 1.1, fadeOutSec: 0.45, note: 'ch1 cascade flashes' });

// ---------------- Chapter 2: Dirac's Gamble & 1932 Catch ----------------
place({ atSec: phraseTime('ch2', 'dead wrong'), file: 'blade-slice.flac', gainDb: -11, skipSec: 0.14, durSec: 0.48, note: 'ch2 crisis strike' });
place({ atSec: phraseTime('ch2', 'nineteen twenty-nine'), file: 'rubber-stamp.flac', gainDb: -9, durSec: 0.42, note: 'ch2 1929 stamp' });
place({ atSec: phraseTime('ch2', 'nearly two thousand times heavier'), file: 'vault-clank.flac', gainDb: -10.5, durSec: 0.65, fadeOutSec: 0.3, note: 'ch2 mass scale slam' });
place({ atSec: phraseTime('ch2', 'May of nineteen thirty-one'), file: 'card-riffle.flac', gainDb: -8, durSec: 1.0, fadeOutSec: 0.35, note: 'ch2 1931 paper pages' });
place({ atSec: phraseTime('ch2', 'May of nineteen thirty-one', 0.35), file: 'rubber-stamp.flac', gainDb: -9.5, durSec: 0.4, note: 'ch2 archive stamp' });
place({ atSec: phraseTime('ch2', 'August second, nineteen thirty-two', 0.45), file: 'dslr-shutter.flac', gainDb: -7.5, durSec: 0.38, note: 'ch2 cloud chamber plate' });
place({ atSec: phraseTime('ch2', 'bending the wrong way'), file: 'electric-zap.flac', gainDb: -10.5, durSec: 0.22, note: 'ch2 curved track zap' });
place({ atSec: phraseTime('ch2', 'named it the positron'), file: 'glass-ting.flac', gainDb: -6.5, durSec: 1.6, fadeOutSec: 0.6, note: 'ch2 positron confirm' });

// ---------------- Chapter 3: Picture 1 — The Dirac Sea ----------------
place({ atSec: phraseTime('ch3', 'known as the Dirac Sea'), file: 'whoosh-fast.flac', gainDb: -13.5, durSec: 0.38, note: 'ch3 Picture 1 spotlight' });
place({ atSec: phraseTime('ch3', 'Remember why atoms were supposed to collapse'), file: 'whoosh-deep.flac', gainDb: -13.5, skipSec: 0.12, durSec: 1.4, fadeOutSec: 0.5, note: 'ch3 recall ladder' });
place({ atSec: phraseTime('ch3', 'bottomless ocean'), file: 'water-plunge.flac', gainDb: -6, skipSec: 0.18, durSec: 1.45, fadeOutSec: 0.5, note: 'ch3 ocean plunge' });
place({ atSec: phraseTime('ch3', 'bottomless ocean', 0.2), file: 'underwater-deep.flac', gainDb: -31, durSec: 25.0, fadeInSec: 1.6, fadeOutSec: 2.2, note: 'ch3 Dirac Sea subtle bed' });
place({ atSec: phraseTime('ch3', 'cannot fall down'), file: 'padlock-close.flac', gainDb: -11, durSec: 0.3, note: 'ch3 Pauli lock' });
place({ atSec: phraseTime('ch3', 'high-energy gamma ray'), file: 'electric-zap.flac', gainDb: -10.5, durSec: 0.22, note: 'ch3 gamma strike' });
place({ atSec: phraseTime('ch3', 'left behind an empty hole'), file: 'bubbles-burst.flac', gainDb: -11, durSec: 1.45, fadeOutSec: 0.45, note: 'ch3 rising empty bubble' });
placeBoom(phraseTime('ch3', 'drops back down to fill', 0.8), 'ch3 Dirac Sea hole annihilation', -0.5);
place({ atSec: phraseTime('ch3', 'particles called bosons'), file: 'tile-clicks.flac', gainDb: -11.5, durSec: 1.5, fadeOutSec: 0.4, note: 'ch3 bosons cramming' });

// ---------------- Chapter 4: Picture 2 — Moving Backward in Time ----------------
place({ atSec: chStart('ch4') + 0.3, file: 'whoosh-fast.flac', gainDb: -14, durSec: 0.38, note: 'ch4 axes open' });
place({ atSec: phraseTime('ch4', 'flip the flow of time'), file: 'blade-slice.flac', gainDb: -10.5, skipSec: 0.14, durSec: 0.48, note: 'ch4 time arrow flip' });
place({ atSec: phraseTime('ch4', 'high-energy photon suddenly splits'), file: 'electric-zap.flac', gainDb: -10.5, durSec: 0.22, note: 'ch4 pair creation' });
placeBoom(phraseTime('ch4', 'flash of light'), 'ch4 spacetime annihilation vertex', -1.0);
place({ atSec: phraseTime('ch4', 'three separate particles'), file: 'clock-tick.flac', gainDb: -9, durSec: 3.1, fadeOutSec: 0.45, note: 'ch4 time slice scanner ticks' });
place({ atSec: phraseTime('ch4', 'bounces backward in time'), file: 'whoosh-fast.flac', gainDb: -12, durSec: 0.38, note: 'ch4 backward trace turn' });
place({ atSec: phraseTime('ch4', 'late-night phone calls'), file: 'phone-vibrate-wood.flac', gainDb: -17.5, durSec: 1.25, fadeOutSec: 0.3, note: 'ch4 Wheeler 1940 call' });
place({ atSec: phraseTime('ch4', 'same electron'), file: 'tile-clicks.flac', gainDb: -12, durSec: 1.6, fadeOutSec: 0.5, note: 'ch4 zigzag cosmos web' });
place({ atSec: phraseTime('ch4', 'as many positrons'), file: 'impact-deep.flac', gainDb: -8, durSec: 1.6, fadeOutSec: 0.7, note: 'ch4 50/50 catch' });

// ---------------- Chapter 5: What Really Happens in Annihilation ----------------
place({ atSec: phraseTime('ch5', 'Real physics'), file: 'blade-slice.flac', gainDb: -11, skipSec: 0.14, durSec: 0.48, note: 'ch5 sci-fi myth strike' });
place({ atSec: phraseTime('ch5', 'fleeting miniature orbit'), file: 'whoosh-deep.flac', gainDb: -13, skipSec: 0.12, durSec: 1.6, fadeOutSec: 0.55, note: 'ch5 positronium orbit' });
placeBoom(phraseTime('ch5', 'rest mass converts straight', 0.55), 'ch5 100% E=mc2 annihilation', 0.4);
place({ atSec: phraseTime('ch5', 'five hundred eleven'), file: 'glass-ting.flac', gainDb: -7, durSec: 1.3, fadeOutSec: 0.45, note: 'ch5 511 keV readout' });
place({ atSec: phraseTime('ch5', 'single photon racing away'), file: 'padlock-close.flac', gainDb: -10.5, durSec: 0.3, note: 'ch5 forbidden single photon' });
place({ atSec: phraseTime('ch5', 'two identical'), file: 'electric-zap.flac', gainDb: -10.5, pan: -0.55, durSec: 0.22, note: 'ch5 photon left' });
place({ atSec: phraseTime('ch5', 'two identical', 0.14), file: 'electric-zap.flac', gainDb: -10.5, pan: 0.55, durSec: 0.22, note: 'ch5 photon right' });
place({ atSec: phraseTime('ch5', 'dead-opposite directions'), file: 'glass-ting.flac', gainDb: -7, durSec: 1.35, fadeOutSec: 0.5, note: 'ch5 momentum zero chime' });
placeBoom(phraseTime('ch5', 'unstable particles called pions'), 'ch5 proton-antiproton quark shatter', 0.2);
place({ atSec: phraseTime('ch5', 'proton and an antiproton', 0.3), file: 'whoosh-fast.flac', gainDb: -13, durSec: 0.38, note: 'ch5 nucleon collision' });
place({ atSec: phraseTime('ch5', 'muons, and ghostly neutrinos'), file: 'wing-flutter.flac', gainDb: -9, skipSec: 0.12, durSec: 1.55, fadeOutSec: 0.5, note: 'ch5 neutrino scatter' });

// ---------------- Chapter 6: PET Scans & CERN 2023 Gravity Drop ----------------
place({ atSec: phraseTime('ch6', 'PET scan'), file: 'relay-click.flac', gainDb: -11.5, durSec: 0.28, note: 'ch6 PET ring lock' });
place({ atSec: phraseTime('ch6', 'release real positrons'), file: 'pop-soft.flac', gainDb: -11.5, note: 'ch6 positron emit' });
place({ atSec: phraseTime('ch6', 'two back-to-back'), file: 'electric-zap.flac', gainDb: -11, durSec: 0.22, note: 'ch6 PET 2gamma emission' });
place({ atSec: phraseTime('ch6', 'hidden tumor'), file: 'sonar-ping.flac', gainDb: -10.5, durSec: 1.65, fadeOutSec: 0.55, note: 'ch6 tumor pinpointed' });
place({ atSec: phraseTime('ch6', 'fall down in gravity'), file: 'whoosh-fast.flac', gainDb: -12.5, durSec: 0.38, note: 'ch6 orb moves down' });
place({ atSec: phraseTime('ch6', 'antigravity and fall up'), file: 'whoosh-fast.flac', gainDb: -12.5, durSec: 0.38, note: 'ch6 orb moves up' });
place({ atSec: phraseTime('ch6', 'antimatter explodes'), file: 'vault-clank.flac', gainDb: -12.5, durSec: 0.35, fadeOutSec: 0.15, note: 'ch6 chamber lock' });

// Compute exact frame-locked impact moment matching Chapter6RealWorld.tsx
const fCern = relFrame('ch6', 'physicists at CERN');
const fFallDownQ = relFrame('ch6', 'fall down in gravity');
const fAntigravUpQ = relFrame('ch6', 'antigravity and fall up');
const fExplodes = relFrame('ch6', 'antimatter explodes');
const fWalls = relFrame('ch6', 'touches container walls');
const fSept2023 = relFrame('ch6', 'September of twenty twenty-three');
const fDownEnd = Math.max(fCern + 20, fFallDownQ) + 36;
const fUpEnd = Math.max(fDownEnd + 10, fAntigravUpQ) + 38;
const fExplodeStart = Math.max(fUpEnd + 10, fExplodes);
const fImpact = Math.max(fExplodeStart + 26, Math.min(fSept2023 - 18, fWalls + 2));
const cernWallExplosionSec = chStart('ch6') + fImpact / FPS;

placeBoom(cernWallExplosionSec, 'ch6 CERN wall-contact antimatter explosion', 0.8);
place({
  atSec: cernWallExplosionSec,
  file: 'vault-clank.flac',
  gainDb: -10.5,
  durSec: 0.45,
  fadeOutSec: 0.2,
  note: 'ch6 wall impact metallic thud',
});

place({ atSec: phraseTime('ch6', 'September of twenty twenty-three'), file: 'rubber-stamp.flac', gainDb: -9, durSec: 0.42, note: 'ch6 ALPHA-g 2023' });
place({ atSec: phraseTime('ch6', 'lowered the magnetic fields'), file: 'relay-click.flac', gainDb: -11.5, durSec: 0.3, note: 'ch6 coils lowered' });
place({ atSec: phraseTime('ch6', 'fell straight downward', 0.25), file: 'glass-ting.flac', gainDb: -6, durSec: 1.5, fadeOutSec: 0.55, note: 'ch6 verdict +1g chime' });

// ---------------- Chapter 7: The Unsolved Cosmic Murder Mystery ----------------
place({ atSec: phraseTime('ch7', 'rewind the clock'), file: 'clock-tick.flac', gainDb: -9, durSec: 3.1, fadeOutSec: 0.45, note: 'ch7 13.8B-year rewind' });
place({ atSec: phraseTime('ch7', 'scorching primordial plasma'), file: 'whoosh-deep.flac', gainDb: -12, skipSec: 0.12, durSec: 1.8, fadeOutSec: 0.6, note: 'ch7 Big Bang bloom' });
place({ atSec: phraseTime('ch7', 'scorching primordial plasma', 0.2), file: 'impact-deep.flac', gainDb: -7, durSec: 1.9, fadeOutSec: 0.8, note: 'ch7 primordial weight' });
placeBoom(phraseTime('ch7', 'annihilated completely back into light', 0.45), 'ch7 50/50 early-universe annihilation', -0.2);
place({ atSec: phraseTime('ch7', 'here we are'), file: 'glass-ting.flac', gainDb: -6.5, durSec: 1.6, fadeOutSec: 0.6, note: 'ch7 YET HERE WE ARE' });
place({ atSec: phraseTime('ch7', 'nineteen sixty-seven'), file: 'rubber-stamp.flac', gainDb: -9, durSec: 0.42, note: 'ch7 1967 Sakharov' });
place({ atSec: phraseTime('ch7', 'billion times too weak'), file: 'padlock-close.flac', gainDb: -10.5, durSec: 0.3, note: 'ch7 CP deficit lock' });
place({ atSec: phraseTime('ch7', 'Planck satellite'), file: 'sonar-ping.flac', gainDb: -10.5, durSec: 1.7, fadeOutSec: 0.6, note: 'ch7 Planck CMB probe' });
place({ atSec: phraseTime('ch7', 'Planck satellite', 0.4), file: 'radio-static.flac', gainDb: -32, durSec: 15.0, fadeInSec: 1.6, fadeOutSec: 2.0, note: 'ch7 subtle CMB echo bed' });
place({ atSec: phraseTime('ch7', 'one billion and one matter particles'), file: 'tile-clicks.flac', gainDb: -11.5, durSec: 1.6, fadeOutSec: 0.45, note: 'ch7 1B+1 vs 1B tally' });
placeBoom(phraseTime('ch7', 'billion pairs annihilated', 0.15), 'ch7 greatest flash of fire in cosmic history', 0.5);
place({ atSec: phraseTime('ch7', 'Every galaxy'), file: 'glass-ting.flac', gainDb: -6, durSec: 1.8, fadeOutSec: 0.7, note: 'ch7 galaxy bloom shimmer' });
place({ atSec: phraseTime('ch7', 'hit subscribe'), file: 'pop-soft.flac', gainDb: -12, note: 'ch7 subscribe card' });
place({ atSec: phraseTime('ch7', 'hit subscribe', 0.25), file: 'glass-ting.flac', gainDb: -7, durSec: 1.6, fadeOutSec: 0.6, note: 'ch7 outro chime' });

// Apply -2.0 dB global SFX trim + smooth voice-aware lookahead peak guard so combined
// voiceover.wav (-1.3 dBFS peak) + sfx.flac always stays <= -1.0 dBTP without clipping.
const globalScale = Math.pow(10, -2.0 / 20);
const knee = 0.56;
const sfxCeiling = Math.pow(10, -5.0 / 20); // ~0.562 per-channel SFX ceiling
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

// Read mono voiceover.wav resampled to 48 kHz and enforce combined sample+headroom cap
const voxRaw = execFileSync(
  'ffmpeg',
  ['-v', 'error', '-i', path.join(AM_DIR, 'voiceover.wav'), '-f', 'f32le', '-ac', '1', '-ar', String(SR), '-'],
  { maxBuffer: 256 * 1024 * 1024 },
);
const voxMono = new Float32Array(voxRaw.buffer, voxRaw.byteOffset, voxRaw.byteLength / 4);
const combinedCap = Math.pow(10, -1.2 / 20); // 0.871 linear -> combined True Peak <= -1.0 dBTP
const lookahead = Math.round(0.004 * SR);
const reqGain = new Float32Array(totalSamples);
reqGain.fill(1);
for (let i = 0; i < totalSamples; i++) {
  const vAbs = i < voxMono.length ? Math.abs(voxMono[i]) : 0;
  const sMax = Math.max(Math.abs(mixBuf[i * 2]), Math.abs(mixBuf[i * 2 + 1]));
  if (vAbs + sMax > combinedCap && sMax > 1e-6) {
    reqGain[i] = Math.max(0.05, (combinedCap - vAbs) / sMax);
  }
}
// Minimum over lookahead window + smooth attack/release envelope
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
  // Final hard safety guarantee against instantaneous combined overshoot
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

// Convert stereo Float32 -> Int16 PCM WAV in temp/, then encode lossless FLAC public/antimatter/sfx.flac
fs.mkdirSync(path.join(ROOT, 'temp'), { recursive: true });
const rawTmp = path.join(ROOT, 'temp', 'antimatter-sfx-f32.raw');
const outFlac = path.join(AM_DIR, 'sfx.flac');
fs.writeFileSync(rawTmp, Buffer.from(mixBuf.buffer, mixBuf.byteOffset, mixBuf.byteLength));
execFileSync(
  'ffmpeg',
  ['-hide_banner', '-loglevel', 'error', '-y', '-f', 'f32le', '-ar', String(SR), '-ac', '2', '-i', rawTmp, '-c:a', 'flac', '-compression_level', '8', outFlac],
  { stdio: 'inherit' },
);
fs.unlinkSync(rawTmp);

cues.sort((a, b) => a.t - b.t);
fs.writeFileSync(
  path.join(AM_DIR, 'sfx-cues.json'),
  JSON.stringify(
    {
      totalSec: TIMINGS.total,
      cernWallExplosionSec: +cernWallExplosionSec.toFixed(3),
      cernWallExplosionFrame: fImpact + Math.round(chStart('ch6') * FPS),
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
console.log(`Built public/antimatter/sfx.flac (${flacMb} MB), ${cues.length} SFX placements across 8 chapters.`);
console.log(`CERN 15:11 wall explosion anchored at t=${cernWallExplosionSec.toFixed(3)}s (abs f=${fImpact + Math.round(chStart('ch6') * FPS)}).`);
console.log('Asset usage counts:', usageCounts);
