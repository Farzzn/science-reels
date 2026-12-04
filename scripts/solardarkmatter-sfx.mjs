// Builds the deterministic, voice-synced 48 kHz stereo SFX mix (public/solardarkmatter/sfx.flac)
// from CC0 cstack Freesound SFX assets (assets/cstack-sfx/) anchored to words.json & timings.json.
import fs from 'node:fs';
import path from 'node:path';
import { execFileSync } from 'node:child_process';

const ROOT = process.cwd();
const SDM_DIR = path.join(ROOT, 'public', 'solardarkmatter');
const SFX_DIR = path.join(ROOT, 'assets', 'cstack-sfx');
const SR = 48000;

const TIMINGS = JSON.parse(fs.readFileSync(path.join(SDM_DIR, 'timings.json'), 'utf8'));
const WORDS = JSON.parse(fs.readFileSync(path.join(SDM_DIR, 'words.json'), 'utf8'));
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

// ---------------- Chapter 0 (Mountain Plunge, Xenon Bump, Nobel, Floodlight & 4 Steps) ----------------
place({ atSec: chStart('ch0') + 0.35, file: 'whoosh-fast.flac', gainDb: -14, durSec: 0.38, note: 'ch0 40yr mountain sweep' });
place({ atSec: phraseTime('ch0', 'dig a cavern'), file: 'whoosh-deep.flac', gainDb: -12, skipSec: 0.1, durSec: 1.4, fadeOutSec: 0.5, note: 'ch0 1-mile rock plunge' });
place({ atSec: phraseTime('ch0', 'bump into an atom'), file: 'glass-ting.flac', gainDb: -7, durSec: 1.25, fadeOutSec: 0.45, note: 'ch0 xenon atom recoil' });
place({ atSec: phraseTime('ch0', 'twenty twenty-six Nobel'), file: 'rubber-stamp.flac', gainDb: -8.5, durSec: 0.42, note: 'ch0 Oct 2026 Nobel stamp' });
place({ atSec: phraseTime('ch0', 'IceCube'), file: 'sonar-ping.flac', gainDb: -11, durSec: 1.6, fadeOutSec: 0.55, note: 'ch0 IceCube ping' });
place({ atSec: phraseTime('ch0', 'point it at the biggest'), file: 'whoosh-deep.flac', gainDb: -12.5, skipSec: 0.12, durSec: 1.4, fadeOutSec: 0.5, note: 'ch0 Sun reveal' });
place({ atSec: phraseTime('ch0', 'pause right there'), file: 'relay-click.flac', gainDb: -10, durSec: 0.3, note: 'ch0 PAUSE freeze click' });
place({ atSec: phraseTime('ch0', 'sixty-five billion'), file: 'tile-clicks.flac', gainDb: -12.5, durSec: 1.5, fadeOutSec: 0.45, note: 'ch0 65B fingertip stream' });
place({ atSec: phraseTime('ch0', 'stadium floodlight'), file: 'whoosh-deep.flac', gainDb: -12, skipSec: 0.1, durSec: 1.4, fadeOutSec: 0.5, note: 'ch0 floodlight glare' });
place({ atSec: phraseTime('ch0', 'turns completely pitch-black'), file: 'relay-click.flac', gainDb: -10.5, durSec: 0.32, note: 'ch0 pitch-black filter' });
place({ atSec: phraseTime('ch0', 'First how a giant ball'), file: 'pop-soft.flac', gainDb: -11.5, note: 'ch0 roadmap step 1' });
place({ atSec: phraseTime('ch0', 'Second why sixty-five billion'), file: 'pop-soft.flac', gainDb: -11.5, note: 'ch0 roadmap step 2' });
place({ atSec: phraseTime('ch0', 'Third how physicists use'), file: 'pop-soft.flac', gainDb: -11.5, note: 'ch0 roadmap step 3' });
place({ atSec: phraseTime('ch0', 'And fourth why finding nothing'), file: 'pop-soft.flac', gainDb: -11.5, note: 'ch0 roadmap step 4' });

