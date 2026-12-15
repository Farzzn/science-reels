// Generates the voiceover for Bose-Einstein Condensate (public/boseeinstein).
//  1. Seam-safe chunked Gemini TTS (`en-us-riko`, every chunk < 120s) with ONE constant calm documentary style
//  2. Trims leading/trailing silence + matches active voiced-RMS via CONSTANT linear gain (no single-pass dynamic loudnorm!)
//  3. Assembles 24 kHz 16-bit mono PCM voiceover.wav (< 95 MB) + timings.json with intra-chapter join timestamps
//  4. Runs per-chapter greedy whisper.cpp (-bo 1 -bs 1) with stale-cache invalidation + Needleman-Wunsch alignment
import fs from 'node:fs';
import path from 'node:path';
import { execFileSync, spawnSync } from 'node:child_process';
import { transcribe, toCaptions } from '@remotion/install-whisper-cpp';
import { WHISPER_MODEL, WHISPER_PATH, WHISPER_VERSION } from '../whisper-config.mjs';

const ROOT = path.join(process.cwd(), 'public', 'boseeinstein');
const RAW = path.join(ROOT, 'chapters-raw');
const CLEAN = path.join(ROOT, 'chapters');
const TEMP = path.join(process.cwd(), 'temp');
fs.mkdirSync(RAW, { recursive: true });
fs.mkdirSync(CLEAN, { recursive: true });
fs.mkdirSync(TEMP, { recursive: true });

const script = JSON.parse(fs.readFileSync(path.join(ROOT, 'script.json'), 'utf8'));
const forceIdx = process.argv.indexOf('--force');
const force = forceIdx >= 0 ? process.argv[forceIdx + 1] : null;
const noTts = process.argv.includes('--no-tts');
const retranscribe = process.argv.includes('--retranscribe');

const CHUNK_GAP = 0.55;
const CHAPTER_GAP = 0.85;
const LEAD_SILENCE = 0.4;
const TAIL_SILENCE = 1.4;
const TARGET_LUFS = -16.0;

const ff = (args) => execFileSync('ffmpeg', ['-hide_banner', '-loglevel', 'error', '-y', ...args], { stdio: 'inherit' });
const dur = (f) => parseFloat(execFileSync('ffprobe', ['-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', f]).toString().trim());

function probeEbur128(wavPath) {
  const res = spawnSync('ffmpeg', ['-hide_banner', '-i', wavPath, '-af', 'ebur128=peak=true', '-f', 'null', '-'], {
    encoding: 'utf8',
    maxBuffer: 64 * 1024 * 1024,
  });
  const text = (res.stdout || '') + '\n' + (res.stderr || '');
  const iMatch = text.match(/Integrated loudness:\s*[\r\n]+\s*I:\s*([-+]?\d+(?:\.\d+)?)\s*LUFS/i);
  const pMatch = text.match(/True peak:\s*[\r\n]+\s*Peak:\s*([-+]?\d+(?:\.\d+)?)\s*dBFS/i);
  return {
    i: iMatch ? parseFloat(iMatch[1]) : NaN,
    peak: pMatch ? parseFloat(pMatch[1]) : NaN,
    tail: text.trim().split(/\r?\n/).slice(-10).join('\n'),
  };
}

function readWavMonoFloat(wavPath) {
  const buf = fs.readFileSync(wavPath);
  if (buf.toString('ascii', 0, 4) !== 'RIFF') throw new Error(`Not a RIFF WAV: ${wavPath}`);
  let pos = 12;
  let sampleRate = 24000;
  let channels = 1;
  let bitsPerSample = 16;
  let dataStart = -1;
  let dataSize = 0;
  while (pos + 8 <= buf.length) {
    const id = buf.toString('ascii', pos, pos + 4);
    const sz = buf.readUInt32LE(pos + 4);
    const body = pos + 8;
    if (id === 'fmt ') {
      channels = buf.readUInt16LE(body + 2);
      sampleRate = buf.readUInt32LE(body + 4);
      bitsPerSample = buf.readUInt16LE(body + 14);
    } else if (id === 'data') {
      dataStart = body;
      dataSize = Math.min(sz, buf.length - body);
      break;
    }
    pos = body + sz + (sz % 2);
  }
  if (dataStart < 0 || bitsPerSample !== 16 || channels !== 1) {
    throw new Error(`Expected 16-bit mono PCM in ${wavPath} (got ch=${channels}, bits=${bitsPerSample})`);
  }
  const n = Math.floor(dataSize / 2);
  const samples = new Float64Array(n);
  for (let i = 0; i < n; i++) samples[i] = buf.readInt16LE(dataStart + i * 2) / 32768;
  return { samples, sampleRate };
}

