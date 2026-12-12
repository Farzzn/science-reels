// Validates every cue("...") / cue.end("...") phrase in src/Plasma/Chapter*.tsx against public/plasma/words.json
// Also checks strictly monotonic chronological ordering inside each chapter.
import fs from 'node:fs';
import path from 'node:path';

const words = JSON.parse(fs.readFileSync(path.resolve('public/plasma/words.json'), 'utf8'));
const timings = JSON.parse(fs.readFileSync(path.resolve('public/plasma/timings.json'), 'utf8'));
const norm = (s) => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/[^a-z0-9']/g, '');

const dir = path.resolve('src/Plasma');
const files = fs.existsSync(dir)
  ? fs.readdirSync(dir).filter((f) => /^Chapter\d+.*\.tsx$/.test(f)).sort().map((f) => path.join(dir, f))
  : [];

if (!files.length) {
  console.error('No Chapter*.tsx files found in src/Plasma/');
  process.exit(1);
}

let total = 0;
let missed = 0;
let orderWarnings = 0;
const verbose = process.argv.includes('--verbose');

for (const f of files) {
  const src = fs.readFileSync(f, 'utf8');
  const chMatch = src.match(/makePlasmaCue\("([^"]+)"\)/);
  if (!chMatch) continue;
  const ch = chMatch[1];
  const list = words.filter((w) => w.ch === ch);
  const chInfo = timings.chapters.find((c) => c.id === ch);
  const chStart = chInfo ? chInfo.start : 0;
  let prevTime = -Infinity;

  for (const m of src.matchAll(/\bcue(?:\.end)?\("((?:[^"\\]|\\.)*)"(?:,\s*([^,)]+)(?:,\s*(\d+))?)?/g)) {
    total++;
    const phrase = m[1].replace(/\\"/g, '"');
    const offset = m[2] ? parseFloat(m[2]) : 0;
    const nth = m[3] ? parseInt(m[3], 10) : 0;
    const isEnd = m[0].startsWith('cue.end');
    const target = norm(phrase);
    let found = 0;
    let t = -1;
    for (let i = 0; i < list.length; i++) {
      let acc = '';
      for (let j = i; j < list.length && acc.length < target.length; j++) {
        acc += norm(list[j].w);
        if (acc === target) {
          if (found === nth) { t = (isEnd ? list[j].e : list[i].s) + (Number.isFinite(offset) ? offset : 0); found++; break; }
          found++;
          break;
        }
        if (!target.startsWith(acc)) break;
      }
      if (t >= 0) break;
    }
    if (t < 0) {
      console.error(`MISSING CUE in ${path.basename(f)} ${ch}: "${phrase}" (nth=${nth})`);
      missed++;
    } else {
      const rel = t - chStart;
      if (rel < prevTime - 0.5) {
        console.warn(`ORDER WARNING in ${path.basename(f)} ${ch}: "${phrase}" +${rel.toFixed(2)}s < prev +${prevTime.toFixed(2)}s`);
        orderWarnings++;
      }
      prevTime = Math.max(prevTime, rel);
      if (verbose) {
        console.log(`${ch} +${rel.toFixed(2)}s (abs ${t.toFixed(2)}s, f${Math.round(rel * 30)}): "${phrase}"${nth ? ` #${nth}` : ''}`);
      }
    }
  }
}

console.log(`${total - missed}/${total} Plasma cues OK (${orderWarnings} order warnings)`);
if (missed > 0 || orderWarnings > 0) process.exit(1);
