# Rikandre Media homepage

A responsive, single-page homepage redesign built with plain HTML, CSS and JavaScript. The page uses photographs and proposal footage from the existing Rikandre Media site. It does not include generated or unrelated stock imagery.

## Preview the site

Keep the files and the `assets/` folder together. To preview the video and all local media reliably:

1. Open this project folder in Visual Studio Code.
2. Open a terminal in the folder containing `index.html`.
3. Run `python -m http.server 8000` (Windows may use `py -m http.server 8000`).
4. Visit [http://localhost:8000](http://localhost:8000) in your browser.
5. Stop the local server with `Ctrl+C` in the terminal.

You can also open `index.html` directly, but a local server is recommended for the proposal film and browser media controls. No build step, framework, or package install is required. The display and body fonts load from Google Fonts when internet access is available; Georgia and system sans-serif fonts are the local fallbacks.

## Project files

- `index.html` — page structure and original site content.
- `styles.css` — visual design, responsive breakpoints and reduced-motion styling.
- `script.js` — navigation, hero stories, gallery, services, reviews, FAQ and email form.
- `assets/` — optimized source photographs, logo and video. See [`assets/README.md`](assets/README.md) for the asset map.

## Interactions

- Choose one of three hero stories; the source photo, headline and copy update together.
- The hero uses a still sunset photograph so the headline stays clear and the couple remains visible. The proposal film is available in the Videography service tab with browser playback controls.
- Drag or swipe the selected-work filmstrip, use its arrow buttons or focus it and press the left/right arrow keys. Select a photograph to open the larger viewer.
- Service tabs reveal their original service description, price where listed, and matching image. The Videography tab provides controls for the proposal film.
- Client quotes change with previous/next buttons or the numbered dots.
- FAQ answers use keyboard-accessible disclosure controls.
- On mobile, the menu button opens and closes the navigation.
- The contact form validates required fields and opens a pre-filled email addressed to `rikandre.media@gmail.com`. The visitor reviews and sends it in their own email app; the site does not claim to submit to a server.

## Editing and replacing media

Keep replacement assets in `assets/` and update the matching path in `index.html` or `script.js`. Preserve the transparent background on Rik’s portrait and the logo. The asset guide lists the exact file used in each section. If replacing the proposal film, keep it in MP4/H.264 format and update the `<source>` path in `index.html`.

## Accessibility and responsive behavior

The page includes semantic landmarks, skip navigation, labelled controls, visible focus styles, alt text, keyboard-operable tabs and carousel controls, native FAQ disclosures, and a `prefers-reduced-motion` mode. Layout rules cover desktop, tablet and small mobile widths, with no framework dependency.