function measureVoicedRmsDb(wavPath, startSec = 0, endSec = Infinity) {
  const { samples, sampleRate } = readWavMonoFloat(wavPath);
  const frameLen = Math.round(sampleRate * 0.02); // 20 ms
  const i0 = Math.max(0, Math.floor(startSec * sampleRate));
  const i1 = Math.min(samples.length, Number.isFinite(endSec) ? Math.floor(endSec * sampleRate) : samples.length);
  const threshold = Math.pow(10, -38 / 20);
  let activeSqSum = 0;
  let activeSamples = 0;
  for (let off = i0; off + frameLen <= i1; off += frameLen) {
    let sq = 0;
    for (let k = 0; k < frameLen; k++) {
      const v = samples[off + k];
      sq += v * v;
    }
    const frameRms = Math.sqrt(sq / frameLen);
    if (frameRms > threshold) {
      activeSqSum += sq;
      activeSamples += frameLen;
    }
  }
  if (!activeSamples) return -60;
  const rms = Math.sqrt(activeSqSum / activeSamples);
  return 20 * Math.log10(Math.max(rms, 1e-9));
}

// Build flat chunk descriptors per chapter
const chapterSpecs = script.chapters.map((ch) => {
  const rawChunks = (ch.chunks && ch.chunks.length ? ch.chunks : [ch.text]);
  const chunks = rawChunks.map((text, idx) => ({
    chunkId: rawChunks.length === 1 ? ch.id : `${ch.id}${String.fromCharCode(97 + idx)}`,
    chId: ch.id,
    idx,
    text,
    words: text.split(/\s+/).filter(Boolean).length,
  }));
  return { ...ch, chunkSpecs: chunks };
});

// ---- 1. Seam-Safe Chunked Gemini TTS ----
const forcedChapters = new Set();
for (const ch of chapterSpecs) {
  for (const ck of ch.chunkSpecs) {
    if (noTts) break;
    const raw = path.join(RAW, `${ck.chunkId}.wav`);
    const shouldForce = force === ck.chunkId || force === ch.id;
    if (fs.existsSync(raw) && !shouldForce) {
      const d = dur(raw);
      console.log(`skip TTS ${ck.chunkId} (${d.toFixed(1)}s, ${ck.words}w)`);
      continue;
    }
    if (shouldForce) forcedChapters.add(ch.id);
    const txt = path.join(RAW, `${ck.chunkId}.txt`);
    fs.writeFileSync(txt, ck.text);
    console.log(`TTS ${ck.chunkId} (${ck.words}w) ...`);
    execFileSync('node', ['scripts/tts.mjs', txt, raw, script.voice, script.style], { stdio: 'inherit' });
    const d = dur(raw);
    const wpm = (ck.words / (d / 60)).toFixed(1);
    console.log(`  -> ${ck.chunkId}: ${d.toFixed(2)}s (${ck.words}w, ${wpm} WPM)`);
    if (d > 125) {
      console.warn(`WARNING: ${ck.chunkId} is ${d.toFixed(1)}s (> 125s seam safety threshold)!`);
    }
  }
}

