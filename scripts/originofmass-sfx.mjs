// Builds the deterministic, voice-synced 48 kHz stereo SFX mix (public/originofmass/sfx.flac)
// from CC0 cstack Freesound SFX assets (assets/cstack-sfx/) anchored to words.json & timings.json.
import fs from 'node:fs';
import path from 'node:path';
import { execFileSync } from 'node:child_process';

const ROOT = process.cwd();
const OOM_DIR = path.join(ROOT, 'public', 'originofmass');
const SFX_DIR = path.join(ROOT, 'assets', 'cstack-sfx');
const SR = 48000;

const TIMINGS = JSON.parse(fs.readFileSync(path.join(OOM_DIR, 'timings.json'), 'utf8'));
const WORDS = JSON.parse(fs.readFileSync(path.join(OOM_DIR, 'words.json'), 'utf8'));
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

// ---------------- Chapter 0 (Bathroom Scale 1% Paradox, Gluon Storm, CERN & 4-Step Roadmap) ----------------
place({ atSec: chStart('ch0') + 0.35, file: 'pop-soft.flac', gainDb: -11, note: 'ch0 step onto scale' });
place({ atSec: phraseTime('ch0', 'seventy kilograms'), file: 'glass-ting.flac', gainDb: -7.5, durSec: 1.35, fadeOutSec: 0.5, note: 'ch0 70.0 kg scale lock' });
place({ atSec: phraseTime('ch0', 'actually made of'), file: 'whoosh-fast.flac', gainDb: -13.5, durSec: 0.38, note: 'ch0 wireframe x-ray scan' });
place({ atSec: phraseTime('ch0', 'Higgs field gives everything'), file: 'sonar-ping.flac', gainDb: -11.5, durSec: 1.5, fadeOutSec: 0.55, note: 'ch0 Higgs myth claim ping' });
place({ atSec: phraseTime('ch0', 'shock that catches'), file: 'relay-click.flac', gainDb: -10, durSec: 0.3, note: 'ch0 myth check click' });
place({ atSec: phraseTime('ch0', 'shock that catches', 0.14), file: 'blade-slice.flac', gainDb: -10.5, skipSec: 0.15, durSec: 0.45, fadeOutSec: 0.16, note: 'ch0 100% myth slice' });
place({ atSec: phraseTime('ch0', 'barely one percent'), file: 'whoosh-deep.flac', gainDb: -12.5, skipSec: 0.1, durSec: 1.4, fadeOutSec: 0.5, note: 'ch0 mass bar drain to 1%' });
place({ atSec: phraseTime('ch0', 'single bottle of water'), file: 'water-plunge.flac', gainDb: -9, skipSec: 0.22, durSec: 0.9, fadeOutSec: 0.35, note: 'ch0 single water bottle fill' });
place({ atSec: phraseTime('ch0', 'solid'), file: 'vault-clank.flac', gainDb: -10.5, durSec: 0.55, fadeOutSec: 0.25, note: 'ch0 solid stuff shatter' });
placeBoom(phraseTime('ch0', 'pure trapped energy'), 'ch0 99% trapped gluon storm', 0.1);
place({ atSec: phraseTime('ch0', 'pause right there'), file: 'relay-click.flac', gainDb: -10, durSec: 0.32, note: 'ch0 pause freeze bars' });
place({ atSec: phraseTime('ch0', 'zero plus zero'), file: 'tile-clicks.flac', gainDb: -12, durSec: 1.35, fadeOutSec: 0.45, note: 'ch0 0 + 0 = 70 kg paradox' });
place({ atSec: phraseTime('ch0', 'billions of dollars'), file: 'whoosh-deep.flac', gainDb: -12.5, skipSec: 0.1, durSec: 1.5, fadeOutSec: 0.55, note: 'ch0 CERN collider tunnel sweep' });
place({ atSec: phraseTime('ch0', 'four clear steps'), file: 'glass-ting.flac', gainDb: -7.5, durSec: 1.4, fadeOutSec: 0.5, note: 'ch0 4-step roadmap board' });
place({ atSec: phraseTime('ch0', 'First, what mass'), file: 'pop-soft.flac', gainDb: -11.5, note: 'ch0 roadmap step 1' });
place({ atSec: phraseTime('ch0', 'Second, zooming inside'), file: 'pop-soft.flac', gainDb: -11.5, note: 'ch0 roadmap step 2' });
place({ atSec: phraseTime('ch0', 'Third, throwing away'), file: 'pop-soft.flac', gainDb: -11.5, note: 'ch0 roadmap step 3' });
place({ atSec: phraseTime('ch0', 'And fourth, the live'), file: 'pop-soft.flac', gainDb: -11.5, note: 'ch0 roadmap step 4' });

