// Generates the voiceover for OriginOfMass (public/originofmass).
//  1. Gemini Kore TTS per chapter with ONE consistent calm documentary style (no pitch alteration)
//  2. Trims leading/trailing silence & normalises loudness to -16 LUFS at native 24 kHz mono PCM
//  3. Concatenates with 0.4s lead, 0.85s chapter gaps, 1.4s tail -> public/originofmass/voiceover.wav (< 100 MB)
//  4. Writes public/originofmass/timings.json
//  5. Runs per-chapter greedy whisper.cpp (-bo 1 -bs 1) and aligns to exact script tokens -> words.json & captions.srt
import fs from 'node:fs';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import { transcribe, toCaptions } from '@remotion/install-whisper-cpp';
import { WHISPER_MODEL, WHISPER_PATH, WHISPER_VERSION } from '../whisper-config.mjs';

const ROOT = path.join(process.cwd(), 'public', 'originofmass');
const RAW = path.join(ROOT, 'chapters-raw');
const CLEAN = path.join(ROOT, 'chapters');
fs.mkdirSync(RAW, { recursive: true });
fs.mkdirSync(CLEAN, { recursive: true });

const script = JSON.parse(fs.readFileSync(path.join(ROOT, 'script.json'), 'utf8'));
const force = process.argv.includes('--force') ? process.argv[process.argv.indexOf('--force') + 1] : null;
const noTts = process.argv.includes('--no-tts');
const GAP = 0.85;

const ff = (args) => execFileSync('ffmpeg', ['-hide_banner', '-loglevel', 'error', '-y', ...args], { stdio: 'inherit' });
const dur = (f) => parseFloat(execFileSync('ffprobe', ['-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', f]).toString());

for (const ch of script.chapters) {
  if (noTts) break;
  const raw = path.join(RAW, `${ch.id}.wav`);
  if (fs.existsSync(raw) && force !== ch.id) { console.log(`skip TTS ${ch.id}`); continue; }
  const txt = path.join(RAW, `${ch.id}.txt`);
  fs.writeFileSync(txt, ch.text);
  console.log(`TTS ${ch.id} ...`);
  execFileSync('node', ['scripts/tts.mjs', txt, raw, script.voice, script.style], { stdio: 'inherit' });
}

const availChapters = script.chapters.filter((ch) => fs.existsSync(path.join(RAW, `${ch.id}.wav`)));
const voiceoverWav = path.join(ROOT, 'voiceover.wav');
const timingsFile = path.join(ROOT, 'timings.json');
let timings;
let total;

if (noTts && !process.argv.includes('--rebuild-wav') && fs.existsSync(voiceoverWav) && fs.existsSync(timingsFile)) {
  const existing = JSON.parse(fs.readFileSync(timingsFile, 'utf8'));
  timings = existing.chapters;
  total = existing.total;
  console.log(`Reusing existing voiceover.wav (${total.toFixed(1)}s) and timings.json`);
} else {
  for (const ch of availChapters) {
    const raw = path.join(RAW, `${ch.id}.wav`);
    const out = path.join(CLEAN, `${ch.id}.wav`);
    const trim = 'silenceremove=start_periods=1:start_threshold=-45dB:start_silence=0.05,areverse,silenceremove=start_periods=1:start_threshold=-45dB:start_silence=0.15,areverse';
    ff(['-i', raw, '-af', `${trim},loudnorm=I=-16:TP=-1.5:LRA=11`, '-ar', '24000', '-ac', '1', '-c:a', 'pcm_s16le', out]);
  }

  const silence = path.join(CLEAN, 'gap.wav');
  ff(['-f', 'lavfi', '-i', 'anullsrc=r=24000:cl=mono', '-t', String(GAP), '-c:a', 'pcm_s16le', silence]);
  const lead = path.join(CLEAN, 'lead.wav');
  ff(['-f', 'lavfi', '-i', 'anullsrc=r=24000:cl=mono', '-t', '0.4', '-c:a', 'pcm_s16le', lead]);

  const list = [lead];
  timings = [];
  let t = dur(lead);
  availChapters.forEach((ch, i) => {
    const f = path.join(CLEAN, `${ch.id}.wav`);
    const d = dur(f);
    timings.push({ id: ch.id, title: ch.title, start: +t.toFixed(3), end: +(t + d).toFixed(3) });
    list.push(f);
    t += d;
    if (i < availChapters.length - 1) { list.push(silence); t += GAP; }
  });
  const tail = path.join(CLEAN, 'tail.wav');
  ff(['-f', 'lavfi', '-i', 'anullsrc=r=24000:cl=mono', '-t', '1.4', '-c:a', 'pcm_s16le', tail]);
  list.push(tail); t += 1.4;

  const listFile = path.join(CLEAN, 'concat.txt');
  fs.writeFileSync(listFile, list.map((f) => `file '${f.replace(/\\/g, '/')}'`).join('\n'));
  ff(['-f', 'concat', '-safe', '0', '-i', listFile, '-ar', '24000', '-ac', '1', '-c:a', 'pcm_s16le', voiceoverWav]);

  total = dur(voiceoverWav);
  const wavMb = (fs.statSync(voiceoverWav).size / 1048576).toFixed(2);
  fs.writeFileSync(timingsFile, JSON.stringify({ total: +total.toFixed(3), chapters: timings }, null, 2));
  console.log(`voiceover.wav ${total.toFixed(1)}s (${(total / 60).toFixed(2)}m), ${wavMb} MB`);
  console.table(timings);
}

