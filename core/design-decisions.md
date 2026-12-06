# The design decision record

Every project in this system keeps one decision record: a file named `design-decisions.md` in the project folder, created when design begins and updated whenever a significant decision changes. It is the project's memory of why it looks the way it looks, and it is the evidence the source test audits.

The standard it serves is [anti-ai-slop.md](anti-ai-slop.md). The record format for creative direction as a whole is set in [creative-direction.md](creative-direction.md), and the record feeds the cross-project comparison in [../intelligence/design-originality/README.md](../intelligence/design-originality/README.md).

## What counts as a significant decision

A decision is significant when changing it would change how the site looks, reads, or behaves in a way a visitor could notice. The record must cover, at minimum:

- Visual direction (which design direction preset, or which original direction, and why)
- Typography (typefaces, roles, scale)
- Color (palette and the philosophy behind it)
- Hero composition (structure chosen for the primary pages)
- Layout system (grid, section rhythm, layout signature)
- Image art direction (summary; the full document is the project's art direction file)
- Component patterns (the distinctive components and their rules)
- Motion philosophy (what moves, what never moves, and why)

Decisions below this level (one button's padding, one icon swap) do not need rows. When in doubt, record it: a row costs a minute, and a missing row costs an argument at review time.

## The format

One table, four columns:

| Decision | Selection | Reason | Source |
| --- | --- | --- | --- |
| Typography | Editorial serif for headlines, neutral sans for text | The brand is a working bakery with a printed daily list; the pairing reads as print, not software | Reference A (editorial layouts), brand brief |
| Hero | Asymmetric split: bake list left, oven photograph right | The product is the daily list itself; leading with it tells the story | Reference B (product storytelling) |
| Colors | Warm charcoal and muted cream, one brick accent | Matches the shop's painted sign and flour sacks; no other bakery in the set uses it | Brand brief, site visit |
| Cards | Square-corner editorial blocks, no shadows | Print register again; rounded cards would read as a food app | Original direction |

Rules for the columns:

- **Decision** names the area, not the detail. "Typography" and "Hero" are decisions; "H2 size on the menu page" is not.
- **Selection** states what was chosen in concrete terms. "A nice serif" is not a selection. Name the typeface, the structure, the colors.
- **Reason** explains why this selection serves this business. Reasons that would apply to any business ("it looks modern") are not reasons.
- **Source** points to the evidence: a reference from the synthesis brief, a brand fact from the brief or a site visit, or the words "Original direction" when the choice is the project's own invention. Original direction is a legitimate source, and it should be used honestly instead of inventing a reference after the fact.

## Keeping it current

- The record is written before the build, from the synthesis brief and the direction statement. Writing it afterward, from memory, produces fiction.
- When a decision changes during the build, the row is updated and the reason for the change is added. The old selection is not silently deleted; a short note in the project decisions log (see the examples) preserves what changed and why.
- At QA time, an auditor samples at least five rows, follows each source, and checks the built site against the selection. A row whose source does not support it, or whose selection is not what got built, is a major finding (see [../qa/scoring-rubric.md](../qa/scoring-rubric.md)).

## How the record is used beyond the project

- **Repetition test.** The record's selections are compared against earlier projects' records. Identical hero composition, type pairing, and layout signature across two unrelated projects is repetition, whatever the colors say.
- **Handover.** A new designer taking over the project reads the record before touching anything. Most "why is it like this" questions should already be answered there.
- **Maintenance.** When a client asks for a change that contradicts a recorded decision, the record gives the conversation a starting point: the original reason, in writing.

## Template

A copy-ready version, with the bakery example rows included as a guide, is at [../templates/project/design-decisions-template.md](../templates/project/design-decisions-template.md). The three example projects in `examples/` each carry a completed record written to this standard.