// ---------------- Chapter 1 (Milky Way, USA 220 km/s, Empty Bowl -> Bumper Trap, 4.6B Yrs) ----------------
place({ atSec: phraseTime('ch1', 'five to one'), file: 'whoosh-deep.flac', gainDb: -13, skipSec: 0.12, durSec: 1.5, fadeOutSec: 0.55, note: 'ch1 Milky Way 5x halo' });
place({ atSec: phraseTime('ch1', 'two hundred twenty kilometers'), file: 'whoosh-fast.flac', gainDb: -13, durSec: 0.38, note: 'ch1 220 km/s USA sprint' });
place({ atSec: phraseTime('ch1', 'through your room'), file: 'tile-clicks.flac', gainDb: -16, durSec: 1.15, fadeOutSec: 0.45, note: 'ch1 room dark-matter rain' });
place({ atSec: phraseTime('ch1', 'glass marble'), file: 'glass-ting.flac', gainDb: -7.5, durSec: 1.3, fadeOutSec: 0.5, note: 'ch1 empty glass bowl reveal' });
place({ atSec: phraseTime('ch1', 'rubber pinball bumper'), file: 'pop-soft.flac', gainDb: -10.5, note: 'ch1 bumper drop' });
place({ atSec: phraseTime('ch1', 'grazing that bumper'), file: 'glass-ting.flac', gainDb: -7, durSec: 1.25, fadeOutSec: 0.45, note: 'ch1 bumper deflection hit' });
place({ atSec: phraseTime('ch1', 'grazes just one hydrogen'), file: 'electric-zap.flac', gainDb: -11.5, durSec: 0.22, note: 'ch1 hydrogen nucleus graze' });
place({ atSec: phraseTime('ch1', 'snaps shut into a trap'), file: 'padlock-close.flac', gainDb: -9.5, durSec: 0.32, note: 'ch1 trap lock' });
place({ atSec: phraseTime('ch1', 'four-point-six billion years'), file: 'clock-tick.flac', gainDb: -9, durSec: 3.1, fadeOutSec: 0.45, note: 'ch1 4.6B yr epoch sweep' });

// ---------------- Chapter 2 (Bull's-Eye Annihilation, Pinball Room & Ghost Neutrinos) ----------------
place({ atSec: phraseTime('ch2', "tiny bull's-eye"), file: 'whoosh-deep.flac', gainDb: -12.5, skipSec: 0.1, durSec: 1.3, fadeOutSec: 0.5, note: 'ch2 core bullseye squeeze' });
placeBoom(phraseTime('ch2', 'collide head-on and annihilate'), 'ch2 WIMP core annihilation', 0.3);
place({ atSec: phraseTime('ch2', 'balance called equilibrium'), file: 'glass-ting.flac', gainDb: -7.5, durSec: 1.4, fadeOutSec: 0.5, note: 'ch2 equilibrium chime' });
place({ atSec: phraseTime('ch2', 'No and here is why'), file: 'relay-click.flac', gainDb: -10, durSec: 0.3, note: 'ch2 telescope objection rejected' });
place({ atSec: phraseTime('ch2', 'solid steel pinball bumpers'), file: 'vault-clank.flac', gainDb: -11.5, durSec: 0.55, fadeOutSec: 0.25, note: 'ch2 steel pinball chamber' });
place({ atSec: phraseTime('ch2', 'smacks a bumper'), file: 'tile-clicks.flac', gainDb: -10.5, durSec: 2.1, fadeOutSec: 0.5, note: 'ch2 pinball bumper ricochets' });
place({ atSec: phraseTime('ch2', 'density of liquid water'), file: 'impact-deep.flac', gainDb: -8.5, durSec: 1.6, fadeOutSec: 0.65, note: 'ch2 plasma crush' });
place({ atSec: phraseTime('ch2', 'hundred thousand years'), file: 'clock-tick.flac', gainDb: -11, durSec: 2.8, fadeOutSec: 0.5, note: 'ch2 100k yr sunlight stagger' });
place({ atSec: phraseTime('ch2', 'trapped behind the walls'), file: 'padlock-close.flac', gainDb: -10, durSec: 0.32, note: 'ch2 stellar wall lock' });
place({ atSec: phraseTime('ch2', 'Neutrinos.'), file: 'electric-zap.flac', gainDb: -10.5, durSec: 0.22, note: 'ch2 neutrino reveal zap' });
place({ atSec: phraseTime('ch2', 'Neutrinos.', 0.04), file: 'whoosh-fast.flac', gainDb: -12.5, durSec: 0.38, note: 'ch2 neutrino reveal whoosh' });
place({ atSec: phraseTime('ch2', 'empty glass'), file: 'glass-ting.flac', gainDb: -8.5, durSec: 1.35, fadeOutSec: 0.5, note: 'ch2 empty glass sun chime' });
place({ atSec: phraseTime('ch2', 'about two seconds'), file: 'whoosh-fast.flac', gainDb: -13, durSec: 0.38, note: 'ch2 2s solar exit laser' });
place({ atSec: phraseTime('ch2', 'eight minutes and twenty seconds'), file: 'sonar-ping.flac', gainDb: -11, durSec: 1.6, fadeOutSec: 0.55, note: 'ch2 Earth arrival ping' });

