# The design system

This folder is the shared visual language for every project built with this repository. It has three parts:

- `tokens/` holds the values: color, type, spacing, containers, breakpoints, borders, radius, shadows, motion, stacking. The same values live in `tokens.json` (for tools and platform modules that consume structured data) and `tokens.css` (for direct use in a browser). The two files must match exactly. Change a value in one, change it in the other, in the same commit.
- `font-pairings.md` holds the approved typeface pairings and the reasoning behind each.
- `components/` holds one specification per component. Specs describe behavior, states, spacing, and accessibility. They are platform-neutral on purpose: the platform modules in `platforms/` translate them into WordPress templates, Shopify sections, Next.js components, and so on.

## How tokens work

Tokens are named values with a job. Components reference roles and scale steps, never raw numbers or hex codes typed inline. A button does not say "background #264F8C". It says "background: action". When the brand changes, the value behind the role changes and every button follows.

Three layers, in order of how often they change:

1. **Ramps.** The raw material: neutral 50 to 950, primary 50 to 950, accent 100 to 700, and the semantic state colors. Ramps change only when the palette itself is replaced.
2. **Roles.** Aliases that say what a value is for: `text`, `text-secondary`, `bg`, `surface`, `border`, `action`, `action-hover`. Components consume roles. A dark-mode project redefines the roles against the same ramps instead of building a second palette.
3. **Component values.** Where a component needs a fixed decision (button height, input padding, card padding), the component spec states it in spacing tokens. Those decisions live in the spec, not in a fourth token layer, so they stay visible and debatable.

## Phase 5: adapting the system to a project

Tokens are established in Phase 5 of the workflow in `core/workflow.md`, after the visual direction is set in Phase 4 and before the platform is chosen in Phase 6. The exit artifact is the project's own token file plus a components-needed list. The work, in order:

1. **Copy the token files into the project.** Both of them. The project now owns its values.
2. **Replace the palette from the brand's world.** The neutral ramp usually survives with a temperature adjustment (warmer for food, hospitality, craft; cooler for finance, logistics, clinical work). The primary comes from the brand's materials, place, or product, per Principle 4 of `core/design-philosophy.md`. The accent is chosen last and used least. Record the source of each color in the decision log. "It looked nice" is not a source.
3. **Choose the type pairing** from `font-pairings.md`, or propose a new one with the same written justification each entry there carries. Set the scale ratio: 1.25 by default, 1.333 for editorial projects that need more distance between headline and body. Keep the role names.
4. **Confirm the radius posture.** Pick the project's default corner treatment (see the radius rules below) and write it in the decision log. A project is mostly sharp, mostly soft, or deliberately mixed by component class. It is never random per component.
5. **List the components the project actually needs** from `components/`, and note any variants beyond the spec. Build only what is listed. A component built "just in case" becomes maintenance.
6. **Freeze.** After Phase 5, tokens change only through a decision-log entry that names what changed and why. Silent drift between pages is how a site starts to look assembled by different people, or by no one.

What does not change in Phase 5: the spacing scale relationships, the breakpoint set, the state set every interactive element must implement, and the accessibility requirements in the component specs. Those are the system's spine.

## The rules

### Accent restraint

The accent is a ration, not a color scheme. Working limits:

- One accent moment per viewport: the primary call to action, the current page indicator, a price, a date stamp. Pick which one the design spends it on.
- The accent never fills large areas. No accent backgrounds for sections, no accent body text, no accent gradients.
- If everything important is accented, nothing is. When a page seems to need the accent in five places, the hierarchy is broken upstream: fix the hierarchy, not the ration.
- Semantic colors are not accents. Success green does not become a brand color because a confirmation page looked cheerful.

### The radius system

Radius is a posture, set once per project:

- `xs` (2 px) and `sm` (4 px): inputs, buttons, badges with text, small interactive elements in a mostly sharp system.
- `md` (8 px): cards, dropdowns, modals in a standard system. This is the ceiling for large surfaces.
- `lg` (12 px): reserved for large media containers in soft systems only.
- `full`: true pills only. Avatars, toggle tracks, tag chips, and buttons in systems that have explicitly chosen pill buttons as a signature.
- `none` (0): a legitimate, often distinctive choice. Editorial, industrial, and luxury directions frequently run sharp.

The failure mode this prevents is radius inflation: every element rounded to 16 px or more until the interface looks molded from one piece of plastic. If two adjacent component classes use different radii, the spec must say why. Buttons and the cards they sit in are the pair most often mismatched by accident.

### Spacing rhythm

- Everything comes from the 4 px scale. Off-scale values in a stylesheet are treated as defects in review.
- Related elements sit closer than unrelated ones. Inside a component: steps 1 to 4. Between components in a section: steps 5 to 6. Between sections: `section-sm`, `section`, or `section-lg`. If a gap does not express a relationship, it is noise.
- Section padding halves below the `md` breakpoint. It does not shrink gradually at every width; one deliberate step keeps the rhythm legible.
- One element per viewport is the loudest. Space is how the page says so: the loudest element gets the most air around it, not the biggest font by default.
- Vertical rhythm: body text line height (1.6 on a 16 px base, a 25.6 px line) is the unit the eye feels even when it cannot name it. Headings and blocks should land on multiples of the spacing scale so the page reads as one composition, not stacked fragments.

### Shadows mean elevation

A shadow says "this floats above the page". Dropdowns, popovers, modals, and sticky headers float, so they get shadows. Cards sitting in a grid do not float; they get a hairline border and no shadow. Hover states do not add shadows to static content. Shadow color is tinted with the neutral ramp's hue, never pure black, and the scale tops out at `lg` for anything a project ships without a written reason.

### Type discipline

- Two families maximum, plus mono for data, prices in tables, and code.
- Headline sizes come only from the scale. A heading that needs to be "a bit bigger than h2" means the hierarchy is wrong, not that a new size exists.
- Body text measures between 45 and 75 characters. The `prose` container exists for this; use it for articles and long pages instead of letting text run the full content width.
- Tracking is for uppercase micro labels. Headline tracking is negative and small. Body tracking is zero.

### Motion discipline

Durations come from the tokens: 120 ms for exits and small state changes, 200 ms as the default, 320 ms for large surface changes. Anything longer needs a reason in the spec or the decision log. Every animation defines its `prefers-reduced-motion` behavior in the same breath: remove the movement, keep the state change.

## Maintaining this system

- When a project discovers a genuine gap (a state the spec missed, a token the scale needs), the fix lands here first, in the spec or the token file, and the project inherits it. Fixes that live only inside one project fork the system.
- Component specs change through the same review as code: what changed, which projects it affects, and whether the change is a correction or a new option.
- The changelog at the repository root records token and spec changes with versions, so a project can state which version of the system it froze at in Phase 5.
