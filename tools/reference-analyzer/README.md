# Reference analyzer

Loads one page in Chromium and extracts the design facts a machine can measure: which font families actually render, which colors appear most often, how the headings are structured, what the navigation says, and which images the page ships. The result is a JSON skeleton shaped like a design intelligence report, with the measured sections filled in and the judgment sections left blank for an analyst.

Extraction replaces guessing. A report that says a reference uses a serif display face because a screenshot looked serif is a guess. A report that lists the computed font families, with counts, is evidence.

## Install

Requires Node 20 or later.

```bash
cd tools/reference-analyzer
npm install
npx playwright install chromium
```

The browser download step is required once per machine. If Chromium is missing, the script stops and prints the install command.

## Usage

```bash
node extract-style.mjs <url> <output.json>
```

Example:

```bash
node extract-style.mjs https://tartinebakery.com/ ./tartine-style.json
```

The script prints a short summary (heading and body fonts, top text colors, counts of headings, navigation links, and images) and writes the full JSON to the output path.

## Output shape

```json
{
  "source": {
    "url": "https://tartinebakery.com/",
    "title": "Tartine Bakery",
    "extractedAt": "2026-12-06T15:04:05.000Z",
    "extractor": "tools/reference-analyzer/extract-style.mjs"
  },
  "screenshots": { "desktop": "", "mobile": "", "notes": "" },
  "typography": {
    "headingFamilies": ["Freight Display", "serif"],
    "bodyFamilies": ["Freight Text"],
    "buttonFamilies": ["Freight Text"],
    "headingOutline": [
      { "level": "h1", "text": "...", "fontSize": "64px", "fontFamily": "Freight Display", "fontWeight": "500" }
    ],
    "observations": ""
  },
  "color": {
    "frequentTextColors": [{ "value": "#1a1a1a", "count": 42 }],
    "frequentBackgroundColors": [{ "value": "#faf6ef", "count": 18 }],
    "paletteNotes": ""
  },
  "layoutAndGrid": { "observations": "", "sectionBreakdown": [] },
  "navigation": {
    "links": [{ "label": "Menus", "href": "/menus" }],
    "observations": ""
  },
  "imagery": {
    "images": [{ "src": "https://...", "alt": "...", "naturalWidth": 1600, "naturalHeight": 1067 }],
    "styleNotes": ""
  },
  "motionAndInteraction": { "observations": "" },
  "assessment": { "strengths": [], "weaknesses": [], "reusableCharacteristics": [] }
}
```

Notes on the measured fields:

- Font families come from computed styles of visible elements, counted by frequency, so the first entry is the family the page actually leans on, not the first name in a CSS file.
- Colors are counted across visible elements: text colors only on elements that carry direct text, background colors wherever a non-transparent background is set. Counts show dominance, not a curated palette. Turning counts into a palette is analyst work, recorded in `paletteNotes`.
- The heading outline covers h1 to h3, with computed size, family, and weight, so type scale relationships are visible in numbers.
- The image inventory records the URL the browser actually loaded (`currentSrc`), the alt text as written, and the natural pixel size, which exposes oversized or undersized source images.

## How the output feeds reference intelligence

The JSON is the measured base of one design intelligence report in [intelligence/reference-intelligence](../../intelligence/reference-intelligence/README.md):

1. Capture screenshots of the same URL with [screenshot-capture](../screenshot-capture/README.md) and fill in the `screenshots` paths.
2. Copy the JSON into the report started from [report-template.md](../../intelligence/reference-intelligence/report-template.md), keeping the measured fields as they came out.
3. Write the blank sections by looking: layout and grid, section breakdown, motion, strengths and weaknesses, and the reusable characteristics. Those are judgments, and the template keeps them visibly separate from measurements.
4. Repeat per reference. The synthesis step in [intelligence/design-synthesis](../../intelligence/design-synthesis/README.md) compares several of these reports side by side.

## Limits

- One page per run. Site-wide patterns need one run per key page, which is deliberate: a homepage and a product page often run different type and color systems.
- Computed styles reflect the desktop viewport at 1440x900 and the state after load. Hover states, scrolled states, and mobile styles need manual checks, which the report template has room for.
- A font family name is what the CSS declares. It does not prove licensing or identify a lookalike cut. Licensing checks belong to [intelligence/asset-intelligence](../../intelligence/asset-intelligence/README.md).
