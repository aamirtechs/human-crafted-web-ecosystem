# Design validation

Building to tokens is a claim. This file is how the claim gets checked. Design validation compares the built site against two documents the project wrote about itself: its token files, and its identity record ([`../../intelligence/design-originality/identity-record-template.md`](../../intelligence/design-originality/identity-record-template.md)). It runs as part of Phase 12 of [`core/workflow.md`](../../core/workflow.md), alongside the checklists in [`qa/`](../../qa/README.md), and its findings split the way all QA here splits: objective failures, which are defects to fix, and recorded deviations, which are decisions to document.

Validation never compares the site against a design direction preset or another project directly. The project is accountable to its own recorded decisions. Cross-project sameness is the originality check's job ([`../../qa/originality/README.md`](../../qa/originality/README.md)); this file keeps one project honest with itself.

## 1. Token drift detection

Token drift is any value in the built code that the token file does not know about, and any local redefinition of a value the token file does know. Drift is how a frozen system quietly unfreezes: one page gets a slightly different blue, a component gets a one-off padding, and within a month the site looks assembled by different people.

### What counts as drift

- A hex color, rgb, or hsl value in a stylesheet, template, or component that is not the project's token file itself.
- A spacing value that is not a step of the 4 px scale (a 13 px gap, a 2.7 rem margin), wherever it appears: CSS, inline styles, utility classes with arbitrary values, theme settings in a platform module.
- A font family declared anywhere except the token definitions and the font loading code.
- A border radius that is not one of the token steps, or a shadow that is not one of the token shadows (including the recorded `none` ceiling in directions that refuse elevation).
- A token value edited in one of the two token files and not the other. `tokens.json` and `tokens.css` disagreeing is drift in its purest form.
- A token defined in the file and silently overridden downstream, for example a platform theme setting that restates a role with a different value.

### How to check

- **Automated:** the project validator ([`../../tools/project-validator/README.md`](../../tools/project-validator/README.md)) scans the project for literal values and compares the two token files. Run it on the whole project, not on the pages that changed.
- **By hand, when no tooling fits the platform:** search the codebase for `#` followed by hex digits outside the token file; search for `font-family` outside the token file; search for `px` values and test each against the scale; search the platform's theme settings for restated colors. Record the searches run, so the next validation can repeat them.
- **Rendered check:** computed styles in the browser on a sample of pages (home, one article or product page, one form, one data page). Code search misses values assembled at runtime; the rendered page does not lie.

### Disposition

Every drift item ends one of two ways. The code is fixed to use the token, or the token file is amended through a decision-log entry naming the change and the reason, with both token files updated together. There is no third outcome where the exception stays because it looks fine. An undocumented exception is next project's mystery.

## 2. Type consistency checks

- **Families:** the faces actually loaded and used are exactly the token families: display, body, mono. A third voice appearing in one component (a widget's default font, a platform plugin's stylesheet) is a defect, and the fix is to bring the component into the system, not to bless the font.
- **Sizes:** every text size in the rendered sample is a scale step (`display`, `h1` to `h4`, `body`, `small`, `micro`). A heading set "a bit bigger than h2" fails here, as it should: the hierarchy was the problem, per the type discipline in [`../README.md`](../README.md).
- **Weights:** only the weights the pairing entry in [`../font-pairings.md`](../font-pairings.md) lists as loaded. A browser synthesizing a bold from a regular is a visible defect on inspection.
- **Measure:** body text blocks measure between 45 and 75 characters, with the project's recorded `prose` value as the target. Check articles, product descriptions, and any page where a container other than `prose` carries long text.
- **Line height and tracking:** body at the token line height, display and headings at theirs, tracking only where the tokens allow it (uppercase labels, slightly negative display). Body text with letter spacing is a defect.
- **The mono lane:** mono appears only in data, labels, prices in tables, timestamps, and code. A paragraph set in mono for character fails, whatever direction the project chose.

## 3. Color consistency checks

