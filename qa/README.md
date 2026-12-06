# The QA system

Quality assurance in this repository is a gate, not a review meeting. It sits at the end of the build, it has written criteria, and a project that fails it does not ship. This document explains how the pieces fit together; the checklists themselves carry the items.

## Where QA sits in the workflow

QA spans three phases of `core/workflow.md`:

- **Phase 11 (optimize)** ends with `qa/technical-checklist.md` passing. SEO, accessibility, and performance are fixed here, while the build is still cheap to change.
- **Phase 12 (run quality checks)** is the formal gate. Run `python3 scripts/check_all.py` from the repository root against the project, then complete the three human checklists by hand.
- **Phase 13 (fix identified issues)** works the failures in priority order: identity failures first, then usability, then polish. Re-run only the failed items, plus the swap test on any page whose layout changed. Exit condition: every check passes.

Phase 14 delivery includes the completed QA record in the handover package. No record, no delivery.

## The pieces

| File | What it covers | Who or what runs it |
| --- | --- | --- |
| `scripts/check_all.py` | Banned phrases, em dashes in prose, lorem ipsum and placeholder text, missing required files per platform, broken internal references | The script, in Phase 12 (and worth running earlier, in Phase 11) |
| `qa/anti-slop-checklist.md` | The gate itself: the ten tests from `core/anti-ai-slop.md`, the visual, content, and structural failure modes as checkable items | A human reviewer, Phase 12 |
| `qa/scoring-rubric.md` | The canonical severity grading: Critical blocks delivery, Major is resolved before approval, Minor is documented and prioritized | The reviewer, on every finding |
| `qa/visual-quality.md`, `qa/responsive-quality.md`, `qa/interaction-quality.md`, `qa/asset-quality.md`, `qa/platform-compliance.md` | The quality standards for composition and identity, responsive design, interaction and motion, images and licensing, and platform rules | A human reviewer, with the engines below as evidence |
| `qa/visual-regression/`, `qa/accessibility/`, `qa/responsive-testing/`, `qa/performance/`, `qa/content-quality/`, `qa/originality/` | The test engines: screenshot regression and overflow detection, axe-core plus manual accessibility protocol, the width matrix, Lighthouse budgets, the natural-language gate run as QA, and the originality audit against references and project history | Tools plus a human reviewer, Phases 11 to 13 |
| `qa/commerce/` | The conversion audit for online stores: severity-graded checks against the product page blueprint, listing and search, cart and checkout, and optimization standards in `commerce/` | A human reviewer with a test payment, Phase 12 |
| `qa/visual-checklist.md` | Hierarchy, typography, color, spacing, composition, imagery, and consistency with the reference analyses | A human reviewer, by looking |
| `qa/content-checklist.md` | Headline specificity, banned phrases, voice consistency, proof and sourcing, rhythm | A human reviewer, by reading aloud |
| `qa/technical-checklist.md` | Build, required files, links and interactions, responsive behavior, accessibility, SEO, performance budgets | Human plus platform tools; some items automated, marked in the file |

The automated checks catch what a machine can count. The human checklists catch what it cannot: identity, taste, rhythm, and whether the site looks like someone meant it. Neither half substitutes for the other. A project that passes the script and fails the swap test has failed QA.

## Rules that do not bend

- **Identity failures block delivery.** A failed swap test, a failed source test on type, palette, or hero structure, or a filler homepage headline stops the project regardless of every other score. Severity and approval rules are in `qa/scoring-rubric.md`.
- **Failures get fixed, not waived.** There is no "acceptable slop" column, no sign-off that converts a Fail into a Pass. Client approval of a failing design does not change its QA result; see `docs/faq.md` for how to handle that conversation.
- **The reviewer is not the builder, where the team allows it.** The person who built the pages reads their own intentions into them. A second pair of eyes is the cheapest quality tool in this system. Solo practitioners: do the human checklists on a different day than the build, and do the read-aloud test literally aloud.

## The QA record

One record per project, stored in the project folder as `qa-record.md`. Create it by copying `qa/anti-slop-checklist.md` and appending the results of the other three checklists, or keep four files in a `qa/` subfolder of the project; either layout is acceptable as long as all four results travel together.

A complete record contains:

- Project name, platform, reviewer name, and date.
- The `scripts/check_all.py` result (pass, or the failures it reported).
- Pass / Fail / N/A counts per checklist, with a note against every Fail and every N/A.
- The ten test results, stated individually.
- The final verdict: Passed or Not passed.
- For a project that failed and was fixed: the Phase 13 fix list and the re-run results, appended, not overwritten. The history is part of the record.

The example projects in `examples/` ship with their completed QA records in exactly this form, including records that failed on the first pass. Read one before completing your first record; the standard is easier to hit when you have seen it met.
