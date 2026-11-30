// Generates and aligns the standalone 2.5-min 9:16 3D Short voiceover for SandToThinkShort:
//  1. Splits public/sandtothink/short-script.txt into paragraphs -> Gemini TTS (Kore 1.0x natural pace)
//  2. Trims silence per part, joins with 0.28s natural pauses, loudnorm -16 LUFS -> public/sandtothink/short-voiceover.wav
//  3. Runs greedy whisper.cpp (-bo 1 -bs 1) + Needleman-Wunsch token alignment -> public/sandtothink/short-words.json
import fs from 'node:fs';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import { transcribe, toCaptions } from '@remotion/install-whisper-cpp';
import { WHISPER_MODEL, WHISPER_PATH, WHISPER_VERSION } from '../whisper-config.mjs';

const ROOT = path.join(process.cwd(), 'public', 'sandtothink');
const PARTS_DIR = path.join(ROOT, 'short-parts');
fs.mkdirSync(PARTS_DIR, { recursive: true });
fs.mkdirSync('temp', { recursive: true });

const txtPath = path.join(ROOT, 'short-script.txt');
const wavPath = path.join(ROOT, 'short-voiceover.wav');

const fullText = fs.readFileSync(txtPath, 'utf8').trim();
const paragraphs = fullText
  .split(/\r?\n\s*\r?\n/)
  .map((p) => p.trim())
  .filter(Boolean);

const style =
  'Crisp, clear, captivating science documentary narrator for a 2.5-minute vertical 3D engineering explainer. Studio-dry voice with zero reverb, vivid curiosity and wonder, steady natural 1.0x pace, crisp diction on technical terms like MOSFET, XOR, ALU, RAM, FETCH, DECODE, and EXECUTE.';

const trim =
  'silenceremove=start_periods=1:start_threshold=-45dB:start_silence=0.05,areverse,silenceremove=start_periods=1:start_threshold=-45dB:start_silence=0.10,areverse';

const cleanParts = [];
for (let i = 0; i < paragraphs.length; i++) {
  const pTxt = path.join(PARTS_DIR, `part${i + 1}.txt`);
  const pRaw = path.join(PARTS_DIR, `part${i + 1}-raw.wav`);
  const pClean = path.join(PARTS_DIR, `part${i + 1}-clean.wav`);
  fs.writeFileSync(pTxt, paragraphs[i]);

  if (!process.argv.includes('--no-tts') || !fs.existsSync(pRaw)) {
    console.log(`Generating TTS part ${i + 1}/${paragraphs.length} (${paragraphs[i].split(/\s+/).length} words)...`);
    execFileSync('node', ['scripts/tts.mjs', pTxt, pRaw, 'Kore', style], { stdio: 'inherit' });
  }
  execFileSync(
    'ffmpeg',
    ['-hide_banner', '-loglevel', 'error', '-y', '-i', pRaw, '-af', `${trim},loudnorm=I=-16:TP=-1.5:LRA=11`, '-ar', '48000', '-ac', '1', pClean],
    { stdio: 'inherit' }
  );
  cleanParts.push(pClean);
}

// Create a 0.28s natural breath silence clip between parts
const gapWav = path.join(PARTS_DIR, 'gap.wav');
execFileSync('ffmpeg', [
  '-hide_banner', '-loglevel', 'error', '-y',
  '-f', 'lavfi', '-i', 'anullsrc=r=48000:cl=mono',
  '-t', '0.28', gapWav,
]);

// Concatenate parts with 0.28s breath pauses + final single-pass loudnorm master
const listPath = path.join(PARTS_DIR, 'concat.txt');
const listLines = [];
for (let i = 0; i < cleanParts.length; i++) {
  listLines.push(`file '${cleanParts[i].replace(/\\/g, '/')}'`);
  if (i < cleanParts.length - 1) listLines.push(`file '${gapWav.replace(/\\/g, '/')}'`);
}
fs.writeFileSync(listPath, listLines.join('\n'));

const joinedWav = path.join(PARTS_DIR, 'joined.wav');
execFileSync('ffmpeg', [
  '-hide_banner', '-loglevel', 'error', '-y',
  '-f', 'concat', '-safe', '0', '-i', listPath,
  '-c', 'copy', joinedWav,
]);
execFileSync('ffmpeg', [
  '-hide_banner', '-loglevel', 'error', '-y',
  '-i', joinedWav,
  '-af', 'loudnorm=I=-16:TP=-1.5:LRA=11',
  '-ar', '48000', '-ac', '1', wavPath,
]);

const totalDur = parseFloat(
  execFileSync('ffprobe', ['-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', wavPath]).toString()
);

