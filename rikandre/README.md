# Rikandre Media — Homepage

Static HTML/CSS/JS homepage for [Rikandre Media](https://www.rikandre.media/), an Aruba photographer. Inspired by the craft of [g10.studio](https://www.g10.studio/) without cloning voice or look.

## Run

```bash
cd rikandre
npm install
npm run serve
```

Open http://127.0.0.1:4322/

## Scripts

- `npm run serve` — local static server
- `npm run fetch:images` — download Wix media when CDN is reachable
- `npm run qa:a11y` — axe audits
- `npm run qa:shots` — responsive screenshots + overflow check

## Notes

- Homepage only; other pages later
- Contact uses mailto prototype
- Pricing from live site: Couples/Family & Proposals from $300, Weddings from $700
- Portfolio images reference extracted Wix CDN URLs (see `docs/assets-note.md`)