// ---------------- Chapter 3 (Thumb Flood, Bronze Bell Snowflakes vs Bowling Ball, Pitch-Black Sun) ----------------
place({ atSec: phraseTime('ch3', 'giant paradox'), file: 'whoosh-fast.flac', gainDb: -13, durSec: 0.38, note: 'ch3 paradox rewind' });
place({ atSec: phraseTime('ch3', 'sixty-five billion fusion neutrinos'), file: 'tile-clicks.flac', gainDb: -12, durSec: 1.5, fadeOutSec: 0.45, note: 'ch3 thumbnail 65B torrent' });
place({ atSec: phraseTime('ch3', 'cleanest natural filters'), file: 'pop-soft.flac', gainDb: -11, note: 'ch3 natural filter reveal' });
place({ atSec: phraseTime('ch3', 'bronze alarm bell'), file: 'whoosh-deep.flac', gainDb: -12.5, skipSec: 0.12, durSec: 1.4, fadeOutSec: 0.5, note: 'ch3 massive bell reveal' });
place({ atSec: phraseTime('ch3', 'Dead silent.'), file: 'relay-click.flac', gainDb: -11, durSec: 0.3, note: 'ch3 dead silent drop' });
placeBoom(phraseTime('ch3', 'single heavy bowling ball'), 'ch3 bowling ball rings bell', 0.25);
place({ atSec: phraseTime('ch3', 'single heavy bowling ball', 0.04), file: 'glass-ting.flac', gainDb: -7.5, durSec: 2.2, fadeOutSec: 0.75, note: 'ch3 bronze bell ring' });
place({ atSec: phraseTime('ch3', 'below twenty MeV'), file: 'padlock-close.flac', gainDb: -10, durSec: 0.32, note: 'ch3 20 MeV fusion ceiling lock' });
place({ atSec: phraseTime('ch3', 'E equals m c squared'), file: 'electric-zap.flac', gainDb: -10.5, durSec: 0.22, note: 'ch3 E=mc2 jump' });
place({ atSec: phraseTime('ch3', 'million times more energy'), file: 'whoosh-fast.flac', gainDb: -12.5, durSec: 0.38, note: 'ch3 million-x energy gap' });
place({ atSec: phraseTime('ch3', 'spaced so far apart'), file: 'sonar-ping.flac', gainDb: -11.5, durSec: 1.5, fadeOutSec: 0.55, note: 'ch3 IceCube wide spacing ping' });
place({ atSec: phraseTime('ch3', 'pitch-black darkness'), file: 'relay-click.flac', gainDb: -11, durSec: 0.3, note: 'ch3 optical filter blackout' });

