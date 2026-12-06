# Visual QA engine: screenshots, regression, and rendered-page checks

The checklists in `qa/` were written for a reviewer looking at pages. This engine adds the machine half: it renders every launch page in a real browser, photographs it at a standard set of viewports, compares the photographs against approved baselines, and runs mechanical checks that eyes are bad at, such as a 2 px overflow on one phone width or an image that silently failed to load. It runs in Phase 12 alongside the human checklists, and its failures feed Phase 13 like any other failure.

The engine is built on the capture tool in [tools/screenshot-capture/](../../tools/screenshot-capture/README.md), which uses Playwright to drive Chromium. Read that folder's README for installation and the capture script's options. This document defines the procedure, the thresholds, and the record. Where this engine and [qa/visual-checklist.md](../visual-checklist.md) overlap, both apply: the engine proves the page rendered as expected, the checklist judges whether what rendered is any good.

## The distinction this repo enforces

Every finding this engine produces lands in one of two classes. The class decides what happens next, and confusing them is how teams either ship broken pages or block releases over taste.

**Objective automated failures** are facts about the rendered page that are either true or false, with no judgment involved:

- A screenshot differs from its approved baseline beyond the pixel threshold.
- Content overflows its viewport horizontally at a tested width.
- An image on the page failed to load or renders at zero size.
- A primary control does nothing when activated, throws a console error, or produces a page error during the interaction pass.
- Text renders in a fallback font because the declared font failed to load.

An objective failure is a Fail in the QA record. It blocks delivery until fixed and re-run, under the same no-waiver rule as the rest of `qa/`: there is no sign-off that converts it to a Pass. Fix the cause, re-capture, and record the new result next to the old one.

**Subjective visual-review findings** are judgments a human makes while reviewing the screenshots and diffs:

- The hero composition feels weaker than the reference analysis promised.
- A section's spacing rhythm feels off even though every value matches the tokens.
- The diff is within threshold, but the change it shows was not intended.
- Imagery treatment has drifted from the crop logic recorded in the decision log.

A subjective finding is recorded in the QA record with the reviewer's name and a one or two sentence reason. It blocks delivery only when it amounts to an identity failure under [qa/anti-slop-checklist.md](../anti-slop-checklist.md) (a failed swap test, an unsourced hero, a layout signature that is missing). Otherwise it goes to Phase 13 as a fix item with a priority the reviewer assigns, and the project lead decides whether it ships in this release or the next. The finding stays in the record either way. What a subjective finding can never do is silently disappear because the automated pass was green.

## The standard viewport set

Capture every launch page at these viewports. The set is fixed across projects so baselines and records are comparable, and so a width nobody tested cannot hide a failure.

| Name | Width x height (CSS px) | What it represents |
| --- | --- | --- |
| Desktop wide | 1920 x 1080 | Large external monitor, the widest layout the design must hold together |
| Desktop | 1440 x 900 | The primary design width, most laptop and desktop traffic |
| Laptop small | 1280 x 800 | Small laptops and large tablets in landscape |
| Tablet | 768 x 1024 | Portrait tablet, the width where most layouts change structure |
| Mobile large | 390 x 844 | Current mainstream phones |
| Mobile small | 360 x 800 | Smaller Android phones, the narrowest width the design must survive |

At each viewport capture two shots: the first viewport as the visitor sees it on arrival, and the full page. The first-viewport shot is the one the swap test and the squint test are judged from in `qa/anti-slop-checklist.md`; the full-page shot is where section rhythm and footer problems show up.

Capture rules, set in the capture tool and not negotiable per project:

- Animations are disabled during capture (the Playwright screenshot option for this), and the caret is hidden, so two runs of the same page produce the same pixels.
- Capture waits for network idle and for web fonts to finish loading before shooting. A screenshot taken mid font swap is a false diff factory.
- The browser runs at device scale factor 1 for baselines. Retina captures double every pixel count and make thresholds meaningless across machines.
- Dynamic regions that legitimately change between runs (dates, rotating testimonials, live counts, maps) are masked or excluded in the capture configuration, and every masked region is listed in the QA record. A mask with no record entry is treated as an unreviewed area, which is a Fail.

## Baseline creation and approval

A baseline is the approved appearance of a page. It is created once per project, and re-created deliberately, never automatically.

1. Build the page to the point where it passes `qa/visual-checklist.md` by eye at desktop and mobile widths.
2. Run the capture tool across the full viewport set. These shots are candidate baselines.
3. A reviewer who is not the page's builder opens every candidate next to the reference analyses and the decision log. They confirm the shot shows the design that was intended: right fonts, right images, layout signatures present, nothing from the avoid list.
4. Approved shots are committed to the project as the baseline set, stored in the project's `qa/baselines/` folder, named by page and viewport (for example `home-1440x900.png`).
5. The approval is recorded in the QA record: who approved, on what date, against which build or commit.

After approval, the baseline is the contract. When a later change alters a page on purpose, the workflow is: make the change, run the comparison, review the diff (see below), and only then regenerate that page's baseline and record why, in the same commit or delivery note as the change. Regenerating a baseline to make a red comparison turn green, without a reviewed diff, is falsifying the record and counts as a Fail under the rules in `qa/anti-slop-checklist.md`.

## Diff comparison and review

Comparison uses Playwright's screenshot assertion (`toHaveScreenshot` in `@playwright/test`) or the capture tool's comparison mode, which wraps the same mechanism.

