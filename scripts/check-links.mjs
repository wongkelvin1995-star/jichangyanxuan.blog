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

const htmlFiles = walkHtml(DIST_DIR);
let broken = 0;
let checkedLinks = 0;

for (const file of htmlFiles) {
  const rel = '/' + path.relative(DIST_DIR, file).replace(/\\/g, '/');
  const rawHtml = fs.readFileSync(file, 'utf-8');
  const html = rawHtml.replace(/<script[\s\S]*?<\/script>/gi, '');
  const hrefRegex = /href="([^"]+)"/g;
  let m;
  while ((m = hrefRegex.exec(html)) !== null) {
    const href = m[1];
    if (
      href.startsWith('http://') ||
      href.startsWith('https://') ||
      href.startsWith('mailto:') ||
      href.startsWith('#') ||
      href.startsWith('javascript:')
    ) {
      continue;
    }
    checkedLinks++;
    const cleanPath = decodeURIComponent(href.split('#')[0].split('?')[0]);
    if (cleanPath === '') continue;

    // Resolve in dist/
    const candidate1 = path.join(DIST_DIR, cleanPath);
    const candidate2 = path.join(DIST_DIR, cleanPath, 'index.html');
    const exists =
      (fs.existsSync(candidate1) && fs.statSync(candidate1).isFile()) ||
      (fs.existsSync(candidate2) && fs.statSync(candidate2).isFile());

    if (!exists) {
      console.error(`[BROKEN LINK] in ${rel} -> ${href}`);
      broken++;
    }
  }
}

if (broken > 0) {
  console.error(`Link check FAILED with ${broken} broken internal links.`);
  process.exit(1);
}
console.log(`Link check PASSED (${checkedLinks} internal links verified across ${htmlFiles.length} pages, 0 broken).`);
