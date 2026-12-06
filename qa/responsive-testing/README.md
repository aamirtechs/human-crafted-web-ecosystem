# Responsive testing

A layout that works at the designer's screen width and breaks at a width nobody opened is the most common launch defect in this system's experience. This document defines the widths every project is tested at, what is checked at each width, and how failures are recorded. It expands the responsive section of [qa/technical-checklist.md](../technical-checklist.md); the screenshots and overflow measurements come from the engine in [qa/visual-regression/README.md](../visual-regression/README.md), and this document adds the structured human pass on top of them.

Run it in Phase 11 on the near-final build, and again in Phase 12 as part of the gate. Every launch page is tested at every width in the matrix. A page type with many instances (product, article, menu item) is tested on three real instances: the average one, the one with the longest real title or name, and the one with the most content.

## The breakpoint test matrix

Test at the project's own breakpoints and at the widths just either side of them, because layouts break at transitions, not at round numbers. The fixed matrix below is the minimum; the project's breakpoints are added to it.

| Width (CSS px) | Why it is tested |
| --- | --- |
| 320 | Oldest small phones still in use, and the floor below which the design is allowed to do nothing graceful except survive without horizontal scrolling |
| 360 | The most common small Android width, and this repo's mobile design width |
| 390 | Current mainstream iPhone width |
| 430 | Large phones, where a layout designed at 360 often gains awkward empty bands |
| 768 | Portrait tablets, and the width where most projects switch navigation and column structure |
| 1024 | Landscape tablets and small laptops, the most commonly skipped width and a frequent source of half-desktop, half-tablet layouts |
| 1280 | Small laptops, where desktop layouts often start but sidebars and grids are tight |
| 1440 | The primary desktop design width |
| 1920 | Wide monitors, where max-width behavior, background treatment, and line length discipline are judged |

Plus, for each project breakpoint B: test at B minus 1 px and B plus 1 px. Off-by-one breakpoint errors (both layouts applying, or neither) only exist at those two widths.

Orientation and zoom are part of the matrix, not extras:

- Test the primary journey once on a phone in landscape (roughly 844 x 390), where heroes and sticky bars eat the viewport.
- Test desktop pages at 200 percent browser zoom, which simulates a 720 px effective width on a 1440 px screen. Layouts that only work unzoomed fail visitors who zoom, and zoom is an accessibility requirement, not a preference (see [qa/accessibility/README.md](../accessibility/README.md)).

## What to check at each width

Work down this list at every width, on every page in scope. The automated overflow and image checks from `qa/visual-regression/README.md` run alongside; this list is what the human confirms.

### Layout integrity

- No horizontal scrolling, no clipped content, no overlapping elements. The automated overflow report names suspects; the human confirms the page actually reads correctly.
- Nothing essential sits outside the viewport or under a sticky element. Sticky headers and sticky call-to-action bars are checked against the first and last content they can cover.
- Grids and columns reflow to the planned structure for that width, per the pattern library, not to whatever the default stacking produces. A pricing table that becomes three full-width stacked cards has changed its meaning, and that is a Fail unless the decision log planned it.
- The longest real content fits: longest product name, longest address, longest menu item, longest word in the site's language. Test content at average length proves nothing.

### Tap and click targets

- On touch widths (768 and below), every interactive target is at least 44 px in its smallest dimension, per this repo's standard in `qa/technical-checklist.md`. Measure the rendered size; do not trust the stylesheet, since padding, icons, and line height interact.
- Adjacent targets have enough separation that a thumb cannot hit two at once. Closely packed text links in a footer or a tag list are the usual failure.
- The primary action on each page is reachable without precision tapping and is not placed where a scrolling thumb naturally rests and triggers it by accident.

### Type scaling

- Body text is at least 16 px at mobile widths, so mobile browsers do not force zoom on form focus and visitors do not pinch to read.
- Headings scale down in steps that preserve the hierarchy: at 360 px the heading order must still be readable from size and weight alone (the squint test in [qa/anti-slop-checklist.md](../anti-slop-checklist.md), applied at mobile width).
- Line length stays in range at every width: roughly 45 to 75 characters for body text on desktop, and no full-bleed wall-to-wall text lines on wide monitors. At 1920 px, check the max-width container is doing its job.
- No text truncates with an ellipsis where the full text matters (prices, names, addresses, button labels). Truncated navigation labels and table cells are checked item by item.

