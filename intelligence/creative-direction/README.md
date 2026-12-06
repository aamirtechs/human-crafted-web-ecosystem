# The creative direction engine

This engine turns evidence into a brief a designer can build from. The principle it implements, that direction is a written, approved position rather than a mood, is stated in [core/creative-direction.md](../../core/creative-direction.md). That file governs. This file is the working machinery: what the brief contains, how it is produced, and how it is approved.

## Place in the pipeline

The engine runs after analysis and before construction:

1. [Brand identity analysis](../brand-analysis/brand-identity.md) and [audience analysis](../brand-analysis/audience-analysis.md) establish what the business is and who is looking.
2. [Reference intelligence](../reference-intelligence/README.md) observes the references, and [design synthesis](../design-synthesis/README.md) decides what to learn, what to refuse, and where the gap is.
3. **This engine** converts those inputs into the creative direction brief.
4. [Token generation](../../design-system/token-generation/README.md) derives the project's tokens from the approved brief, components follow, and page design begins.

The gate is absolute: **page layouts may not begin without an approved brief.** A layout started early is not a head start. It is an unapproved direction wearing a layout's clothes, and it will anchor every later decision to choices nobody chose. Sketches made to test a candidate direction during production are allowed, and are labeled as tests and discarded or adopted explicitly at the gate. They are never quietly promoted into the design.

## The ten contents of the brief

Every brief contains all ten. A section that cannot be filled is a finding about the inputs, not a section to skip: it means the analysis upstream is not finished.

1. **Brand personality.** The trait table from the brand analysis, carried in unchanged. The brief does not re-decide personality; it inherits it, with its evidence.
2. **Audience expectations.** The constraint statements from the audience analysis: what the segments expect, what would feel wrong, and which side of each contrast (restraint, density, personality, novelty) this project sits on.
3. **Emotional response.** What the visitor should feel, stated as an ordered sequence, because a visit has a beginning, a middle, and an end. First impression, settled impression, and the feeling at the moment of the primary action are usually three different targets. "Feel welcomed" is not an emotional target. "Recognized within five seconds, because the site looks like the shop they already know; then oriented, because the day's list is simply there; then confident at the order form, because the prices never changed on the way" is.
4. **Visual territory.** The region of design space this project claims, stated against the neighboring territories it refuses. Territory is claimed in terms a stranger could draw from: "the printed daily paper: ruled lists, one photograph per page, ink and paper colors" claims a region; the refusal list ("not the software dashboard, not the lifestyle magazine, not the rustic theme restaurant") fences it. A territory with no refusals is not a territory, it is a mood board.
5. **Typography direction.** The pairing's character and contrast, the roles each voice plays, how headlines are set (case, tracking, alignment), and the source of the choice in the brand's world: the sign, the printed list, the packaging. Typefaces may be named here or left to token generation, but the character and its source may not be left open.
6. **Color direction.** Where the palette comes from, how color is rationed, where the accent may appear and where it never does. Palette values are derived in token generation; the philosophy and the ration are decided here, because they are direction, not arithmetic.
7. **Composition strategy.** The two or three layout signatures the site will be recognized by, and the compositional habits that support them: grid behavior, alignment, density, how sections begin and end. Signatures are chosen from the synthesis gap first, the preset's instincts second.
8. **Photography direction.** Subject rules, crop logic, treatment, and the banned list. Photography direction quotes the brand's owned assets where they exist: the actual oven, the actual trucks, the actual room. Stock, if used at all, is specified by the specific real detail it must contain, never by a mood.
9. **Interaction philosophy.** What moves, what never moves, what the motion is for, and how the site behaves for a visitor in a hurry, on touch, and with reduced motion. Interaction philosophy includes the unglamorous behaviors: how errors read, how loading feels, how the site answers a tap.
10. **Differentiation strategy.** How this site will be unlike the three closest competitors, named, one by one. For each competitor: what their site does, what this site does instead, and why the difference is one the audience will value rather than merely notice. Differentiation that costs the visitor (hiding prices to look different, moving the menu to be original) is not strategy. It is self-harm with a rationale.

The blank brief is the [creative brief template](creative-brief-template.md). A complete filled brief is the [worked example](worked-example.md).

## Production procedure

1. **Assemble the inputs.** Brand analysis, audience analysis, synthesis brief, and the preset library in [design-system/design-directions/](../../design-system/design-directions/README.md). If any input is missing or stale, stop. The engine does not improvise its evidence.
2. **Draft the territory first.** Write the visual territory and its refusals before any other section. Territory is the decision the other nine sections serve; drafting typography first produces a brief that is a type choice with decorations.
3. **Write the emotional sequence.** Derive it from the audience's tasks: what the visitor feels is a consequence of what the site does for them, in order. If the sequence cannot be written, the audience analysis is too thin. Go back.
4. **Set typography and color direction from the brand's world.** Work from the asset inventory and the trait table. A direction whose palette source is "the references" has confused learning with borrowing; synthesis rules on surface borrowing apply here in full.
5. **Choose the composition signatures.** At least one signature must come from the synthesis gap: the thing none of the references do that this brand can own. Signatures from a preset alone are allowed for the rest, but a brief whose signatures are all preset instincts is a preset wearing the brand's name.
6. **Write the differentiation strategy against named competitors.** Pull the three closest from the reference set and the category expectations in the audience analysis. If a competitor's site is genuinely better at something the audience values, the strategy says so and answers it, rather than pretending the gap is a distinction.
7. **Run the identity comparison.** Complete the project's [identity record](../design-originality/README.md) from the draft brief and score it against project memory. A draft that fails the three-field rule is revised at the cheapest fields first, per the originality engine's corrective procedure, and the revision is noted in the brief.
8. **Check feasibility.** Run the draft against [design feasibility](../design-feasibility/README.md): can the chosen platform carry the signatures, can the photography direction actually be supplied, can the interaction philosophy be built at this budget? A brief that cannot be built is not ambitious. It is fiction.
9. **Present for approval.** The brief, the identity record, and the losing candidate directions (per the decision pass in [core/creative-direction.md](../../core/creative-direction.md)) go to the approver together. Presenting only the winner hides the decision that was actually made.

## The approval gate

- **Who approves.** Whoever owns the project: the client, or the person accountable for the site inside the client's business. Not the designer, not the developer, not a committee by accumulation. One name is recorded on the brief.
- **What approval means.** The approver is signing the position, not the pixels: the territory, the signatures, the refusals, and the differentiation claims. Approval recorded on the brief (name, date) freezes direction. Tokens are then generated, and changes after this point are direction revisions, with the cost named, per the process in [core/creative-direction.md](../../core/creative-direction.md).
- **What sends it back.** A brief returns to production when: a section contradicts the brand or audience evidence; the territory has no refusals or the signatures are generic enough to fit a competitor; the differentiation strategy names differences the audience would not value; the identity comparison fails; or feasibility fails. A send-back names the section and the reason. "Not feeling it" is not a reason, and the engine's defense against it is the evidence trail: every section can point at the analysis that produced it.

## What the brief is not

- It is not a mood board. Images may illustrate a section, but the words carry the decision; a brief that only works with its pictures open has not been written.
- It is not a style guide. Values, scales, and component rules are downstream, in tokens and the design system.
- It is not permanent. Direction is revised through the written pass when brand facts change, the platform forbids a signature, or testing traces a failure to a direction decision. It is never revised silently, and never revised toward a reference.