// ---- Per-Chapter Whisper Alignment ----
const norm = (s) => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/[’']/g, "'").replace(/[^a-z0-9']/g, '');
const chRange = Object.fromEntries(timings.map((c) => [c.id, c]));
const whisperJson = path.join(ROOT, 'whisper-raw.json');
const retranscribe = process.argv.includes('--retranscribe');
fs.mkdirSync('temp', { recursive: true });
const wav16 = path.resolve('temp', 'originofmass-16k.wav');
if (!fs.existsSync(wav16) || !noTts) {
  ff(['-i', voiceoverWav, '-ar', '16000', '-ac', '1', wav16]);
}

let wwords = [];
if (fs.existsSync(whisperJson) && !retranscribe && noTts) {
  wwords = JSON.parse(fs.readFileSync(whisperJson, 'utf8'));
} else {
  for (const ch of availChapters) {
    const chCache = path.join(RAW, `${ch.id}-whisper.json`);
    const r = chRange[ch.id];
    let chWords;
    if (fs.existsSync(chCache) && !retranscribe && force !== ch.id) {
      chWords = JSON.parse(fs.readFileSync(chCache, 'utf8'));
      console.log(`Whisper ${ch.id}: cached (${chWords.length} words)`);
    } else {
      const t0 = Date.now();
      const chWav = path.join(CLEAN, `${ch.id}.wav`);
      const chWav16 = path.resolve('temp', `originofmass-${ch.id}-16k.wav`);
      ff(['-i', chWav, '-ar', '16000', '-ac', '1', chWav16]);
      console.log(`Whisper ${ch.id} (${(r.end - r.start).toFixed(1)}s) ...`);
      const out = await transcribe({
        inputPath: chWav16, model: WHISPER_MODEL, whisperPath: WHISPER_PATH, whisperCppVersion: WHISPER_VERSION,
        tokenLevelTimestamps: true, printOutput: false, language: 'en',
        additionalArgs: ['-bo', '1', '-bs', '1'],
      });
      const { captions } = toCaptions({ whisperCppOutput: out });
      chWords = captions
        .map((c) => ({ t: c.text.trim(), s: +(r.start + c.startMs / 1000).toFixed(3), e: +(r.start + c.endMs / 1000).toFixed(3), ch: ch.id }))
        .filter((w) => norm(w.t));
      fs.writeFileSync(chCache, JSON.stringify(chWords));
      console.log(`Whisper ${ch.id}: ${chWords.length} words in ${((Date.now() - t0) / 1000).toFixed(1)}s`);
    }
    wwords.push(...chWords);
  }
  fs.writeFileSync(whisperJson, JSON.stringify(wwords));
}

const intToWords = (num, prevRaw = '') => {
  const ones = ['zero', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine',
    'ten', 'eleven', 'twelve', 'thirteen', 'fourteen', 'fifteen', 'sixteen', 'seventeen', 'eighteen', 'nineteen'];
  const tens = ['', '', 'twenty', 'thirty', 'forty', 'fifty', 'sixty', 'seventy', 'eighty', 'ninety'];
  const special = {
    '000': ['thousand'],
    '9999': ['nine', 'nine', 'nine', 'nine'],
    '1905': ['nineteen', 'oh', 'five'],
    '1964': ['nineteen', 'sixty', 'four'],
    '2008': ['two', 'thousand', 'eight'],
    '2012': ['two', 'thousand', 'twelve'],
    '2013': ['twenty', 'thirteen'],
    '2015': ['twenty', 'fifteen'],
    '2018': ['two', 'thousand', 'eighteen'],
    '2026': ['twenty', 'twenty', 'six'],
    '2030': ['twenty', 'thirty'],
  };
  if (special[num]) return special[num];
  if (num === '511' && prevRaw === '0') return ['five', 'one', 'one'];
  if (num === '84' && prevRaw === '0') return ['eight', 'four'];
  if (num === '25' && prevRaw === '125') return ['two', 'five'];
  const n = Number(num);
  if (!Number.isInteger(n) || n < 0 || n > 999) return [num];
  if (n < 20) return [ones[n]];
  if (n < 100) return n % 10 === 0 ? [tens[Math.floor(n / 10)]] : [tens[Math.floor(n / 10)], ones[n % 10]];
  const h = ones[Math.floor(n / 100)];
  const rem = n % 100;
  return rem === 0 ? [h, 'hundred'] : [h, 'hundred', ...intToWords(String(rem))];
};

const expandWhisperTokens = (rawWords) => {
  const out = [];
  for (let idx = 0; idx < rawWords.length; idx++) {
    const w = rawWords[idx];
    const clean = w.t.trim().replace(/^[^a-zA-Z0-9]+|[^a-zA-Z0-9]+$/g, '');
    const prevRaw = idx > 0 ? rawWords[idx - 1].t.trim().replace(/^[^a-zA-Z0-9]+|[^a-zA-Z0-9]+$/g, '') : '';
    if (/^\d+$/.test(clean)) {
      const parts = intToWords(clean, prevRaw);
      const span = Math.max(0.01, w.e - w.s);
      parts.forEach((p, k) => {
        const s = +(w.s + (span * k) / parts.length).toFixed(3);
        const e = +(w.s + (span * (k + 1)) / parts.length).toFixed(3);
        out.push({ t: p, s, e, ch: w.ch });
      });
    } else {
      out.push(w);
    }
  }
  return out;
};

const alignChapter = (ch, rawChWwords) => {
  const chWwords = expandWhisperTokens(rawChWwords);
  const sw = [];
  for (const raw of ch.text.split(/\s+/).filter(Boolean)) {
    const parts = raw.split(/[-–—]/).filter((p) => norm(p));
    parts.forEach((p, i) => sw.push({ w: i === parts.length - 1 ? raw : '', key: norm(p), ch: ch.id, display: raw, first: i === 0 }));
  }
  const wk = chWwords.map((w) => norm(w.t));
  const n = sw.length, m = wk.length;
  const GAP_S = -1, MATCH = 3, MIS = -1;
  const score = new Int32Array((n + 1) * (m + 1));
  const dir = new Uint8Array((n + 1) * (m + 1));
  const idx = (i, j) => i * (m + 1) + j;
  for (let i = 1; i <= n; i++) { score[idx(i, 0)] = i * GAP_S; dir[idx(i, 0)] = 2; }
  for (let j = 1; j <= m; j++) { score[idx(0, j)] = j * GAP_S; dir[idx(0, j)] = 3; }
  const sim = (a, b) => (a === b ? MATCH : (a.length > 3 && b.length > 3 && (a.startsWith(b) || b.startsWith(a))) ? 1 : MIS);
  for (let i = 1; i <= n; i++) {
    for (let j = 1; j <= m; j++) {
      let best = score[idx(i - 1, j - 1)] + sim(sw[i - 1].key, wk[j - 1]);
      let bestDir = 1;
      const u = score[idx(i - 1, j)] + GAP_S;
      if (u > best) { best = u; bestDir = 2; }
      const l = score[idx(i, j - 1)] + GAP_S;
      if (l > best) { best = l; bestDir = 3; }
      if (j >= 2) {
        const c2 = wk[j - 2] + wk[j - 1];
        if (sw[i - 1].key === c2) {
          const m2 = score[idx(i - 1, j - 2)] + MATCH + 1;
          if (m2 >= best) { best = m2; bestDir = 4; }
        } else if (c2.length > 4 && sw[i - 1].key.length > 4 && (sw[i - 1].key.startsWith(c2) || c2.startsWith(sw[i - 1].key))) {
          const m2 = score[idx(i - 1, j - 2)] + 2;
          if (m2 > best) { best = m2; bestDir = 4; }
        }
      }
      if (j >= 3) {
        const c3 = wk[j - 3] + wk[j - 2] + wk[j - 1];
        if (sw[i - 1].key === c3) {
          const m3 = score[idx(i - 1, j - 3)] + MATCH + 2;
          if (m3 >= best) { best = m3; bestDir = 5; }
        }
      }
      score[idx(i, j)] = best;
      dir[idx(i, j)] = bestDir;
    }
  }
  const map = new Array(n).fill(null);
  for (let i = n, j = m; i > 0 || j > 0;) {
    const d = dir[idx(i, j)];
    if (d === 1) { if (sim(sw[i - 1].key, wk[j - 1]) > 0) map[i - 1] = [j - 1, j - 1]; i--; j--; }
    else if (d === 4) { map[i - 1] = [j - 2, j - 1]; i--; j -= 2; }
    else if (d === 5) { map[i - 1] = [j - 3, j - 1]; i--; j -= 3; }
    else if (d === 2) i--; else j--;
  }

  const r = chRange[ch.id];
  const times = sw.map((t, i) => (map[i] ? { s: chWwords[map[i][0]].s, e: chWwords[map[i][1]].e } : null));
  let matched = 0;
  for (let i = 0; i < n; i++) {
    if (times[i]) { matched++; continue; }
    let a = i - 1; while (a >= 0 && !times[a]) a--;
    let b = i + 1; while (b < n && !times[b]) b++;
    const ta = a >= 0 ? times[a].e : r.start;
    const tb = b < n ? times[b].s : r.end;
    const k = (i - a) / (b - a);
    const s = ta + (tb - ta) * k;
    times[i] = { s, e: Math.min(tb, s + 0.25) };
  }
  for (let i = 0; i < n; i++) {
    times[i].s = Math.min(Math.max(times[i].s, r.start), r.end);
    times[i].e = Math.min(Math.max(times[i].e, times[i].s), r.end);
  }
  const chOut = [];
  for (let i = 0; i < n; i++) {
    if (sw[i].first) chOut.push({ w: sw[i].display, k: norm(sw[i].display.replace(/[-–—]/g, ' ')), ch: ch.id, s: +times[i].s.toFixed(3), e: +times[i].e.toFixed(3) });
    else chOut[chOut.length - 1].e = +times[i].e.toFixed(3);
  }
  console.log(`  Align ${ch.id}: ${matched}/${n} tokens (${((matched / n) * 100).toFixed(1)}%), whisper ${m}`);
  return { chOut, matched, n, m };
};

const words = [];
let totalMatched = 0, totalN = 0, totalM = 0;
for (const ch of availChapters) {
  const chWwords = wwords.filter((w) => w.ch ? w.ch === ch.id : (w.s >= chRange[ch.id].start - 0.1 && w.s <= chRange[ch.id].end + 0.1));
  const res = alignChapter(ch, chWwords);
  words.push(...res.chOut);
  totalMatched += res.matched;
  totalN += res.n;
  totalM += res.m;
}
fs.writeFileSync(path.join(ROOT, 'words.json'), JSON.stringify(words));
console.log(`Aligned ${totalMatched}/${totalN} tokens (${((totalMatched / totalN) * 100).toFixed(1)}%), whisper words ${totalM}`);

const fmt = (t) => { const ms = Math.round(t * 1000); const h = Math.floor(ms / 3600000), mi = Math.floor(ms / 60000) % 60, s = Math.floor(ms / 1000) % 60; return `${String(h).padStart(2, '0')}:${String(mi).padStart(2, '0')}:${String(s).padStart(2, '0')},${String(ms % 1000).padStart(3, '0')}`; };
const cues = []; let cur = [];
words.forEach((w, i) => {
  cur.push(w);
  const end = /[.?!]"?$/.test(w.w) || cur.length >= 8 || (i + 1 < words.length && words[i + 1].ch !== w.ch);
  if (end) { cues.push(cur); cur = []; }
});
if (cur.length) cues.push(cur);
fs.writeFileSync(path.join(ROOT, 'captions.srt'), cues.map((c, i) => `${i + 1}\n${fmt(c[0].s)} --> ${fmt(c[c.length - 1].e + 0.15)}\n${c.map((w) => w.w).join(' ')}\n`).join('\n'));
console.log(`captions.srt: ${cues.length} cues`);
