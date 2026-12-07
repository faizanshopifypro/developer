/* Full-page desktop screenshots for client PDF review.
   Also checks overflow at key widths across all pages.
   Usage: node tools/pdf-shots.mjs */

import { chromium } from 'playwright';
import { mkdir, rm } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { createServer } from './serve.mjs';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const OUT = path.join(ROOT, 'qa-artifacts', 'pdf');
const PORT = 4397;

const PAGES = [
  { path: '/', slug: 'home' },
  { path: '/about.html', slug: 'about' },
  { path: '/services.html', slug: 'services' },
  { path: '/contact.html', slug: 'contact' },
];

const WIDTHS = [1440, 1024, 768, 390];

const server = createServer();
await new Promise((resolve) => server.listen(PORT, '127.0.0.1', resolve));
await rm(OUT, { recursive: true, force: true });
await mkdir(OUT, { recursive: true });

const browser = await chromium.launch();
const problems = [];

for (const width of WIDTHS) {
  for (const route of PAGES) {
    const context = await browser.newContext({
      viewport: { width, height: 900 },
      deviceScaleFactor: 1,
    });
    const page = await context.newPage();
    const consoleErrors = [];
    page.on('pageerror', (err) => consoleErrors.push(err.message));

    await page.goto(`http://127.0.0.1:${PORT}${route.path}`, { waitUntil: 'load' });
    await page.evaluate(() => document.fonts.ready);
    await page.evaluate(() => {
      for (const img of document.images) {
        img.loading = 'eager';
        const src = img.getAttribute('src');
        if (src) img.src = src;
      }
    });
    await page.waitForTimeout(600);

    const overflow = await page.evaluate(() => {
      const doc = document.documentElement;
      return {
        overflows: doc.scrollWidth > doc.clientWidth + 1,
        scrollWidth: doc.scrollWidth,
        clientWidth: doc.clientWidth,
      };
    });

    if (overflow.overflows) {
      problems.push(`${route.slug}@${width}: overflow ${overflow.scrollWidth}>${overflow.clientWidth}`);
    }
    if (consoleErrors.length) {
      problems.push(`${route.slug}@${width}: console ${JSON.stringify(consoleErrors.slice(0, 3))}`);
    }

    if (width === 1440) {
      await page.screenshot({
        path: path.join(OUT, `${route.slug}-1440-full.jpg`),
        fullPage: true,
        type: 'jpeg',
        quality: 78,
      });
    }

    console.log(
      `${String(width).padStart(4)} ${route.slug.padEnd(10)} ` +
        (overflow.overflows || consoleErrors.length ? 'ISSUES' : 'clean')
    );
    await context.close();
  }
}

await browser.close();
server.close();

console.log(`\nPDF shots: ${OUT}`);
if (problems.length) {
  problems.forEach((p) => console.log(`  - ${p}`));
  process.exitCode = 1;
} else {
  console.log('No overflow or page errors across checked pages/widths.');
}