### Image behavior

- Images scale to their containers without distortion, and crops at each width keep the subject intact. A crop that works at desktop ratio and cuts the product or the face at mobile ratio is a Fail; use the responsive crop or focal point the platform supports, per [intelligence/asset-intelligence/README.md](../../intelligence/asset-intelligence/README.md).
- The browser is served an image sized near its display size at that width (responsive image markup or the platform equivalent), not the desktop file scaled down. Check the actual file loaded at 360 px; a 400 KB hero on a phone is a performance failure as well as a responsive one (see [qa/performance/README.md](../performance/README.md)).
- Text over images remains over a readable part of the image at every crop, or moves below the image where the pattern specifies.
- Galleries, sliders, and before-and-after controls work by touch at mobile widths, with targets that meet the 44 px rule.

### Navigation transformation

- At the width where navigation changes form, the transformed navigation is the pattern chosen in the project's pattern set: a menu pattern with a visible, labeled control, not the desktop bar shrunk, wrapped onto three lines, or clipped.
- The menu opens, closes (including with Escape and by tapping outside, where the pattern promises it), and reaches every destination the desktop navigation reaches. Count the destinations in both forms; a mobile menu missing the contact or booking link is a common and serious Fail.
- The current page is indicated in the mobile navigation the same way it is on desktop.
- Search, account, cart, and call actions that exist on desktop exist on mobile, or their absence is a recorded decision in the decision log.
- The primary action (book, buy, call) stays visible or one tap away at every width. A call button that disappears on the phone version of a local business site fails this item on its own.

### Forms and flows at mobile width

- Every form on the primary journey can be completed on a 360 px phone without horizontal scrolling, without zooming, and with the on-screen keyboard open: the field being typed in and its label must not be hidden behind sticky bars or the keyboard's own UI more than the platform forces.
- Input types are correct (email, telephone, number keyboards appear where the field calls for them).
- Multi-step flows show progress at mobile width and survive rotation without losing entered data.

## Severity and the release rule

- **Blocking**: horizontal scrolling, clipped or unreachable primary actions, missing navigation destinations, unusable forms, targets too small to tap reliably on the primary journey. Blocking failures are Fails in the QA record and stop delivery until fixed and re-tested at the failing width.
- **Recorded**: cosmetic issues that do not impede use (a slightly loose gap at 430 px, a non-essential element wrapping early). Recorded with a screenshot reference and fixed in Phase 13 if time allows, or carried into the delivery note with the client's knowledge. The record decides which; an unrecorded issue was not reviewed.

As everywhere in this system, there is no waiver for a blocking failure. Client approval does not convert it to a pass; it converts it to a documented disagreement, and the record still reads Not passed for this engine.

## Failure record format

Append failures to the project's `qa-record.md` as a table, one row per failure, with the screenshot from the capture run attached or linked by file name:

```markdown
## Responsive testing
- Date:
- Build or commit:
- Tester:
- Widths tested: full matrix / deviations listed
- Pages tested: (count and selection rule used for page types)

| Page | Width | Check | Finding | Severity | Screenshot | Status |
| --- | --- | --- | --- | --- | --- | --- |
| menu | 360 | layout integrity | longest dish name wraps to 3 lines and pushes price off card | blocking | menu-360x800.png | fixed, re-tested at 360 and 390 |
| home | 1024 | navigation | desktop bar wraps to two rows, cart icon clipped | blocking | home-1024.png | open |
| about | 430 | type scaling | pull quote spans full width, 90+ characters per line | recorded | about-430.png | carried to delivery note |

- Blocking failures: (count, all fixed and re-tested, or list open ones)
- Verdict for responsive testing: Passed / Not passed
```

A fix is only closed by a re-test at the width that failed and the widths either side of it, since responsive fixes routinely move the breakage one breakpoint over.
