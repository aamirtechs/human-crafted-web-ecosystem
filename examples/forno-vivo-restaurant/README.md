# Forno Vivo: restaurant and bakery

An example project built with the Human-Crafted Web Ecosystem. It shows the full workflow, from intake to QA record, for a neighborhood Italian restaurant and bakery on the simplest platform in the repository: hand-written HTML, CSS, and JavaScript with no build step.

## The project in one paragraph

Forno Vivo is a corner bakery and trattoria in Philadelphia, run by siblings Marta and Enzo Ricci since 2011. Bread is the identity, so the website is built like the front page of a small daily paper: a masthead, a dateline, and the day's bake list set as the lead story. The design is editorial, printed in ink black and flour white, with one brick red reserved for the date stamp and the reservation button.

## Files

| File | What it is |
| --- | --- |
| [brief.md](brief.md) | The completed intake in miniature, ending with the identity sentence. |
| [reference-analysis.md](reference-analysis.md) | Worksheets for Tartine Bakery and Via Carota, plus the synthesis, borrow list, and avoid list. |
| [decisions.md](decisions.md) | The decision log: direction, tokens, layout signatures, rejected options. |
| [tokens.css](tokens.css) | The project's design tokens as CSS custom properties. |
| [implementation/](implementation/) | The working site: `index.html` (home), `menu.html` (the full menu), `styles.css`, `main.js`. |
| [qa-record.md](qa-record.md) | The completed QA record, including the five anti-slop tests. |

## Running the implementation

Open `implementation/index.html` in a browser, or serve the folder with any static server, for example `python3 -m http.server` from inside `implementation/`. Fonts load from Google Fonts; everything else is local. The dateline and the highlighted bake in the schedule are set by `main.js` from the visitor's actual date.
