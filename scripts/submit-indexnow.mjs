import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';

/**
 * IndexNow Submission Script for jichangyanxuan.blog
 * Usage:
 *   INDEXNOW_KEY=<your-key> node scripts/submit-indexnow.mjs [--live]
 * Without --live, runs in dry-run mode and logs changed URLs without sending network requests.
 */

const ROOT = process.cwd();
const DIST_DIR = path.join(ROOT, 'dist');
const MANIFEST_FILE = path.join(ROOT, 'docs', '.indexnow-manifest.json');
const LOG_FILE = path.join(ROOT, 'docs', 'indexnow-submissions.log');
const SITE_HOST = 'jichangyanxuan.blog';
const KEY = process.env.INDEXNOW_KEY || '';
const IS_LIVE = process.argv.includes('--live');

function walkHtml(dir) {
  const out = [];
  if (!fs.existsSync(dir)) return out;
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) out.push(...walkHtml(full));
    else if (entry.name.endsWith('.html')) out.push(full);
  }
  return out;
}

const currentHashes = {};
for (const file of walkHtml(DIST_DIR)) {
  const rel = '/' + path.relative(DIST_DIR, file).replace(/\\/g, '/');
  if (rel.includes('/search/') || rel.includes('/404')) continue;
  const html = fs.readFileSync(file, 'utf-8');
  if (/content="noindex/i.test(html)) continue;
  const urlPath = rel.replace(/\/index\.html$/, '/');
  const fullUrl = `https://${SITE_HOST}${urlPath}`;
  currentHashes[fullUrl] = crypto.createHash('sha256').update(html).digest('hex');
}

const prevHashes = fs.existsSync(MANIFEST_FILE)
  ? JSON.parse(fs.readFileSync(MANIFEST_FILE, 'utf-8'))
  : {};

const changedUrls = [];
for (const [url, hash] of Object.entries(currentHashes)) {
  if (prevHashes[url] !== hash) changedUrls.push(url);
}
for (const url of Object.keys(prevHashes)) {
  if (!currentHashes[url]) changedUrls.push(url); // Deleted URLs
}

console.log(`Detected ${changedUrls.length} new/modified/deleted indexable URLs.`);

if (!IS_LIVE) {
  console.log('Dry-run mode (pass --live with INDEXNOW_KEY env var after hosting key file to submit).');
  process.exit(0);
}

if (!KEY) {
  console.error('INDEXNOW_KEY environment variable is required for --live submission.');
  process.exit(1);
}

if (changedUrls.length === 0) {
  console.log('No URL changes detected; skipping submission.');
  process.exit(0);
}

async function submitWithRetry(urls, maxRetries = 3) {
  const payload = {
    host: SITE_HOST,
    key: KEY,
    keyLocation: `https://${SITE_HOST}/${KEY}.txt`,
    urlList: urls
  };

  for (let attempt = 1; attempt <= maxRetries; attempt++) {
    try {
      const res = await fetch('https://api.indexnow.org/indexnow', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json; charset=utf-8' },
        body: JSON.stringify(payload)
      });
      const text = await res.text();
      const logEntry = `[${new Date().toISOString()}] attempt=${attempt} status=${res.status} count=${urls.length} body=${text}\n`;
      fs.appendFileSync(LOG_FILE, logEntry, 'utf-8');
      if (res.ok || res.status === 202) {
        fs.writeFileSync(MANIFEST_FILE, JSON.stringify(currentHashes, null, 2), 'utf-8');
        console.log(`IndexNow submission succeeded (HTTP ${res.status}).`);
        return;
      }
      console.warn(`IndexNow returned HTTP ${res.status}: ${text}`);
    } catch (err) {
      console.warn(`Attempt ${attempt} failed: ${err.message}`);
    }
    await new Promise((r) => setTimeout(r, attempt * 2000));
  }
  console.error('IndexNow submission failed after retries.');
  process.exit(1);
}

await submitWithRetry(changedUrls);
