import fs from 'node:fs';
import path from 'node:path';

const DIST_DIR = path.join(process.cwd(), 'dist');

function walkHtml(dir) {
  const out = [];
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) out.push(...walkHtml(full));
    else if (entry.name.endsWith('.html')) out.push(full);
  }
  return out;
}

if (!fs.existsSync(DIST_DIR)) {
  console.error('dist/ not found. Run npm run build first.');
  process.exit(1);
}

const htmlFiles = walkHtml(DIST_DIR);
const titles = new Map();
let errors = 0;

for (const file of htmlFiles) {
  const rel = '/' + path.relative(DIST_DIR, file).replace(/\\/g, '/');
  const html = fs.readFileSync(file, 'utf-8');
  const isNoindex = /<meta\s+name="robots"\s+content="noindex/i.test(html);

  if (!/<html[^>]*lang="zh-CN"/i.test(html)) {
    console.error(`[ERROR] Missing lang="zh-CN" in ${rel}`);
    errors++;
  }
  const titleMatch = html.match(/<title>([^<]+)<\/title>/i);
  if (!titleMatch) {
    console.error(`[ERROR] Missing <title> in ${rel}`);
    errors++;
  } else if (!isNoindex) {
    const t = titleMatch[1].trim();
    if (titles.has(t)) {
      console.error(`[ERROR] Duplicate title "${t}" on ${rel} and ${titles.get(t)}`);
      errors++;
    }
    titles.set(t, rel);
  }

  if (!/<meta\s+name="description"\s+content="[^"]+"/i.test(html)) {
    console.error(`[ERROR] Missing meta description in ${rel}`);
    errors++;
  }
  if (!/<link\s+rel="canonical"\s+href="https:\/\/jichangyanxuan\.blog\//i.test(html)) {
    console.error(`[ERROR] Missing/invalid canonical in ${rel}`);
    errors++;
  }
  const h1Count = (html.match(/<h1[\s>]/gi) || []).length;
  if (h1Count !== 1) {
    console.error(`[ERROR] Expected 1 <h1>, found ${h1Count} in ${rel}`);
    errors++;
  }
}

// Check sitemap-0.xml
const sitemapFiles = fs.readdirSync(DIST_DIR).filter((f) => f.startsWith('sitemap') && f.endsWith('.xml'));
if (sitemapFiles.length === 0) {
  console.error('[ERROR] No sitemap XML generated in dist/');
  errors++;
} else {
  for (const sf of sitemapFiles) {
    const xml = fs.readFileSync(path.join(DIST_DIR, sf), 'utf-8');
    if (xml.includes('/search/') || xml.includes('/404')) {
      console.error(`[ERROR] ${sf} contains /search/ or /404`);
      errors++;
    }
  }
}

if (errors > 0) {
  console.error(`SEO validation failed with ${errors} errors.`);
  process.exit(1);
}
console.log(`SEO validation PASSED across ${htmlFiles.length} HTML files.`);
