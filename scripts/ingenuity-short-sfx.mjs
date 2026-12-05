// Synthesizes a clean, physically-grounded 24 kHz mono PCM SFX track for "IngenuityMarsShort"
// strictly anchored to Whisper word timestamps in public/ingenuitymars/short-words.json.
import fs from 'node:fs';
import path from 'node:path';

const ROOT = path.join(process.cwd(), 'public', 'ingenuitymars');
const shortData = JSON.parse(fs.readFileSync(path.join(ROOT, 'short-words.json'), 'utf8'));
const words = shortData.words;

const SR = 24000;
const totalSec = shortData.duration + 2.2;
const N = Math.ceil(totalSec * SR);
const buf = new Float32Array(N);

const norm = (s) =>
  s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/[’']/g, "'").replace(/[^a-z0-9']/g, '');

const phraseTime = (phrase, occurrence = 0) => {
  const target = norm(phrase);
  let seen = 0;
  for (let i = 0; i < words.length; i++) {
    let acc = '';
    for (let j = i; j < words.length && acc.length < target.length; j++) {
      acc += norm(words[j].w);
      if (acc === target) {
        if (seen === occurrence) return words[i].s;
        seen++;
        break;
      }
      if (!target.startsWith(acc)) break;
    }
  }
  console.warn(`WARN: SFX phrase not found -> "${phrase}" (#${occurrence})`);
  return 0;
};

let seed = 7204;
const rand = () => {
  seed = (seed + 0x6d2b79f5) | 0;
  let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
  t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
  return ((t ^ (t >>> 14)) >>> 0) / 4294967296 - 0.5;
};

const mixAt = (tSec, durSec, fn) => {
  const i0 = Math.max(0, Math.floor(tSec * SR));
  const len = Math.floor(durSec * SR);
  for (let i = 0; i < len && i0 + i < N; i++) {
    const t = i / SR;
    const u = i / len;
    buf[i0 + i] += fn(t, u, durSec);
  }
};

// Thin eerie Martian desert wind
const addMarsWind = (t0, dur, amp = 0.14) => {
  let lp1 = 0;
  let lp2 = 0;
  mixAt(t0, dur, (t, u) => {
    const env = Math.sin(Math.min(1, u / 0.16) * Math.PI * 0.5) * Math.sin(Math.min(1, (1 - u) / 0.25) * Math.PI * 0.5);
    const gust = 0.65 + 0.35 * Math.sin(2 * Math.PI * 0.42 * t);
    const n = rand();
    lp1 = lp1 * 0.94 + n * 0.06;
    lp2 = lp2 * 0.975 + lp1 * 0.025;
    return (lp1 - lp2 * 0.7) * 5.2 * env * gust * amp;
  });
};

// Counter-rotating coaxial rotor spool-up + Mars thin-air blade hum (84 Hz fundamental at 2537 RPM)
const addRotorHum = (t0, dur, fStart, fEnd, amp = 0.2) => {
  let phase = 0;
  let lp = 0;
  mixAt(t0, dur, (t, u) => {
    const env = Math.sin(Math.min(1, u / 0.14) * Math.PI * 0.5) * Math.sin(Math.min(1, (1 - u) / 0.18) * Math.PI * 0.5);
    const f = fStart + (fEnd - fStart) * (u < 0.35 ? u / 0.35 : 1);
    phase += (2 * Math.PI * f) / SR;
    const chop =
      Math.sin(phase) * 0.52 +
      Math.sin(phase * 2.01) * 0.3 +
      Math.sin(phase * 4.03) * 0.14;
    lp = lp * 0.9 + rand() * 0.1;
    const airWash = lp * 1.9 * (f / Math.max(40, fEnd));
    return (chop + airWash) * env * amp;
  });
};

const addCrystalChime = (t0, freq = 523.25, dur = 1.5, amp = 0.16) => {
  mixAt(t0, dur, (t, u) => {
    const env = Math.min(1, t / 0.015) * Math.exp(-t * 3.1) * (1 - u);
    const sig =
      Math.sin(2 * Math.PI * freq * t) * 0.58 +
      Math.sin(2 * Math.PI * freq * 2.0 * t) * 0.26 * Math.exp(-t * 2.6) +
      Math.sin(2 * Math.PI * freq * 3.01 * t) * 0.12 * Math.exp(-t * 4.5);
    return sig * env * amp;
  });
};

const addRadioPing = (t0, f0 = 980, f1 = 1480, amp = 0.14) => {
  mixAt(t0, 0.22, (t, u) => {
    const env = Math.min(1, t / 0.008) * Math.exp(-t * 14);
    return Math.sin(2 * Math.PI * f0 * t) * env * amp;
  });
  mixAt(t0 + 0.28, 0.24, (t) => {
    const env = Math.min(1, t / 0.008) * Math.exp(-t * 12);
    return Math.sin(2 * Math.PI * f1 * t) * env * amp;
  });
};

const addOpticalClicks = (t0, count = 8, step = 0.095, amp = 0.13) => {
  for (let c = 0; c < count; c++) {
    const f = 1450 + (c % 3) * 190;
    mixAt(t0 + c * step, 0.045, (t) => {
      const env = Math.min(1, t / 0.002) * Math.exp(-t * 85);
      return (Math.sin(2 * Math.PI * f * t) + rand() * 0.35) * env * amp;
    });
  }
};

const addAlertLockLost = (t0, amp = 0.17) => {
  for (let b = 0; b < 3; b++) {
    mixAt(t0 + b * 0.22, 0.15, (t) => {
      const env = Math.min(1, t / 0.006) * Math.exp(-t * 11);
      const f = b === 2 ? 620 : 840;
      return (Math.sin(2 * Math.PI * f * t) * 0.72 + Math.sin(2 * Math.PI * (f * 1.5) * t) * 0.2) * env * amp;
    });
  }
};

// Sharp carbon-fiber blade snap + muffled Martian sand landing thud
const addCarbonSnapAndImpact = (t0, amp = 0.34) => {
  mixAt(t0, 1.1, (t) => {
    const thudEnv = Math.min(1, t / 0.01) * Math.exp(-t * 4.5);
    const thudPhase = 2 * Math.PI * (32 * t + (95 / 6.0) * (1 - Math.exp(-t * 6.0)));
    const crackEnv = Math.min(1, t / 0.002) * Math.exp(-t * 36);
    const crack = (Math.sin(2 * Math.PI * 1650 * t) * 0.5 + rand() * 0.9) * crackEnv;
    return (Math.sin(thudPhase) * thudEnv * 0.9 + crack * 0.65) * amp;
  });
};

// Schedule physically-grounded Ingenuity SFX strictly aligned to spoken words
addMarsWind(0.0, 5.2, 0.14);
addCrystalChime(phraseTime('one hundred times thinner'), 493.88, 1.5, 0.14);
addCrystalChime(phraseTime('Mount Everest'), 587.33, 1.4, 0.13);

const tCounter = phraseTime('spin opposite ways');
const tSpeedSound = phraseTime('speed of sound');
addRotorHum(tCounter - 0.15, Math.max(4.5, tSpeedSound - tCounter + 2.2), 36, 172, 0.18);

addRadioPing(phraseTime('twenty minutes'), 1046.5, 1396.9, 0.15);
addOpticalClicks(phraseTime('smartphone Snapdragon'), 6, 0.11, 0.11);
addOpticalClicks(phraseTime('optical mouse'), 9, 0.085, 0.13);

addMarsWind(phraseTime('minus-ninety-degree'), 4.2, 0.17);
addCrystalChime(phraseTime('seventy-two flights'), 523.25, 1.5, 0.14);
addCrystalChime(phraseTime('one thousand and four'), 659.25, 1.7, 0.15);

addRotorHum(phraseTime('Flight seventy-two') - 0.2, 4.4, 155, 128, 0.13);
addAlertLockLost(phraseTime('lost lock'), 0.17);
addCarbonSnapAndImpact(phraseTime('snapping all four blades'), 0.34);

const tWorlds = phraseTime('other worlds');
addCrystalChime(tWorlds, 440.0, 2.4, 0.16);
addCrystalChime(tWorlds + 0.15, 659.25, 2.3, 0.14);
addCrystalChime(tWorlds + 0.3, 880.0, 2.1, 0.11);

const wavSize = 44 + N * 2;
const out = Buffer.alloc(wavSize);
out.write('RIFF', 0);
out.writeUInt32LE(wavSize - 8, 4);
out.write('WAVE', 8);
out.write('fmt ', 12);
out.writeUInt32LE(16, 16);
out.writeUInt16LE(1, 20);
out.writeUInt16LE(1, 22);
out.writeUInt32LE(SR, 24);
out.writeUInt32LE(SR * 2, 28);
out.writeUInt16LE(2, 32);
out.writeUInt16LE(16, 34);
out.write('data', 36);
out.writeUInt32LE(N * 2, 40);

let peak = 0;
for (let i = 0; i < N; i++) {
  const s = Math.tanh(buf[i]);
  if (Math.abs(s) > peak) peak = Math.abs(s);
  out.writeInt16LE(Math.max(-32767, Math.min(32767, Math.round(s * 32767))), 44 + i * 2);
}
const outPath = path.join(ROOT, 'short-sfx.wav');
fs.writeFileSync(outPath, out);
console.log(`ingenuitymars/short-sfx.wav written (${totalSec.toFixed(1)}s, peak ${(20 * Math.log10(Math.max(1e-6, peak))).toFixed(1)} dBFS)`);
