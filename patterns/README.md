# The pattern library

Patterns are reusable interaction solutions: one recurring problem, specified once, with its anatomy, behavior, states, and accessibility requirements written down tightly enough to implement from. A pattern is bigger than a component (it may use several) and smaller than a page (it lives inside many).

## The patterns

### Navigation and structure

- [Navigation](navigation.md): the primary navigation bar: item order, current-section indication, what gets promoted to a button.
- [Mega menu](mega-menu.md): wide multi-column menus for deep catalogs and large product ranges.
- [Mobile menu](mobile-menu.md): navigation on small screens: drawer and full-screen variants, depth handling, how the primary action survives.
- [Dropdowns](dropdowns.md): menus and selects that open from a trigger: positioning, dismissal, keyboard model.

### Finding things

- [Search interface](search-interface.md): the search field, suggestions, submission, and how results announce themselves.
- [Filtering and sorting](filtering-sorting.md): filter controls, active filter chips, sort orders, and result counts that stay honest.

### Input

- [Forms and validation](forms-validation.md): form structure, validation timing, error placement, and submission behavior. Error wording and focus rules are specified in [error-states](error-states.md).

### Media and content display

- [Galleries](galleries.md): image sets with thumbnails, zoom, and keyboard access.
- [Carousels](carousels.md): horizontally moving content, with strict rules on autoplay and controls.
- [Tabs](tabs.md): tabbed panels with the full keyboard model and correct ARIA wiring.
- [Accordions](accordions.md): expanding sections, single and multiple open, with heading structure intact.

### Feedback and state

- [Scroll interactions](scroll-interactions.md): sticky headers, back-to-top, progress indicators, and what scroll may and may not trigger.
- [Micro-interactions](micro-interactions.md): small feedback loops: button press feedback, toggles, copy to clipboard, like and save actions, character counters.
- [Loading states](loading-states.md): skeletons, spinners, real progress, and optimistic UI, with the delay thresholds that decide which one appears.
- [Empty states](empty-states.md): first-run, no-results, and cleared-out states, each with its own action rules and example copy.
- [Error states](error-states.md): inline, form-level, region, and offline error presentation inside interfaces.
- [Confirmation states](confirmation-states.md): success feedback weighted by stakes, undo windows, and destructive-action confirmation.

### The system underneath

- [Motion](motion.md): the motion language for the whole library: duration scale, easing curves, choreography rules, and the reduced-motion contract. Every other pattern defers to it and does not invent its own timings.

## How patterns relate to templates and the design system

Three layers, each building on the one below:

1. **The design system** (`../design-system/`) supplies the values and the component specs: tokens for color, type, spacing, and motion, plus one specification per component. Patterns consume these; a pattern never introduces a raw duration, color, or spacing value of its own.
2. **Patterns (this folder)** supply the behavior. When a page needs search, filtering, a gallery, or an error state, the pattern file is the specification. Build the pattern once per product, correctly, and reuse it everywhere it appears.
3. **Templates** (`../templates/`) supply the page structures. A template names the patterns it uses (a product page names galleries, tabs, and confirmation states, for example) and arranges them into a page. Templates do not respecify pattern behavior; if a template and a pattern disagree, the pattern wins and the template gets fixed.

The practical consequence: a defect found in a pattern is fixed in the pattern file and inherited by every page that uses it. A fix made inside one page only is a fork, and forks are how a site starts to look assembled by different people.

## Writing a new pattern

Follow the structure of the existing files: Purpose, Use it when, Do not use it when, Anatomy, Behavior specification (with a Keyboard and focus subsection), States, Accessibility requirements, Performance notes, and The anti-pattern. Numbers are stated, not implied: durations in milliseconds, thresholds in seconds, counts as counts. Example copy is written for a plausible product and must say what happened and what to do next. Before adding a pattern, check it is not already a section of an existing one.
