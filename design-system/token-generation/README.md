# Token generation

Phase 5 of [`core/workflow.md`](../../core/workflow.md) turns a project's direction into numbers. This file is the procedure. It replaces the summary in [`design-system/README.md`](../README.md) with the full working method: what order the decisions are made in, how each token group is derived from the project's own evidence, and how the result is written into the project's `tokens.json` and `tokens.css`.

## Inputs

Token generation does not start from taste. It starts from three documents, all of which must exist before the first value is chosen:

1. **The completed synthesis worksheet** ([`../../intelligence/design-synthesis/synthesis-worksheet.md`](../../intelligence/design-synthesis/synthesis-worksheet.md)): what the project takes from each reference, and what it refuses.
2. **The chosen design direction** (one of [`../design-directions/`](../design-directions/README.md), or a project-defined direction recorded the same way): the tendencies the values must express.
3. **The identity record draft** ([`../../intelligence/design-originality/identity-record-template.md`](../../intelligence/design-originality/identity-record-template.md)): the project's visual direction, color philosophy, and layout personality in its own words, including what earlier projects it must not resemble.

Plus the brand facts from intake: the physical materials, packaging, place, product, existing print, and any colors the client already owns in the world. A value with no source in one of these inputs does not enter the token file.

## The order of decisions

The order is fixed because each group constrains the next:

1. **Color roles first.** Color carries the brand, and every later group is judged against it.
2. **Type scale.** Faces, ratio, sizes, line heights, measure.
3. **Spacing.** The scale itself never changes; the project's rhythm decisions on top of it do.
4. **Radius.** The corner posture.
5. **Shadow.** The elevation behavior, tinted from the color work.

Motion tokens are reviewed last and usually inherited unchanged; the durations in the default file cover nearly every project, and a change needs a decision-log reason.

## Step 1: color roles

Work in this order inside the group. Each value is derived, not picked from a palette site.

### 1a. Set the neutral temperature

Decide the neutral ramp's hue and temperature from the brand's world, per Principle 4 of [`core/design-philosophy.md`](../../core/design-philosophy.md): warm for food, hospitality, and craft; cool for finance, logistics, and clinical work; near-neutral for the Swiss and brutalist directions. Record the source ("the stone of the building", "the workshop's painted steel") in the decision log and in the `$description` of the ramp in `tokens.json`.

Build the ramp as eleven steps (50 to 950) at even lightness intervals in a perceptual space, holding the chosen hue and a low, consistent saturation. The test is functional, not aesthetic: text steps (600 and darker) must read as text, border steps (200, 300) as borders, background steps (50, 100) as backgrounds. If the ramp cannot do all three jobs, the hue or the saturation is wrong.

### 1b. Derive the primary from a brand fact

The primary ramp is anchored at its 600 step, the resting color for actions on light backgrounds. The anchor must come from a named source: a product color, packaging, a vehicle livery, a place, a material. Sample it, then adjust only as far as function requires: the anchor must reach at least 4.5:1 contrast against the `bg` role. Adjust lightness first, hue last, and record both the sampled value and the shipped value in the decision log. Build the remaining steps (50 to 950) around the anchor at the same even lightness intervals as the neutral ramp, so the two ramps behave alike in layouts that mix them.

### 1c. Choose the accent last, and least

The accent is a signal, chosen after the primary so it cannot be confused with it: it must differ from the primary in hue family or in lightness by enough that a visitor never mistakes a price for a button. Anchor it at its working step (600 in the default structure), verify it against the backgrounds it will actually sit on, and write down its ration in the identity record: the one or two jobs it is allowed to do on this project. The accent rules in [`../README.md`](../README.md) apply unchanged.

### 1d. Assign the roles

Map ramps to roles (`text`, `text-secondary`, `bg`, `surface`, `border`, `action`, and the rest, exactly as structured in the default [`tokens.json`](../tokens/tokens.json)). Roles are where contrast is verified, because roles are what components actually touch:

- `text` on `bg` and on `surface`: 7:1 or better. Body text is not a place to spend risk.
- `text-secondary` on `bg`: 4.5:1 or better.
- `action` on `bg`: 4.5:1 or better, and `text-inverse` on `action`: 4.5:1 or better.
- `border` is exempt from contrast minimums; `border-strong` must be visible against `bg` at a glance, which in practice means a clear step difference from `border`.

Record the measured ratios in the decision log. A dark-mode project redefines the roles against the same ramps at this point, and verifies the same table again.

### 1e. Semantic colors

Success, warning, danger, and info are inherited from the default file with their meanings intact. They may be nudged in lightness or temperature to sit calmly beside the new palette; they may not be rebranded. A success state in the accent color is a defect, because the visitor cannot tell celebration from state.

## Step 2: type scale

