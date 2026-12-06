# Tools

Working code that supports the rest of the system. The documents in `core/`, `intelligence/`, and `qa/` describe what to do and why. The programs in this folder do the parts a machine does faster and more reliably than a person: capturing screenshots, measuring a live page, converting images, and checking a built project for objective defects.

## The tools

| Tool | What it does | Runtime | Used by |
| --- | --- | --- | --- |
| [screenshot-capture](screenshot-capture/README.md) | Full-page desktop and mobile screenshots of any list of URLs, saved into dated folders | Node 20 or later, Playwright | Reference analysis in Phase 2 and 3, visual QA in Phase 12 |
| [reference-analyzer](reference-analyzer/README.md) | Loads a page and extracts fonts, frequent colors, heading outline, navigation labels, and an image inventory as JSON | Node 20 or later, Playwright | [intelligence/reference-intelligence](../intelligence/reference-intelligence/README.md) |
| [asset-optimizer](asset-optimizer/README.md) | Converts raster images to WebP and AVIF, and optimizes SVG files | Node 20 or later, sharp and svgo | [intelligence/asset-intelligence](../intelligence/asset-intelligence/README.md), Phase 11 |
| [project-validator](project-validator/README.md) | Checks a built project folder for objective failures: broken internal links, missing images, missing alt attributes, missing titles and meta descriptions, em dashes in visible copy | Python 3, no dependencies | [qa/visual-regression](../qa/visual-regression/README.md) and the Phase 12 gate |

## Requirements

- The `.mjs` tools need Node 20 or later. Each tool folder carries its own `package.json`. Install per tool with `npm install` inside that folder.
- The two Playwright tools also need the browser download step after `npm install`: `npx playwright install chromium`. Without it, the scripts stop with a clear error and the same hint.
- The project validator needs only Python 3. It has no dependencies and runs anywhere Python runs.
- None of the tools phone home, upload anything, or need an account. Screenshots and extraction run against pages you name, on your machine.

## How the tools connect to qa/ and intelligence/

The tools produce evidence. The `intelligence/` modules and the `qa/` checklists turn evidence into decisions and verdicts.

- **Reference work.** In Phase 2 and 3, run screenshot-capture on each reference site, then run reference-analyzer on the same URLs. The screenshots and the JSON skeleton start the design intelligence report described in [intelligence/reference-intelligence](../intelligence/reference-intelligence/README.md). Measured facts go in as they come out of the tool. Interpretation is written by a person, in the report.
- **Synthesis and originality.** The reports feed [intelligence/design-synthesis](../intelligence/design-synthesis/README.md) and the identity record in [intelligence/design-originality](../intelligence/design-originality/README.md). No tool makes those calls.
- **Assets.** Asset selection, cropping, and naming are governed by [intelligence/asset-intelligence](../intelligence/asset-intelligence/README.md). The asset-optimizer implements only the conversion part of that policy. It never selects or crops.
- **Visual QA.** In Phase 12, screenshot-capture takes the baseline and post-fix captures that [qa/visual-regression](../qa/visual-regression/README.md) compares, and the project-validator supplies the objective failure list for the QA record. Objective failures and subjective findings are recorded separately, per [docs/quality-standards](../docs/quality-standards/README.md).
- **Repository checks.** `scripts/check_all.py` at the repository root validates this repository itself. The project-validator validates a project built with the system. They are different scopes; see [project-validator](project-validator/README.md) for the split.

## Ground rules for adding a tool

1. A tool reports facts or performs a mechanical conversion. It does not score taste, and its output never reads as a design verdict.
2. A tool fails loudly with a useful message, and one bad input does not abort a batch run.
3. Dependencies stay minimal and pinned in the tool's own `package.json`. Version guidance lives in [docs/integrations](../docs/integrations/README.md).
4. Every tool ships with a README that states what it does not do, as plainly as what it does.