// ---------------- Chapter 1 (Inertia Carts, Einstein 1905, Mirror Box, Hot Coffee & 90 Quadrillion) ----------------
place({ atSec: phraseTime('ch1', 'erase one stubborn'), file: 'blade-slice.flac', gainDb: -10.5, skipSec: 0.15, durSec: 0.45, fadeOutSec: 0.16, note: 'ch1 erase solid stuff habit' });
place({ atSec: phraseTime('ch1', 'call inertia'), file: 'glass-ting.flac', gainDb: -8, durSec: 1.25, fadeOutSec: 0.45, note: 'ch1 inertia definition lock' });
place({ atSec: phraseTime('ch1', 'empty shopping cart'), file: 'whoosh-fast.flac', gainDb: -13, durSec: 0.38, note: 'ch1 empty cart glides fast' });
place({ atSec: phraseTime('ch1', 'heavy bricks'), file: 'tile-clicks.flac', gainDb: -11.5, durSec: 1.4, fadeOutSec: 0.45, note: 'ch1 bricks load into cart' });
place({ atSec: phraseTime('ch1', 'fights back'), file: 'ship-creak.flac', gainDb: -12, durSec: 1.1, fadeOutSec: 0.4, note: 'ch1 loaded cart strain' });
place({ atSec: phraseTime('ch1', 'nineteen oh-five'), file: 'rubber-stamp.flac', gainDb: -9, durSec: 0.42, note: 'ch1 Nov 1905 paper stamp' });
place({ atSec: phraseTime('ch1', 'other way around'), file: 'whoosh-fast.flac', gainDb: -13, durSec: 0.38, note: 'ch1 E=mc2 flips to m=E/c2' });
place({ atSec: phraseTime('ch1', 'nuclear bomb'), file: 'impact-deep.flac', gainDb: -8.5, durSec: 1.6, fadeOutSec: 0.7, note: 'ch1 nuclear bomb blast comparison' });
place({ atSec: phraseTime('ch1', 'Confined energy literally'), file: 'glass-ting.flac', gainDb: -7.5, durSec: 1.35, fadeOutSec: 0.5, note: 'ch1 confined energy chime' });
place({ atSec: phraseTime('ch1', 'flawless mirrors'), file: 'sonar-ping.flac', gainDb: -11.5, durSec: 1.5, fadeOutSec: 0.55, note: 'ch1 mirror box reveal' });
place({ atSec: phraseTime('ch1', 'slam the lid shut'), file: 'vault-clank.flac', gainDb: -10, durSec: 0.65, fadeOutSec: 0.25, note: 'ch1 mirror lid shut' });
place({ atSec: phraseTime('ch1', 'strictly zero mass'), file: 'pop-soft.flac', gainDb: -11.5, note: 'ch1 m=0 photon pill' });
place({ atSec: phraseTime('ch1', 'push that box'), file: 'whoosh-deep.flac', gainDb: -12.5, skipSec: 0.1, durSec: 1.3, fadeOutSec: 0.5, note: 'ch1 accelerate mirror box' });
place({ atSec: phraseTime('ch1', 'pushes back against'), file: 'electric-zap.flac', gainDb: -10.5, durSec: 0.22, note: 'ch1 trapped light pushback zap' });
place({ atSec: phraseTime('ch1', 'pushes back against', 0.02), file: 'impact-deep.flac', gainDb: -8, durSec: 1.4, fadeOutSec: 0.6, note: 'ch1 trapped light inertia boom' });
place({ atSec: phraseTime('ch1', 'scale tips downward'), file: 'padlock-close.flac', gainDb: -10.5, durSec: 0.32, note: 'ch1 scale tips lock' });
place({ atSec: phraseTime('ch1', 'scale tips downward', 0.18), file: 'glass-ting.flac', gainDb: -7.5, durSec: 1.4, fadeOutSec: 0.5, note: 'ch1 +E/c2 readout chime' });
place({ atSec: phraseTime('ch1', 'hot cup of coffee'), file: 'pop-soft.flac', gainDb: -11.5, note: 'ch1 coffee mugs reveal' });
place({ atSec: phraseTime('ch1', 'stretched rubber band'), file: 'rope-or-cable-winch.flac', gainDb: -12.5, durSec: 0.9, fadeOutSec: 0.35, note: 'ch1 rubber band stretch' });
place({ atSec: phraseTime('ch1', 'ninety quadrillion'), file: 'tile-clicks.flac', gainDb: -12, durSec: 1.3, fadeOutSec: 0.45, note: 'ch1 16 zeros denominator' });
place({ atSec: phraseTime('ch1', 'unimaginably stronger'), file: 'whoosh-deep.flac', gainDb: -12.5, skipSec: 0.1, durSec: 1.5, fadeOutSec: 0.55, note: 'ch1 strong-force cage teaser' });

