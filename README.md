# Planet H2O website

A static site (HTML, CSS, JS, no build step), rebuilt from the v2 draft at allstateaisolutions.com/planet-h2o/v2/ with the same sections and copy.

Open `index.html` in a browser, or serve the folder with any static host (GitHub Pages works as is).

## Assets and where they came from

All files are copies; the originals in Google Drive were not changed.

| Site file | Source (Google Drive, My Drive) |
|---|---|
| assets/brand/logo-lockup.png, drop-icon.png, wordmark.png, logo-stamp.png, favicon.png, apple-touch-icon.png | ART Work Files/Planet H2O Logos & Artwork/Logos/PlanetStampFINAL.pdf (vector, rendered and cropped) |
| assets/img/lineup-four-sizes.jpg | ART Work Files/Bottle Pics/Cheers line-up.jpg |
| assets/img/label-closeup.jpg | ART Work Files/Bottle Pics/IMG_6136.jpg |
| assets/img/cases-stacked.jpg | ART Work Files/Bottle Pics/IMG_6163.jpg |
| assets/img/case-open.jpg | ART Work Files/Bottle Pics/IMG_6190.jpg |
| assets/img/bottle-family.jpg | ART Work Files/Bottle Pics/Bottles WaterFamily_Web.jpg |

The white wordmark in the header and footer is the logo's own dark wordmark turned white with a CSS filter (`.on-dark`).

## Colours

Aquamarine leads (`--aqua` #3ddcc0, `--aqua-ink` #0b7a6d for text), orange is the accent (`--orange` #ff7a1a for buttons with dark text, `--orange-ink` #c2410c for orange text on white), with light greys for section bands and white as the contrast colour (chosen over a black version on 2026-12-01). Every text pair passes WCAG AA.

## Still open

- Logo reads "Planet H2o, Inc."; the site copy and footer say "Planet H2O, LLC". Confirm which name is current, or supply an updated logo file.
- Trust bar uses text names only. Client or distributor logos go in only with each company's permission.
- Quote form: set `data-endpoint` on `#quote-form` to a form service URL; until then it asks visitors to call.
- Order Desk "Start call": the draft's voice agent is not wired in; the button points visitors to (702) 903-4812.
- Apply the Container Chiq / Stackpoint Hub build rules once available.
