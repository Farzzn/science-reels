// Synthesizes a clean, subtle, physically-timed 48 kHz mono SFX track for "EarthTunnelShort"
// strictly anchored to Whisper word timestamps in public/earthtunnel/short-words.json.
import fs from 'node:fs';
import path from 'node:path';

const ROOT = path.join(process.cwd(), 'public', 'earthtunnel');
const shortData = JSON.parse(fs.readFileSync(path.join(ROOT, 'short-words.json'), 'utf8'));
const words = shortData.words;

const SR = 48000;
const totalSec = shortData.duration + 2.4;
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

let seed = 4242;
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
      Math.sin(Math.min(1, u / 0.14) * Math.PI * 0.5) *
      Math.sin(Math.min(1, (1 - u) / 0.25) * Math.PI * 0.5);
    lp = lp * 0.965 + rand() * 0.035;
    const sub = Math.sin(2 * Math.PI * 48 * t) * 0.55 + Math.sin(2 * Math.PI * 72 * t) * 0.25;
    return (sub + lp * 8.0) * env * amp;
  });
};

const addCrystalChime = (t0, freq = 523.25, dur = 1.5, amp = 0.16) => {
  mixAt(t0, dur, (t, u) => {
    const env = Math.min(1, t / 0.016) * Math.exp(-t * 3.0) * (1 - u);
    const sig =
      Math.sin(2 * Math.PI * freq * t) * 0.55 +
      Math.sin(2 * Math.PI * freq * 2.0 * t) * 0.28 * Math.exp(-t * 2.6) +
      Math.sin(2 * Math.PI * freq * 3.01 * t) * 0.14 * Math.exp(-t * 4.5);
    return sig * env * amp;
  });
};

const addWhoosh = (t0, dur = 0.75, amp = 0.15) => {
  let lp = 0;
  let hp = 0;
  mixAt(t0, dur, (_t, u) => {
    const env = Math.sin(u * Math.PI) ** 1.5;
    const n = rand();
    lp = lp * 0.87 + n * 0.13;
    hp = lp - hp * 0.58;
    return hp * 3.0 * env * amp;
  });
};

const addSubDrop = (t0, dur = 0.95, amp = 0.26) => {
  mixAt(t0, dur, (t) => {
    const env = Math.min(1, t / 0.018) * Math.exp(-t * 3.0);
    const phase = 2 * Math.PI * (34 * t + (92 / 3.8) * (1 - Math.exp(-t * 3.8)));
    return Math.sin(phase) * env * amp;
  });
};

const addZip = (t0, f0 = 380, f1 = 920, dur = 0.45, amp = 0.15) => {
  mixAt(t0, dur, (t, u) => {
    const env = Math.sin(u * Math.PI) ** 1.3;
    const f = f0 + (f1 - f0) * u;
    return (Math.sin(2 * Math.PI * f * t) * 0.65 + Math.sin(2 * Math.PI * f * 1.5 * t) * 0.22) * env * amp;
  });
};

// Schedule physically-grounded Gravity Train SFX
addSubRumble(phraseTime('drilling a straight tunnel'), 3.2, 0.22);
addCrystalChime(phraseTime('Indian Ocean', 0), 587.33, 1.4, 0.15);
addSubDrop(phraseTime('let go'), 0.85, 0.24);
addWhoosh(phraseTime('plunge past'), 1.1, 0.17);
addZip(phraseTime('twenty-eight thousand'), 360, 1120, 0.75, 0.16);
addCrystalChime(phraseTime('cancels out'), 440, 1.5, 0.14);
addSubDrop(phraseTime('gravity drops to zero'), 1.0, 0.24);
addCrystalChime(phraseTime('gravity drops to zero') + 0.05, 523.25, 1.5, 0.15);
addWhoosh(phraseTime('rocket straight through'), 0.9, 0.18);
addCrystalChime(phraseTime('forty-two minutes', 0), 659.25, 1.6, 0.18);
addWhoosh(phraseTime('fall right back'), 0.8, 0.15);
addCrystalChime(phraseTime('almost ninety minutes'), 523.25, 1.8, 0.16);
addCrystalChime(phraseTime('almost ninety minutes') + 0.18, 783.99, 1.6, 0.13);
addSubDrop(phraseTime('craziest twist'), 0.9, 0.26);
addZip(phraseTime('New York to London'), 460, 880, 0.42, 0.15);
addZip(phraseTime('Texas to Tokyo'), 520, 980, 0.42, 0.15);
addWhoosh(phraseTime('Drop anywhere'), 0.85, 0.16);
const tFinal42 = phraseTime('forty-two minutes', 1);
addCrystalChime(tFinal42, 523.25, 2.2, 0.18);
addCrystalChime(tFinal42 + 0.14, 659.25, 2.2, 0.16);
addCrystalChime(tFinal42 + 0.28, 783.99, 2.0, 0.14);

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
console.log(`earthtunnel/short-sfx.wav written (${totalSec.toFixed(1)}s, peak ${(20 * Math.log10(Math.max(1e-6, peak))).toFixed(1)} dBFS)`);
