# Quality standards

The rules every gate in this repository applies, stated once. Individual checklists in `qa/` carry the items. This document carries the principles behind them: what counts as a failure, how bad a failure is, who can waive what, and how the standards reach design, content, and code equally.

## Two kinds of findings

Every finding in every QA record is one of two kinds, and the record keeps them in separate lists.

**Objective automated failures** are facts a tool settles without judgment:

- A broken internal link, a missing image file, an image with no alt attribute, a page with no title or meta description (from [tools/project-validator](../../tools/project-validator/README.md)).
- A banned phrase, a placeholder, or an em dash character in deliverable copy, or a broken internal reference in the repository (from `scripts/check_all.py`).
- A contrast ratio below the WCAG threshold for its text size (from axe-core or a contrast checker).
- A screenshot difference between baseline and candidate captures (from [qa/visual-regression](../../qa/visual-regression/README.md)). The difference is a fact. Whether it is a defect is the second kind of finding.
- A Lighthouse score below the budget the project set (from [qa/performance](../../qa/performance/README.md)).

**Subjective review findings** are judgments a named reviewer makes by looking and reading:

- The ten tests in `core/anti-ai-slop.md`, run through `qa/anti-slop-checklist.md`: squint, swap, source, read-aloud, removal, repetition, mobile, interaction, accessibility, evidence.
- Hierarchy, composition, and imagery judgments in `qa/visual-checklist.md`.
- Voice, rhythm, and specificity judgments in `qa/content-checklist.md` and the natural language quality gate in [intelligence/content-intelligence](../../intelligence/content-intelligence/README.md).
- Whether a screenshot difference is an improvement, a regression, or neutral.
- Whether alt text is meaningful, whether focus order is sensible, whether an interaction feels finished.

Neither kind substitutes for the other. A project with zero automated failures can fail the swap test and be unshippable. A project a reviewer loves can carry a broken link and be unshippable. The record states both lists, and the verdict considers both.

## Severity scale

Every finding gets one severity. Severity decides fix order and waiver rights. The canonical grading for delivery decisions is [qa/scoring-rubric.md](../../qa/scoring-rubric.md), which names the three delivery grades Critical, Major, and Minor. The Blocker grade below is the Critical grade under that rubric: a critical finding blocks delivery. Note is this document's extra grade for observations that are not defects at all.

| Severity | Definition | Examples |
| --- | --- | --- |
| **Blocker** | The project must not ship with this present. It breaks use, breaks trust, or breaks the site's identity. | A checkout or booking flow that cannot complete. A broken link in primary navigation. A failed swap test, or a failed source test on type, palette, or hero structure. A filler headline on the homepage. A form that loses submitted data. |
| **Major** | A real defect a visitor will notice or be hurt by. Ships only with a recorded waiver and a scheduled fix. | A missing image on a secondary page. Contrast failure on body text. A page with no meta description. A layout that overflows at one common width. Copy with an unproven claim a client cannot source. |
| **Minor** | A defect or inconsistency that does not block use or mislead anyone. Fixed in Phase 13 when time allows, and always recorded. | Inconsistent spacing between two sections. A warning-level image size with a good reason. A heading level skipped in a long article. Minor rhythm problems in body copy. |
| **Note** | An observation, not a defect. Recorded so the next project, or the next redesign, can use it. | A reference pattern worth trying next time. A screenshot difference judged neutral. A direction the design could grow into. |

Severity is assigned by the reviewer for subjective findings, and by the checklists for automated ones. When in doubt between two levels, assign the higher one and write the reasoning in the record. Severity inflation is visible in the record and can be discussed. Severity deflation hides risk.

## Sign-off rules

1. **The anti-slop gate has no waivers.** Identity failures (a failed swap test, a failed source test on type pairing, palette, or hero structure, or a filler headline on the homepage) block delivery in full, per `qa/anti-slop-checklist.md`. No client approval, deadline, budget, or seniority converts one into a pass. The fix path is Phase 13 and a re-run, and there is no other path. This rule is the reason the gate exists.
2. **Blockers that are not identity failures** also block delivery by default. A blocker can be waived only by the person accountable for the project (the project lead, or the client in writing when the client owns the risk, for example shipping with a known third-party outage). The waiver goes in the QA record with the reason, the name, and the date. A waived blocker is still recorded as a failure that was waived, never rewritten as a pass.
3. **Majors** can be waived by the project lead, with the same written record and a scheduled fix date. A major waived twice on the same project escalates to a blocker for the next release.
4. **Minors and notes** need no waiver. They are recorded, fixed in priority order, and any that survive delivery are listed in the handover so the client inherits facts, not surprises.
5. **Automated failures are fixed, not argued.** If a tool reports a broken link, the answer is to fix the link or correct the tool's input, and to note either in the record. Editing a checker to make a failure disappear is itself a blocker finding, per the rule already stated in `qa/anti-slop-checklist.md`.
6. **The reviewer is named.** Every QA record carries a reviewer name and date. Where the team allows it, the reviewer is not the builder. An unsigned record is an incomplete record, and an incomplete record means the gate has not run.

## How the standards apply across design, content, and code

The scale and the sign-off rules are the same in all three areas. Only the evidence differs.

- **Design.** Evidence is screenshots, captures, and the identity record. Identity findings live here, which is why design carries the no-waiver rule. A repeated layout personality across projects, found by the comparison in [qa/originality](../../qa/originality/README.md), is a major finding by default and a blocker when the repetition is with the client's direct competitor.
- **Content.** Evidence is the copy itself, read aloud. Banned phrases and placeholders are automated failures. Generic headings, inflated claims, and rhythm problems are subjective majors or minors depending on placement: a generic homepage headline is an identity matter and a blocker; a generic subheading deep in a support page is a minor.
- **Code and technical.** Evidence is tool output and test results: validator failures, accessibility results, performance budgets, platform validation from [platforms/validation](../../platforms/validation/README.md). Broken behavior is a blocker. A missed performance budget is a major unless the page is a primary landing page, where it is a blocker, because the budget was set for exactly that page.

## The verdict

A project's QA verdict is one of two words, following `qa/anti-slop-checklist.md`: **Passed** or **Not passed**. Passed means: no unwaived blockers, no unwaived majors past their fix date, the anti-slop gate green, and a complete signed record. Everything else is Not passed, including "passed with exceptions". The phrase does not exist in this system, because in practice it means the exceptions shipped and the standard did not.
