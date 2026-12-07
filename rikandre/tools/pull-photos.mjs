/* Pull temporary coastal/session photography so the homepage isn't broken
   while Wix CDN remains unreachable. Replace with official Rikandre exports. */
import { chromium } from 'playwright';
import { mkdir, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const OUT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../assets/img');

const PHOTOS = [
  { file: 'hero.jpg', url: 'https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=1920&q=80' },
  { file: 'about.jpg', url: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=900&q=80' },
  { file: 'g01.jpg', url: 'https://images.unsplash.com/photo-1465495976277-4387d4b0b4c6?auto=format&fit=crop&w=1400&q=80' },
  { file: 'g02.jpg', url: 'https://images.unsplash.com/photo-1522673607200-164a1a3c4d19?auto=format&fit=crop&w=1000&q=80' },
  { file: 'g03.jpg', url: 'https://images.unsplash.com/photo-1511285560929-80b456fea0bc?auto=format&fit=crop&w=1000&q=80' },
  { file: 'g04.jpg', url: 'https://images.unsplash.com/photo-1606800052052-a08af952966b?auto=format&fit=crop&w=1000&q=80' },
  { file: 'g05.jpg', url: 'https://images.unsplash.com/photo-1583939003579-730e3918a45a?auto=format&fit=crop&w=1400&q=80' },
  { file: 'g06.jpg', url: 'https://images.unsplash.com/photo-1529636798458-92182e662485?auto=format&fit=crop&w=1000&q=80' },
  { file: 'g07.jpg', url: 'https://images.unsplash.com/photo-1591604466107-ec95ef304101?auto=format&fit=crop&w=1000&q=80' },
  { file: 'g08.jpg', url: 'https://images.unsplash.com/photo-1519225421980-715cb0215aed?auto=format&fit=crop&w=1000&q=80' },
  { file: 'g09.jpg', url: 'https://images.unsplash.com/photo-1460978812857-470ed1c77af0?auto=format&fit=crop&w=1400&q=80' },
  { file: 'g10.jpg', url: 'https://images.unsplash.com/photo-1529634597503-139d3726fed5?auto=format&fit=crop&w=1000&q=80' },
  { file: 'g11.jpg', url: 'https://images.unsplash.com/photo-1475503572774-15a45faa40fc?auto=format&fit=crop&w=1000&q=80' },
  { file: 'g12.jpg', url: 'https://images.unsplash.com/photo-1516589178581-6cd7833ae3b2?auto=format&fit=crop&w=1000&q=80' },
  { file: 'loc.jpg', url: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1600&q=80' },
];

await mkdir(OUT, { recursive: true });
const browser = await chromium.launch();
const page = await browser.newPage();

for (const photo of PHOTOS) {
  try {
    const resp = await page.goto(photo.url, { waitUntil: 'load', timeout: 60000 });
    if (!resp || !resp.ok()) throw new Error(String(resp && resp.status()));
    const buf = await resp.body();
    await writeFile(path.join(OUT, photo.file), buf);
    console.log('ok', photo.file, buf.length);
  } catch (err) {
    console.warn('fail', photo.file, err.message);
  }
}

await browser.close();
console.log('done');
