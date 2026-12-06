# Accessibility testing

Target standard: **WCAG 2.2, level AA**, applied to every launch page and every state a visitor can reach on the primary journey. Accessibility is checked in Phase 11 while fixes are cheap and again as part of the Phase 12 gate. The summary items in [qa/technical-checklist.md](../technical-checklist.md) point here; this document is the full procedure, and where the two differ in detail, this document wins for accessibility.

Accessibility failures block delivery under the same rule as the rest of `qa/`: they are fixed in Phase 13, not waived. A client asking to ship a known critical barrier gets the conversation described in [docs/faq.md](../../docs/faq.md), and the QA record still reads Not passed until the barrier is fixed.

## The two halves

Automated testing and manual testing catch different things, and neither substitutes for the other.

The automated pass, run with axe-core through `@axe-core/playwright`, is fast and consistent. Realistically, expect it to surface roughly a third to a half of the issues a full audit finds. It is excellent at mechanical facts: an image with no alt attribute, a form field with no associated label, a duplicate ID, an ARIA attribute that names a role that does not exist, text whose computed colors fall below the contrast ratio on a solid background.

It cannot judge anything that requires understanding:

- Whether alt text actually describes the image, or says "image" in twelve words.
- Whether the keyboard focus order follows the visual order and the task order.
- Whether a custom widget traps focus, or releases it correctly when it closes.
- Whether an error message tells the visitor what to fix, in words they understand.
- Whether text over a photograph is readable, since the photograph's colors vary behind the text.
- Whether the heading structure describes the page, rather than merely existing.
- Whether motion is disorienting, or a time limit is fair, or a screen reader announcement arrives at the right moment.

Plan on that basis: the automated pass is the floor sweep, the manual protocol below is the audit. A clean axe report with no manual pass is recorded as an incomplete check, not a pass.

## The automated pass: axe-core

Setup and run, per project:

1. Install the project's test tooling: Playwright (`@playwright/test`) and `@axe-core/playwright`. The capture tooling in [tools/screenshot-capture/](../../tools/screenshot-capture/README.md) already brings Playwright into the project; the accessibility run shares that installation.
2. For each launch page, load the page in Chromium, wait for network idle, then run an `AxeBuilder` analysis scoped to the WCAG 2.2 AA tag set (the `wcag2a`, `wcag2aa`, `wcag21a`, `wcag21aa`, and `wcag22aa` rule tags).
3. Run the analysis again in each state that changes the page's structure: mobile menu open, dialog open, form showing validation errors, accordion expanded, logged-in state where the project has one. Violations hide in states, not just in pages.
4. Save the full results per page and state: rule ID, impact level (critical, serious, moderate, minor), the affected elements, and the help URL axe provides for each rule.

Rules for interpreting results:

- **Zero tolerance at the top.** Any critical or serious violation is a Fail. No exceptions, no "fix after launch" column.
- **Moderate and minor violations are fixed or recorded.** Each one is either fixed in Phase 13 or written into the QA record with the reason it stays (for example, a third-party embed whose markup the platform cannot change) and what was done instead (a text alternative beside the embed, a note to the client). A recorded violation is visible in the delivery record; it is never silently dropped.
- **Do not disable rules to get a green run.** If a rule genuinely cannot apply to a page, exclude that rule for that page in the test configuration and write the reason in the QA record. A disabled rule with no recorded reason counts as a Fail when discovered, under the same principle as editing the checker in [qa/anti-slop-checklist.md](../anti-slop-checklist.md).
- **Axe passing a page does not clear the manual items for that page.** The record lists the two halves separately so nobody mistakes one for the other.

## The manual protocol

Done by a person, on the staging build, with the keyboard unplugged from the mouse workflow: put the mouse aside for items 1 and 2.

### 1. Keyboard walk

- Tab through every interactive element on every launch page, in order. The order must match the reading order and the task order. A focus jump from the header to the footer and back to a mid-page form is a Fail.
- Every interactive element must be reachable and operable by keyboard alone: links, buttons, menus (including opening, navigating inside, and closing with Escape), tabs, accordions, dialogs, carousels, custom selects, and the cookie or notice controls if the site has them.
- No keyboard traps. Focus must never enter a component it cannot leave with Tab or Escape. A trap on the primary journey is a critical failure.
- Complete the primary journey by keyboard alone: arrive, find the main offer, and finish the page's main action (submit the form, complete the booking step, reach checkout). If the journey cannot be finished, the page fails regardless of every other result.
- Skip link: where a page has repeated navigation, a skip link (or an equivalent landmark structure) must let a keyboard user bypass it. Activate it and confirm focus lands on the main content.

### 2. Focus visibility

- At every stop on the keyboard walk, the focused element must be visibly identifiable without hunting: an outline, underline, background change, or border that a person can spot at a glance at arm's length.
- No element may rely on a browser default that the project's CSS has removed. Search the stylesheets for `outline: none` and confirm every occurrence has a replacement focus style that actually renders.
- Focus must not be obscured by sticky headers, banners, or sticky call-to-action bars when the focused element scrolls into view (WCAG 2.2, criterion 2.4.11). Tab to the first element under the sticky header and check.