// ---------------- Chapter 2 (Atom Scale, Stadium Marble, 99% Missing Mass, 15-Ton Bungee Cord, Lattice QCD, Like CTA) ----------------
place({ atSec: phraseTime('ch2', 'Nature built that cage'), file: 'padlock-close.flac', gainDb: -11, durSec: 0.35, note: 'ch2 cage inside every atom' });
place({ atSec: phraseTime('ch2', 'central nucleus'), file: 'sonar-ping.flac', gainDb: -12, durSec: 1.4, fadeOutSec: 0.5, note: 'ch2 central nucleus lock' });
place({ atSec: phraseTime('ch2', 'extreme featherweights'), file: 'whoosh-fast.flac', gainDb: -13.5, durSec: 0.38, note: 'ch2 1,836x balance tilt' });
place({ atSec: phraseTime('ch2', 'Almost every gram'), file: 'glass-ting.flac', gainDb: -7.5, durSec: 1.35, fadeOutSec: 0.45, note: 'ch2 99.97% weight bar chime' });
place({ atSec: phraseTime('ch2', 'zoom into a single proton'), file: 'whoosh-deep.flac', gainDb: -12, skipSec: 0.1, durSec: 1.4, fadeOutSec: 0.5, note: 'ch2 zoom to 0.84 fm proton' });
place({ atSec: phraseTime('ch2', 'giant sports stadium'), file: 'whoosh-fast.flac', gainDb: -13, durSec: 0.4, note: 'ch2 stadium bowl zoom out' });
place({ atSec: phraseTime('ch2', 'one glass marble'), file: 'pop-soft.flac', gainDb: -11, note: 'ch2 glass marble on 50-yard line' });
place({ atSec: phraseTime('ch2', 'High-energy scattering'), file: 'electric-zap.flac', gainDb: -11, durSec: 0.22, note: 'ch2 SLAC electron beam probes' });
place({ atSec: phraseTime('ch2', 'two up quarks and one down'), file: 'tile-clicks.flac', gainDb: -12, durSec: 1.1, fadeOutSec: 0.4, note: 'ch2 three valence quarks lock' });
place({ atSec: phraseTime('ch2', 'whole proton weighs'), file: 'vault-clank.flac', gainDb: -11, durSec: 0.5, fadeOutSec: 0.22, note: 'ch2 938.3 MeV heavy ledger bar' });
place({ atSec: phraseTime('ch2', 'nine-point-one MeV'), file: 'relay-click.flac', gainDb: -10, durSec: 0.3, note: 'ch2 9.1 MeV sum click' });
place({ atSec: phraseTime('ch2', 'Wait read that again'), file: 'blade-slice.flac', gainDb: -10.5, skipSec: 0.15, durSec: 0.45, fadeOutSec: 0.16, note: 'ch2 1% shock reveal slice' });
place({ atSec: phraseTime('ch2', 'missing nine hundred'), file: 'sonar-ping.flac', gainDb: -11, durSec: 1.5, fadeOutSec: 0.55, note: 'ch2 929 MeV missing mass sonar' });
place({ atSec: phraseTime('ch2', 'exchanging particles'), file: 'electric-spark-crackle.flac', gainDb: -12.5, skipSec: 0.015, durSec: 1.0, fadeOutSec: 0.4, note: 'ch2 massless gluon exchange' });
place({ atSec: phraseTime('ch2', 'cosmic bungee cord'), file: 'rope-or-cable-winch.flac', gainDb: -12, durSec: 1.35, fadeOutSec: 0.45, note: 'ch2 QCD flux tube stretch' });
place({ atSec: phraseTime('ch2', 'fifteen metric tons'), file: 'ship-creak.flac', gainDb: -11.5, durSec: 1.2, fadeOutSec: 0.45, note: 'ch2 15-ton flux cord strain' });
placeBoom(phraseTime('ch2', 'snaps into a brand-new'), 'ch2 flux tube snaps into new quark pair', 0.05);
place({ atSec: phraseTime('ch2', 'Now trap three'), file: 'padlock-close.flac', gainDb: -10.5, durSec: 0.35, note: 'ch2 uncertainty cage lock' });
place({ atSec: phraseTime('ch2', 'boiling storm'), file: 'whoosh-deep.flac', gainDb: -12.5, skipSec: 0.1, durSec: 1.6, fadeOutSec: 0.6, note: 'ch2 boiling gluon storm' });
place({ atSec: phraseTime('ch2', 'mirror box of trapped light'), file: 'glass-ting.flac', gainDb: -8, durSec: 1.3, fadeOutSec: 0.45, note: 'ch2 mirror box match chime' });
place({ atSec: phraseTime('ch2', 'exact nine-hundred-thirty-eight'), file: 'glass-ting.flac', gainDb: -7.5, durSec: 1.4, fadeOutSec: 0.5, note: 'ch2 2008 Lattice QCD exact 938 MeV match' });
place({ atSec: phraseTime('ch2', 'thirty-two percent'), file: 'pop-soft.flac', gainDb: -12, note: 'ch2 receipt quark motion 32%' });
place({ atSec: phraseTime('ch2', 'thirty-seven percent'), file: 'pop-soft.flac', gainDb: -12, note: 'ch2 receipt gluon field 37%' });
place({ atSec: phraseTime('ch2', 'twenty-three percent'), file: 'pop-soft.flac', gainDb: -12, note: 'ch2 receipt trace anomaly 23%' });
place({ atSec: phraseTime('ch2', 'only about nine percent'), file: 'relay-click.flac', gainDb: -10, durSec: 0.3, note: 'ch2 receipt only 9% quark mass' });
place({ atSec: phraseTime('ch2', 'dialed strictly to zero'), file: 'whoosh-fast.flac', gainDb: -13, durSec: 0.38, note: 'ch2 chiral limit m_q -> 0' });
place({ atSec: phraseTime('ch2', 'frozen motion'), file: 'impact-deep.flac', gainDb: -8.5, durSec: 1.6, fadeOutSec: 0.65, note: 'ch2 solid matter frozen motion boom' });
place({ atSec: phraseTime('ch2', 'hit the like button', -0.35), file: 'pop-soft.flac', gainDb: -10.5, note: 'ch2 Like toast appear' });
place({ atSec: phraseTime('ch2', 'hit the like button', 0.45), file: 'glass-ting.flac', gainDb: -8, durSec: 1.2, fadeOutSec: 0.45, note: 'ch2 Like toast gold click ring' });

