# Design originality

This document states the originality principle and the record that enforces it. The engine that runs the comparisons lives in [`intelligence/design-originality/`](../intelligence/design-originality/README.md). This file explains why the record exists and what the rules are.

## Why sites built from one recipe converge

A single design process, applied honestly, still produces similar websites over time. The reasons are mechanical, not moral:

- **The same references recur.** Every bakery client names the same two famous bakeries. Every SaaS client names the same three dashboards. Unchecked, the borrow lists converge.
- **Defaults compound.** A favorite type pairing, a comfortable spacing rhythm, a hero structure that worked last time. Each is defensible alone. Together they form a house style the designer did not choose and the client did not ask for.
- **Tokens get reused instead of re-derived.** The palette from the last project is open in the tool, so the new palette starts near it. Starting points become destinations.
- **QA checks sameness against standards, not against your own past work.** A site can pass every checklist in `qa/` and still be the fourth version of a site you already shipped.

Convergence is the quiet form of AI slop. The sites are competent, the craft is real, and a visitor who saw two of them in one afternoon would still say they came from the same template. This system treats that as a defect.

## The design identity record

Every project gets a design identity record: a short, structured description of the nine decisions that most determine how a site feels. The record is written before design starts, from the brief, the [reference intelligence report](../intelligence/reference-intelligence/README.md), and the [synthesis brief](../intelligence/design-synthesis/README.md). It is not a mood board and it is not a style guide. It is a set of commitments specific enough to compare against other projects.

The nine fields:

| Field | What it captures | Example entry |
|---|---|---|
| Visual direction | The overall feel in one phrase, tied to the brand's world | Daylight editorial: a morning paper for bread |
| Typography personality | The character of the pairing and the contrast it rests on | Bookish serif display against plain label sans; contrast of era |
| Color philosophy | Where color comes from and how much of it there is | Color arrives through photography; interface stays flour, ink, and one stamp red |
| Layout personality | Grid habits, density, alignment temperament | Single column, left aligned, low density, wide margins |
| Hero composition | The hero structure and what leads it | Index-led: today's bake list set like a front page |
| Image treatment | Crop logic, color treatment, subject rules | Close product photography, one warm grade, no lifestyle staging |
| Component style | Shape language and emphasis habits | Square corners, text links over buttons, one promoted action per page |
| Motion philosophy | What moves, how fast, and why | Almost nothing; state changes only, under 200 ms |
| Brand personality | The voice the design speaks in | Third-generation, unpretentious, factual, proud of the schedule |

The blank record is [`intelligence/design-originality/identity-record-template.md`](../intelligence/design-originality/identity-record-template.md). Fill every field. A field left vague ("modern and clean") makes the record useless for comparison, so vague entries are treated as missing.

## The rules

1. **No record, no design.** The record is completed and filed before tokens are set. Phase 4 of the [workflow](workflow.md) does not exit without it.
2. **The record is derived, not decorated.** Each field must trace to the synthesis brief or to a brand fact from the [intake](reference-intake.md). If a field cannot be traced, the synthesis was too thin; go back, do not improvise.
3. **Comparison is mandatory, not advisory.** Before the direction is approved, the record is compared against every record in [project memory](project-memory.md) from the last twelve projects, or all of them if fewer exist. The comparison follows the procedure in [`intelligence/design-originality/`](../intelligence/design-originality/README.md).
4. **Two fields may match a past project. Three may not.** Coincidences happen: two bakeries can share close photography. But when three or more fields match one previous project closely, the direction is converging on that project and at least one matched field must be deliberately changed, with the change and its reason recorded in the decisions log. The usual candidates are hero composition and layout personality, because they are the most visible and the cheapest to rethink.
5. **Category is not an excuse.** Two restaurants will share constraints. They may not share an identity. If the honest answer is that the brands genuinely are alike, the record must say what differs: a different hero, a different type personality, a different relationship between photography and text. Something must differ on purpose.
6. **The record survives the project.** It is filed in project memory at launch, next to the QA outcome, so future comparisons judge what actually shipped, not what was planned. If the build drifted from the record, correct the record at filing time and note the drift.

## What originality means here

Originality is not novelty. A site does not need a hero structure nobody has seen. It needs decisions that belong to this brand and would be wrong for the last client. The test from [`anti-ai-slop.md`](anti-ai-slop.md) applies at project level: swap this project's name, logo, and photography into the previous project's site. If the result still works, the two records were too close, and the comparison step failed. The record system exists so that failure is caught on paper, in Phase 4, instead of by a visitor after launch.
