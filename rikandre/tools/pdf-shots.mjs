/* Full-page screenshots + overflow checks.
   Usage: npm run qa:shots */

import { chromium } from 'playwright';
import { mkdir, rm } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { createServer } from './serve.mjs';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const OUT = path.join(ROOT, 'qa-artifacts');
const PORT = 4396;
const WIDTHS = [1440, 1024, 768, 390];

const server = createServer();
await new Promise((resolve) => server.listen(PORT, '127.0.0.1', resolve));
await rm(OUT, { recursive: true, force: true });
await mkdir(OUT, { recursive: true });

const browser = await chromium.launch();
const problems = [];

for (const width of WIDTHS) {
  const context = await browser.newContext({
    viewport: { width, height: 900 },
    deviceScaleFactor: 1,
  });
  const page = await context.newPage();
  const consoleErrors = [];
  page.on('pageerror', (err) => consoleErrors.push(err.message));

  await page.goto(`http://127.0.0.1:${PORT}/`, { waitUntil: 'load' });
  await page.evaluate(() => document.fonts.ready);
  await page.waitForTimeout(500);

  const overflow = await page.evaluate(() => {
    const doc = document.documentElement;
    return {
      overflows: doc.scrollWidth > doc.clientWidth + 1,
      scrollWidth: doc.scrollWidth,
      clientWidth: doc.clientWidth,
    };
  });

  if (overflow.overflows) {
    problems.push(`@${width}: overflow ${overflow.scrollWidth}>${overflow.clientWidth}`);
  }
  if (consoleErrors.length) {
    problems.push(`@${width}: console ${JSON.stringify(consoleErrors.slice(0, 3))}`);
  }

  if (width === 1440) {
    await page.screenshot({
      path: path.join(OUT, 'home-1440-full.jpg'),
      fullPage: true,
      type: 'jpeg',
      quality: 78,
    });
  }

  await page.screenshot({
    path: path.join(OUT, `home-${width}-viewport.jpg`),
    type: 'jpeg',
    quality: 80,
  });

  console.log(`${String(width).padStart(4)} ${overflow.overflows || consoleErrors.length ? 'ISSUES' : 'clean'}`);
  await context.close();
}

await browser.close();
server.close();

console.log(`\nShots: ${OUT}`);
if (problems.length) {
  problems.forEach((p) => console.log(`  - ${p}`));
  process.exitCode = 1;
} else {
  console.log('No overflow or page errors.');
}
