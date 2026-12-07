/* Download curated Wix media via Playwright (Node https resets on wixstatic).
   Usage: node tools/fetch-images.mjs */

import { chromium } from 'playwright';
import { mkdir, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const OUT = path.join(ROOT, 'assets', 'img');

const PAGES = [
  'https://www.rikandre.media/',
  'https://www.rikandre.media/weddings',
  'https://www.rikandre.media/aruba-family-photographer',
  'https://www.rikandre.media/proposals-in-aruba',
];

const NAMED = {
  '58cfaa_c524ae2be9f74654a7056c1ce43c4344~mv2.png': 'logo.png',
  '58cfaa_7e1aa9243cbf42dc84fbb41853ab3a0c~mv2.jpg': 'hero.jpg',
  '58cfaa_4c21f119d78948189afca0b1c3f519ce~mv2.png': 'rik.png',
  '58cfaa_02b2c380c08942d2bf805e11735b7ea8f000.jpg': 'proposal-video-poster.jpg',
};

function idsFromHtml(html) {
  const ids = new Set();
  const re = /58cfaa_[a-zA-Z0-9]+(?:~mv2|%7Emv2)?\.(?:jpg|jpeg|png)/gi;
  let m;
  while ((m = re.exec(html))) ids.add(decodeURIComponent(m[0]));
  return [...ids];
}

function urlFor(id, w = 1400, h = 1000) {
  const isPng = /\.png$/i.test(id);
  if (isPng) {
    return `https://static.wixstatic.com/media/${id}/v1/fill/w_900,h_1200,al_c,q_90,enc_auto/${id}`;
  }
  return `https://static.wixstatic.com/media/${id}/v1/fill/w_${w},h_${h},al_c,q_82,usm_0.66_1.00_0.01,enc_auto/${id}`;
}

await mkdir(OUT, { recursive: true });
const browser = await chromium.launch();
const page = await browser.newPage();

const allIds = new Set(Object.keys(NAMED));
for (const url of PAGES) {
  try {
    await page.goto(url, { waitUntil: 'domcontentloaded', timeout: 60000 });
    await page.waitForTimeout(1200);
    const html = await page.content();
    idsFromHtml(html).forEach((id) => allIds.add(id));
    console.log('page', url, 'ids cumulative', allIds.size);
  } catch (err) {
    console.warn('page fail', url, err.message);
  }
}

const skip = (id) => /nsplsh|instagram|facebook/i.test(id);
const list = [...allIds].filter((id) => !skip(id));

// Cap gallery downloads for homepage performance
const MAX = 28;
const selected = list.slice(0, MAX);
console.log('downloading', selected.length);

const manifest = [];
let n = 0;
for (const id of selected) {
  n += 1;
  const destName = NAMED[id] || `gallery-${String(n).padStart(2, '0')}${path.extname(id).toLowerCase()}`;
  const dest = path.join(OUT, destName);
  const src = urlFor(id);
  try {
    const resp = await page.goto(src, { waitUntil: 'load', timeout: 45000 });
    if (!resp || !resp.ok()) throw new Error(`status ${resp && resp.status()}`);
    const buf = await resp.body();
    await writeFile(dest, buf);
    console.log('ok', destName, buf.length);
    manifest.push({ id, file: destName, bytes: buf.length });
  } catch (err) {
    console.warn('fail', id, err.message);
  }
}

await writeFile(path.join(OUT, 'manifest.json'), JSON.stringify(manifest, null, 2));
await browser.close();
console.log('done', manifest.length, '→', OUT);
