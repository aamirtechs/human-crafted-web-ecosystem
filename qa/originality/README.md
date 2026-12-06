# The originality audit

Every project in this system starts from references, and references pull toward imitation. Every project also starts from this system's patterns, and patterns pull toward repetition: the same hero, the same type pairing, the same palette logic, site after site, until the portfolio is one website wearing different logos. The originality audit is the Phase 12 check that pushes back on both pulls. It compares the finished site against the sites it learned from and against the sites this practice built before it, and it fails the project if the new site sits too close to any of them.

The audit applies the identity machinery defined in [core/design-originality.md](../../core/design-originality.md) and [intelligence/design-originality/README.md](../../intelligence/design-originality/README.md): each project carries a design identity record (visual direction, typography personality, color philosophy, layout personality, hero composition, image treatment, component style, motion philosophy, brand personality), and those records are kept across projects in the project memory described in [core/project-memory.md](../../core/project-memory.md). This document is the audit procedure that uses them. It complements the swap test and source test in [qa/anti-slop-checklist.md](../anti-slop-checklist.md); where they overlap, the stricter reading wins.

## When and by whom

- Run in Phase 12, on the finished build, after the visual QA run in [qa/visual-regression/README.md](../visual-regression/README.md) so the audit works from approved screenshots rather than from memory of the build.
- The auditor is not the project's designer, where the team allows it, for the same reason given in [qa/README.md](../README.md): the builder reads their intentions into the result. Solo practitioners run the audit on a different day than the build, with the reference analyses and prior identity records printed or open beside the screenshots.
- Inputs: the finished site's screenshots at desktop and mobile widths, the project's identity record (completed during the build, not reconstructed for the audit), the Phase 3 reference analyses and the synthesis worksheet from [intelligence/design-synthesis/synthesis-worksheet.md](../../intelligence/design-synthesis/synthesis-worksheet.md), and the identity records of at least the five most recent comparable projects (same category first, then most recent overall).

## Part A: Against its own references

The synthesis method in this system borrows characteristics from several references, deliberately: typography from one, navigation from another, color thinking from a third. The audit verifies the borrowing stayed at the level of characteristics and never became copying, and that no single reference dominates the result.

For each reference site used in the project, compare the finished site on these dimensions, using side-by-side screenshots at matched widths:

| Dimension | What is compared |
| --- | --- |
| Hero composition | Structure and arrangement of the first viewport: what leads, what supports, where the eye lands |
| Type pairing and scale | Families or family character, scale relationships, heading behavior |
| Palette | The anchor colors and the logic connecting them, not exact hex values alone |
| Section order | The sequence of content blocks on the homepage and key pages |
| Navigation pattern | Structure, placement, and behavior of the main navigation |
| Image treatment | Crop logic, color handling, subject choice |
| Component character | Buttons, cards, forms, tables: shape language and density |