// ---------------- Chapter 3 (Throw Out Molasses, Field vs. Boson, 246 GeV Rebel, Higgs Splash, 125.25 GeV CERN) ----------------
place({ atSec: phraseTime('ch3', 'giant question'), file: 'sonar-ping.flac', gainDb: -11.5, durSec: 1.5, fadeOutSec: 0.5, note: 'ch3 giant question open' });
place({ atSec: phraseTime('ch3', 'World Cup'), file: 'glass-ting.flac', gainDb: -8, durSec: 1.35, fadeOutSec: 0.5, note: 'ch3 July 2012 celebration chime' });
place({ atSec: phraseTime('ch3', 'throw out'), file: 'blade-slice.flac', gainDb: -10.5, skipSec: 0.15, durSec: 0.45, fadeOutSec: 0.16, note: 'ch3 throw out molasses slice' });
place({ atSec: phraseTime('ch3', 'cosmic molasses'), file: 'water-plunge.flac', gainDb: -10, skipSec: 0.22, durSec: 0.9, fadeOutSec: 0.35, note: 'ch3 thick syrup track' });
place({ atSec: phraseTime('ch3', 'Syrup creates friction'), file: 'ship-creak.flac', gainDb: -12, durSec: 1.1, fadeOutSec: 0.4, note: 'ch3 puck grinding to stop' });
place({ atSec: phraseTime('ch3', "Newton's first law"), file: 'whoosh-fast.flac', gainDb: -13, durSec: 0.38, note: 'ch3 frictionless coasting whoosh' });
place({ atSec: phraseTime('ch3', 'cannot be sticky drag'), file: 'relay-click.flac', gainDb: -10, durSec: 0.3, note: 'ch3 sticky drag verdict click' });
place({ atSec: phraseTime('ch3', 'separate two things'), file: 'pop-soft.flac', gainDb: -11.5, note: 'ch3 separate field vs boson' });
place({ atSec: phraseTime('ch3', 'relaxed at strictly zero'), file: 'tile-clicks.flac', gainDb: -12, durSec: 1.2, fadeOutSec: 0.45, note: 'ch3 normal fields 0.0 meters' });
place({ atSec: phraseTime('ch3', 'lone cosmic rebel'), file: 'sonar-ping.flac', gainDb: -11.5, durSec: 1.5, fadeOutSec: 0.5, note: 'ch3 Mexican-hat rebel curve' });
place({ atSec: phraseTime('ch3', 'non-zero value'), file: 'padlock-close.flac', gainDb: -10.5, durSec: 0.35, note: 'ch3 246 GeV vacuum lock' });
place({ atSec: phraseTime('ch3', 'non-zero value', 0.15), file: 'glass-ting.flac', gainDb: -8, durSec: 1.3, fadeOutSec: 0.45, note: 'ch3 246 GeV lock chime' });
place({ atSec: phraseTime('ch3', 'perfectly calm ocean'), file: 'whoosh-deep.flac', gainDb: -12.5, skipSec: 0.1, durSec: 1.5, fadeOutSec: 0.55, note: 'ch3 calm Higgs ocean sweep' });
place({ atSec: phraseTime('ch3', 'microscopic marble'), file: 'relay-click.flac', gainDb: -10, durSec: 0.3, note: 'ch3 cross out weight marble' });
place({ atSec: phraseTime('ch3', 'violent splash'), file: 'water-plunge.flac', gainDb: -8.5, skipSec: 0.22, durSec: 1.0, fadeOutSec: 0.4, note: 'ch3 Higgs ocean splash' });
place({ atSec: phraseTime('ch3', 'violent splash', 0.02), file: 'impact-deep.flac', gainDb: -9, durSec: 1.4, fadeOutSec: 0.55, note: 'ch3 Higgs splash impact' });
place({ atSec: phraseTime('ch3', 'nineteen sixty-four'), file: 'rubber-stamp.flac', gainDb: -9, durSec: 0.42, note: 'ch3 1964 theorists archive stamp' });
place({ atSec: phraseTime('ch3', 'Large Hadron Collider'), file: 'whoosh-deep.flac', gainDb: -12.5, skipSec: 0.1, durSec: 1.5, fadeOutSec: 0.55, note: 'ch3 27 km LHC ring sweep' });
placeBoom(phraseTime('ch3', 'smash head-on'), 'ch3 LHC proton collision boom', 0.05);
place({ atSec: phraseTime('ch3', 'ATLAS and CMS'), file: 'glass-ting.flac', gainDb: -7.5, durSec: 1.4, fadeOutSec: 0.5, note: 'ch3 125.25 GeV discovery peak' });
place({ atSec: phraseTime('ch3', 'Nobel Prize'), file: 'pop-soft.flac', gainDb: -11, note: 'ch3 2013 Nobel Prize badge' });
place({ atSec: phraseTime('ch3', 'ripple dissolves'), file: 'electric-spark-crackle.flac', gainDb: -12, skipSec: 0.015, durSec: 1.05, fadeOutSec: 0.45, note: 'ch3 10^-22s decay crackle' });
place({ atSec: phraseTime('ch3', 'hard experimental proof'), file: 'glass-ting.flac', gainDb: -7.5, durSec: 1.5, fadeOutSec: 0.55, note: 'ch3 Higgs ocean proof chime' });

