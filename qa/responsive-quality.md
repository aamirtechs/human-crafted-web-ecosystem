# Responsive quality standard

A website is designed at every width it will be used at, not designed on desktop and compressed downward. This document is the standard. The test protocol that verifies it (width matrix, per-width checks, failure records) is [responsive-testing/](responsive-testing/README.md). The governing rule is the responsive quality section of [core/anti-ai-slop.md](../core/anti-ai-slop.md), and the mobile test is one of its ten tests.

## Requirements

### Mobile is a composition, not a compression

- The mobile layout makes its own ordering decisions. The element that leads on desktop is not automatically the element that leads on mobile; the mobile lead is chosen for the mobile visitor's likely task.
- Content hierarchy is re-decided for the small screen: what is summarized, what moves below the fold, what becomes reachable through a disclosure, and what is omitted on mobile with the omission recorded.
- At least one mobile decision per primary page must be visible in the design as a decision: a re-crop, a re-order, a restructured table, a navigation behavior that exists only on mobile. A page whose only mobile decision is stacking fails this standard.

### Responsive typography

- Body text never below 16 px on mobile. Line length on mobile stays in the readable band; headlines scale on a deliberate ramp defined in the tokens, not by viewport-width units alone.
- Type that truncates meaningfully at any width is a defect. Ellipsis is for lists and metadata, never for headlines or instructions.

### Navigation transformation

- Navigation is redesigned for touch, not shrunk. Destination parity between desktop and mobile is required: a destination reachable on desktop and missing on mobile is a defect unless the omission is recorded as a decision.
- The transformed navigation (menu, tabs, bottom bar) is tested as a primary journey, not as a fallback.

### Images and media

- Crops per width band are chosen in the art direction document, not left to a default center crop. Faces, product details, and text inside images are checked at every band.
- The image served matches the slot: a phone never downloads the desktop hero.

### Touch and overflow

- Touch targets meet the 44 px guidance with separation, including icon buttons and table row actions.
- Zero horizontal overflow at every tested width, including from tables, code blocks, and long words. Overflow found by the automated pass in [visual-regression/](visual-regression/README.md) is an objective failure.

### Tables and grids

- Wide tables are restructured for mobile (stacked rows, priority columns, or a deliberate horizontal scroll region with a visible affordance), never squeezed into illegibility.
- Multi-column grids collapse in an order chosen for the content, which is not always source order.

### Tablet is its own case

- Tablet widths are checked as a composition, not assumed to be a passing midpoint. The most common tablet failure is a desktop layout that technically fits and reads badly: two columns where the content wants one, navigation in transition states.

## Grading

Poor responsive composition is a Major finding. An essential task unusable at a common mobile width is Critical. Grades follow [scoring-rubric.md](scoring-rubric.md).
