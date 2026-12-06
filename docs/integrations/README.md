# Integrations

External tools the system depends on, what each one is used for, how it is installed, how versions are handled, and where its output is recorded. The system stays usable without any of them: every tool here supports a human process that is already defined in `core/`, `intelligence/`, or `qa/`. Tools make the process faster and give it evidence. They do not replace it.

## Summary

| Tool | Used for | Lives in | Output recorded in |
| --- | --- | --- | --- |
| Playwright | Screenshots, page measurement, interaction checks in a real browser | [tools/screenshot-capture](../../tools/screenshot-capture/README.md), [tools/reference-analyzer](../../tools/reference-analyzer/README.md) | Dated capture folders, extraction JSON in the design intelligence report |
| axe-core | Automated accessibility checks on rendered pages | [qa/accessibility](../../qa/accessibility/README.md) | QA record, accessibility section |
| Lighthouse | Performance, SEO, and best practice scores against budgets | [qa/performance](../../qa/performance/README.md) | QA record, performance section, with the budget used |
| sharp | Raster image conversion to WebP and AVIF | [tools/asset-optimizer](../../tools/asset-optimizer/README.md) | Asset register, size comparison table |
| svgo | SVG optimization | [tools/asset-optimizer](../../tools/asset-optimizer/README.md) | Asset register, size comparison table |

## Playwright

**Role.** Playwright drives a real Chromium build for the two jobs that need a browser: capturing screenshots exactly as a visitor's browser renders the page, and reading computed styles from a live page for reference extraction. It is also the runner for interaction checks and for axe-core injections in [qa/accessibility](../../qa/accessibility/README.md) and [qa/responsive-testing](../../qa/responsive-testing/README.md).

**Install.** Per tool folder, with npm:

```bash
npm install
npx playwright install chromium
```

The second command is not optional. The npm package is only the driver; the browser binaries download separately, per machine. Both Playwright tools in this repository print that command when a launch fails for a missing browser.

**Version guidance.** The `package.json` in each tool folder pins a range (currently the 1.49 line). Treat the browser download and the driver as a pair: after any Playwright upgrade, rerun the install command so the browser build matches. Pin exact versions in a project's own tooling if the project will be re-run months later; ranges are fine inside this repository, where the tools are maintained together.

**Where output is recorded.** Screenshots land in dated folders defined by the capture config. Extraction JSON lands in the file the analyst names, and its measured fields are copied into the design intelligence report. Neither output is edited by hand; corrections happen by rerunning the tool.

## axe-core

**Role.** axe-core is the automated half of accessibility QA. Injected into a rendered page (usually through Playwright), it checks the rule set it can settle mechanically: missing labels, contrast ratios in computed styles, ARIA misuse, landmark structure, and similar defects. It cannot judge focus order quality, whether alt text is meaningful, or whether a custom widget behaves well with a keyboard. Those stay manual, and [qa/accessibility](../../qa/accessibility/README.md) keeps the two lists separate.

**Install.** As a project-level dev dependency where it is used:

```bash
npm install --save-dev axe-core
```

Teams that prefer the packaged integration can use `@axe-core/playwright`, which wraps the injection step. Either way, the rule results are what get recorded, not the wrapper.

**Version guidance.** Pin axe-core exactly in the project that runs it, and record the version in the QA record next to the results. Rule sets change between versions; a result without a version cannot be compared against a later run. Upgrade deliberately, and expect a first run after an upgrade to surface new findings that are rule changes, not regressions.

**Where output is recorded.** The violations list, with rule IDs, goes into the QA record's accessibility section, next to the manual findings, clearly marked as automated. A clean axe run is recorded as "zero automated violations" and never as "accessible".

## Lighthouse

**Role.** Lighthouse provides the performance and SEO scores used in Phase 11 and checked again in [qa/performance](../../qa/performance/README.md). Its value is comparability: the same audit, the same throttling profile, judged against budgets the project set in Phase 5. A score without a budget is trivia.

**Install.** Globally for ad hoc runs, or as a project dev dependency for repeatable ones:

```bash
npm install -g lighthouse
```

Lighthouse needs a Chrome or Chromium build. The Playwright download can serve, by pointing Lighthouse at that binary, which keeps one browser on the machine.

**Version guidance.** Record the Lighthouse version and the device profile (mobile or desktop emulation, throttling setting) with every score in the QA record. Scores move between versions and profiles for reasons that have nothing to do with the site. Judge a project against its budget with one consistent setup, and rerun the baseline when the setup changes.

**Where output is recorded.** Scores per category, the profile used, and the budget verdict go in the QA record. The full JSON or HTML report is filed with the project when a score is disputed or a budget is missed, so the failing audits can be read in detail.

## sharp

**Role.** sharp performs the raster conversions in the asset optimizer: JPEG and PNG in, WebP at quality 80 and AVIF at quality 60 out, dimensions unchanged. It is a conversion engine only in this system. Cropping, resizing for specific slots, and treatment decisions belong to [intelligence/asset-intelligence](../../intelligence/asset-intelligence/README.md) and are recorded in the asset register before sharp runs.

**Install.** A dependency of [tools/asset-optimizer](../../tools/asset-optimizer/README.md):

```bash
cd tools/asset-optimizer
npm install
```

sharp ships prebuilt binaries for the common operating systems and architectures, so no compiler or system image libraries are needed in normal setups.

**Version guidance.** The tool folder pins a range on the 0.33 line. Encoder defaults can shift subtly between versions, which changes output sizes; the size comparison table the optimizer prints is the control for that. If a project's delivered assets must be reproducible byte for byte, pin the exact version that produced them in the project record.

**Where output is recorded.** Converted files land in the output folder the analyst names, mirroring the input layout. The size table is filed with the Phase 11 evidence and summarized in the asset register.

## svgo

**Role.** svgo optimizes SVG files in the same optimizer run: editor metadata, redundant groups, and needless precision come out, the drawing stays. The system uses the default preset on purpose. A shared, documented default keeps results predictable across projects, and any SVG that needs special handling is the exception recorded in the asset register, not a reason to fork the configuration for everything.

**Install.** A dependency of the asset optimizer, installed with it:

```bash
cd tools/asset-optimizer
npm install
```

**Version guidance.** The tool folder pins a range on the 3.3 line. Default preset behavior is stable within a major version; a major upgrade deserves a spot check on a known icon set before it runs over a project's full library, because path and ID handling are exactly the places defaults evolve.

**Where output is recorded.** Optimized SVGs land in the output folder with their original names. Sizes join the same comparison table as the raster outputs, so one table covers the whole asset pass.

## General rules

1. **Outputs are evidence.** Tool output that supports a QA verdict is filed with the project, with the tool version and the date. A verdict that cites a run nobody can find again is an opinion.
2. **Upgrades are events.** When a pinned tool is upgraded, the next run's output notes the change. Baselines (screenshot sets, Lighthouse baselines, axe results) are refreshed at the upgrade, not compared across it.
3. **No tool is a gate by itself.** Gates are defined in [quality-standards](../quality-standards/README.md) and in `qa/`. Tools feed gates; they do not set them.
