# Visual quality standard

Visual quality is judged by a human, on the rendered site, against the project's identity record. Automation supports the judgment (screenshots and diffs live in [visual-regression/](visual-regression/README.md)); it does not make it. This document is the standard the reviewer applies. The originality half of visual quality, comparison against references and against the studio's own history, is audited in [originality/](originality/README.md).

## What the reviewer checks

### Composition and hierarchy

- One dominant element per viewport, identifiable at arm's length (the squint test).
- A layout signature: something in the composition a visitor could describe afterward. A page with no describable signature is a Major finding.
- Section rhythm planned, not accidental: density varies with intent, and two adjacent sections never share a structure by default. Section structures come from the [composition library](../design-system/compositions/README.md), chosen by content.
- Alignment discipline: elements align to the grid or break from it visibly on purpose. Near-miss alignment is a defect, not a style.

### Typography as seen

- The pairing reads as the identity record describes. If the record says editorial and the page reads as software, that is a Major finding against the build, not against the record.
- Measure, scale contrast, and headline behavior match the token rules in [../design-system/token-generation/generation-rules.md](../design-system/token-generation/generation-rules.md).
- No orphaned single words on headline lines at common widths, no meaningful truncation at any tested width.

### Color as seen

- Palette roles behave as designed: the accent appears only where the identity record rations it. Accent spread is the most common visual drift and is graded Major when it changes what the accent means.
- Photographic color and interface color sit together. A page where the photos belong to a different palette than the interface fails the art direction, not the photograph.

### Identity

- The swap test, applied to screenshots with the logo and name masked: if the page could belong to a competitor, it fails. Critical on primary pages.
- The removal test, applied to every decorative element the reviewer can name. Anything whose removal loses nothing is removed, and the finding is recorded as Minor per element, Major when decoration is the page's main event.

## Recording

Visual findings go in the project QA record with the screenshot they were found on, the grade from [scoring-rubric.md](scoring-rubric.md), and the reviewer's name. A visual pass with no screenshots attached was not performed.
