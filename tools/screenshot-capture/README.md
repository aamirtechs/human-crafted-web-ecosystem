# Screenshot capture

Captures full-page screenshots of a list of URLs at two viewports, desktop 1440x900 and mobile 390x844, and saves them into a dated folder per site. It exists for two jobs: giving reference analysis a stable visual record of each reference site, and giving visual QA a repeatable way to capture the same pages before and after a change.

The script waits for the page to load, for the network to go idle, and for web fonts to finish loading before it captures. Both waits are best effort: a page with a persistent analytics beacon still gets captured after a timeout, and the run continues. A failure on one URL is reported and the next URL still runs.

## Install

Requires Node 20 or later.

```bash
cd tools/screenshot-capture
npm install
npx playwright install chromium
```

The second command downloads the Chromium build Playwright drives. It is a one-time step per machine, roughly 150 MB, and the script prints a reminder if it cannot launch a browser.

## Config format

The script takes one argument, the path to a JSON config file:

```bash
node capture.mjs ./capture-config.json
```

Full example:

```json
{
  "outputRoot": "./captures",
  "urls": [
    { "name": "tartine-home", "url": "https://tartinebakery.com/" },
    { "name": "tartine-menus", "url": "https://tartinebakery.com/menus" },
    { "name": "client-staging", "url": "https://staging.example-client.com/" }
  ]
}
```

- `outputRoot` is optional. It defaults to `./captures` relative to the folder you run the command from.
- Each entry in `urls` needs a `url`. The `name` is optional and becomes the folder name; leave it out and the script builds a folder name from the host and path.
- Names are normalized to lowercase slugs, so "Tartine Home" and "tartine-home" land in the same folder.

## Output layout

```text
captures/
  2026-12-06/
    tartine-home/
      desktop.png
      mobile.png
    tartine-menus/
      desktop.png
      mobile.png
```

The dated folder is the capture date, so repeated runs accumulate a history instead of overwriting each other. The script ends with a summary: how many files were written, their paths, and how many URLs failed. It exits with code 1 only if every URL failed.

## How qa/visual-regression uses it

[qa/visual-regression](../../qa/visual-regression/README.md) depends on captures being boringly consistent: same viewports, same wait conditions, same folder shape, every time. The comparison workflow is:

1. Before a change, capture the project pages and keep that dated folder as the baseline.
2. After the change, capture the same config again. The new dated folder is the candidate.
3. Compare desktop against desktop and mobile against mobile, page by page, and record differences in the QA record as objective changes (a pixel difference is a fact) versus review findings (whether the difference is an improvement is a judgment). See [docs/quality-standards](../../docs/quality-standards/README.md) for that split.

The same config file serves reference work in Phase 2 and 3: point it at the reference sites, and the dated folder becomes the screenshot set attached to each design intelligence report in [intelligence/reference-intelligence](../../intelligence/reference-intelligence/README.md).

## Limits

- Full-page capture stitches the scrolled page. Pages with fixed elements repeat or shift those elements in the stitch; note it in the report instead of treating it as a site defect.
- Pages behind a login are captured as their logged-out state unless you capture them through a session you set up yourself. The script has no credential handling, on purpose.
- Animations are captured mid-state. For motion observations, watch the page live; see the motion section of the report template.