// ---- 2. Trim + Constant Linear Voiced-RMS Matching -> 24 kHz Mono PCM ----
const availChapters = chapterSpecs.filter((ch) =>
  ch.chunkSpecs.every((ck) => fs.existsSync(path.join(RAW, `${ck.chunkId}.wav`)))
);
if (availChapters.length !== chapterSpecs.length) {
  console.warn(`Only ${availChapters.length}/${chapterSpecs.length} chapters have all chunk WAVs.`);
}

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
  const trimFilter = 'silenceremove=start_periods=1:start_threshold=-45dB:start_silence=0.05,areverse,silenceremove=start_periods=1:start_threshold=-45dB:start_silence=0.15,areverse,afade=t=in:st=0:d=0.015';
  const trimmedMap = new Map();

  for (const ch of availChapters) {
    for (const ck of ch.chunkSpecs) {
      const raw = path.join(RAW, `${ck.chunkId}.wav`);
      const trimmed = path.join(TEMP, `bec-trim-${ck.chunkId}.wav`);
      ff(['-i', raw, '-af', trimFilter, '-ar', '24000', '-ac', '1', '-c:a', 'pcm_s16le', trimmed]);
      const tDur = dur(trimmed);
      const tVoicedRms = measureVoicedRmsDb(trimmed);
      trimmedMap.set(ck.chunkId, { trimmed, tDur, tVoicedRms });
    }
  }

  // Calibrate global voiced-RMS target from ch0's measured LUFS so speech sits cleanly at -16.0 LUFS
  const ch0Info = trimmedMap.get('ch0');
  if (!ch0Info) throw new Error('Missing ch0 trimmed WAV for loudness reference');
  const ch0Ebu = probeEbur128(ch0Info.trimmed);
  const ch0GainDb = TARGET_LUFS - ch0Ebu.i;
  const targetVoicedRms = ch0Info.tVoicedRms + ch0GainDb;
  console.log(`\nCalibration from ch0: rawLUFS=${ch0Ebu.i.toFixed(2)}, rawVoicedRMS=${ch0Info.tVoicedRms.toFixed(2)} dBFS -> targetVoicedRMS=${targetVoicedRms.toFixed(2)} dBFS`);

  const chunkStats = [];
  for (const ch of availChapters) {
    for (const ck of ch.chunkSpecs) {
      const info = trimmedMap.get(ck.chunkId);
      const gainDb = targetVoicedRms - info.tVoicedRms;
      const out = path.join(CLEAN, `${ck.chunkId}.wav`);
      const fadeOutSt = Math.max(0, info.tDur - 0.02).toFixed(3);
      const af = `volume=${gainDb.toFixed(3)}dB,aresample=96000,alimiter=limit=0.82:attack=3:release=50:level=false,aresample=24000,afade=t=out:st=${fadeOutSt}:d=0.02`;
      ff(['-i', info.trimmed, '-af', af, '-ar', '24000', '-ac', '1', '-c:a', 'pcm_s16le', out]);

      const cDur = dur(out);
      const finalRms = measureVoicedRmsDb(out);
      const start5Rms = measureVoicedRmsDb(out, 0, Math.min(6, cDur));
      const end5Rms = measureVoicedRmsDb(out, Math.max(0, cDur - 6), cDur);
      const ebu = probeEbur128(out);
      chunkStats.push({
        chunkId: ck.chunkId,
        words: ck.words,
        durSec: +cDur.toFixed(2),
        wpm: +(ck.words / (cDur / 60)).toFixed(1),
        gainDb: +gainDb.toFixed(2),
        voicedRmsDb: +finalRms.toFixed(2),
        start5Rms: +start5Rms.toFixed(2),
        end5Rms: +end5Rms.toFixed(2),
        lufs: +ebu.i.toFixed(2),
        truePeak: +ebu.peak.toFixed(2),
      });
    }
  }
  console.log('\nChunk Linear Gain & Loudness Report:');
  console.table(chunkStats);

  // Check intra-chapter join RMS deltas
  console.log('Intra-chapter join voiced-RMS deltas (|end 6s of chXa - start 6s of chXb|):');
  const chunkGapWav = path.join(CLEAN, 'chunk-gap.wav');
  ff(['-f', 'lavfi', '-i', 'anullsrc=r=24000:cl=mono', '-t', String(CHUNK_GAP), '-c:a', 'pcm_s16le', chunkGapWav]);

  const joinSecByCh = {};
  for (const ch of availChapters) {
    const chOut = path.join(CLEAN, `${ch.id}.wav`);
    if (ch.chunkSpecs.length === 1) {
      fs.copyFileSync(path.join(CLEAN, `${ch.chunkSpecs[0].chunkId}.wav`), chOut);
    } else {
      const a = chunkStats.find((s) => s.chunkId === ch.chunkSpecs[0].chunkId);
      const b = chunkStats.find((s) => s.chunkId === ch.chunkSpecs[1].chunkId);
      const dGlobal = Math.abs(a.voicedRmsDb - b.voicedRmsDb).toFixed(2);
      const dLocal = Math.abs(a.end5Rms - b.start5Rms).toFixed(2);
      console.log(`  ${ch.id}: ${a.chunkId} -> ${b.chunkId} | global ΔRMS=${dGlobal} dB | edge-6s ΔRMS=${dLocal} dB`);
      const partFiles = [];
      ch.chunkSpecs.forEach((ck, idx) => {
        partFiles.push(path.join(CLEAN, `${ck.chunkId}.wav`));
        if (idx < ch.chunkSpecs.length - 1) partFiles.push(chunkGapWav);
      });
      const partList = path.join(CLEAN, `${ch.id}-parts.txt`);
      fs.writeFileSync(partList, partFiles.map((f) => `file '${f.replace(/\\/g, '/')}'`).join('\n'));
      ff(['-f', 'concat', '-safe', '0', '-i', partList, '-ar', '24000', '-ac', '1', '-c:a', 'pcm_s16le', chOut]);
      joinSecByCh[ch.id] = +(dur(path.join(CLEAN, `${ch.chunkSpecs[0].chunkId}.wav`)) + CHUNK_GAP * 0.5).toFixed(3);
    }
  }

  const silence = path.join(CLEAN, 'gap.wav');
  ff(['-f', 'lavfi', '-i', 'anullsrc=r=24000:cl=mono', '-t', String(CHAPTER_GAP), '-c:a', 'pcm_s16le', silence]);
  const lead = path.join(CLEAN, 'lead.wav');
  ff(['-f', 'lavfi', '-i', 'anullsrc=r=24000:cl=mono', '-t', String(LEAD_SILENCE), '-c:a', 'pcm_s16le', lead]);
  const tail = path.join(CLEAN, 'tail.wav');
  ff(['-f', 'lavfi', '-i', 'anullsrc=r=24000:cl=mono', '-t', String(TAIL_SILENCE), '-c:a', 'pcm_s16le', tail]);

  const list = [lead];
  timings = [];
  let t = dur(lead);
  availChapters.forEach((ch, i) => {
    const f = path.join(CLEAN, `${ch.id}.wav`);
    const d = dur(f);
    const entry = { id: ch.id, title: ch.title, start: +t.toFixed(3), end: +(t + d).toFixed(3) };
    if (joinSecByCh[ch.id] != null) {
      entry.joinSec = joinSecByCh[ch.id];
      entry.joinAbsSec = +(t + joinSecByCh[ch.id]).toFixed(3);
    }
    timings.push(entry);
    list.push(f);
    t += d;
    if (i < availChapters.length - 1) { list.push(silence); t += CHAPTER_GAP; }
  });
  list.push(tail);
  t += TAIL_SILENCE;

  const listFile = path.join(CLEAN, 'concat.txt');
  fs.writeFileSync(listFile, list.map((f) => `file '${f.replace(/\\/g, '/')}'`).join('\n'));
  ff(['-f', 'concat', '-safe', '0', '-i', listFile, '-ar', '24000', '-ac', '1', '-c:a', 'pcm_s16le', voiceoverWav]);

  total = dur(voiceoverWav);
  const wavMb = (fs.statSync(voiceoverWav).size / 1048576).toFixed(2);
  fs.writeFileSync(timingsFile, JSON.stringify({ total: +total.toFixed(3), chapters: timings }, null, 2));
  const masterEbu = probeEbur128(voiceoverWav);
  console.log(`\nvoiceover.wav: ${total.toFixed(1)}s (${(total / 60).toFixed(2)}m), ${wavMb} MB`);
  console.log(`Master ebur128: I=${masterEbu.i.toFixed(2)} LUFS, True Peak=${masterEbu.peak.toFixed(2)} dBFS`);
  console.table(timings);
}