- **Threshold.** The default tolerance is a `maxDiffPixelRatio` of 0.01: up to 1 percent of pixels may differ before the comparison fails. Antialiasing differences between machines live comfortably under this. A project may tighten the ratio in its capture configuration with a reason recorded; it may not loosen it past 0.02, because above that, real changes start passing unnoticed.
- **A ratio pass is not an approval.** Any diff above 0.001 (0.1 percent) produces a diff image, and a human looks at every diff image the run produces, pass or fail. Small ratios hide small disasters: a changed price, a swapped name, a button label that lost a word.
- **Reviewing a diff.** Open the baseline, the current shot, and the diff image side by side. Classify what you see: intended change (matches a change made on purpose), rendering noise (font hinting, antialiasing, image recompression), or unintended change. Intended changes get a new baseline per the workflow above. Rendering noise gets noted in the record with the ratio observed. Unintended changes are objective failures: fix the cause, do not touch the baseline.
- **Text is never noise.** If the diff touches text content, letterforms, or prices, it is reviewed word by word regardless of ratio.

## Overflow detection

Horizontal overflow is the most common responsive defect and the easiest to miss by eye, because a page can scroll sideways by a few pixels without anything looking wrong in a static review.

Method, run by the capture tool at every viewport in the standard set:

1. Load the page, wait for network idle and fonts.
2. In the page, compare the document's scroll width against the viewport's inner width. If content scrolls wider than the viewport, the page fails at that width.
3. Walk every element and compare its bounding box against the viewport edges. Any element extending past the right edge is reported with its tag, class, and how far it extends, so the fix starts from a named suspect instead of a hunt.
4. Repeat after opening the mobile menu and any on-page dialog, since off-canvas elements parked outside the viewport are the usual cause.

Known false positives, checked by hand before filing: elements intentionally positioned off-canvas that are clipped by an `overflow: hidden` ancestor and produce no actual page scroll. If the document itself does not scroll horizontally, a parked element is a note, not a failure. Anything that produces real horizontal scrolling is a failure, full stop. Vertical overflow inside fixed-height components (a caption clipped by its card, a button label truncated) is checked in the same walk by comparing scroll height to client height on elements with constrained heights, and is reported the same way.

## Missing image detection

An image that fails to load often fails quietly: alt text in a styled box, or nothing at all on a background. The engine checks every page in the capture run three ways:

- **Natural size.** Every `img` element whose `naturalWidth` is 0 after load has failed or is empty. Reported with its `src` and its location on the page.
- **Request status.** The capture tool listens to image requests during page load. Any image request answered with a 4xx or 5xx status, or that fails at the network level, is reported with the URL and status.
- **Rendered size.** An `img` that loaded but renders at zero width or height while carrying a non-empty `src` is reported: the file exists, the layout is hiding it, and that is a defect either way.

Each of the three is an objective failure. The fix differs (wrong path, missing file, CSS hiding it), and the report names which check fired so the fix starts in the right place. Decorative background images are checked by the request status method only, since they have no element size to inspect.

## Broken interaction detection

Static screenshots cannot prove a button works. The engine runs one scripted interaction pass per launch page, in the same Playwright session as the captures:

1. Collect the page's primary controls: navigation links, the primary call to action, menu open and close, search or filter controls where present, form submit, and any tab, accordion, or dialog controls the page offers.
2. Activate each control the way a visitor would (click or tap at the mobile viewports). After each activation, assert three things: no console error and no uncaught page error occurred; the page state changed the way the control promises (the menu opened and reports itself open, the dialog appeared, the filter changed the result count, the link navigated); and the result is visible in a post-interaction screenshot, which is saved next to the static shots.
3. Any control that errors, does nothing, or produces a state the assertion did not expect is reported by name and page.

Scope, stated plainly: this pass covers the primary controls on launch pages, the ones a visitor is guaranteed to touch. It is not a full functional test suite, and it does not replace the end-to-end form and flow checks in [qa/technical-checklist.md](../technical-checklist.md). It exists to catch the dead button and the menu that opens onto a JavaScript error, the failures that static review structurally cannot see. Custom flows (booking, checkout, multi-step forms) get their own scripted passes written per project, following the same three assertions.

## Typography rendering checks

Two checks ride along with the capture run because both are invisible in source code:

- **Font load verification.** For each page, the capture confirms the project's declared families are actually in use on rendered text (via the document font loading state and computed styles on representative elements). A page rendering in a fallback because a font file 404'd or a family name was mistyped is an objective failure, and it is exactly the kind that passes code review and ships.
- **Consistency sampling.** Computed font family, size, and line height are sampled on headings and body text per page and compared against the project tokens. Drift beyond the token values (a heading size that exists nowhere in the scale) is reported. Judging whether the typography is good remains the human's job in `qa/visual-checklist.md`; this check only proves the rendered type is the type the system specified.

## Results record format

Append one section per run to the project's `qa-record.md`. A run that is not recorded did not happen.

```markdown
## Visual QA run
- Date:
- Build or commit:
- Reviewer:
- Pages captured: (count, and any launch page not captured, with reason)
- Viewports: standard set / deviations listed
- Masked regions: (list, or "none")

| Page | Viewport | Result | Diff ratio | Finding class | Action |
| --- | --- | --- | --- | --- | --- |
| home | 1440x900 | Pass | 0.000 | n/a | none |
| home | 360x800 | Fail | n/a | objective: overflow 14 px, element .price-card | fix in Phase 13, re-run |
| pricing | 1440x900 | Pass with diff | 0.004 | subjective: hero spacing drift, intended | baseline regenerated, approved by (name) |

- Overflow failures: (count, pages, widths)
- Missing or broken images: (count, or "none")
- Interaction pass: (controls exercised, failures by name, or "all passed")
- Font load check: Pass / Fail (details)
- Baselines changed this run: (list with reasons, or "none")
- Verdict for this engine: Passed / Not passed
```

The verdict follows the repo rule: any objective failure means Not passed until fixed and re-run, and the re-run is appended to the record, not written over the failure it replaces.
