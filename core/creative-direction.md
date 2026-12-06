# Creative direction

Creative direction is the step where evidence becomes a position. Analysis says what the references do. Synthesis says what this project will learn and what it will refuse. Direction says, in one page, what this site is going to be, and it binds everything built afterward.

## Inputs

Direction is set from three inputs, and only these three:

1. **The brief.** The filled [reference intake](reference-intake.md): audience, temperament, price position, geography, history, the identity sentence. Direction that contradicts the brief is not bold, it is wrong.
2. **Reference intelligence.** The [design intelligence reports](../intelligence/reference-intelligence/README.md) and the [synthesis brief](../intelligence/design-synthesis/README.md) they feed. Every major direction claim should be traceable to an observed strength in a reference, a gap none of them fill, or a deliberate divergence from all of them.
3. **Design direction presets.** The library in [`design-system/design-directions/`](../design-system/design-directions/README.md) names established directions (luxury editorial, Swiss typography, brutalist, architectural minimalism, contemporary editorial, expressive contemporary) with their mechanics. Presets are vocabulary, not molds. A direction may adopt one preset, combine two with a stated reason, or define a new one, which is then written up in the same format and added to the project record.

## The decision meeting, in document form

Direction is decided in a written pass, not in a chat thread. The pass has four steps, each producing text that goes into the project folder:

1. **Positions.** Write two or three candidate directions, each in the preset format: name, one-sentence position, typography character, color stance, layout habits, hero tendency, what it refuses. Each candidate must cite which synthesis findings support it.
2. **Comparison.** Run each candidate's draft [identity record](design-originality.md) against project memory. A candidate that fails the three-field rule is either revised or dropped, and the reason is written down.
3. **Decision.** Pick one. Record the pick, the losing candidates, and why they lost, in the decisions log. Losing candidates matter: they are the first place to look if the chosen direction stalls in design.
4. **Statement.** Write the direction statement (below) and get it approved by whoever owns the project before tokens are set. Approval is a signature on a document, not a thumbs-up on a mockup.

## The direction statement

One page. It contains:

- **The identity sentence** from the intake, unchanged.
- **The direction name and position.** One sentence a stranger could act on. "Daylight editorial: the site is a morning paper whose front page is today's bake list" is a position. "Clean and modern with warm tones" is not.
- **The layout signatures.** The two or three compositional moves this site will be recognized by. Example: the dateline and ruled list of the bake index; one full-bleed night photograph for the dining room; menus set as plain text columns.
- **Typography and color stance.** The pairing and its contrast, the palette's source in the brand's world, where the accent may appear and where it never does.
- **Photography and imagery stance.** Subject rules, crop logic, treatment, and what is banned (stock lifestyle scenes, for instance).
- **Motion stance.** What moves and what never does.
- **The refusals.** Three to five things this site will not do, drawn from the synthesis avoid list and the anti-reference. Refusals are what keep a direction intact under deadline pressure.
- **The identity record**, completed, as an appendix.

## How direction constrains the build

The statement is not inspiration. It is a constraint set:

- **Tokens.** The palette, type scale, spacing rhythm, and radius in [`design-system/tokens/tokens.json`](../design-system/tokens/tokens.json) are derived from the statement's typography and color stance. A token that cannot be traced to the statement does not ship. Tokens freeze when the build starts, per the [workflow](workflow.md).
- **Components.** Component selection and variants follow the statement's component implications. If the direction says text links do the work, the build does not grow a family of filled buttons because a template had them.
- **Pages and patterns.** Page templates are chosen and adapted to the layout signatures. A template that fights a signature is adapted or dropped; the signature wins.
- **Copy.** Headline voice, label wording, and microcopy follow the brand personality field. The [content intelligence](../intelligence/content-intelligence/README.md) checks run against the statement, not against taste.

## When direction may be revised

Direction is stable, not sacred. It may be revised when:

- A brand fact in the brief turns out to be wrong (the client is not, in fact, the cheap option in its market).
- The chosen platform cannot carry a layout signature, and the platform choice is itself fixed by harder constraints.
- User testing or the client review shows visitors missing the primary action, and the cause traces to a direction decision rather than an execution bug.

Revision follows the same written pass: state what changed, why, which tokens and components it touches, and re-run the identity comparison, because a revision can push the project toward a previous one. Revisions after the build starts are logged as direction changes in the decisions log, with the cost named. Direction is never revised silently, never revised to match a reference more closely, and never revised because a newer project made this one look plain. That last temptation is exactly what the record system exists to refuse.
