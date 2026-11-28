import fs from 'node:fs';
import path from 'node:path';

const ROOT = process.cwd();
const KW_FILE = path.join(ROOT, 'src', 'data', 'keyword-map.json');
const kwMap = JSON.parse(fs.readFileSync(KW_FILE, 'utf-8'));

if (kwMap.length !== 135) {
  console.error(`[ERROR] Expected 135 keywords, got ${kwMap.length}`);
  process.exit(1);
}

const seenIds = new Set();
for (const item of kwMap) {
  if (seenIds.has(item.id)) {
    console.error(`[ERROR] Duplicate keyword ID: ${item.id}`);
    process.exit(1);
  }
  seenIds.add(item.id);
  if (!item.url || !item.url.startsWith('/')) {
    console.error(`[ERROR] Invalid URL for keyword ${item.id}: ${item.url}`);
    process.exit(1);
  }
}

console.log(`Keyword map validation PASSED (${kwMap.length} keywords, 0 duplicate IDs).`);
