# Scoring rubric: severity and approval rules

Every QA finding in this system is graded Critical, Major, or Minor. The grade decides what happens next: whether delivery stops, whether approval waits, or whether the finding is documented and scheduled. This rubric is the canonical grading. [docs/quality-standards.md](../docs/quality-standards/README.md) uses the word Blocker for the Critical grade; the two words name the same thing.

The governing standard is [core/anti-ai-slop.md](../core/anti-ai-slop.md). The gate checklist is [anti-slop-checklist.md](anti-slop-checklist.md). The engine protocols (visual regression, accessibility, responsive testing, performance, content quality, originality) produce the findings this rubric grades.

## The three grades

### Critical: blocks delivery

The project does not ship with a critical finding open. No waiver exists for a critical finding that is an identity or honesty failure; other critical findings can be waived only in writing by the person accountable for the project, with the reason and date in the QA record, and the finding stays recorded as a waived failure, never rewritten as a pass.

Critical findings include:

- Broken functionality: a primary journey that cannot complete (checkout, booking, form submission, search), or a form that loses submitted data.
- Fabricated claims: any statistic, testimonial, award, or capability statement the client cannot source. This is the evidence test failing.
- Inaccessible essential interactions: an essential task that cannot be completed by keyboard, or that a screen reader cannot reach in a usable order.
- Missing mandatory platform files: the theme, template, or configuration files the platform requires are absent or malformed (see [platform-compliance.md](platform-compliance.md)).
- Identity failures on primary pages: a failed swap test, or a filler headline on the homepage.

### Major: resolved before final approval

A major finding is a real defect a visitor will notice or be hurt by. Majors are fixed before final approval. A major may be waived by the project lead only with a written record and a scheduled fix date; a major waived twice on the same project escalates to Critical for the next release.

Major findings include:

- Generic layouts: a page structure interchangeable with the category default, or a repetition test failure against the studio's own earlier projects.
- Inconsistent typography or color: type or palette use that contradicts the project's tokens and identity record.
- Poor responsive composition: a mobile layout that is a compressed desktop rather than a composition (see [responsive-quality.md](responsive-quality.md)).
- Unsubstantiated design decisions: decision record rows with no source, or sources that do not support the selection.
- Contrast failures on body text, missing image alternatives on meaningful images, performance budget misses on non-primary pages.

### Minor: documented and prioritized

A minor finding does not block use, mislead anyone, or break the identity. Minors are recorded in the QA record with a priority, fixed in the polish phase when time allows, and carried into the maintenance list when they are not.

Minor findings include:

- Small spacing inconsistencies between sections.
- Minor decorative excess that passes the removal test only weakly.
- Isolated copy improvements: one awkward sentence, one heading a grade more generic than its page.
- A heading level skipped deep in a long article.

## How the ten tests map to grades

| Test | Typical failure grade |
| --- | --- |
| Squint | Major (hierarchy is a design defect, not a break) |
| Swap | Critical on primary pages, Major elsewhere |
| Source | Major per unsubstantiated decision; Critical when the unsourced item is a factual claim |
| Read-aloud | Minor to Major by placement; a homepage headline that fails is Critical under filler headline |
| Removal | Minor, unless the decoration also breaks performance or accessibility |
| Repetition | Major; Critical when the near-duplicate is the client's direct competitor |
| Mobile | Major; Critical when an essential task is unusable on mobile |
| Interaction | Major; Critical when the interaction blocks an essential task |
| Accessibility | Critical for essential interactions; Major for non-essential barriers |
| Evidence | Critical for fabricated claims and unlicensed images; Major for missing attribution where the license is verified |

## Approval rules

- **Delivery** requires: zero open Critical findings, the anti-slop gate green, and a complete signed QA record.
- **Final approval** requires: zero open Major findings, or written waivers with fix dates for each open Major.
- **The anti-slop gate has no waivers.** A project that fails a test in [core/anti-ai-slop.md](../core/anti-ai-slop.md) at gate level gets fixed, not waived. The severity system grades findings; it does not soften the gate.
- Editing a checker, a test, or a threshold to make a failure disappear is itself a Critical finding.