// ---- 3. Per-Chapter Greedy Whisper (-bo 1 -bs 1) with Stale-Cache Guard ----
const norm = (s) => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/[’']/g, "'").replace(/[^a-z0-9']/g, '');
const chRange = Object.fromEntries(timings.map((c) => [c.id, c]));
const whisperJson = path.join(ROOT, 'whisper-raw.json');

const wwords = [];
let cascadeInvalidate = false;
for (const ch of availChapters) {
  const chCache = path.join(RAW, `${ch.id}-whisper.json`);
  const r = chRange[ch.id];
  const wasForced = forcedChapters.has(ch.id) || (force && (force === ch.id || force.startsWith(ch.id)));
  if (wasForced) cascadeInvalidate = true;

  let cached = null;
  if (fs.existsSync(chCache) && !retranscribe && !cascadeInvalidate) {
    try {
      const parsed = JSON.parse(fs.readFileSync(chCache, 'utf8'));
      if (
        parsed &&
        Array.isArray(parsed.words) &&
        Math.abs((parsed.start ?? -1) - r.start) <= 0.005 &&
        Math.abs((parsed.end ?? -1) - r.end) <= 0.005
      ) {
        cached = parsed.words;
      } else {
        cascadeInvalidate = true;
        console.log(`Whisper cache stale for ${ch.id} (timings shifted) -> re-transcribing cascade`);
      }
    } catch {
      cascadeInvalidate = true;
    }
  }

  let chWords;
  if (cached) {
    chWords = cached;
    console.log(`Whisper ${ch.id}: cached (${chWords.length} words)`);
  } else {
    const t0 = Date.now();
    const chWav = path.join(CLEAN, `${ch.id}.wav`);
    const chWav16 = path.resolve(TEMP, `bec-${ch.id}-16k.wav`);
    ff(['-i', chWav, '-ar', '16000', '-ac', '1', chWav16]);
    console.log(`Whisper ${ch.id} (${(r.end - r.start).toFixed(1)}s) ...`);
    const out = await transcribe({
      inputPath: chWav16,
      model: WHISPER_MODEL,
      whisperPath: WHISPER_PATH,
      whisperCppVersion: WHISPER_VERSION,
      tokenLevelTimestamps: true,
      printOutput: false,
      language: 'en',
      additionalArgs: ['-bo', '1', '-bs', '1'],
    });
    const { captions } = toCaptions({ whisperCppOutput: out });
    chWords = captions
      .map((c) => ({ t: c.text.trim(), s: +(r.start + c.startMs / 1000).toFixed(3), e: +(r.start + c.endMs / 1000).toFixed(3), ch: ch.id }))
      .filter((w) => norm(w.t));
    fs.writeFileSync(chCache, JSON.stringify({ start: r.start, end: r.end, words: chWords }));
    console.log(`Whisper ${ch.id}: ${chWords.length} words in ${((Date.now() - t0) / 1000).toFixed(1)}s`);
  }
  wwords.push(...chWords);
}
fs.writeFileSync(whisperJson, JSON.stringify(wwords));

// ---- 4. Needleman-Wunsch Script Token Alignment ----
const alignChapter = (ch, chWwords) => {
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
      const d = score[idx(i - 1, j - 1)] + sim(sw[i - 1].key, wk[j - 1]);
      const u = score[idx(i - 1, j)] + GAP_S;
      const l = score[idx(i, j - 1)] + GAP_S;
      if (d >= u && d >= l) { score[idx(i, j)] = d; dir[idx(i, j)] = 1; }
      else if (u >= l) { score[idx(i, j)] = u; dir[idx(i, j)] = 2; }
      else { score[idx(i, j)] = l; dir[idx(i, j)] = 3; }
    }
  }
  const map = new Array(n).fill(-1);
  for (let i = n, j = m; i > 0 || j > 0;) {
    const d = dir[idx(i, j)];
    if (d === 1) { if (sim(sw[i - 1].key, wk[j - 1]) > 0) map[i - 1] = j - 1; i--; j--; }
    else if (d === 2) i--; else j--;
  }

  const r = chRange[ch.id];
  const times = sw.map((t, i) => (map[i] >= 0 ? { s: chWwords[map[i]].s, e: chWwords[map[i]].e } : null));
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