// ---------------- Chapter 4 (Cosmic Pinball Chirality, Weak Charge Swap, Hallway Zig-Zag, Coupling Spectrum, W/Z Superconductor) ----------------
place({ atSec: phraseTime('ch4', 'actually create mass'), file: 'sonar-ping.flac', gainDb: -11.5, durSec: 1.45, fadeOutSec: 0.5, note: 'ch4 how Higgs creates mass' });
place({ atSec: phraseTime('ch4', 'trapped light-speed motion'), file: 'glass-ting.flac', gainDb: -8, durSec: 1.35, fadeOutSec: 0.5, note: 'ch4 trapped light-speed chime' });
place({ atSec: phraseTime('ch4', 'no rest frame'), file: 'whoosh-fast.flac', gainDb: -13, durSec: 0.38, note: 'ch4 massless sprint at c' });
place({ atSec: phraseTime('ch4', 'called chirality'), file: 'pop-soft.flac', gainDb: -11.5, note: 'ch4 left vs right chirality' });
place({ atSec: phraseTime('ch4', 'weak nuclear force is picky'), file: 'relay-click.flac', gainDb: -10, durSec: 0.3, note: 'ch4 picky weak force check' });
place({ atSec: phraseTime('ch4', 'Without the Higgs field'), file: 'padlock-close.flac', gainDb: -10.5, durSec: 0.35, note: 'ch4 conservation gate locked' });
place({ atSec: phraseTime('ch4', 'zero mass'), file: 'blade-slice.flac', gainDb: -10.5, skipSec: 0.15, durSec: 0.45, fadeOutSec: 0.16, note: 'ch4 zero mass without Higgs' });
place({ atSec: phraseTime('ch4', 'switch on the calm'), file: 'whoosh-deep.flac', gainDb: -12.5, skipSec: 0.1, durSec: 1.45, fadeOutSec: 0.55, note: 'ch4 switch on Higgs ocean bank' });
place({ atSec: phraseTime('ch4', 'dump its weak charge'), file: 'electric-zap.flac', gainDb: -11, durSec: 0.22, note: 'ch4 dump charge into ocean' });
place({ atSec: phraseTime('ch4', 'borrows weak charge'), file: 'electric-zap.flac', gainDb: -11, durSec: 0.22, note: 'ch4 borrow charge from ocean' });
place({ atSec: phraseTime('ch4', 'narrow hallway'), file: 'whoosh-fast.flac', gainDb: -13, durSec: 0.38, note: 'ch4 enter bumper hallway' });
place({ atSec: phraseTime('ch4', 'bounces zig-zagging'), file: 'tile-clicks.flac', gainDb: -12, durSec: 1.35, fadeOutSec: 0.45, note: 'ch4 pinball wall zig-zag bounces' });
place({ atSec: phraseTime('ch4', 'sit completely still'), file: 'padlock-close.flac', gainDb: -10.5, durSec: 0.35, note: 'ch4 zero net speed rest lock' });
place({ atSec: phraseTime('ch4', 'zero friction'), file: 'whoosh-fast.flac', gainDb: -13, durSec: 0.38, note: 'ch4 zero friction bundle coast' });
place({ atSec: phraseTime('ch4', 'm equals E over c'), file: 'glass-ting.flac', gainDb: -7.5, durSec: 1.4, fadeOutSec: 0.5, note: 'ch4 m=E/c2 electron rest mass chime' });
place({ atSec: phraseTime('ch4', 'Photons and gluons'), file: 'pop-soft.flac', gainDb: -12, note: 'ch4 row 1 photon zero' });
place({ atSec: phraseTime('ch4', 'Electrons whisper'), file: 'pop-soft.flac', gainDb: -12, note: 'ch4 row 2 electron 0.511 MeV' });
place({ atSec: phraseTime('ch4', 'Up and down quarks'), file: 'pop-soft.flac', gainDb: -12, note: 'ch4 row 3 quarks 2.2/4.7 MeV' });
placeBoom(phraseTime('ch4', 'colossal top quark'), 'ch4 colossal top quark 172.6 GeV', -1.0);
place({ atSec: phraseTime('ch4', 'W and Z bosons'), file: 'vault-clank.flac', gainDb: -11, durSec: 0.5, fadeOutSec: 0.22, note: 'ch4 heavy W & Z bosons' });
place({ atSec: phraseTime('ch4', 'soak up ripples'), file: 'water-plunge.flac', gainDb: -9.5, skipSec: 0.22, durSec: 0.9, fadeOutSec: 0.35, note: 'ch4 soak up Higgs ocean ripples' });
place({ atSec: phraseTime('ch4', 'cold superconductor'), file: 'glass-ting.flac', gainDb: -7.5, durSec: 1.5, fadeOutSec: 0.55, note: 'ch4 Meissner superconductor analogy chime' });

