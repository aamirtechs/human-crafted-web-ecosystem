# Section compositions

A composition is the layout structure of one page section: how its content is arranged in space before any component styling is applied. Components (buttons, cards, tables) are the parts. Patterns, in the `patterns/` folder at the repository root, are behaviors. Compositions are the page-level decisions between the two: what shape this section takes, and why.

Heroes are the one composition the library does not repeat. The nine hero structures are specified in [../components/heroes.md](../components/heroes.md), because a hero is a component with its own anatomy, states, and accessibility requirements. This library extends the same idea to every section below the hero.

## The governing rules

**1. Composition follows content and direction, never rotation.**
A section gets its composition from two inputs: what the content actually is (a list of equals, an argument with evidence, a record over time, a set of things to compare), and the creative direction for the project (see [../../intelligence/creative-direction/README.md](../../intelligence/creative-direction/README.md)). Choosing a composition because the previous page used a different one is decoration logic, not design logic. Variety is a by-product of honest choices. The moment variety becomes the goal, the site starts rotating structures the content never asked for, and visitors feel the arbitrariness even when they cannot name it.

**2. The same composition twice on one page needs a reason.**
Repetition inside a page is sometimes correct: a product index followed by a second product index, because the catalogue has two families. But two editorial splits in a row, or three text-led sections back to back, usually means the page was assembled rather than composed. When the same composition appears twice on one page, the design decision record states why. If no reason can be written, one of the sections changes composition or gets cut.

**3. Every page has a planned composition rhythm.**
Sections alternate in density and weight: dense, open, dense is the simplest useful rhythm. A data-heavy section followed by a full-bleed image followed by a text-led statement gives the reader places to work and places to rest. Five equally dense sections in a row exhaust the reader; five equally empty ones say nothing. The rhythm is planned when the page is sketched, section by section, before any section is designed in detail. Rhythm is also where the layout signature of a site comes from: the structural failure modes in [../../core/anti-ai-slop.md](../../core/anti-ai-slop.md) include "the same section order on every site", and a planned rhythm per page is the direct countermeasure.

## How to use the library during page design

1. **Inventory the content first.** List what each section must contain, in the visitor's order of questions, with real text lengths. A composition chosen against placeholder copy will be wrong for the real copy.
2. **Read the direction.** The creative direction states the project's composition strategy (for example, asymmetric editorial compositions for an architecture studio). The library is filtered through it: a brutalist direction and a luxury editorial direction will pick different compositions for the same content, and both can be right.
3. **Assign one composition per section.** Work through the inventory and name the composition for each section, using the "content that calls for it" test in each entry. If two compositions both fit, prefer the one the project has not already used on this page, then the one closer to the direction.
4. **Sketch the rhythm.** Write the page as a list of compositions in order and read it as a rhythm: where is it dense, where does it open up, where does the page's main argument land? Adjust before designing.
5. **Check against your own previous work.** If this page's composition sequence matches a previous project's page section for section, that is the repetition test failing at page level. Change the sequence by changing a genuine decision, not by shuffling.
6. **Record the choices.** Page composition choices and their reasons go in the design decision record, alongside the tokens they consume from [../tokens/tokens.json](../tokens/tokens.json) and the direction they came from.

## The library

Thirteen compositions in four groups. Each entry gives the structure, the content that calls for it, layout notes, mobile behavior, and the failure mode when it is misused.

### Editorial and text-led ([editorial-and-text-led.md](editorial-and-text-led.md))

- **Editorial split.** An argument in one column, its evidence in a narrower second column, in unequal proportion.
- **Magazine layout.** A full editorial arrangement: headline, standfirst, byline, body columns, pull quote, and marginalia, for content that genuinely reads as an article.
- **Text-led section.** Typography alone carries the section: a statement, position, or set of principles with nothing to hide behind.

### Image-led ([image-led.md](image-led.md))

- **Full-bleed composition.** One image runs edge to edge and sets the section's terms; text supports it or stays out of the way.
- **Horizontal gallery.** A set of equal images in a single scrolling row, one item peeking to signal there is more.
- **Layered composition.** Image, text, and a proof element overlap on purpose, each layer doing a different job.

### Product and data ([product-and-data.md](product-and-data.md))

- **Product index composition.** Products or items presented as a scannable index: name, one distinguishing fact, price or status.
- **Comparison layout.** Two or three options in aligned columns with shared row labels, built for a reader who has to decide.
- **Data visualization section.** A chart or data table is the main element, under a headline that states the finding.

### Sequences and structure ([sequences-and-structure.md](sequences-and-structure.md))

- **Numbered sequence.** Steps or ranked items where the order itself is information, numerals set as part of the design.
- **Timeline.** Events on a time axis, with honest spacing: gaps in the record stay gaps.
- **Asymmetric grid composition.** A few strong elements in unequal spans and offsets, white space placed rather than leftover.
- **Index composition.** A contents-like listing of everything (projects, essays, treatments, locations) set as large navigable type; the list is the design.

## Relationship to the rest of the system

Compositions consume tokens: container widths decide how wide a composition may run, the spacing scale sets its internal rhythm, and section padding tokens (`section`, `section-lg`, `section-sm` in [../tokens/tokens.json](../tokens/tokens.json)) pace one composition against the next. The generation rules those tokens obey are in [../token-generation/generation-rules.md](../token-generation/generation-rules.md), and the step-by-step derivation procedure is in [../token-generation/README.md](../token-generation/README.md). Direction presets in [../design-directions/README.md](../design-directions/README.md) state which compositions each direction favors; they bias the choice, they never make it.
