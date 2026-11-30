// Synthesizes a clean, subtle, physically-timed 48 kHz mono SFX track for the standalone 2.8-min
// 9:16 3D explainer "SandToThinkShort", strictly anchored to public/sandtothink/short-words.json.
// Pure Node.js PCM WAV synthesis (deterministic seeded PRNG, zero external deps).
import fs from 'node:fs';
import path from 'node:path';

const ROOT = path.join(process.cwd(), 'public', 'sandtothink');
const shortData = JSON.parse(fs.readFileSync(path.join(ROOT, 'short-words.json'), 'utf8'));
const words = shortData.words;

const SR = 48000;
const totalSec = shortData.duration + 2.4;
const N = Math.ceil(totalSec * SR);
const buf = new Float32Array(N);

const norm = (s) =>
  s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/[’']/g, "'").replace(/[^a-z0-9']/g, '');

const phraseTime = (phrase) => {
  const target = norm(phrase);
  for (let i = 0; i < words.length; i++) {
    let acc = '';
    for (let j = i; j < words.length && acc.length < target.length; j++) {
      acc += norm(words[j].w);
      if (acc === target) return words[i].s;
      if (!target.startsWith(acc)) break;
    }
  }
  console.warn(`WARN: SFX phrase not found -> "${phrase}"`);
  return 0;
};

let seed = 7331;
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

const addSubRumble = (t0, dur, amp = 0.22) => {
  let lp = 0;
  mixAt(t0, dur, (t, u) => {
    const env =
      Math.sin(Math.min(1, u / 0.15) * Math.PI * 0.5) *
      Math.sin(Math.min(1, (1 - u) / 0.25) * Math.PI * 0.5);
    lp = lp * 0.965 + rand() * 0.035;
    const sub = Math.sin(2 * Math.PI * 52 * t) * 0.55 + Math.sin(2 * Math.PI * 78 * t) * 0.25;
    return (sub + lp * 8.5) * env * amp;
  });
};

const addCrystalChime = (t0, freq = 523.25, dur = 1.4, amp = 0.16) => {
  mixAt(t0, dur, (t, u) => {
    const env = Math.min(1, t / 0.015) * Math.exp(-t * 3.1) * (1 - u);
    const sig =
      Math.sin(2 * Math.PI * freq * t) * 0.55 +
      Math.sin(2 * Math.PI * freq * 2.0 * t) * 0.28 * Math.exp(-t * 2.6) +
      Math.sin(2 * Math.PI * freq * 3.01 * t) * 0.14 * Math.exp(-t * 4.8);
    return sig * env * amp;
  });
};

const addLaserPulse = (t0, dur = 0.9, amp = 0.22) => {
  mixAt(t0, dur, (t, u) => {
    const env = Math.min(1, t / 0.012) * Math.exp(-t * 4.3);
    const phase = 2 * Math.PI * (190 * t + (1480 / 4.5) * (1 - Math.exp(-t * 4.5)));
    return (Math.sin(phase) * 0.7 + Math.sin(phase * 2) * 0.22 + rand() * 0.08 * (1 - u)) * env * amp;
  });
};

const addSwitchClick = (t0, high = true, amp = 0.24) => {
  const f = high ? 880 : 392;
  mixAt(t0, 0.16, (t) => {
    const env = Math.min(1, t / 0.003) * Math.exp(-t * 30);
    const body = Math.sin(2 * Math.PI * f * t) * 0.65 + Math.sin(2 * Math.PI * f * 1.5 * t) * 0.35;
    const snap = Math.exp(-t * 140) * rand() * 1.5;
    return (body + snap) * env * amp;
  });
};

const addSubDrop = (t0, dur = 1.0, amp = 0.28) => {
  mixAt(t0, dur, (t) => {
    const env = Math.min(1, t / 0.018) * Math.exp(-t * 3.0);
    const phase = 2 * Math.PI * (34 * t + (95 / 3.8) * (1 - Math.exp(-t * 3.8)));
    return Math.sin(phase) * env * amp;
  });
};

const addWhoosh = (t0, dur = 0.55, amp = 0.14) => {
  let lp = 0;
  let hp = 0;
  mixAt(t0, dur, (_t, u) => {
    const env = Math.sin(u * Math.PI) ** 1.6;
    const n = rand();
    lp = lp * 0.88 + n * 0.12;
    hp = lp - hp * 0.6;
    return hp * 3.2 * env * amp;
  });
};

const addDataZip = (t0, freqStart = 420, freqEnd = 960, dur = 0.42, amp = 0.16) => {
  mixAt(t0, dur, (t, u) => {
    const env = Math.sin(u * Math.PI) ** 1.3;
    const f = freqStart + (freqEnd - freqStart) * u;
    return (Math.sin(2 * Math.PI * f * t) * 0.65 + Math.sin(2 * Math.PI * f * 1.5 * t) * 0.25) * env * amp;
  });
};

// ---- Act 0: Sand -> Melt -> Crystal -> Wafers -> EUV -> HOW? ----
addSubRumble(phraseTime('Melt it'), 2.3, 0.22);
addCrystalChime(phraseTime('flawless crystal'), 523.25, 1.6, 0.17);
addWhoosh(phraseTime('slice it'), 0.6, 0.15);
addLaserPulse(phraseTime('invisible light'), 0.9, 0.22);
addCrystalChime(phraseTime('learns to think'), 659.25, 1.5, 0.16);
addSubDrop(phraseTime('How'), 0.95, 0.28);
addSwitchClick(phraseTime('How') + 0.02, true, 0.22);

// ---- Act 1: MOSFET Transistor ----
addWhoosh(phraseTime('Inside sit'), 0.55, 0.14);
addSwitchClick(phraseTime('Zero volts'), false, 0.22);
addCrystalChime(phraseTime('tiny charge'), 523.25, 1.3, 0.18);
addSwitchClick(phraseTime('glowing bridge'), true, 0.24);
addCrystalChime(phraseTime('digital one'), 659.25, 1.2, 0.16);
const tZeroMov = phraseTime('Zero moving parts');
for (let i = 0; i < 6; i++) addSwitchClick(tZeroMov + 0.2 + i * 0.36, i % 2 === 1, 0.14);

// ---- Act 2: Logic Gates (NOT, AND, OR, XOR) ----
addWhoosh(phraseTime('Now wire transistors'), 0.6, 0.14);
addSwitchClick(phraseTime('zero becomes one'), true, 0.2);
addSwitchClick(phraseTime('one becomes zero'), false, 0.22);
addWhoosh(phraseTime('Wire two in series'), 0.55, 0.14);
addCrystalChime(phraseTime('an AND gate'), 659.25, 1.1, 0.17);
addWhoosh(phraseTime('Slide them parallel'), 0.6, 0.15);
addCrystalChime(phraseTime('an OR gate'), 783.99, 1.1, 0.17);
addWhoosh(phraseTime('Combine them to reject'), 0.55, 0.14);
addSwitchClick(phraseTime('an XOR gate'), true, 0.22);
addCrystalChime(phraseTime('inputs disagree'), 880, 1.2, 0.16);

// ---- Act 3: Half Adder -> ALU ----
addWhoosh(phraseTime('Now combine just'), 0.6, 0.14);
addSwitchClick(phraseTime('Feed in one plus'), true, 0.2);
addCrystalChime(phraseTime('carry bit of one'), 783.99, 1.4, 0.19);
addCrystalChime(phraseTime('which is two'), 1046.5, 1.5, 0.16);
addWhoosh(phraseTime('Chain dozens together'), 0.85, 0.16);
addCrystalChime(phraseTime('the ALU'), 659.25, 1.6, 0.18);

// ---- Act 4: Memory (SRAM Loop -> RAM Grid) ----
addSubDrop(phraseTime('forgets the answer'), 1.1, 0.26);
addWhoosh(phraseTime('So loop two'), 0.6, 0.15);
addCrystalChime(phraseTime('Pulse a one'), 587.33, 1.2, 0.17);
addWhoosh(phraseTime('disconnect the input'), 0.5, 0.15);
addSwitchClick(phraseTime('lock each other'), true, 0.24);
addCrystalChime(phraseTime('trapping memory'), 523.25, 1.8, 0.16);
addWhoosh(phraseTime('Stack millions'), 0.9, 0.16);
addCrystalChime(phraseTime('address in RAM'), 783.99, 1.4, 0.16);

// ---- Act 5: Program Instructions -> Control Unit & Quartz Clock ----
addDataZip(phraseTime('load a number'), 420, 740, 0.4, 0.16);
addDataZip(phraseTime('add another'), 540, 880, 0.4, 0.16);
addDataZip(phraseTime('store the result'), 660, 1020, 0.45, 0.16);
addCrystalChime(phraseTime('is a program'), 659.25, 1.3, 0.16);
addWhoosh(phraseTime('The Control Unit'), 0.65, 0.15);
const tClockStart = phraseTime('vibrating quartz crystal');
const tFetch = phraseTime('First, FETCH');
for (let t = tClockStart + 0.35; t < tFetch - 0.5; t += 0.62) {
  addSwitchClick(t, true, 0.12);
}

// ---- Act 6: Fetch -> Decode -> Execute -> Store ----
addDataZip(phraseTime('First, FETCH'), 440, 880, 0.55, 0.18);
addSwitchClick(phraseTime('Second, DECODE'), true, 0.22);
addCrystalChime(phraseTime('opens the exact'), 659.25, 1.1, 0.16);
addDataZip(phraseTime('Third, EXECUTE'), 520, 1080, 0.55, 0.18);
addCrystalChime(phraseTime('computes the answer'), 880, 1.3, 0.18);
addDataZip(phraseTime('writes it back'), 920, 520, 0.55, 0.17);
const tRepeat = phraseTime('Repeat that cycle');
for (let i = 0; i < 8; i++) addSwitchClick(tRepeat + 0.2 + i * 0.28, i % 2 === 0, 0.11);

// ---- Act 7: Finale Return to Sand ----
addWhoosh(phraseTime('humble grain of sand'), 1.1, 0.16);
addCrystalChime(phraseTime('made sand think'), 523.25, 2.4, 0.18);
addCrystalChime(phraseTime('made sand think') + 0.18, 659.25, 2.4, 0.16);
addCrystalChime(phraseTime('made sand think') + 0.36, 783.99, 2.2, 0.14);

// Soft limiter + encode 16-bit PCM WAV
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
console.log(`short-sfx.wav written (${totalSec.toFixed(1)}s, peak ${(20 * Math.log10(Math.max(1e-6, peak))).toFixed(1)} dBFS)`);
