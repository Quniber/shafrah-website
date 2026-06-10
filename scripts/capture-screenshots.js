import puppeteer from 'puppeteer-core';
import { mkdirSync } from 'fs';
import { join, dirname } from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);
const outDir = join(__dirname, '..', 'public', 'clients', 'screenshots');
mkdirSync(outDir, { recursive: true });

const CHROME =
  '/Users/rashid/.cache/puppeteer/chrome/mac_arm-145.0.7632.77/chrome-mac-arm64/Google Chrome for Testing.app/Contents/MacOS/Google Chrome for Testing';

const targets = [
  { url: 'https://arkaan.qa', file: 'arkaan.png', delay: 2500 },
  { url: 'https://baking.qa', file: 'baking.png', delay: 2500 },
];

const browser = await puppeteer.launch({ executablePath: CHROME, headless: true });
for (const t of targets) {
  const page = await browser.newPage();
  await page.setViewport({ width: 1440, height: 900, deviceScaleFactor: 2 });
  console.log(`Capturing ${t.url}…`);
  await page.goto(t.url, { waitUntil: 'networkidle2', timeout: 30000 });
  await new Promise((r) => setTimeout(r, t.delay));
  const out = join(outDir, t.file);
  await page.screenshot({ path: out, type: 'png' });
  console.log(`  → ${out}`);
  await page.close();
}
await browser.close();
console.log('Done.');
