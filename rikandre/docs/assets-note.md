# Assets note

Copy and structure were extracted from https://www.rikandre.media/.

Wix CDN downloads (`static.wixstatic.com`) fail in this environment (`ERR_CONNECTION_RESET`). Until official Rikandre portfolio exports are available, `assets/img/` holds temporary Unsplash stand-in photography so the homepage is not broken. Replace these with real session photos from Wix Media Manager / client delivery, then re-point paths in `index.html`.

Helper: `npm run fetch:images` (Wix) or `node tools/pull-photos.mjs` (stand-ins).
