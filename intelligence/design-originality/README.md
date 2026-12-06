# The design originality engine

Repetition is the quiet failure mode of a busy practice. No single project looks copied. The tenth project built on the same instincts looks like the previous nine: same hero shape, same type pairing, same accent color logic, same section order. Clients notice before you do, usually by saying the work "feels familiar."

This engine prevents that. It gives every project a written design identity, stores those identities where they can be compared, and scores each new direction against the archive before a single page is built. The principle behind it lives in [core/design-originality.md](../../core/design-originality.md). This file is the working procedure.

## The design identity record

Every project gets one identity record, written during creative direction, before layout work starts. The record has nine fields. Each field is a short, specific statement, not a mood word. "Warm and modern" is not a field value. "Warm paper background, ink-black text, one rust accent taken from the client's delivery trucks" is.

| Field | What it records | A value with enough detail to compare |
| --- | --- | --- |
| Visual direction | The named direction or blend the project follows | "Architectural minimalism with a printed-catalogue influence" |
| Typography personality | The pairing, its contrast, and how type is set | "High-contrast serif display, grotesque text face, tight display tracking, left aligned" |
| Color philosophy | Where the palette comes from and how color is rationed | "Colors sampled from the workshop: oiled steel, cut timber, safety orange used only for prices" |
| Layout personality | Grid behavior, density, alignment habits | "Strict 12-column grid, generous margins, everything flush left, no centered sections" |
| Hero composition | The hero structure and its dominant element | "Full-bleed workshop photograph, headline set into the lower third, no buttons above the fold" |
| Image treatment | Source, crop, color treatment, and caption habits | "Client photography only, shot on site, natural light, captions with names and dates" |
| Component style | Radius, borders, shadows, button and card treatment | "Square corners, 1px hairline rules, no shadows, buttons are underlined text links" |
| Motion philosophy | What moves, how fast, and what never moves | "No entrance animation. Hover states only. Page transitions instant." |
| Brand personality | The voice and stance the design has to carry | "Plainspoken tradespeople. Short sentences. Prices always visible." |

The blank record, in Markdown and JSON form, is [identity-record-template.md](identity-record-template.md). Fill it in during the direction phase described in the [design synthesis module](../design-synthesis/README.md), because the identity is the output of synthesis, not an afterthought applied to a finished layout.

## Where records are stored

Records live in project memory, one record per project, kept permanently. The storage model and folder layout are defined in [core/project-memory.md](../../core/project-memory.md). The rules that matter here:

- A record is written once, at direction sign-off, and amended only when the shipped design actually changed direction. Amendments are dated and note what changed and why.
- Records are stored in the JSON form from the template as well as the Markdown form. The JSON is what comparison tooling reads.
- A record is never deleted, even for cancelled projects. A cancelled direction still occupies design territory, and a later project drifting into it should be a deliberate choice, not an accident.
- Client-confidential details stay out of the record. Record the design decisions, not the client's internal facts. "Prices always visible" is a design decision. The client's margins are not.

## The comparison procedure

Before direction sign-off, compare the new record against every record in project memory from the last 24 months, plus any older record the designer flags as a house landmark. Comparison is field by field. Two projects are similar in the way their records are similar, and vague overall impressions are not scored.

### Scoring one field

For each of the nine fields, score the pair from 0 to 3:

- **3, same decision.** The field values describe the same choice. Same hero structure and dominant element. Same pairing or a pairing with the same contrast and roles. Same palette source and rationing.
- **2, close relative.** Different execution, same family. A different serif display face set the same way. A different accent color used with the same rationing rule. A 7/5 split instead of an 8/4 split.
- **1, same neighborhood.** The fields rhyme without matching. Both palettes come from physical materials, but different materials and different rationing. Both heroes are photographic, but one is full-bleed and one is a small framed image beside text.
- **0, unrelated.** No meaningful resemblance.

Score what the record says, not what you remember about the project. If the record is too vague to score, that is a defect in the record. Fix the record first.

### The total and the thresholds

Add the nine field scores. The maximum is 27.

| Total | Reading | Action |
| --- | --- | --- |
| 0 to 8 | Distinct | Proceed. |
| 9 to 14 | Family resemblance | Proceed, but note the closest fields in the new record so the resemblance is a known fact, not a surprise at review. |
| 15 to 19 | Too close | Corrective procedure required before sign-off. See below. |
| 20 to 27 | Near-duplicate | Stop. The direction is a repeat. Return to synthesis and build a different direction. |

Two overrides apply regardless of the total:

- **Three or more fields scored 3** triggers the corrective procedure even if the total is under 15. Three identical load-bearing decisions make two sites feel like siblings no matter what the other six fields do.
- **Hero composition scored 3 and typography personality scored 3 together** triggers the corrective procedure on its own. The hero and the type are what a visitor remembers. Two projects sharing both will be read as the same template by anyone who sees them side by side.

### Who scores

The designer who wrote the new record does not score it alone. A second person, or the same designer after a night's gap, scores against the archive. Self-scoring in the same sitting reliably under-scores, because the writer remembers the differences they intended rather than the decisions they wrote down.

## The corrective procedure

When a comparison lands at 15 or above, or trips an override, change the new direction. Do not change the old project, and do not argue the score down. Work through the fields in this order, changing the earliest field that resolves the overlap:

1. **Hero composition first.** It is the single most recognizable element of a site, and it is the cheapest to change at direction stage because nothing is built yet. A different hero structure (table-led instead of photo-led, index-led instead of headline-led) separates two projects in a visitor's memory even when much else is shared.
2. **Typography personality second.** Change the pairing's contrast, not just the typeface. Swapping one grotesque for another grotesque changes nothing a visitor can feel. Moving from a serif display to a mono-led system, or from tight tracking to letterspaced small caps, changes the voice of every page.
3. **Color philosophy third.** Change the palette's source or its rationing, not just its hues. If the earlier project rationed one accent strictly, let the new project use color in blocks. If the earlier palette came from product photography, derive the new one from the client's physical premises, print materials, or vehicles.
4. **Layout personality fourth.** Change grid behavior or alignment habits: flush left to centered editorial, dense to airy, strict grid to broken grid with offset elements.
5. **Image treatment fifth.** Change source or treatment: client photography to commissioned illustration, natural color to a consistent duotone, uncaptioned to captioned with names and dates.
6. **Component style, motion philosophy, visual direction, brand personality last.** These are supporting fields. Changing them alone rarely separates two projects, because visitors register them as finish, not structure. Change them when the overlap is specifically there (two projects both defined by square corners and hairlines, for instance), not as the first resort.

After each change, re-score the pair. Stop when the total is under 15 and no override trips. Record the changes in the new record's amendment note: "Direction revised after originality check against [project], hero and palette source changed." That note is how a future designer learns the territory is occupied twice over.

One exception: when the two projects are for the same client, or for a client who explicitly bought a design language related to an earlier one, resemblance is the brief. Note it in the record ("Related to [project] at client's request") and skip the corrective procedure. The engine exists to stop accidental repetition, not commissioned consistency.

## Audit cadence

- **Per project:** comparison runs once, at direction sign-off, before build. No comparison, no sign-off.
- **Quarterly:** one review of all records written that quarter, scored pairwise against each other. Projects inside a single quarter drift toward each other fastest because the same hands and the same recent references produced them. The quarterly review catches drift the per-project check missed when records were written weeks apart.
- **Annually:** a full archive review. Look for house habits: the hero structure the practice reaches for, the pairing that keeps reappearing, the accent rationing rule nobody questions anymore. Name the top three habits in the annual note and treat them as occupied territory for the next year, available only with a written reason.
- **On request:** when a returning client asks for "something like the last one," run the comparison before quoting, so the conversation about how close the new site should sit is had with scores on the table.

The QA side of originality, including the checks run on a finished build rather than a direction, is in [qa/originality/README.md](../../qa/originality/README.md).

## Worked comparison

Two fictional projects, scored against each other.

**Project one: Hartwell Joinery**, a bespoke furniture workshop, shipped March. Identity summary: architectural minimalism with a printed-catalogue influence; high-contrast serif display with grotesque text; palette sampled from the workshop (oiled steel, cut timber, safety orange for prices only); strict grid, flush left; hero is a full-bleed workshop photograph with the headline in the lower third; client photography, natural light, captioned with timber names; square corners, hairline rules, text-link buttons; no entrance animation; plainspoken voice, prices always visible.

**Project two: Aldo Ferreira, Luthier**, a guitar maker, direction drafted June. Identity summary as first drafted: contemporary editorial; high-contrast serif display with grotesque text; palette sampled from the workshop (spruce, rosewood, varnish amber used for prices and links); strict grid, flush left; hero is a full-bleed bench photograph with the headline in the lower third; client photography, natural light, captioned with wood names; square corners, hairline rules, text-link buttons; no entrance animation; plainspoken voice, prices always visible.

| Field | Score | Why |
| --- | --- | --- |
| Visual direction | 1 | Different named directions, similar restraint. |
| Typography personality | 3 | Same pairing contrast, same roles, same setting habits. |
| Color philosophy | 2 | Different materials, identical method and identical rationing (one warm accent, prices only). |
| Layout personality | 3 | Same grid, same alignment, same density. |
| Hero composition | 3 | Same structure, same dominant element, same headline placement. |
| Image treatment | 2 | Same source and light, captions follow the same naming habit. |
| Component style | 3 | Square corners, hairlines, text-link buttons, all three. |
| Motion philosophy | 2 | Both near-static; Ferreira draft allowed a slow fade Hartwell did not. |
| Brand personality | 2 | Different trades, same stance and same price rule. |
| **Total** | **21** | **Near-duplicate. Direction must be rebuilt.** |

The corrective procedure, applied in order: the hero changed first, from full-bleed bench photograph to an index-led hero listing the six instruments currently on the bench, updated by hand, with one small photograph. Typography changed second, from serif display to a mono-led system: specifications, prices, and labels in mono, headlines in the grotesque at large sizes, because a luthier's world is measurements. The palette kept its workshop source (the method scoring 2 was acceptable once the load-bearing fields moved) but its rationing changed: varnish amber now fills the order-book section background instead of appearing only on prices. Re-scored total: 11, family resemblance, with the resemblance fields noted in the record. Both clients got a site rooted in a real workshop. Neither looks like the other.