### 3. Contrast spot checks

Automated contrast checks cover text on solid colors. The manual pass covers what automation cannot:

- Text over photographs and gradients: check the lightest and darkest plausible area behind the text, not the average. Normal text needs 4.5:1, large text (24 px or larger, or 18.66 px and bold) needs 3:1.
- Placeholder text, captions, footnotes, and disabled states: placeholders and captions are read by real visitors and must meet 4.5:1 if they carry information. Genuinely disabled controls are exempt under WCAG, but a control that only looks disabled is not.
- Focus indicators and meaningful icons and chart elements need 3:1 against adjacent colors (non-text contrast).
- State colors: error, success, and warning text meet 4.5:1, and the state is never carried by color alone (an icon, a label, or position also signals it).
- Measure with a contrast tool on sampled pixel values from the rendered page, and record the three worst ratios found per page in the QA record. "Looked fine" is not a measurement.

### 4. Reduced motion

- Set the operating system or browser to prefer reduced motion, then reload and repeat the primary journey.
- Under `prefers-reduced-motion`, entrance animations, parallax, auto-playing carousels, and smooth-scroll effects are removed or reduced to instant changes. Content that was revealed by an animation must still be visible and reachable.
- Nothing may flash, and no auto-moving content may run without a pause control. Any exception is a Fail; the motion rules in [core/design-philosophy.md](../../core/design-philosophy.md) allow no exceptions here.

### 5. Screen reader smoke test

One pass, on the primary journey only. This is a smoke test, not a certification, and the record says so.

- Tools: NVDA with Chrome or Firefox on Windows, VoiceOver with Safari on macOS or iOS. Use one real combination, and record which.
- Landmarks and headings: navigate by headings and confirm the heading list alone describes the page's structure and order.
- The primary journey: complete it with the screen reader running. Form fields announce their labels and required state; errors are announced and associated with their fields; the confirmation is announced or reachable.
- Images: informative images announce alt text that describes them; decorative images are silent. An image announced as its file name is a Fail.
- Dynamic changes: open the menu, trigger a filter, submit a form with an error. State changes a sighted visitor sees must be announced or discoverable. Silence where the page changed is a Fail.

### 6. Structure and content checks

- One `h1` per page, heading levels descend without skipping, and headings describe their sections.
- Link text makes sense out of context: a list of the page's links, read alone, says where each goes. "Click here" and bare "Learn more" fail.
- Forms: every field has a visible label (placeholder text is not a label), required fields are identified in words, instructions appear before the field they describe, and input purpose is declared where the platform supports autocomplete attributes.
- Target size: interactive targets on touch layouts are at least 44 px in their smallest dimension per this repo's standard in `qa/technical-checklist.md`, which is stricter than the WCAG 2.2 AA floor of 24 px. Where the 24 px floor is relied on instead (dense data tables are the usual case), the reason is recorded.
- Language: the page language is declared, and content in another language is marked as such where the platform allows.

## Pass criteria

A project passes accessibility when all of the following hold:

1. The axe pass reports zero critical and zero serious violations on every launch page and tested state.
2. Every moderate and minor violation is fixed, or recorded with a reason and a compensating measure.
3. Every item in the manual protocol passes on every launch page, including a keyboard-only completion of the primary journey and the screen reader smoke test.
4. The three worst contrast ratios per page are recorded and meet their thresholds.

Anything else is Not passed, and the failing items go to Phase 13 in this priority order: barriers on the primary journey first, then barriers elsewhere, then recorded-violation cleanups.

## How findings are recorded

Append one section to the project's `qa-record.md` per accessibility run:

```markdown
## Accessibility run
- Date:
- Build or commit:
- Reviewer:
- Standard: WCAG 2.2 AA
- Screen reader and browser used for smoke test:

### Automated (axe-core)
| Page / state | Critical | Serious | Moderate | Minor | Notes |
| --- | --- | --- | --- | --- | --- |
| home / default | 0 | 0 | 1 | 0 | moderate fixed in Phase 13: label added to search field |
| home / menu open | 0 | 0 | 0 | 0 | |

### Manual protocol
- Keyboard walk: Pass / Fail (pages, where focus order or reachability failed)
- Focus visibility: Pass / Fail (details)
- Contrast spot checks: worst ratios per page (page: ratio, element)
- Reduced motion pass: Pass / Fail (details)
- Screen reader smoke test: Pass / Fail (journey completed, issues found)
- Structure and content checks: Pass / Fail (details)

### Recorded violations kept, with reasons
- (rule, page, reason it stays, compensating measure) or "none"

- Verdict for accessibility: Passed / Not passed
```

Re-runs after Phase 13 fixes are appended under the original run. The original failure stays in the record; it is the evidence the fix was needed and the proof it was verified.
