import fs from 'node:fs';
import path from 'node:path';

const ROOT = process.cwd();
const ARTICLES_DIR = path.join(ROOT, 'src', 'content', 'articles');
const BRANDS_FILE = path.join(ROOT, 'src', 'data', 'brands.json');

let errors = 0;
const articleFiles = fs.readdirSync(ARTICLES_DIR).filter((f) => f.endsWith('.md'));

console.log(`Validating ${articleFiles.length} articles...`);

for (const file of articleFiles) {
  const full = path.join(ARTICLES_DIR, file);
  const raw = fs.readFileSync(full, 'utf-8');
  if (raw.includes('2027')) {
    console.error(`[ERROR] Year 2027 found in ${file}`);
    errors++;
  }
  const m = raw.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n([\s\S]*)$/);
  if (!m) {
    console.error(`[ERROR] Missing frontmatter in ${file}`);
    errors++;
    continue;
  }
  const bodyLen = m[2].trim().length;
  if (bodyLen < 400) {
    console.error(`[ERROR] Article body too short (${bodyLen} chars) in ${file}`);
    errors++;
  }
}

const brands = JSON.parse(fs.readFileSync(BRANDS_FILE, 'utf-8'));
console.log(`Validating ${brands.length} brands...`);
for (const b of brands) {
  if (!b.affLink || !b.affLink.startsWith('https://')) {
    console.error(`[ERROR] Missing/invalid affLink for ${b.name}`);
    errors++;
  }
  if (!b.plans || b.plans.length === 0) {
    console.error(`[ERROR] No plans parsed for ${b.name}`);
    errors++;
  }
}

if (errors > 0) {
  console.error(`Content validation failed with ${errors} errors.`);
  process.exit(1);
}
console.log('Content validation PASSED.');