const ONES = ['zero','one','two','three','four','five','six','seven','eight','nine','ten','eleven','twelve','thirteen','fourteen','fifteen','sixteen','seventeen','eighteen','nineteen'];
const TENS = ['','','twenty','thirty','forty','fifty','sixty','seventy','eighty','ninety'];
const numToWords = (nStr) => {
  if (nStr === '000') return ['thousand'];
  if (/^0\d+$/.test(nStr)) return nStr.split('').map((d) => ONES[+d]);
  const n = parseInt(nStr, 10);
  if (Number.isNaN(n)) return [nStr];
  if (n >= 1800 && n <= 1999) {
    const hi = Math.floor(n / 100), lo = n % 100;
    return [...numToWords(String(hi)), ...(lo ? numToWords(String(lo)) : [])];
  }
  if (n >= 2000 && n <= 2099) {
    const lo = n % 100;
    if (n === 2023 || n === 2024) return ['two', 'thousand', ...numToWords(String(lo))];
    return ['two', 'thousand', ...(lo ? numToWords(String(lo)) : [])];
  }
  const out = [];
  if (n >= 1000 && n < 1000000) {
    const th = Math.floor(n / 1000), remTh = n % 1000;
    out.push(...numToWords(String(th)), 'thousand');
    if (remTh) out.push(...numToWords(String(remTh)));
    return out;
  }
  if (n >= 100) { out.push(ONES[Math.floor(n / 100)], 'hundred'); }
  const rem = n % 100;
  if (rem >= 20) { out.push(TENS[Math.floor(rem / 10)]); if (rem % 10) out.push(ONES[rem % 10]); }
  else if (rem > 0 || !out.length) { out.push(ONES[rem]); }
  return out;
};
const expandWhisperDigits = (list) => {
  const out = [];
  for (const w of list) {
    const core = w.t.replace(/^[^a-zA-Z0-9.-]+|[^a-zA-Z0-9.-]+$/g, '').replace(/,/g, '');
    if (/^\d+\.\d+$/.test(core)) {
      const [intPart, fracPart] = core.split('.');
      const parts = [...numToWords(intPart), 'point', ...fracPart.split('').map((d) => ONES[+d])];
      parts.forEach((p, idx) => {
        const s = w.s + ((w.e - w.s) * idx) / parts.length;
        const e = w.s + ((w.e - w.s) * (idx + 1)) / parts.length;
        out.push({ ...w, t: p, s: +s.toFixed(3), e: +e.toFixed(3) });
      });
    } else if (/^\d+$/.test(core)) {
      const parts = numToWords(core);
      parts.forEach((p, idx) => {
        const s = w.s + ((w.e - w.s) * idx) / parts.length;
        const e = w.s + ((w.e - w.s) * (idx + 1)) / parts.length;
        out.push({ ...w, t: p, s: +s.toFixed(3), e: +e.toFixed(3) });
      });
    } else {
      out.push(w);
    }
  }
  return out;
};

const words = [];
let totalMatched = 0, totalN = 0, totalM = 0;
for (const ch of availChapters) {
  const chWwords = expandWhisperDigits(
    wwords.filter((w) => w.ch ? w.ch === ch.id : (w.s >= chRange[ch.id].start - 0.1 && w.s <= chRange[ch.id].end + 0.1))
  );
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
