# Rikandre Media homepage

A responsive single-page homepage built with plain HTML, CSS, and JavaScript. The updated design uses an asymmetrical, overlapping photo collage, an Aruba-inspired sun and location details, and image-led service cards. It uses Rikandre Media photography while keeping an original layout and visual identity.

## Project files

```text
rikandre-homepage/
├── index.html             # Page structure and written content
├── styles.css             # Colors, typography, layout, and responsive styles
├── script.js              # Mobile menu, photo viewer, and inquiry form behavior
├── README.md              # This guide
└── assets/                # Photographs used in the page
    ├── hero-couple.jpg
    ├── rikandre-portrait.png
    ├── manchebo-beach.jpg
    ├── couples-session.jpg
    ├── wedding-session.jpg
    └── proposal-session.jpg
```

Keep `index.html`, `styles.css`, and `script.js` together in the same folder. Keep all six photos inside the `assets` subfolder; the HTML and CSS refer to those exact filenames.

## View the homepage

1. Download and extract the project ZIP, or copy the project folder to your computer.
2. Open the extracted `rikandre-homepage` folder in Visual Studio Code using **File → Open Folder**.
3. In Visual Studio Code, open `index.html` and choose **Open with Live Server** if you have the Live Server extension installed. The page will open in your browser and refresh when you save changes.
4. If you do not use Live Server, open the project folder in File Explorer and double-click `index.html`.

The menu, gallery photo viewer, and layout work without a build step or package installation. The inquiry form uses a `mailto:` link: it opens the visitor’s email app with the inquiry details prepared, and the visitor sends it from there. The page does not save form submissions to a database.

## Change images

Replace a photo with another image and keep its filename to update the page without editing code. To use a different filename, update the matching path in `index.html` or `styles.css`. The main banner is `assets/hero-couple.jpg`; the three portfolio tiles are the couples, wedding, and proposal session files.

The image copies in `assets/` come from publicly served Rikandre Media website photography. Replace them with the final client-approved, full-resolution photographs before launch if the client supplies a preferred selection.

## Update content

- Edit headings, descriptions, links, contact details, and image alt text in `index.html`.
- Edit colors, spacing, typography, and mobile breakpoints in `styles.css`. Main brand colors are near the top in the `:root` variables.
- Edit interactions in `script.js`.
- The contact form is currently addressed to `rikandre.media@gmail.com`; change the `mailto:` destination in `script.js` and the visible email link in `index.html` if the client requests another address.
