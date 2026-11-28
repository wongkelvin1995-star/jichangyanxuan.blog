import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import { chromium } from 'playwright';

const DIST_DIR = path.join(process.cwd(), 'dist');
const SCREENSHOT_DIR = path.join(process.cwd(), 'docs', 'screenshots');
fs.mkdirSync(SCREENSHOT_DIR, { recursive: true });

const MIME = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'application/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.xml': 'application/xml; charset=utf-8',
  '.txt': 'text/plain; charset=utf-8'
};

const server = http.createServer((req, res) => {
  const urlPath = decodeURIComponent((req.url || '/').split('?')[0]);
  let filePath = path.join(DIST_DIR, urlPath);
  if (fs.existsSync(filePath) && fs.statSync(filePath).isDirectory()) {
    filePath = path.join(filePath, 'index.html');
  }
  if (!fs.existsSync(filePath)) {
    res.writeHead(404, { 'Content-Type': 'text/html; charset=utf-8' });
    res.end(fs.readFileSync(path.join(DIST_DIR, '404.html')));
    return;
  }
  const ext = path.extname(filePath);
  res.writeHead(200, { 'Content-Type': MIME[ext] || 'application/octet-stream' });
  fs.createReadStream(filePath).pipe(res);
});

await new Promise((resolve) => server.listen(4329, '127.0.0.1', resolve));
const BASE = 'http://127.0.0.1:4329';

const browser = await chromium.launch({
  executablePath: 'C:\\Users\\USERR\\AppData\\Local\\ms-playwright\\chromium_headless_shell-1248\\chrome-headless-shell-win64\\chrome-headless-shell.exe'
});
const results = { viewports: [], searchTests: [], checklistTest: null };

try {
  // 1. Viewport overflow checks + screenshots
  const viewports = [
    { name: 'mobile-360', width: 360, height: 800 },
    { name: 'mobile-390', width: 390, height: 844 },
    { name: 'tablet-768', width: 768, height: 1024 },
    { name: 'desktop-1024', width: 1024, height: 800 },
    { name: 'desktop-1200', width: 1200, height: 850 },
    { name: 'desktop-1440', width: 1440, height: 900 }
  ];

  for (const vp of viewports) {
    const page = await browser.newPage({ viewport: { width: vp.width, height: vp.height } });
    await page.goto(`${BASE}/`, { waitUntil: 'networkidle' });
    const overflow = await page.evaluate(() => ({
      scrollWidth: document.documentElement.scrollWidth,
      innerWidth: window.innerWidth,
      hasOverflow: document.documentElement.scrollWidth > window.innerWidth
    }));
    results.viewports.push({ ...vp, ...overflow });
    if (vp.name === 'desktop-1200' || vp.name === 'mobile-390') {
      await page.screenshot({ path: path.join(SCREENSHOT_DIR, `home-${vp.name}.png`), fullPage: false });
    }
    await page.close();
  }

  // Also capture article page & brand page screenshots
  const page = await browser.newPage({ viewport: { width: 1200, height: 850 } });
  await page.goto(`${BASE}/articles/selection-criteria/`, { waitUntil: 'networkidle' });
  await page.screenshot({ path: path.join(SCREENSHOT_DIR, 'article-desktop-1200.png'), fullPage: false });

  await page.goto(`${BASE}/airports/lingdongyun/`, { waitUntil: 'networkidle' });
  await page.screenshot({ path: path.join(SCREENSHOT_DIR, 'brand-desktop-1200.png'), fullPage: false });

  // 2. Search tests
  await page.goto(`${BASE}/search/`, { waitUntil: 'networkidle' });
  for (const q of ['灵动云', 'IEPL', 'FlyV', '不存在的关键词XYZ123']) {
    await page.fill('#page-search-input', q);
    await page.waitForTimeout(200);
    const statusText = await page.textContent('#search-status');
    const count = await page.locator('#page-search-results .result-card').count();
    results.searchTests.push({ query: q, statusText, resultCount: count });
  }

  // 3. Checklist test
  await page.goto(`${BASE}/topics/purchase-risk/`, { waitUntil: 'networkidle' });
  await page.locator('.risk-checkbox').nth(0).check();
  await page.locator('.risk-checkbox').nth(1).check();
  await page.locator('.risk-checkbox').nth(2).check();
  const progressText = await page.textContent('#checklist-progress');
  results.checklistTest = { checked: 3, progressText };

  await page.close();
} finally {
  await browser.close();
  server.close();
}

console.log(JSON.stringify(results, null, 2));
