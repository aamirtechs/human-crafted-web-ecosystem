# Design directions

A design direction is a preset character for a project: a named set of tendencies that Phase 4 of [`core/workflow.md`](../../core/workflow.md) can point at instead of starting from adjectives. Six ship with this repository:

- [Luxury editorial](luxury-editorial.md): the printed annual. High-contrast serif type, rationed color, magazine composition.
- [Swiss typography](swiss-typography.md): the timetable and the poster. One grotesque, a strict grid, type as the image.
- [Brutalist](brutalist.md): the structure left visible. Exposed borders, dense content, no decoration.
- [Architectural minimalism](architectural-minimalism.md): the well-built room. Few materials, exact joints, hierarchy by space.
- [Contemporary editorial](contemporary-editorial.md): the modern magazine. Written first, designed to be read.
- [Expressive contemporary](expressive-contemporary.md): the poster wall. Saturated color, oversized type, energy on a system.

A preset is a reference point, not a template. This file states what a preset may decide, what it may never decide, and how presets are chosen, combined, and created.

## What a preset fixes

A preset fixes character and tendencies. Specifically:

- **Type behavior.** Serif or sans led, the scale ratio range it works in, how headlines are set (case, tracking, leading), what the second voice does.
- **Color behavior.** How much color the design uses, where color is allowed to appear, and how the accent ration is spent. Not which colors.
- **Layout instincts.** The compositional moves the direction reaches for first: full-bleed plates, flush-left grids, exposed block borders, wide margins, front-page indexes, oversized headlines.
- **Imagery treatment.** How photographs and illustrations are cropped, sized, captioned, and placed, and what kinds of images are refused.
- **Component character.** Corner posture, border and shadow habits, whether buttons are filled or textual, how tables are treated.
- **Motion temperament.** How much movement the direction tolerates and what the movement is for.

These are tendencies with a center of gravity. A luxury editorial project can still set one table like a spec sheet; it cannot set every page like one and remain luxury editorial.

## What a preset must never fix

A preset never decides anything that belongs to the individual project:

- **The actual layout of any page.** Section order, hero composition, and grid structure come from the project's content and its synthesis brief. Two luxury editorial sites built from this preset should share a temperament and no composition. If two projects come out with the same hero, the preset was used as a template and the work failed, however good it looks.
- **Palette values.** The preset says "near-monochrome with one rationed accent". It never says which ink, which paper, which accent. Values are derived from the brand's world in token generation (see [`../token-generation/README.md`](../token-generation/README.md)).
- **Typefaces.** A preset names a class of face and points at pairings in [`../font-pairings.md`](../font-pairings.md). The specific pairing is a project decision, recorded with its justification.
- **Content, voice, and structure.** A preset has no opinion about what the site says, how many pages it has, or what the navigation is called.
- **Component inventory.** The project builds only the components it needs, per Phase 5. A preset never adds a component to the list.

The test: hand the same preset to two projects in different categories. If a visitor could mistake one site's layout for the other's, the preset was over-applied.

## Choosing a preset from a brief

Choosing happens in Phase 4, after reference analysis and synthesis, never before. The synthesis worksheet ([`../../intelligence/design-synthesis/synthesis-worksheet.md`](../../intelligence/design-synthesis/synthesis-worksheet.md)) is the input; the preset is chosen to serve what the synthesis found, not to decorate it.

1. **Read the brand personality line of the identity record draft.** The three or four personality words the project claims (for example: unhurried, exact, warm) are the filter. A preset whose character contradicts a claimed word is out, however attractive it is.
2. **Check the content type.** Directions have load-bearing strengths. Long-form reading points at the editorial pair. Dense data and documentation point at Swiss or brutalist. Product and place photography points at luxury editorial or architectural minimalism. A preset that fights the dominant content type loses to one that carries it.
3. **Check the category playbook.** The playbook in [`../../categories/`](../../categories/README.md) records what visitors to this kind of site expect to be able to do. A preset that makes the expected tasks harder (brutalist density for a clinic's elderly patients, luxury restraint for a discount retailer) is rejected on those grounds.
4. **Name what the preset will contribute and what it will not.** One or two sentences each, written into the decision log. "Luxury editorial, for its type drama and plate composition. Not its centered symmetry: this brand is too direct for ceremony." A choice that cannot state its limits has not been made yet.
5. **Record the rejected alternatives.** At least one, with the reason. The record matters later, when a stakeholder asks why the site does not look like the other thing, and when the originality check (see [`../../core/design-originality.md`](../../core/design-originality.md)) compares this project against earlier ones.

## Combining two presets

Most projects are one preset. Some are genuinely two: a publication with a data desk, a raw studio with luxury clients. Combining is allowed under these rules:

- **One primary, one secondary.** The primary sets the layout instincts, component character, and motion temperament. The secondary contributes tendencies only.
- **The secondary contributes at most two named traits.** Written down before building: "Swiss grid discipline and tabular data treatment, inside a contemporary editorial project." A third trait means the project has not decided what it is.
- **Never combine conflicting layout instincts.** Flush-left Swiss grids and centered luxury symmetry cannot both lead. Pick the one the content needs; the other preset may still contribute type or color behavior.
- **The identity record names the source of each trait.** When validation later asks why a page looks the way it does, the answer is traceable to a decision, not to drift.
- **Three presets is not a combination, it is an absence of direction.** Start over from the synthesis.

## Defining a new direction

The six presets are the common cases, not the allowed cases. A project whose synthesis points somewhere none of them cover gets a new direction, defined in writing before it is built:

1. **Write it in the project's decision log first**, in exactly the format the preset files here use: one-line character, typography tendencies, color tendencies, layout signature, imagery treatment, component character, motion character, best-fit categories, failure mode, pairing notes. A direction that cannot fill in the failure mode field is not understood yet.
2. **Build the project with it.** The direction is a project artifact at this point. Notes on where it bent or broke go in the decision log as they happen.
3. **Promote it only when a second project wants it.** After the second project, write the preset file into this folder, corrected by both projects' experience, and record the addition in the repository changelog. A direction used once stays a project note; that is not a demotion, it is how the library avoids filling with one client's taste.
4. **Name it for its character, not its first client.** "Ledger modernism" survives. "The Henderson look" does not.

## Where directions sit in the system

- Phase 4 chooses the direction and records it in the project's identity record ([`../../intelligence/design-originality/identity-record-template.md`](../../intelligence/design-originality/identity-record-template.md)).
- Token generation ([`../token-generation/README.md`](../token-generation/README.md)) translates the direction's tendencies into the project's values. Tendencies in, values out; the preset itself contains no values to copy.
- Design validation ([`../design-validation/README.md`](../design-validation/README.md)) checks the built site against the identity record, which is where the chosen direction's commitments were made specific. Validation never checks a site against a preset file directly: the project is accountable to its own recorded decisions, not to a library document.