// ---------------- Chapter 5 (Dimmer 246 -> 0 GeV, Sub-Nanosecond Evaporation Twist, 3 Dominoes, Partnership) ----------------
place({ atSec: phraseTime('ch5', 'cosmic dimmer switch'), file: 'relay-click.flac', gainDb: -10, durSec: 0.3, note: 'ch5 flip dimmer switch' });
place({ atSec: phraseTime('ch5', 'cosmic dimmer switch', 0.14), file: 'whoosh-deep.flac', gainDb: -12.5, skipSec: 0.1, durSec: 1.5, fadeOutSec: 0.55, note: 'ch5 slide Higgs 246 -> 0 GeV' });
place({ atSec: phraseTime('ch5', 'protons and neutrons'), file: 'glass-ting.flac', gainDb: -8, durSec: 1.3, fadeOutSec: 0.45, note: 'ch5 protons >90% kept' });
place({ atSec: phraseTime('ch5', 'basically fine'), file: 'pop-soft.flac', gainDb: -11.5, note: 'ch5 scale skepticism prompt' });
placeBoom(phraseTime('ch5', 'No!'), 'ch5 NO twist impact', 0.1);
place({ atSec: phraseTime('ch5', 'evaporate'), file: 'electric-spark-crackle.flac', gainDb: -11.5, skipSec: 0.015, durSec: 1.1, fadeOutSec: 0.45, note: 'ch5 sub-nanosecond evaporation sparks' });
place({ atSec: phraseTime('ch5', 'three exact'), file: 'tile-clicks.flac', gainDb: -11.5, durSec: 1.15, fadeOutSec: 0.4, note: 'ch5 three dominoes line up' });
place({ atSec: phraseTime('ch5', 'First:'), file: 'pop-soft.flac', gainDb: -11, note: 'ch5 Domino 1' });
place({ atSec: phraseTime('ch5', 'inflates to infinity'), file: 'whoosh-deep.flac', gainDb: -12, skipSec: 0.1, durSec: 1.5, fadeOutSec: 0.55, note: 'ch5 atomic orbits inflate' });
place({ atSec: phraseTime('ch5', 'chemical bond snaps'), file: 'blade-slice.flac', gainDb: -10.5, skipSec: 0.15, durSec: 0.45, fadeOutSec: 0.16, note: 'ch5 chemical bonds snap' });
place({ atSec: phraseTime('ch5', 'chemical bond snaps', 0.08), file: 'electric-zap.flac', gainDb: -11, durSec: 0.22, note: 'ch5 electrons rip free at c' });
place({ atSec: phraseTime('ch5', 'Second:'), file: 'pop-soft.flac', gainDb: -11, note: 'ch5 Domino 2' });
place({ atSec: phraseTime('ch5', 'protons become heavier'), file: 'vault-clank.flac', gainDb: -11, durSec: 0.5, fadeOutSec: 0.22, note: 'ch5 proton > neutron balance flip' });
place({ atSec: phraseTime('ch5', 'protons become heavier', 0.15), file: 'ship-creak.flac', gainDb: -12, durSec: 1.1, fadeOutSec: 0.4, note: 'ch5 scale tilt strain' });
place({ atSec: phraseTime('ch5', 'Third:'), file: 'pop-soft.flac', gainDb: -11, note: 'ch5 Domino 3' });
place({ atSec: phraseTime('ch5', 'stretches across space'), file: 'whoosh-fast.flac', gainDb: -13, durSec: 0.4, note: 'ch5 long-range weak force' });
place({ atSec: phraseTime('ch5', 'stars burn'), file: 'impact-deep.flac', gainDb: -8.5, durSec: 1.5, fadeOutSec: 0.55, note: 'ch5 stars burn scrambled boom' });
place({ atSec: phraseTime('ch5', 'real partnership'), file: 'glass-ting.flac', gainDb: -8, durSec: 1.3, fadeOutSec: 0.45, note: 'ch5 partnership reveal chime' });
place({ atSec: phraseTime('ch5', 'universe its weight'), file: 'padlock-close.flac', gainDb: -10.5, durSec: 0.35, note: 'ch5 99% QCD weight lock' });
place({ atSec: phraseTime('ch5', 'universe its architecture'), file: 'glass-ting.flac', gainDb: -7.5, durSec: 1.5, fadeOutSec: 0.55, note: 'ch5 1% Higgs architecture chime' });

