# Project memory

Project memory is the studio's record of what it has actually made. It exists for one reason: so that the next project can be checked against real past work instead of against a designer's recollection of past work. Recollection forgives. Records do not.

## What is recorded for every project

At launch, the project folder contributes four artifacts to memory. All four, every time, no exceptions for small projects.

1. **The identity record.** The completed [design identity record](design-originality.md), corrected to describe what shipped. If the build drifted from the approved record, the filed version shows the shipped values and the drift is noted in one line.
2. **The synthesis brief.** The final [synthesis brief](../intelligence/design-synthesis/README.md) as approved, including the mapping table and the avoid list. This is the evidence trail: what was learned from which reference, and what was refused.
3. **The decisions log.** The project's full decisions record: direction candidates and why the losers lost, token freezes and changes, direction revisions, platform choice and its reasons, every judgment call that a future designer would otherwise have to guess at.
4. **The QA outcomes.** The signed [anti-slop checklist](../qa/anti-slop-checklist.md) result, the visual and accessibility findings, and the originality comparison result (see [`qa/originality/`](../qa/originality/README.md)). Passes and failures both. A project that failed a check and shipped anyway says so here, with the reason.

## Where it lives

- One folder per project under the studio's project archive, named `YYYY-client-slug` (for example `2026-forno-vivo`). The folder holds the four artifacts plus the final token file.
- This repository's [`examples/`](../examples/forno-vivo-restaurant/) folder is the public, teaching form of the same habit: brief, reference analysis, decisions, tokens, implementation, QA record. Private client memory follows the same shape with client material left in.
- Memory is plain files in version control, never only in a design tool or a chat history. If it cannot be grepped, it does not exist.

## Retention

- Identity records and synthesis briefs are kept permanently. They are small and they are the comparison base.
- Decisions logs and QA outcomes are kept for at least three years, then reviewed: anything that documents a mistake still being repeated stays.
- Nothing is deleted to make the record look better. A failed project stays in memory with its failure labeled. Deleting it would corrupt every future comparison that should have caught a repeat.

## How memory is used

**Originality comparison.** Before a new direction is approved, its identity record is compared against the records in memory, per [`intelligence/design-originality/`](../intelligence/design-originality/README.md). Memory is the only comparison base. Comparing against remembered projects is comparing against a flattering summary.

**Reference work.** When a new project intakes references, memory answers two questions first: have we analyzed this reference before, and what did we borrow or refuse last time. A repeat reference is fine. Borrowing the same mechanism from it twice, for two similar clients, is how convergence starts, and memory is where that gets caught.

**Direction presets.** When a project defines a new direction that works, its write-up is a candidate for [`design-system/design-directions/`](../design-system/design-directions/README.md). Memory is the proof it worked: the preset is added only after the project ships and its QA outcome is filed.

**Estimates and scoping.** Past decisions logs record what a direction cost to build on a given platform. New quotes cite them instead of guessing.

## Filing checklist

At launch, before the project is called done:

- [ ] Identity record corrected to shipped values, drift noted
- [ ] Synthesis brief filed as approved, mapping table included
- [ ] Decisions log complete, including losing direction candidates
- [ ] QA outcomes filed, failures labeled with reasons
- [ ] Final token file copied into the project folder
- [ ] Folder named and committed to the archive

A project that is live but unfiled is unfinished work. The [workflow](workflow.md) treats filing as part of the final phase, not as administration to catch up on later.