Scoring per dimension, per reference: **0** means distinct (a visitor who knew the reference would not connect the two), **1** means related (a family resemblance a designer would notice and a visitor would not), **2** means close (the arrangement is recognizably the reference's, with surface details changed).

Rules:

- **Any dimension scored 2 against any reference is a failure of this part.** Close on one dimension is how a site becomes "the Reference B site, but blue" even when everything else differs.
- **A total of 6 or more across the seven dimensions against a single reference is a failure**, even with no single 2. Death by resemblance is still resemblance.
- **The borrow ledger must balance.** Open the synthesis worksheet: every characteristic the project planned to borrow should be traceable to its intended reference at level 1 at most, and every characteristic not on the borrow list should score 0 against every reference. A borrowed characteristic that arrives at level 2, or an unplanned resemblance at level 1 or above on hero composition or section order, is recorded and judged under the same totals.

## Part B: Against previous projects

Repetition across a portfolio is slower to see than copying a reference, because each step is small. The identity records make it visible.

1. Lay the finished project's identity record beside the records of the comparison set (the five most recent comparable projects, per above).
2. Compare field by field: visual direction, typography personality, color philosophy, layout personality, hero composition, image treatment, component style, motion philosophy, brand personality.
3. Flag every field where the new record matches a previous project's record in substance, not just in wording. "Centered serif hero over a full-bleed photograph" in two records is a match even if one says "editorial" and the other says "classic". Rewording a repeated decision does not unrepeat it; if the auditor has to argue that two descriptions are really different designs, they are the same design.
4. Apply the repetition rules:
   - **Hero composition may not repeat** any of the three most recent projects' hero compositions, in structure. A structure means the arrangement (what leads, what is beside or behind it, where the action sits), not the content inside it.
   - **No more than three of the nine identity fields may match any single previous project.** Four or more matching fields against one predecessor means the new site is that site's sibling, and siblings are what this audit exists to prevent.
   - **The same type pairing may not serve three projects in a row** in the same category, and the same palette anchor logic (for example, dark green plus cream plus one metallic) may not serve two projects in the same category in a row. Category matters: a bakery and a law firm sharing a pairing is a smaller risk than two bakeries sharing one, because the comparison set a visitor actually makes is inside the category.
   - The layout signatures named in the decision log must include at least one compositional move that appears in none of the comparison set's records.

A breach of any repetition rule fails this part of the audit.

## The swap test at audit time

The swap test from `qa/anti-slop-checklist.md` is run during the build's checklist pass. At audit time it is run again, harder, in two directions:

- **Competitor swap.** Replace logo, name, and brand colors with a direct competitor's, in the approved screenshots. The result must still look wrong. At audit time, also swap in the reference sites from Part A: put a reference site's name and colors on the finished layout. If the layout accepts any of them comfortably, the layout was theirs, not this brand's, and the audit fails on identity.
- **Portfolio swap.** Put this project's content into the layout of the most similar previous project from Part B, in a rough mock if a full rebuild is disproportionate. If the content sits there without friction, the two projects are one design, and the audit fails on repetition even if the field-by-field count passed. This direction catches what field counting misses: overall gestalt.

Either swap failing is an identity failure. It blocks delivery under the delivery rules in `qa/anti-slop-checklist.md`, with no waiver by client approval or deadline.

## Scoring rubric and verdict

Record both parts numerically so the project memory accumulates comparable data:

| Measure | Pass | Fail |
| --- | --- | --- |
| Part A, worst single dimension against any reference | 0 or 1 | 2 |
| Part A, worst total against a single reference (of 14) | 5 or under | 6 or over |
| Part B, hero composition repeat within last three projects | none | any |
| Part B, matching identity fields against one predecessor (of 9) | 3 or under | 4 or over |
| Part B, pairing and palette repetition rules | respected | breached |
| Swap test, competitor direction | looks wrong | sits comfortably |
| Swap test, portfolio direction | content fights the old layout | content sits without friction |

The audit verdict is Passed only when every row passes. There is no averaged pass: a site that is admirably distinct from its references and a near-repeat of the studio's last project has failed, and the record says which part failed and on which rows.

## When the audit fails late

The audit runs in Phase 12, when the build is finished and changes are expensive. That is deliberate: originality judged from mockups is originality imagined. But a late failure needs a proportionate response, not a bonfire. Work the corrective options in this order, cheapest and most targeted first, and re-audit only the affected part after each change:

1. **Surface corrections (hours).** Change the palette's anchor and accent logic, restyle component shape language (radii, borders, density), and change the image treatment (crop logic, color handling). These fix Part B field matches and Part A palette or component closeness without touching structure. Roughly half of late failures clear here, because repetition usually lives in surfaces.
2. **Typography change (hours to a day).** Replace the type pairing with another pairing from the project's shortlist in [intelligence/typography-intelligence/README.md](../../intelligence/typography-intelligence/README.md), or rework the scale and heading behavior if the pairing is right but its use is what repeats. Type carries more identity per hour of work than any other single change.
3. **Hero recomposition (a day).** Rebuild the first viewport on a different composition from the hero structures in the design system, keeping content and brand facts. A hero failure is the most common structural failure and the most visible one; it is worth its day.
4. **Section order and layout signature change (one to two days).** Reorder the homepage sections to follow a different reading of the visitor questions, and introduce a layout signature the comparison set does not contain. This is the fix for section-order closeness in Part A and gestalt failures in the portfolio swap.
5. **Return to synthesis (the honest reset).** If failures remain after two rounds of the above, or the audit shows the site is a reference's close relative on four or more dimensions, the problem is in the project's foundations, not its finish. Go back to the synthesis worksheet, choose a different characteristic mix, record in the decision log why the first synthesis failed, and rebuild the affected pages. This is recorded as a Phase 13 loop back to Phase 3 inputs, and the project memory keeps the failed identity record, marked superseded, so the next audit's comparison set includes the mistake.

Two rules govern all corrections:

- **The identity record is updated as corrections land**, so the record always describes the site that actually ships, and the audit re-run scores the real thing.
- **A second failure on the same rows after corrections is escalated, not repeated.** The project lead reviews whether the brief, the references, or the category constraints are forcing the collision (two clients in one small category sometimes genuinely converge), and any decision to ship despite a standing failure is recorded as a Not passed verdict with the reasoning attached. The audit is never edited into a pass.

## Record format

Append to the project's `qa-record.md`, and file the completed identity record with the project memory per `core/project-memory.md`:

```markdown
## Originality audit
- Date:
- Auditor: (not the project's designer, or solo same-week note)
- Comparison set: (references used; previous projects compared, by name)

### Part A: against references
| Reference | Hero | Type | Palette | Section order | Navigation | Imagery | Components | Total |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| (name) | 1 | 1 | 0 | 1 | 0 | 1 | 0 | 4 |
- Borrow ledger check: Pass / Fail (details)

### Part B: against previous projects
- Hero composition repeat: none / (project name)
- Worst field match: (count of 9) against (project name), fields: (list)
- Pairing and palette repetition rules: respected / breached (details)
- New layout signature absent from comparison set: (name it)

### Swap tests
- Competitor direction: Pass / Fail (which competitor and reference swaps were tried)
- Portfolio direction: Pass / Fail (which predecessor layout was tried)

- Corrections applied: (list, in the order worked) or "none needed"
- Re-audit result: (rows re-scored) or "not required"
- Verdict for originality: Passed / Not passed
```