// ---------------- Chapter 4 (Empire State Ice Depth, Speedboat Wake & Stone Wall) ----------------
place({ atSec: phraseTime('ch4', 'build a telescope'), file: 'whoosh-fast.flac', gainDb: -13, durSec: 0.38, note: 'ch4 opening telescope whoosh' });
place({ atSec: phraseTime('ch4', 'AMANDA'), file: 'underwater-deep.flac', gainDb: -31, durSec: 26.0, fadeInSec: 1.6, fadeOutSec: 2.4, note: 'ch4 deep Antarctic glacial bed' });
place({ atSec: phraseTime('ch4', 'twenty ten'), file: 'rubber-stamp.flac', gainDb: -9, durSec: 0.42, note: 'ch4 Dec 2010 stamp' });
place({ atSec: phraseTime('ch4', 'hot-water drills'), file: 'rope-or-cable-winch.flac', gainDb: -12.5, durSec: 1.2, fadeOutSec: 0.45, note: 'ch4 hot-water drill rig' });
place({ atSec: phraseTime('ch4', 'four Empire State Buildings'), file: 'pop-soft.flac', gainDb: -11, note: 'ch4 four skyscrapers depth' });
place({ atSec: phraseTime('ch4', 'lowered'), file: 'rope-or-cable-winch.flac', gainDb: -13, durSec: 1.1, fadeOutSec: 0.4, note: 'ch4 5,160 sensors lowered' });
place({ atSec: phraseTime('ch4', 'microscopic air bubble'), file: 'bubbles-burst.flac', gainDb: -11.5, durSec: 0.85, fadeOutSec: 0.35, note: 'ch4 bubbles squeezed out' });
place({ atSec: phraseTime('ch4', 'DeepCore'), file: 'sonar-ping.flac', gainDb: -10.5, durSec: 1.65, fadeOutSec: 0.55, note: 'ch4 DeepCore infill' });
place({ atSec: phraseTime('ch4', 'particle called a muon'), file: 'electric-zap.flac', gainDb: -11, durSec: 0.24, note: 'ch4 collision spawns muon' });
place({ atSec: phraseTime('ch4', 'speedboat'), file: 'water-plunge.flac', gainDb: -12.5, skipSec: 0.22, durSec: 1.35, fadeOutSec: 0.5, note: 'ch4 speedboat wake water' });
place({ atSec: phraseTime('ch4', 'Cherenkov radiation'), file: 'glass-ting.flac', gainDb: -6.5, durSec: 1.5, fadeOutSec: 0.55, note: 'ch4 41deg cone' });
place({ atSec: phraseTime('ch4', 'Cherenkov radiation', 0.08), file: 'electric-zap.flac', gainDb: -11.5, durSec: 0.22, note: 'ch4 cone spark' });
place({ atSec: phraseTime('ch4', 'raining billions of noisy muons'), file: 'tile-clicks.flac', gainDb: -12, durSec: 1.35, fadeOutSec: 0.5, note: 'ch4 downward muon shower' });
place({ atSec: phraseTime('ch4', 'stone wall'), file: 'vault-clank.flac', gainDb: -10, durSec: 0.55, fadeOutSec: 0.25, note: 'ch4 12,000-km stone wall' });
place({ atSec: phraseTime('ch4', 'March to September'), file: 'padlock-close.flac', gainDb: -11, durSec: 0.32, note: 'ch4 winter Earth-shield lock' });
place({ atSec: phraseTime('ch4', 'twelve thousand seven hundred kilometers'), file: 'impact-deep.flac', gainDb: -8, durSec: 1.6, fadeOutSec: 0.7, note: 'ch4 Earth rock barrier' });
place({ atSec: phraseTime('ch4', 'Sun is the trap'), file: 'glass-ting.flac', gainDb: -8.5, durSec: 1.4, fadeOutSec: 0.55, note: 'ch4 triptych summary shimmer' });