const norm = (s) =>
  s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/[’']/g, "'").replace(/[^a-z0-9']/g, '');

const wav16 = path.resolve('temp', 'short-sandtothink-16k.wav');
execFileSync('ffmpeg', ['-hide_banner', '-loglevel', 'error', '-y', '-i', wavPath, '-ar', '16000', '-ac', '1', wav16]);

console.log(`Transcribing ${totalDur.toFixed(2)}s voiceover with whisper.cpp...`);
const out = await transcribe({
  inputPath: wav16,
  model: WHISPER_MODEL,
  whisperPath: WHISPER_PATH,
  whisperCppVersion: WHISPER_VERSION,
  tokenLevelTimestamps: true,
  printOutput: false,
  language: 'en',
  additionalArgs: ['-bo', '1', '-bs', '1'],
});
const { captions } = toCaptions({ whisperCppOutput: out });
const wwords = captions
  .map((c) => ({ t: c.text.trim(), s: c.startMs / 1000, e: c.endMs / 1000 }))
  .filter((w) => norm(w.t));

const scriptText = paragraphs.join(' ');
const sw = [];
for (const raw of scriptText.split(/\s+/).filter(Boolean)) {
  if (/^[-–—]+$/.test(raw)) continue;
  const parts = raw.split(/[-–—]/).filter((p) => norm(p));
  parts.forEach((p, i) =>
    sw.push({ w: i === parts.length - 1 ? raw : '', key: norm(p), display: raw, first: i === 0 })
  );
}
const wk = wwords.map((w) => norm(w.t));

const n = sw.length;
const m = wk.length;
const GAP = -1, MATCH = 3, MIS = -1;
const score = new Int32Array((n + 1) * (m + 1));
const dir = new Uint8Array((n + 1) * (m + 1));
const idx = (i, j) => i * (m + 1) + j;
for (let i = 1; i <= n; i++) { score[idx(i, 0)] = i * GAP; dir[idx(i, 0)] = 2; }
for (let j = 1; j <= m; j++) { score[idx(0, j)] = j * GAP; dir[idx(0, j)] = 3; }
const sim = (a, b) =>
  a === b ? MATCH : a.length > 3 && b.length > 3 && (a.startsWith(b) || b.startsWith(a)) ? 1 : MIS;
for (let i = 1; i <= n; i++) {
  for (let j = 1; j <= m; j++) {
    const d = score[idx(i - 1, j - 1)] + sim(sw[i - 1].key, wk[j - 1]);
    const u = score[idx(i - 1, j)] + GAP;
    const l = score[idx(i, j - 1)] + GAP;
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

const times = sw.map((t, i) => (map[i] >= 0 ? { s: wwords[map[i]].s, e: wwords[map[i]].e } : null));
let matched = 0;
for (let i = 0; i < n; i++) {
  if (times[i]) { matched++; continue; }
  let a = i - 1; while (a >= 0 && !times[a]) a--;
  let b = i + 1; while (b < n && !times[b]) b++;
  const ta = a >= 0 ? times[a].e : 0;
  const tb = b < n ? times[b].s : totalDur;
  const k = (i - a) / (b - a);
  const s = ta + (tb - ta) * k;
  times[i] = { s, e: Math.min(tb, s + 0.22) };
}

const words = [];
for (let i = 0; i < n; i++) {
  if (sw[i].first) {
    words.push({
      w: sw[i].display,
      k: norm(sw[i].display.replace(/[-–—]/g, ' ')),
      s: +times[i].s.toFixed(3),
      e: +times[i].e.toFixed(3),
    });
  } else {
    words[words.length - 1].e = +times[i].e.toFixed(3);
  }
}

// Smooth out any collapsed zero-duration words so karaoke highlighting stays silky smooth
for (let i = 0; i < words.length; i++) {
  if (words[i].e - words[i].s < 0.06) {
    const nextS = i + 1 < words.length ? words[i + 1].s : totalDur;
    words[i].e = +Math.min(totalDur, Math.max(words[i].s + 0.14, nextS)).toFixed(3);
  }
}

fs.writeFileSync(
  path.join(ROOT, 'short-words.json'),
  JSON.stringify({ duration: +totalDur.toFixed(3), words }, null, 2)
);
console.log(
  `SandToThink Short aligned ${matched}/${n} tokens (${((matched / n) * 100).toFixed(1)}%), total duration: ${totalDur.toFixed(2)}s (${(totalDur / 60).toFixed(2)} min)`
);
for (let i = 0; i < words.length; i++) {
  if (i === 0 || /[.?!:"]$/.test(words[i - 1].w)) {
    console.log(`${words[i].s.toFixed(2)}s ${words[i].w} ${words[i + 1]?.w || ''} ${words[i + 2]?.w || ''}`);
  }
}
