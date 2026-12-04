import fs from 'node:fs';
import path from 'node:path';

const root = 'C:/Users/SBerry/Downloads/Projects/balatro-codex';
const dir = path.join(root, 'assets/cards');
fs.mkdirSync(dir, { recursive: true });
const manifest = JSON.parse(fs.readFileSync(path.join(root, 'data/art-manifest.json'), 'utf8'));

const results = [];
let cursor = 0;

async function one(item) {
  const dest = path.join(dir, item.file);
  if (fs.existsSync(dest) && fs.statSync(dest).size > 100) {
    results.push({ ...item, status: 'exists', bytes: fs.statSync(dest).size });
    return;
  }
  for (let attempt = 0; attempt < 3; attempt++) {
    try {
      const r = await fetch(item.url, { headers: { 'User-Agent': 'Mozilla/5.0 (Cartomancy build)' } });
      if (!r.ok) throw new Error('HTTP ' + r.status);
      const b = Buffer.from(await r.arrayBuffer());
      if (b.length < 100) throw new Error('too small: ' + b.length);
      fs.writeFileSync(dest, b);
      results.push({ ...item, status: 'ok', bytes: b.length });
      return;
    } catch (e) {
      if (attempt === 2) results.push({ ...item, status: 'fail', error: String(e.message || e) });
      else await new Promise(res => setTimeout(res, 400 * (attempt + 1)));
    }
  }
}

async function worker() {
  while (cursor < manifest.length) {
    const item = manifest[cursor++];
    await one(item);
  }
}

await Promise.all(Array.from({ length: 8 }, worker));
fs.writeFileSync(path.join(root, 'data/art-results.json'), JSON.stringify(results, null, 2) + '\n');
const ok = results.filter(r => r.status === 'ok').length;
const exists = results.filter(r => r.status === 'exists').length;
const fail = results.filter(r => r.status === 'fail');
console.log(`art: ok=${ok} exists=${exists} fail=${fail.length} total=${results.length}`);
for (const f of fail) console.log('FAIL', f.file, f.error);