// ---------------- Chapter 6 (Confirmed vs. Mysteries, 300,000x Gap, Neutrino Seesaw, 2030 HL-LHC, A/B + Subscribe) ----------------
place({ atSec: phraseTime('ch6', 'sharp line'), file: 'blade-slice.flac', gainDb: -10.5, skipSec: 0.15, durSec: 0.45, fadeOutSec: 0.16, note: 'ch6 fact vs mystery sharp line' });
place({ atSec: phraseTime('ch6', 'ATLAS and CMS'), file: 'tile-clicks.flac', gainDb: -12, durSec: 1.3, fadeOutSec: 0.45, note: 'ch6 plot dots along mass line' });
place({ atSec: phraseTime('ch6', 'exact mass line'), file: 'glass-ting.flac', gainDb: -8, durSec: 1.35, fadeOutSec: 0.45, note: 'ch6 Standard Model line chime' });
place({ atSec: phraseTime('ch6', 'three enormous mysteries'), file: 'sonar-ping.flac', gainDb: -11.5, durSec: 1.5, fadeOutSec: 0.55, note: 'ch6 three mysteries open' });
place({ atSec: phraseTime('ch6', 'three hundred thousand'), file: 'impact-deep.flac', gainDb: -9, durSec: 1.45, fadeOutSec: 0.55, note: 'ch6 300,000x coupling gap' });
place({ atSec: phraseTime('ch6', 'by hand'), file: 'relay-click.flac', gainDb: -10, durSec: 0.32, note: 'ch6 typed by hand click' });
place({ atSec: phraseTime('ch6', 'ghostly neutrinos'), file: 'whoosh-fast.flac', gainDb: -13, durSec: 0.38, note: 'ch6 neutrino oscillation wave' });
place({ atSec: phraseTime('ch6', 'twenty fifteen Nobel'), file: 'glass-ting.flac', gainDb: -8, durSec: 1.35, fadeOutSec: 0.45, note: 'ch6 2015 Nobel neutrino mass' });
place({ atSec: phraseTime('ch6', 'cosmic seesaw'), file: 'ship-creak.flac', gainDb: -12, durSec: 1.1, fadeOutSec: 0.4, note: 'ch6 Majorana cosmic seesaw tilt' });
place({ atSec: phraseTime('ch6', 'High-Luminosity'), file: 'whoosh-deep.flac', gainDb: -12.5, skipSec: 0.1, durSec: 1.5, fadeOutSec: 0.55, note: 'ch6 2030 HL-LHC upgrade sweep' });
place({ atSec: phraseTime('ch6', 'pairs of Higgs bosons'), file: 'electric-zap.flac', gainDb: -11, durSec: 0.22, note: 'ch6 di-Higgs vertex split' });
place({ atSec: phraseTime('ch6', 'pairs of Higgs bosons', 0.1), file: 'glass-ting.flac', gainDb: -8, durSec: 1.3, fadeOutSec: 0.45, note: 'ch6 di-Higgs chime' });
place({ atSec: phraseTime('ch6', 'solid little billiard'), file: 'blade-slice.flac', gainDb: -10.5, skipSec: 0.15, durSec: 0.45, fadeOutSec: 0.16, note: 'ch6 slice billiard ball myth' });
placeBoom(phraseTime('ch6', 'mass is confined energy'), 'ch6 mass is confined energy synthesis', -0.5);
place({ atSec: phraseTime('ch6', 'question for you'), file: 'pop-soft.flac', gainDb: -11.5, note: 'ch6 A/B prompt open' });
place({ atSec: phraseTime('ch6', 'deeper, unified mathematical'), file: 'pop-soft.flac', gainDb: -11.5, note: 'ch6 Option A card' });
place({ atSec: phraseTime('ch6', 'Or B:'), file: 'pop-soft.flac', gainDb: -11.5, note: 'ch6 Option B card' });
place({ atSec: phraseTime('ch6', 'hit subscribe', -0.35), file: 'pop-soft.flac', gainDb: -10.5, note: 'ch6 Subscribe toast appear' });
place({ atSec: phraseTime('ch6', 'hit subscribe', 0.45), file: 'glass-ting.flac', gainDb: -7.5, durSec: 1.4, fadeOutSec: 0.5, note: 'ch6 Subscribe gold click chime' });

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
  ['-v', 'error', '-i', path.join(OOM_DIR, 'voiceover.wav'), '-f', 'f32le', '-ac', '1', '-ar', String(SR), '-'],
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
const rawTmp = path.join(ROOT, 'temp', 'originofmass-sfx-f32.raw');
const outFlac = path.join(OOM_DIR, 'sfx.flac');
fs.writeFileSync(rawTmp, Buffer.from(mixBuf.buffer, mixBuf.byteOffset, mixBuf.byteLength));
execFileSync(
  'ffmpeg',
  ['-hide_banner', '-loglevel', 'error', '-y', '-f', 'f32le', '-ar', String(SR), '-ac', '2', '-i', rawTmp, '-c:a', 'flac', '-compression_level', '8', outFlac],
  { stdio: 'inherit' },
);
fs.unlinkSync(rawTmp);

cues.sort((a, b) => a.t - b.t);
fs.writeFileSync(
  path.join(OOM_DIR, 'sfx-cues.json'),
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
console.log(`Built public/originofmass/sfx.flac (${flacMb} MB), ${cues.length} SFX placements.`);
console.log('Asset usage counts:', usageCounts);