- **Roles, not ramps:** components consume roles. A component found referencing a ramp step directly is not automatically wrong (the token file itself does this), but each instance must be traceable to a spec or a decision. Untraceable ramp references are drift.
- **The accent ration:** count accent appearances per viewport across the sample pages. More than the ration recorded in the identity record (and never more than the system's working limit of roughly one moment per viewport) fails. The usual culprit is accumulation: the nav indicator, the price, the button, and the date stamp each looked innocent alone.
- **Semantic discipline:** success, warning, danger, and info colors appear only in state contexts: messages, form validation, status indicators. A success green used as a decorative heading color fails, and so does an accent used to mean "error".
- **Contrast, measured again on the build:** the Phase 5 contrast table was computed on planned pairings. Recompute on the pairings the build actually uses, including hover and focus states, image-overlay text, and text on the direction's colored section backgrounds. Any body pairing under 4.5:1 is a defect. This check is objective; there is no design judgment to appeal to.
- **Temperature coherence:** neutrals on a page share the ramp's temperature. A warm page with one cool gray panel (usually a third-party embed or a platform default) is flagged for the visual review, where a person decides whether it reads as an accident. It almost always does.

## 4. Identity conformance

Walk the identity record field by field against the built site. For each field, the outcome is **match**, or **deviation with a decision-log reference**, or **unexplained deviation**, which is a defect.

- **Visual direction:** does the site read as the recorded direction at arm's length, in a screenshot, with the text unreadable? If the character only appears when someone explains it, it is not there.
- **Typography personality:** the recorded claim (for example, "a newspaper that sells things") tested against the rendered type: faces, ratio, headline treatment.
- **Color philosophy:** not the values, the philosophy. If the record says color comes from photography and the build added colored section backgrounds, that is an unexplained deviation even though every value is a legal token.
- **Layout personality and hero composition:** the built hero is the composition the record names (table-led, plate-led, index-led, and so on), and the layout signatures named in Phase 4 are present and recognizable on the pages they were promised for.
- **Image treatment:** crops, captions, and ratios follow the record. One uncaptioned photographic hero in an editorial project is a deviation, not a detail.
- **Component style:** radius posture, border and shadow habits, button character, as built, against the record and the token generation decisions.
- **Motion philosophy:** durations from the tokens, movement only where the record permits it, and the reduced-motion behavior present and tested, not assumed.
- **Brand personality:** the hardest field and the one that matters most. Read three pages of the built site aloud. If the personality words in the record do not describe what was just read and seen, the finding goes to the visual review as a subjective item with the specific pages named.

## Sign-off checklist

Design validation is signed off when every line below is true. The checklist is copied into the project's QA record with the date and the name of whoever ran it.

- [ ] Token scan run on the whole project; every drift item fixed in code or amended into both token files with a decision-log entry.
- [ ] `tokens.json` and `tokens.css` compared value for value; no disagreement.
- [ ] Rendered sample checked (home, one long-form page, one form, one data page) for computed styles the code search cannot see.
- [ ] Type: families, sizes, weights, measure, line heights, tracking, and the mono lane all verified against the tokens.
- [ ] Color: role usage traced, accent count within the recorded ration on every sampled viewport, semantic colors only in state contexts.
- [ ] Contrast recomputed on the build's actual pairings, including states and overlays; no body text under 4.5:1, no primary text under the project's recorded target.
- [ ] Identity record walked field by field; every deviation either matches a decision-log entry or is logged as a defect.
- [ ] Subjective findings (temperature coherence, brand personality, visual direction at arm's length) written up as review items with pages named, and either resolved or explicitly accepted by the project owner.
- [ ] The QA record notes the design system version the project froze at, and any token amendments made during validation, so the next project inherits the corrections.

## Where the findings go

Objective failures join the Phase 13 fix list with the rest of QA. Subjective findings go to the visual review alongside [`qa/visual-checklist.md`](../../qa/visual-checklist.md). Token amendments discovered here are also reported back to the design system itself when they expose a gap in a spec or a scale: the fix lands in [`design-system/`](../README.md) first and the project inherits it, per the maintenance rules, so the same drift is not discovered twice on two projects.