// ---------------- Chapter 5 (Zero, Metal Detector, Magnets & PRL 2009) ----------------
place({ atSec: phraseTime('ch5', 'more than a decade'), file: 'whoosh-deep.flac', gainDb: -13, skipSec: 0.1, durSec: 1.3, fadeOutSec: 0.45, note: 'ch5 opening decade scan' });
place({ atSec: phraseTime('ch5', 'Zero.'), file: 'glass-ting.flac', gainDb: -7, durSec: 1.4, fadeOutSec: 0.5, note: 'ch5 zero excess monitor' });
place({ atSec: phraseTime('ch5', 'failed experiment'), file: 'relay-click.flac', gainDb: -11, durSec: 0.3, note: 'ch5 skeptic reaction click' });
place({ atSec: phraseTime('ch5', 'treasure map'), file: 'card-riffle.flac', gainDb: -9.5, durSec: 0.85, fadeOutSec: 0.35, note: 'ch5 parchment map unroll' });
place({ atSec: phraseTime('ch5', 'calibrated metal detector'), file: 'sonar-ping.flac', gainDb: -11, durSec: 1.6, fadeOutSec: 0.5, note: 'ch5 metal detector sweep' });
place({ atSec: phraseTime('ch5', 'dead silence'), file: 'relay-click.flac', gainDb: -11.5, durSec: 0.28, note: 'ch5 dead silence flatline' });
place({ atSec: phraseTime('ch5', 'treasure map is wrong'), file: 'blade-slice.flac', gainDb: -10.5, skipSec: 0.14, durSec: 0.48, note: 'ch5 map crossed out' });
place({ atSec: phraseTime('ch5', 'WIMP Miracle'), file: 'whoosh-fast.flac', gainDb: -13, durSec: 0.38, note: 'ch5 WIMP Miracle curve' });
place({ atSec: phraseTime('ch5', 'exact density'), file: 'glass-ting.flac', gainDb: -8.5, durSec: 1.2, fadeOutSec: 0.45, note: 'ch5 27pct relic density chime' });
place({ atSec: phraseTime('ch5', 'tiny bar magnet'), file: 'electric-zap.flac', gainDb: -11.5, durSec: 0.22, note: 'ch5 proton magnet dipole' });
place({ atSec: phraseTime('ch5', 'cancel out'), file: 'padlock-close.flac', gainDb: -11, durSec: 0.32, note: 'ch5 paired xenon spin cancel' });
place({ atSec: phraseTime('ch5', 'seventy-three percent pure hydrogen'), file: 'pop-soft.flac', gainDb: -11.5, note: 'ch5 solo proton magnet' });
place({ atSec: phraseTime('ch5', 'twenty-two prototype strings'), file: 'sonar-ping.flac', gainDb: -11.5, durSec: 1.4, fadeOutSec: 0.5, note: 'ch5 IC-22 prototype array' });
place({ atSec: phraseTime('ch5', 'Physical Review Letters'), file: 'card-riffle.flac', gainDb: -8, durSec: 1.0, fadeOutSec: 0.35, note: 'ch5 PRL paper flip' });
place({ atSec: phraseTime('ch5', 'Physical Review Letters', 0.35), file: 'rubber-stamp.flac', gainDb: -9.5, durSec: 0.4, note: 'ch5 PRL 2009 stamp' });
place({ atSec: phraseTime('ch5', 'orders of magnitude'), file: 'impact-deep.flac', gainDb: -8.5, durSec: 1.5, fadeOutSec: 0.65, note: 'ch5 full array drop impact' });
place({ atSec: phraseTime('ch5', 'systematically ruled out'), file: 'blade-slice.flac', gainDb: -10, skipSec: 0.14, durSec: 0.48, note: 'ch5 WIMP Miracle ruled out' });
place({ atSec: phraseTime('ch5', 'systematically ruled out', 0.18), file: 'vault-clank.flac', gainDb: -11, durSec: 0.45, fadeOutSec: 0.22, note: 'ch5 WIMP zone locked out' });

