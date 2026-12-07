# Asset map

All photographs and videos in this folder were taken from the existing Rikandre Media site. Large photographs were converted to optimized WebP copies for faster local loading. `proposal-film.mp4` is a compressed copy of the site's original 720p proposal film. No generated, unrelated stock, or competitor imagery is used.

| File | Used in | Notes |
| --- | --- | --- |
| `rikandre-logo.png` | Header and footer | Original transparent logo mark from Rikandre Media. The wordmark beside it is live HTML text. |
| `hero-eagle-beach.webp` | Hero first story and selected work | Original sunset photograph used as the still hero image; the headline sits over the open sky with the couple visible in the composition. |
| `videography-poster.webp` | Videography service tab | Frame/poster from the source proposal film. |
| `proposal-film.mp4` | Videography service tab | Full source proposal film, locally compressed from the original 720p file. Click the video controls to play. |
| `proposal.webp` | Selected work and Proposals service | Original proposal photography. |
| `couples-family.webp` | Selected work and Couples & Family service | Original couples/family session photograph. |
| `wedding-beach.webp` | Selected work and Weddings service | Original wedding photograph. |
| `manchebo-beach.webp` | Selected work | Original family photograph on the beach. |
| `eagle-beach.webp` | Aruba locations section | Original beach image used to introduce Eagle Beach and Aruba locations. |
| `rik-portrait.webp` | About Rik | Optimized transparent portrait; displayed with `object-fit: contain` so the portrait is kept whole. |
| `rik-portrait.png` | Source/replaceable portrait | Original transparent PNG portrait, kept as the highest-quality replacement source. |

## Replacing an asset

Place the replacement file in this folder and update its reference in `index.html` or `script.js`. Keep transparent PNG files for the portrait and logo. For photographs, WebP is preferred; retain a wide, high-resolution image so the page can crop responsively without cutting off faces. Keep the film in MP4/H.264 format. If changing the video filename, update the Videography service `<source>` path.