1. **Choose the pairing** from [`../font-pairings.md`](../font-pairings.md), or propose a new one with the written justification every entry there carries. The direction narrows the class (high-contrast serif, grotesque, quiet sans); the synthesis and the brand pick the specific faces. Check the pairing against the last projects in the project memory ([`../../core/project-memory.md`](../../core/project-memory.md)): reaching for the same pairing as the previous two projects is a decision that must be made on purpose, with the reason written down, or not made.
2. **Set the ratio.** 1.25 by default. 1.333 where the direction is editorial or luxury and the content has the substance to carry the distance. Below 1.25 never; above 1.333 only with a decision-log reason and a display face that holds up at the resulting sizes.
3. **Derive the sizes from the base.** Body is 1 rem. Each step multiplies by the ratio: small divides once, h4 multiplies once, and so on up to display. Round to three decimals, as the default file does. The `micro` size stays off-scale by design, for labels and table meta only.
4. **Set line heights and letter spacing by role**, following the default file's structure: display tightest, body at 1.6, tracking only on uppercase labels and slightly negative on display and headings. Change a value only where the chosen faces demand it (a face with a large x-height often wants body line height at 1.55; record the measurement that showed it).
5. **Fix the measure.** 65ch default, inside the 45 to 75 character band, recorded as the `prose` token. Publications with short-form content may set 60ch; documentation may set 70ch. The number is written down so validation can measure against it.

## Step 3: spacing

The 4 px scale and its step relationships are the system's spine and are copied unchanged. What the project decides is rhythm:

- **Container per page type:** `content` by default, `prose` for articles, `wide` only for the page types that earn it (product grids, galleries, dashboards), `narrow` for focused tasks like checkout and application forms. The assignment is written into the components-needed list.
- **Section rhythm:** which of `section-sm`, `section`, and `section-lg` each template uses, and the rule that section padding halves below the `md` breakpoint. A project may decide that its pages use only two of the three steps; it may not invent a fourth.
- **Gutter behavior** at the smallest widths, if the direction demands density (brutalist projects sometimes run a 1 rem gutter below `sm`; the default file already allows exactly this).

Any urge toward an off-scale spacing value is treated as a layout problem to solve, not a token to add.

## Step 4: radius

One posture per project, from the radius rules in [`../README.md`](../README.md): mostly sharp, mostly soft, or deliberately mixed by component class. The direction usually settles it (sharp for luxury editorial, Swiss, brutalist, architectural; a chosen signature, pill or sharp, for expressive contemporary). The decision is one line in the decision log naming the posture and the component classes it covers. The token values themselves (0, 2, 4, 8, 12, full) do not change; what changes is which steps the project's components are allowed to spend.

## Step 5: shadow

- **Retint** every shadow value with the project's neutral hue, following the default file's pattern: the shadow color is the neutral 900 at low alpha, never pure black. When the neutral temperature changed in step 1a, the shadows change with it, or the site will look like two projects.
- **Set the ceiling.** Most projects ship with `md` as the largest working shadow; `lg` is reserved for modals and sticky headers, `xl` needs a written reason. Directions that refuse elevation (architectural minimalism, brutalist, luxury editorial) record the ceiling as `none` or the hard offset treatment, and components are then built to borders instead.
- **Rebuild the focus shadow** from the new `focus-ring` role: 2 px of the background the element sits on, then 2 px of focus-ring color. If the project has dark surfaces, the dark variant is written now, not discovered in QA.

## Writing the result

1. **Copy both default token files into the project.** The project owns its values from this moment.
2. **Write `tokens.json` first.** It is the source of truth for tools, platform modules, and validation. Every replaced ramp carries a `$description` naming its source, in the style of the default file. Values without a source recorded are treated in review as unfinished work.
3. **Write `tokens.css` to match, value for value.** Role for role, step for step. The two files are committed together, in the same commit, always. A project whose CSS and JSON disagree has one token file too many and no source of truth.
4. **Record the freeze.** The decision log entry for Phase 5 names: the palette sources, the pairing and ratio, the radius posture, the shadow ceiling, the measured contrast table, and the version of the design system the project froze at.
5. **Check the pair.** Before the freeze is declared, run the project validator ([`../../tools/project-validator/README.md`](../../tools/project-validator/README.md)) or compare the two files by hand. After the freeze, any change goes through a decision-log entry naming what changed and why, per the freeze rule in [`../README.md`](../README.md).

## What token generation never does

- It never copies the default palette's values into a project and calls the job done. The default file is a structure and a worked example, not a brand.
- It never invents new role names or scale steps to accommodate one page. A genuine gap is fixed in the design system first, then inherited, per the maintenance rules in [`../README.md`](../README.md).
- It never derives values from another website's stylesheet. References inform the synthesis; the brand supplies the values. A palette lifted from a reference site is copying, and the originality check ([`../../qa/originality/README.md`](../../qa/originality/README.md)) is built to catch it.
- It never skips the contrast table because the colors look fine. Looking fine is how a 3.8:1 body text ships.
