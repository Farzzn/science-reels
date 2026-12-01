// Downloads ONLY the CC0 1.0 Freesound SFX assets (+ README.md & catalog.json)
// from https://github.com/goodnight000/cstack (skills/video-edit/assets/sfx/).
// Excludes unverified-license social clips (sfx-01..sfx-28) per upstream README rights guidance.
import fs from 'node:fs';
import path from 'node:path';

const BASE = 'https://raw.githubusercontent.com/goodnight000/cstack/HEAD/skills/video-edit/assets/sfx';
const OUT_DIR = path.join(process.cwd(), 'assets', 'cstack-sfx');
fs.mkdirSync(OUT_DIR, { recursive: true });

const fetchBuf = async (url) => {
  const res = await fetch(url);
  if (!res.ok) throw new Error(`HTTP ${res.status} for ${url}`);
  return Buffer.from(await res.arrayBuffer());
};

console.log('Downloading cstack SFX README.md and catalog.json ...');
const readmeBuf = await fetchBuf(`${BASE}/README.md`);
fs.writeFileSync(path.join(OUT_DIR, 'README.md'), readmeBuf);

const catalogBuf = await fetchBuf(`${BASE}/catalog.json`);
fs.writeFileSync(path.join(OUT_DIR, 'catalog.json'), catalogBuf);
const catalog = JSON.parse(catalogBuf.toString('utf8'));

const cc0Entries = catalog.filter((item) => item.rights_status === 'cc0_freesound');
console.log(`Found ${cc0Entries.length} CC0 Freesound SFX entries (out of ${catalog.length} total).`);

let downloaded = 0;
let skipped = 0;
for (const entry of cc0Entries) {
  const dest = path.join(OUT_DIR, entry.file);
  if (fs.existsSync(dest) && fs.statSync(dest).size > 0) {
    skipped++;
    continue;
  }
  const buf = await fetchBuf(`${BASE}/${entry.file}`);
  fs.writeFileSync(dest, buf);
  downloaded++;
  console.log(`  [${downloaded + skipped}/${cc0Entries.length}] ${entry.id} ${entry.file} (${(buf.length / 1024).toFixed(1)} KB)`);
}

let totalBytes = 0;
for (const entry of cc0Entries) {
  const dest = path.join(OUT_DIR, entry.file);
  const sz = fs.existsSync(dest) ? fs.statSync(dest).size : 0;
  if (sz <= 0) throw new Error(`Missing or empty asset: ${entry.file}`);
  totalBytes += sz;
}

console.log(
  `CC0 cstack SFX ready in assets/cstack-sfx/: ${cc0Entries.length} .flac files (${(totalBytes / 1048576).toFixed(2)} MB), downloaded=${downloaded}, cached=${skipped}`,
);
