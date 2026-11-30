// Synthesizes a clean, subtle, physically-timed 48 kHz mono SFX track for "How We Made Sand Think"
// strictly anchored to Whisper phrase timestamps in public/sandtothink/words.json.
// Pure Node.js PCM WAV synthesis (zero Python/scipy dependency, deterministic seeded PRNG).
import fs from 'node:fs';
import path from 'node:path';

const ROOT = path.join(process.cwd(), 'public', 'sandtothink');
const words = JSON.parse(fs.readFileSync(path.join(ROOT, 'words.json'), 'utf8'));
const timings = JSON.parse(fs.readFileSync(path.join(ROOT, 'timings.json'), 'utf8'));

const SR = 48000;
const totalSec = timings.total;
const N = Math.ceil(totalSec * SR);
const buf = new Float32Array(N);

const norm = (s) =>
  s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/[’']/g, "'").replace(/[^a-z0-9']/g, '');

const phraseTime = (ch, phrase) => {
  const target = norm(phrase);
  const list = words.filter((w) => w.ch === ch);
  for (let i = 0; i < list.length; i++) {
    let acc = '';
    for (let j = i; j < list.length && acc.length < target.length; j++) {
      acc += norm(list[j].w);
      if (acc === target) return list[i].s;
      if (!target.startsWith(acc)) break;
    }
  }
  const c = timings.chapters.find((x) => x.id === ch);
  return c ? c.start : 0;
};

let seed = 9001;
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

// Sound primitives (pitched harmonics in F minor / C minor clean documentary palette)
const addSubRumble = (t0, dur, amp = 0.22) => {
  let lp = 0;
  mixAt(t0, dur, (t, u) => {
    const env = Math.sin(Math.min(1, u / 0.15) * Math.PI * 0.5) * Math.sin(Math.min(1, (1 - u) / 0.25) * Math.PI * 0.5);
    lp = lp * 0.965 + rand() * 0.035;
    const sub = Math.sin(2 * Math.PI * 52 * t) * 0.55 + Math.sin(2 * Math.PI * 78 * t) * 0.25;
    return (sub + lp * 8.5) * env * amp;
  });
};

const addCrystalChime = (t0, freq = 523.25, dur = 1.6, amp = 0.16) => {
  mixAt(t0, dur, (t, u) => {
    const env = Math.min(1, t / 0.018) * Math.exp(-t * 3.1) * (1 - u);
    const sig =
      Math.sin(2 * Math.PI * freq * t) * 0.55 +
      Math.sin(2 * Math.PI * freq * 2.0 * t) * 0.28 * Math.exp(-t * 2.5) +
      Math.sin(2 * Math.PI * freq * 3.01 * t) * 0.14 * Math.exp(-t * 4.5);
    return sig * env * amp;
  });
};

const addLaserPulse = (t0, dur = 0.9, amp = 0.2) => {
  mixAt(t0, dur, (t, u) => {
    const env = Math.min(1, t / 0.012) * Math.exp(-t * 4.2);
    const f = 1480 * Math.exp(-t * 4.5) + 190;
    const phase = 2 * Math.PI * (190 * t + (1480 / 4.5) * (1 - Math.exp(-t * 4.5)));
    return (Math.sin(phase) * 0.7 + Math.sin(phase * 2) * 0.22 + rand() * 0.08 * (1 - u)) * env * amp;
  });
};

const addSwitchClick = (t0, high = true, amp = 0.24) => {
  const f = high ? 880 : 392;
  mixAt(t0, 0.18, (t) => {
    const env = Math.min(1, t / 0.003) * Math.exp(-t * 28);
    const body = Math.sin(2 * Math.PI * f * t) * 0.65 + Math.sin(2 * Math.PI * f * 1.5 * t) * 0.35;
    const snap = Math.exp(-t * 140) * rand() * 1.6;
    return (body + snap) * env * amp;
  });
};

const addSubDrop = (t0, dur = 1.1, amp = 0.28) => {
  mixAt(t0, dur, (t) => {
    const env = Math.min(1, t / 0.02) * Math.exp(-t * 2.8);
    const phase = 2 * Math.PI * (34 * t + (95 / 3.8) * (1 - Math.exp(-t * 3.8)));
    return Math.sin(phase) * env * amp;
  });
};

const addWhoosh = (t0, dur = 0.65, amp = 0.14) => {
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

// ---- Schedule physically-grounded SFX strictly on exact narration cues ----
// Ch0
addSubRumble(phraseTime('ch0', 'Melt it'), 3.4, 0.22);
addCrystalChime(phraseTime('ch0', 'grow it into a flawless crystal'), 523.25, 1.9, 0.16);
addWhoosh(phraseTime('ch0', 'slice it paper-thin'), 0.75, 0.15);
addLaserPulse(phraseTime('ch0', 'carve it with invisible light'), 1.0, 0.22);
addCrystalChime(phraseTime('ch0', 'ability to think'), 659.25, 1.8, 0.15);
addSubDrop(phraseTime('ch0', 'How does dead stone'), 1.2, 0.26);
addSubRumble(phraseTime('ch0', 'two-thousand-degree furnace'), 3.2, 0.26);

// Ch1
addSubRumble(phraseTime('ch1', 'blazing electric arc furnace'), 5.5, 0.22);
addWhoosh(phraseTime('ch1', 'rips the oxygen away'), 0.9, 0.15);
addCrystalChime(phraseTime('ch1', 'nine nines'), 698.46, 1.6, 0.14);
addSubRumble(phraseTime('ch1', 'melts in a glowing crucible'), 5.5, 0.2);
addCrystalChime(phraseTime('ch1', 'pulling out a gleaming'), 587.33, 2.0, 0.16);
addWhoosh(phraseTime('ch1', 'diamond wire saw'), 1.1, 0.16);
addLaserPulse(phraseTime('ch1', 'extreme ultraviolet light'), 1.2, 0.24);
addLaserPulse(phraseTime('ch1', 'carving billions of nanoscale trenches'), 0.9, 0.18);

// Ch2
addSwitchClick(phraseTime('ch2', 'phosphorus atoms'), true, 0.18);
addSwitchClick(phraseTime('ch2', 'boron atoms'), false, 0.18);
addWhoosh(phraseTime('ch2', 'a transistor'), 0.8, 0.14);
addSwitchClick(phraseTime('ch2', 'zero volts on the Gate'), false, 0.2);
addCrystalChime(phraseTime('ch2', 'positive voltage to the Gate'), 523.25, 1.4, 0.18);
addSwitchClick(phraseTime('ch2', 'digital one'), true, 0.24);
const tRapid = phraseTime('ch2', 'No mechanical lever');
for (let i = 0; i < 6; i++) addSwitchClick(tRapid + 1.2 + i * 0.42, i % 2 === 0, 0.14);

// Ch3
addSwitchClick(phraseTime('ch3', 'NOT gate'), true, 0.18);
addSwitchClick(phraseTime('ch3', 'Send in a zero'), true, 0.2);
addSwitchClick(phraseTime('ch3', 'Send in a one'), false, 0.22);
addWhoosh(phraseTime('ch3', 'in series'), 0.65, 0.13);
addSwitchClick(phraseTime('ch3', 'only the first input'), false, 0.18);
addSwitchClick(phraseTime('ch3', 'only the second'), false, 0.18);
addCrystalChime(phraseTime('ch3', 'both one'), 659.25, 1.3, 0.18);
addWhoosh(phraseTime('ch3', 'parallel copper tracks'), 0.8, 0.15);
addSwitchClick(phraseTime('ch3', 'Energize input A'), true, 0.2);
addCrystalChime(phraseTime('ch3', 'carry bit'), 783.99, 1.8, 0.2);
addCrystalChime(phraseTime('ch3', 'did arithmetic'), 1046.5, 1.9, 0.16);

// Ch4
addSubDrop(phraseTime('ch4', 'remove the input voltage'), 1.5, 0.28);
addWhoosh(phraseTime('ch4', 'two NOT gates'), 0.7, 0.14);
addCrystalChime(phraseTime('ch4', 'pulse a one'), 587.33, 1.4, 0.18);
addSwitchClick(phraseTime('ch4', 'disconnect the input'), true, 0.22);
addSwitchClick(phraseTime('ch4', 'access switches'), false, 0.22);
addSubDrop(phraseTime('ch4', 'snapping the entire circuit'), 0.85, 0.28);
addSwitchClick(phraseTime('ch4', 'snapping the entire circuit') + 0.04, true, 0.28);
addCrystalChime(phraseTime('ch4', 'Stack millions'), 523.25, 2.2, 0.18);

// Ch5
addWhoosh(phraseTime('ch5', 'skyscraper floors'), 1.2, 0.16);
const tClk = phraseTime('ch5', 'vibrating crystal');
const tZoom = phraseTime('ch5', 'Zoom out');
for (let t = tClk + 0.3; t < tZoom - 0.5; t += 0.62) {
  addSwitchClick(t, true, 0.13);
}
addWhoosh(tZoom, 1.4, 0.16);
addCrystalChime(phraseTime('ch5', 'single grain of sand'), 523.25, 2.4, 0.18);
addCrystalChime(phraseTime('ch5', 'compute the universe'), 659.25, 2.8, 0.18);
addCrystalChime(phraseTime('ch5', 'compute the universe') + 0.22, 783.99, 2.6, 0.14);

// Soft limiter + encode 16-bit PCM WAV
const wavSize = 44 + N * 2;
const out = Buffer.alloc(wavSize);
out.write('RIFF', 0);
out.writeUInt32LE(wavSize - 8, 4);
out.write('WAVE', 8);
out.write('fmt ', 12);
out.writeUInt32LE(16, 16);
out.writeUInt16LE(1, 20); // PCM
out.writeUInt16LE(1, 22); // mono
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
const outPath = path.join(ROOT, 'sfx.wav');
fs.writeFileSync(outPath, out);
console.log(`sfx.wav written (${totalSec.toFixed(1)}s, peak ${(20 * Math.log10(Math.max(1e-6, peak))).toFixed(1)} dBFS)`);
