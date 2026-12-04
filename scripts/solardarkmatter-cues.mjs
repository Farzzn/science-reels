// Validates every cue("...") / cue.end("...") phrase in src/SolarDarkMatter/Chapter*.tsx against public/solardarkmatter/words.json
import fs from 'node:fs';
import path from 'node:path';

const words = JSON.parse(fs.readFileSync(path.resolve('public/solardarkmatter/words.json'), 'utf8'));
const timings = JSON.parse(fs.readFileSync(path.resolve('public/solardarkmatter/timings.json'), 'utf8'));
const norm = (s) => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/[’']/g, "'").replace(/[^a-z0-9']/g, '');

const dir = path.resolve('src/SolarDarkMatter');
const files = fs.existsSync(dir)
  ? fs.readdirSync(dir).filter((f) => /^Chapter\d+.*\.tsx$/.test(f)).sort().map((f) => path.join(dir, f))
  : [];

if (!files.length) {
  console.error('No Chapter*.tsx files found in src/SolarDarkMatter/');
  process.exit(1);
}

let total = 0;
let missed = 0;

for (const f of files) {
  const src = fs.readFileSync(f, 'utf8');
  const chMatch = src.match(/makeSdmCue\("([^"]+)"\)/);
  if (!chMatch) continue;
  const ch = chMatch[1];
  const list = words.filter((w) => w.ch === ch);
  const chInfo = timings.chapters.find((c) => c.id === ch);
  const chStart = chInfo ? chInfo.start : 0;
  for (const m of src.matchAll(/\bcue(?:\.end)?\("((?:[^"\\]|\\.)*)"(?:,\s*([^,)]+)(?:,\s*(\d+))?)?/g)) {
    total++;
    const phrase = m[1].replace(/\\"/g, '"');
    const nth = m[3] ? parseInt(m[3], 10) : 0;
    const target = norm(phrase);
    let found = 0;
    let t = -1;
    for (let i = 0; i < list.length; i++) {
      let acc = '';
      for (let j = i; j < list.length && acc.length < target.length; j++) {
        acc += norm(list[j].w);
        if (acc === target) {
          if (found === nth) { t = list[i].s; found++; break; }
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
    } else if (process.argv.includes('--verbose')) {
      console.log(`${ch} +${(t - chStart).toFixed(1)}s (abs ${t.toFixed(1)}s): "${phrase}"`);
    }
  }
}

console.log(`${total - missed}/${total} SolarDarkMatter cues OK`);
if (missed > 0) process.exit(1);
