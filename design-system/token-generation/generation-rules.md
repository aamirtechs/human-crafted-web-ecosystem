# Token generation rules

These are the rules a project's token set must obey when it is generated. The step-by-step derivation procedure, which takes a synthesis brief and a chosen direction and produces the values, is in [README.md](README.md) in this folder. This file is the rulebook that procedure answers to. The default token set in [../tokens/tokens.json](../tokens/tokens.json) follows every rule here; a generated project set is checked against this file during design validation, and any violation that is not a recorded custom value is a defect.

## Rule 1: The typography scale is derived from a stated ratio

- **State the ratio before the values.** A generated scale names its ratio (1.25 major third, 1.333 perfect fourth, or another stated value) and its base size, 1rem by default. Every size in the scale is the base multiplied by the ratio the stated number of times, rounded to three decimal places. A size that cannot be reproduced from the ratio and the base does not belong in the scale.
- **Steps are named by role, never by appearance.** The roles are fixed: display, h1, h2, h3, h4, body, small, micro. A project may leave a role unused, but it may not rename roles or invent parallel ones ("h2-alt", "big-text"), because components and compositions across the system refer to roles.
- **Ratio choice follows content weight.** 1.25 suits text-heavy and corporate work, where steps must be distinguishable without drama. 1.333 suits editorial projects. 1.5 is permitted only for poster-like systems with few text roles, because at 1.5 the middle steps separate so far that body-adjacent roles become hard to place. The chosen ratio and its reason are recorded.
- **A step may be skipped, under conditions.** Skipping means a role maps to a neighboring step (h4 renders at the h3 step's value is not a skip; h4 omitted from the file with h3 and body adjacent is). A step may be skipped only when two adjacent steps would be indistinguishable in real use, for example display and h1 in a project with no poster-scale headlines. The skipped role is omitted from the token file entirely, components fall back to the next surviving role, and the skip is recorded. Inventing an intermediate value between two steps to soften the gap is prohibited: that is how scales dissolve.
- **Line height and letter spacing are generated with the scale, not after it.** Each role carries its line height (display tightest, body loosest; the defaults run 1.05, 1.15, 1.3, 1.5, 1.6 by role size). Display and heading roles may carry negative letter spacing; body letter spacing is always 0; positive tracking is reserved for the overline micro label role. A size without its paired line height is an incomplete token.
- **Two families maximum, plus mono.** Display and body families, and a mono for data and code. Weights are limited to the ones the project actually loads, named by role (regular, medium, semibold, bold), never by number alone in component code.

## Rule 2: Spacing comes from one base unit

- **One base unit, stated.** The default is 4px (0.25rem). Every spacing value in the system is a whole multiple of the base unit. There are no exceptions inside the token file.
- **Steps are numbered, and components use steps.** Steps run 0 to 10 in the default set, with named section tokens (`section-sm`, `section`, `section-lg`) derived from the same scale for vertical pacing between sections. Components and compositions consume step names, never raw values.
- **The scale grows by need at the top, never by insertion in the middle.** If section pacing needs more room, the section tokens grow; inserting a step between 4 and 5 renumbers the project's whole visual rhythm and is prohibited after generation.
- **Off-scale needs indict the layout, not the scale.** When a layout seems to need a value between steps, the layout changes: different step, different structure. This rule is what keeps ten pages from drifting into ten slightly different spacings. The only escape is the custom value rule below.

## Rule 3: Color tokens are semantic at the point of use

- **Two layers, strictly separated.** The palette layer holds ramps named by their hue family and step (primary 600, neutral 200, accent 500). The role layer holds aliases named by function: bg, bg-subtle, surface, surface-sunken, text, text-secondary, text-muted, text-inverse, border, border-strong, action, action-hover, action-active, focus-ring. Components, compositions, and page code consume role tokens only. A component that names a ramp step has broken the layer rule, because a rebrand then requires hunting through components instead of redefining aliases in one place.
- **Role names never contain hue names.** There is no `text-blue` or `bg-warm-gray` at the role layer. The moment a role name describes a color instead of a job, the alias stops being portable and dark mode becomes a second palette instead of a redefinition.
- **Every text role is generated with its verified backgrounds.** At generation time, each text role lists the background roles it will sit on, and the pairings are checked: 4.5:1 for body-size text, 3:1 for large text and the focus ring against adjacent colors. A pairing that fails is fixed at generation, by moving a ramp step, never discovered in QA.
- **State colors come as a set of four roles.** Each state (success, warning, danger, info) generates base, bg, border, and text together, with the text role verified against its own bg. State colors are never used decoratively, and chart colors never borrow them, because red and green already mean something.
- **The accent is rationed by rule.** One accent ramp. The accent marks the single most important element in a viewport and small signals (current nav item, a date stamp, the recommended option in a comparison). If a generated design shows the accent in more than roughly one place per viewport, generation has failed, not taste.
- **Dark mode redefines the role layer.** The ramps stay; the aliases point at different steps. A project that generates a second, unrelated dark palette has doubled its maintenance and broken the layer rule.

## Rule 4: The grid is defined per breakpoint band

- **Each band states four things:** column count, gutter, page margin, and the container widths in force. The working default is 4 columns on small screens, 8 at the md band, 12 from lg up; gutters and margins come from the spacing scale.
- **Container widths are tokens, not habits.** Prose (45rem in the defaults) for reading measure, narrow, content as the default page container, wide for product grids, galleries, and data sections that genuinely need the room. A composition states which container it runs in; a section that silently uses a fifth width has created a custom value.
- **The gutter is a floor, not a target.** Page padding never drops below the gutter token at any width, including below the smallest breakpoint.

## Rule 5: Radius is assigned by component class, once

- **One table, decided at generation.** Inputs and buttons take the small step, cards and modals the medium step, true pills (badges, tags, avatars, toggle tracks) take full. Images inherit the radius class of their container. The table is written into the project's token notes and does not change per page.
- **0 is a legitimate value.** Sharp corners are a design position, often the more distinctive one; a direction that calls for them sets the class values to none and the rule still holds, because the rule is the table, not the rounding.
- **No component carries a private radius.** A radius that appears in one component and nowhere in the table is a custom value and follows the custom value rule.

## Rule 6: Elevation is a small fixed set with named purposes

- **The levels are fixed:** none, xs, sm, md, lg, xl, plus the focus ring, which is built as a shadow so it survives clipping. A project generates values for these levels; it does not add levels between them.
- **Each level has a purpose, stated at generation.** Resting elements: none or xs. Dropdowns and popovers: md. Modals and sticky headers: lg. xl exists for the rare large overlay and requires a reason recorded in the design decision record.
- **A shadow means the element floats.** Elements that do not float get a border, not a shadow. A grid of resting cards with md shadows has confused decoration with elevation, which is the radius-and-shadow inflation failure the anti-slop standard names.
- **Shadows are tinted, never pure black.** The shadow color derives from the palette's neutral ramp hue at low alpha, so elevation light matches the project's world.

## Rule 7: Breakpoints are content-led and stated as bands

- **A breakpoint exists where a layout breaks, not where a device sits.** Device widths are a starting survey, never the justification. The justification is a composition that stops working: the editorial split whose measure collapses, the comparison whose columns crowd.
- **The standard bands are the default vocabulary:** sm 40rem, md 48rem, lg 64rem, xl 80rem, 2xl 96rem, in rem so they respect user font-size settings. Mobile-first: base styles are the small-screen design, and min-width queries add room.
- **A project may add or drop a band, with a reason.** Dropping xl and 2xl on a site that caps at the wide container is normal. Adding a band is permitted when a specific composition needs it, and the composition that needed it is named in the record.
- **Every composition states its behavior per band** at the time it is chosen for a page, following the mobile behavior notes in the [compositions library](../compositions/README.md). A composition with no stated small-screen behavior has not been chosen yet.

## Rule 8: Motion is tokenized by purpose

- **Durations by purpose, three values:** fast (120ms) for micro state changes, the default (200ms) for standard transitions, slow (320ms) for larger movements. Components consume duration tokens; a hard-coded duration in a component is a custom value.
- **Easing by direction.** Elements entering or settling use the decelerating ease; elements leaving use a faster, plainer ease at the fast duration. One easing token per direction, project-wide.
- **Reduced motion is defined at generation, not patched later.** Every animation names its behavior under `prefers-reduced-motion` in the same decision that creates it: remove the movement, keep the state change. An animation with no reduced-motion behavior is incomplete and does not ship.
- **Duration above slow needs a reason.** Anything longer than the slow token is a performance, not an interface transition, and it is recorded in the design decision record with its justification.

## The custom value rule

A custom value is any value used in a project that is not in its generated token set: an intermediate type size, an off-scale spacing, a one-off radius, a private shadow, an unlisted duration, an extra container width. Custom values are sometimes right. A drop cap, a hero treatment, a single oversized numeral may genuinely need one.

The rule is absolute: **a custom value must be recorded in the project's design decision record, with the value, where it is used, and its reason, or it does not ship.** An unrecorded custom value found in design validation is a defect and is removed or tokenized, at the designer's choice, but it is never simply left.

One corollary: if the same custom value appears in three places, it has stopped being custom. It is absorbed into the token set as a proper token, the record is updated, and the three uses are pointed at the token. This is how the system grows without dissolving.

## Internal consistency checklist for a generated token set

Run before the token set is handed to the build. Every item must pass or carry a recorded custom value.

- [ ] The type ratio and base are stated, and every font size in the file can be reproduced from them.
- [ ] Every type role has its paired line height, and letter spacing follows the role rules (body at 0, tracking only on the overline role).
- [ ] Font families number two plus mono at most, and every named weight is actually loaded.
- [ ] Every spacing value is a whole multiple of the stated base unit, and section pacing tokens derive from the same scale.
- [ ] Every color a component can reference resolves to a role token; no ramp step is referenced outside the palette layer.
- [ ] Every text role lists its verified backgrounds, and all pairings meet 4.5:1 (body) or 3:1 (large text, focus ring).
- [ ] Each state color exists as the full set of four roles, with text verified against its own bg.
- [ ] The grid is defined for every band in use: columns, gutter, margin, container widths.
- [ ] The radius table covers every component class in the project, and no component carries a private radius.
- [ ] Shadow levels in use match their stated purposes; xl, if present, has its recorded reason.
- [ ] Breakpoints in use are the standard bands or carry a recorded reason; every chosen composition has stated behavior per band.
- [ ] All durations and easings in components resolve to motion tokens, and every animation has a defined reduced-motion behavior.
- [ ] Every custom value in the project appears in the design decision record with its reason.
- [ ] The token file and the generated CSS variables are in sync, value for value.
