import fs from 'node:fs';

const path = new URL('../index.html', import.meta.url);
let html = fs.readFileSync(path, 'utf8');

html = html.replaceAll(
  'https://static.wixstatic.com/media/58cfaa_7e1aa9243cbf42dc84fbb41853ab3a0c~mv2.jpg/v1/fill/w_1920,h_1280,al_c,q_85,usm_0.66_1.00_0.01,enc_auto/hero.jpg',
  'assets/img/hero.jpg'
);
html = html.replaceAll(
  'https://static.wixstatic.com/media/58cfaa_7e1aa9243cbf42dc84fbb41853ab3a0c~mv2.jpg/v1/fill/w_1200,h_630,al_c,q_85,usm_0.66_1.00_0.01,enc_auto/og.jpg',
  'assets/img/hero.jpg'
);
html = html.replaceAll(
  'https://static.wixstatic.com/media/58cfaa_7e1aa9243cbf42dc84fbb41853ab3a0c~mv2.jpg/v1/fill/w_1200,h_800,al_c,q_85,enc_auto/hero.jpg',
  'assets/img/hero.jpg'
);

html = html.replace(
  /https:\/\/static\.wixstatic\.com\/media\/58cfaa_4c21f119d78948189afca0b1c3f519ce~mv2\.png[^"']+/,
  'assets/img/rik.jpg'
);

for (let i = 1; i <= 12; i++) {
  const name = `g${String(i).padStart(2, '0')}.jpg`;
  html = html.replace(
    new RegExp(`https://static\\.wixstatic\\.com/media/[^"']+${name.replace('.', '\\.')}`, 'g'),
    `assets/img/${name}`
  );
}

html = html.replace('content="#1a2421"', 'content="#2a3532"');
html = html.replace(
  '<link rel="preconnect" href="https://static.wixstatic.com" crossorigin>\n\n',
  ''
);

html = html.replace(
  'class="btn btn--on-dark" href="#contact">Book a photoshoot</a>\n        <a class="btn btn--ghost-on-dark" href="#gallery"',
  'class="btn btn--coral" href="#contact">Book a photoshoot</a>\n        <a class="btn btn--ghost-on-dark" href="#gallery"'
);
html = html.replaceAll(
  'class="btn btn--on-dark" href="#contact">Book a photoshoot',
  'class="btn btn--soft" href="#contact">Book a photoshoot'
);

html = html.replace('section section--foam services', 'section section--mist services');
html = html.replace('section gallery', 'section section--foam gallery');
html = html.replace('section section--ink locations', 'section section--soft-dark locations');
html = html.replace('section process', 'section section--sand process');
html = html.replace('section section--sand-deep deliverables', 'section section--sea-wash deliverables');
html = html.replace('section section--ink why', 'section section--mist why');
html = html.replace('section section--ink contact', 'section section--sea-wash contact');

const locationsOld = `  <section class="section section--soft-dark locations" id="locations" aria-labelledby="locations-title">
    <div class="container">
      <div class="locations__head reveal">
        <p class="eyebrow">Locations</p>
        <h2 id="locations-title">Best Aruba photoshoot spots.</h2>
        <p class="lead">
          From iconic white-sand beaches to hidden coves and dramatic coastlines — we plan
          around light, wind, and your vibe.
        </p>
      </div>
      <ol class="location-list reveal">
        <li>Eagle Beach <span>01</span></li>
        <li>Arashi Beach <span>02</span></li>
        <li>Boca Catalina <span>03</span></li>
        <li>Tres Trapi <span>04</span></li>
        <li>Aruba sand dunes <span>05</span></li>
      </ol>
    </div>
  </section>`;

const locationsNew = `  <section class="section section--soft-dark locations" id="locations" aria-labelledby="locations-title">
    <div class="container">
      <div class="locations__layout reveal">
        <figure class="locations__figure">
          <img src="assets/img/loc.jpg" alt="Aruba beach location for photoshoots" width="1600" height="1280" loading="lazy">
        </figure>
        <div>
          <div class="locations__head">
            <p class="eyebrow">Locations</p>
            <h2 id="locations-title">Best Aruba photoshoot spots.</h2>
            <p class="lead">
              From iconic white-sand beaches to hidden coves and dramatic coastlines — we plan
              around light, wind, and your vibe.
            </p>
          </div>
          <ol class="location-list">
            <li>Eagle Beach <span>01</span></li>
            <li>Arashi Beach <span>02</span></li>
            <li>Boca Catalina <span>03</span></li>
            <li>Tres Trapi <span>04</span></li>
            <li>Aruba sand dunes <span>05</span></li>
          </ol>
        </div>
      </div>
    </div>
  </section>`;

if (html.includes('locations__head reveal')) {
  html = html.replace(locationsOld, locationsNew);
}

fs.writeFileSync(path, html);
console.log('wix left:', (html.match(/wixstatic/g) || []).length);