// ---------------- Chapter 6 (2026 Frontier, Higgsino, Upgrade, Honest Limits & A/B Outro) ----------------
place({ atSec: phraseTime('ch6', 'live frontier'), file: 'whoosh-deep.flac', gainDb: -13, skipSec: 0.1, durSec: 1.3, fadeOutSec: 0.45, note: 'ch6 2026 timeline sweep' });
place({ atSec: phraseTime('ch6', 'Remember our rule'), file: 'relay-click.flac', gainDb: -11, durSec: 0.3, note: 'ch6 rule split click' });
place({ atSec: phraseTime('ch6', 'simplest WIMPs ruled out'), file: 'blade-slice.flac', gainDb: -11, skipSec: 0.14, durSec: 0.45, note: 'ch6 simplest WIMPs crossed' });
place({ atSec: phraseTime('ch6', 'one-point-one tera-electron-volts'), file: 'impact-deep.flac', gainDb: -9.5, durSec: 1.3, fadeOutSec: 0.55, note: 'ch6 1.1 TeV seesaw drop' });
place({ atSec: phraseTime('ch6', 'LUX-ZEPLIN'), file: 'sonar-ping.flac', gainDb: -11, durSec: 1.5, fadeOutSec: 0.5, note: 'ch6 LZ recoil hint' });
place({ atSec: phraseTime('ch6', 'first reality check'), file: 'whoosh-fast.flac', gainDb: -13, durSec: 0.38, note: 'ch6 South Pole reality wipe' });
place({ atSec: phraseTime('ch6', 'lighting up IceCube'), file: 'electric-zap.flac', gainDb: -11.5, durSec: 0.22, note: 'ch6 thermal higgsino solar beam' });
place({ atSec: phraseTime('ch6', 'pinned tightly against the wall'), file: 'vault-clank.flac', gainDb: -10, durSec: 0.52, fadeOutSec: 0.25, note: 'ch6 higgsino pinned slam' });
place({ atSec: phraseTime('ch6', 'sharper eyes'), file: 'dslr-shutter.flac', gainDb: -10.5, durSec: 0.36, note: 'ch6 aperture focus' });
place({ atSec: phraseTime('ch6', 'IceCube Upgrade'), file: 'rubber-stamp.flac', gainDb: -9.5, durSec: 0.42, note: 'ch6 Upgrade stamp' });
place({ atSec: phraseTime('ch6', 'IceCube Upgrade', 0.2), file: 'glass-ting.flac', gainDb: -7.5, durSec: 1.4, fadeOutSec: 0.5, note: 'ch6 Upgrade shimmer' });
place({ atSec: phraseTime('ch6', 'drilling new densely packed strings'), file: 'rope-or-cable-winch.flac', gainDb: -13, durSec: 1.2, fadeOutSec: 0.45, note: 'ch6 DeepCore drill winch' });
place({ atSec: phraseTime('ch6', "drops IceCube's energy threshold"), file: 'servo-arm.flac', gainDb: -11.5, durSec: 0.9, fadeOutSec: 0.35, note: 'ch6 energy threshold drop' });
place({ atSec: phraseTime('ch6', 'honest about two real limits'), file: 'whoosh-fast.flac', gainDb: -13, durSec: 0.38, note: 'ch6 honest limits panel' });
place({ atSec: phraseTime('ch6', 'rock-solid'), file: 'padlock-close.flac', gainDb: -11, durSec: 0.32, note: 'ch6 galaxy gravity lock' });
place({ atSec: phraseTime('ch6', 'ultralight waves called axions'), file: 'wing-flutter.flac', gainDb: -14, durSec: 1.1, fadeOutSec: 0.45, note: 'ch6 axions bypass Sun' });
place({ atSec: phraseTime('ch6', 'solar neutrino fog'), file: 'radio-static.flac', gainDb: -31, durSec: 14.0, fadeInSec: 1.4, fadeOutSec: 2.0, note: 'ch6 solar neutrino fog floor' });
place({ atSec: phraseTime('ch6', 'cleanest forks in modern physics'), file: 'relay-click.flac', gainDb: -10.5, durSec: 0.3, note: 'ch6 physics Y-fork switch' });
place({ atSec: phraseTime('ch6', "blaze out of the Sun's core"), file: 'electric-spark-crackle.flac', gainDb: -12, skipSec: 0.02, durSec: 0.95, fadeOutSec: 0.45, note: 'ch6 solar core neutrino blaze' });
place({ atSec: phraseTime('ch6', 'universe speaks loudest'), file: 'glass-ting.flac', gainDb: -8, durSec: 1.8, fadeOutSec: 0.7, note: 'ch6 silence reflection chime' });
place({ atSec: phraseTime('ch6', 'pick A or B'), file: 'pop-soft.flac', gainDb: -11, note: 'ch6 A or B card' });
place({ atSec: phraseTime('ch6', 'Drop A or B below'), file: 'pop-soft.flac', gainDb: -11.5, note: 'ch6 drop A or B strip' });
place({ atSec: phraseTime('ch6', 'hit subscribe'), file: 'pop-soft.flac', gainDb: -11.5, note: 'ch6 subscribe prompt' });
place({ atSec: phraseTime('ch6', 'hit subscribe', 0.22), file: 'glass-ting.flac', gainDb: -7, durSec: 1.6, fadeOutSec: 0.65, note: 'ch6 outro chime' });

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
  ['-v', 'error', '-i', path.join(SDM_DIR, 'voiceover.wav'), '-f', 'f32le', '-ac', '1', '-ar', String(SR), '-'],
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
const rawTmp = path.join(ROOT, 'temp', 'solardarkmatter-sfx-f32.raw');
const outFlac = path.join(SDM_DIR, 'sfx.flac');
fs.writeFileSync(rawTmp, Buffer.from(mixBuf.buffer, mixBuf.byteOffset, mixBuf.byteLength));
execFileSync(
  'ffmpeg',
  ['-hide_banner', '-loglevel', 'error', '-y', '-f', 'f32le', '-ar', String(SR), '-ac', '2', '-i', rawTmp, '-c:a', 'flac', '-compression_level', '8', outFlac],
  { stdio: 'inherit' },
);
fs.unlinkSync(rawTmp);

cues.sort((a, b) => a.t - b.t);
fs.writeFileSync(
  path.join(SDM_DIR, 'sfx-cues.json'),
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
console.log(`Built public/solardarkmatter/sfx.flac (${flacMb} MB), ${cues.length} SFX placements across 7 chapters.`);
console.log('Asset usage counts:', usageCounts);
