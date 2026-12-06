# Design feasibility

A creative direction can be right for the brand and still be wrong for the platform, the assets, or the people who will maintain the site. The feasibility check exists to find that out on paper. It runs once per project, after the [creative direction](../creative-direction/README.md) is set and the platform is chosen, and before any implementation begins. Its output is a written feasibility record. Every adaptation the check produces is agreed and recorded before the build starts, so an adaptation is a design decision, never a mid-build surprise discovered by the developer at midnight.

The check extends [platform validation](../../platforms/validation/README.md), which verifies a finished build against its platform. Feasibility runs the same knowledge in the opposite direction: before the build, it tests the design against what the platform, the browsers, the assets, and the maintainers can actually do.

## The seven evaluations

Each evaluation ends in one of three verdicts, defined below. Work through all seven, in this order; later evaluations assume the earlier ones are settled.

### 1. Platform limitations

Take every load-bearing element of the direction (hero composition, layout signatures, component patterns, motion philosophy) and check it against the [compatibility matrix](../../platforms/compatibility-matrix/README.md) first, then against the chosen platform's module for the detail behind the cell. The questions are concrete: does the platform's theme or editor layer permit this layout structure, this component behavior, this level of code access? Where the matrix says Limited, the module note for that cell decides the verdict. A direction that needs checkout control on a hosted platform, or server code on a builder platform, is not adapted; it is re-scoped, and that goes back to the client as a platform conversation, not a design tweak.

### 2. Browser compatibility

List the techniques the design depends on (grid features, container queries, view transitions, specific scroll behaviors, font features such as optical sizing) and check each against the browsers the audience actually uses, from the project's analytics or the category's norms. The rule is not "latest two versions of everything." The rule is: no technique may carry essential content or an essential interaction unless it works, or degrades to a complete and deliberate fallback, in the audience's real browser set. Decorative techniques may degrade freely. Essential ones may not degrade accidentally.

### 3. Performance implications

Estimate what the direction costs in weight and rendering before anything is built: total image weight implied by the photography direction at the planned sizes, font files implied by the typography direction (families multiplied by weights multiplied by subsets), script weight implied by the interaction philosophy, and the effect of the hero composition on the largest contentful paint. Compare the estimate against the project's performance budget in [qa/performance](../../qa/performance/README.md). A direction that only works with 4 MB of hero imagery on a mobile-first audience fails here, and it fails cheaply, which is the point of checking before the build.

### 4. Accessibility consequences

Check the direction's signatures against the [accessibility protocol](../../qa/accessibility/README.md) while they are still sentences in a brief: text over photography at the planned contrast, type sizes at the small end of the scale, motion that triggers on scroll, color used as the only carrier of meaning, dense data layouts. Some directions carry an accessibility cost that can be designed out at this stage for almost nothing (a scrim token behind hero text, a reduced-motion variant of the signature interaction) and at great expense after the build. A direction whose core signature cannot be made accessible at all receives a Not feasible verdict on this evaluation, whatever its other scores.

### 5. Asset availability

The photography and imagery direction from the synthesis brief and the project's art direction document is checked against reality: does the business have these photographs, can they be commissioned within the budget and schedule, or does the direction quietly assume stock that would violate the [asset intelligence](../asset-intelligence/README.md) rules on specificity? Count the actual slots the layouts need, page by page, and name the source for each: existing library, scheduled shoot, illustration commission, or a design that does not need the image. A direction with unnamed slots is not feasible yet; it is hopeful. This evaluation is where beautiful directions most often meet their real constraint, and meeting it here is what allows an honest alternative (see [alternatives](alternatives.md)) instead of a quiet downgrade during the build.

### 6. Interaction complexity

Score the interaction philosophy for build and test cost: how many distinct behaviors, how many depend on scroll position or device sensors, how many must work identically across the platform's editor output and hand-written code, and what each one does on touch, where hover does not exist. Complexity itself is not penalized. Unpriced complexity is. The evaluation passes when every behavior in the direction has a named fallback for touch and for reduced motion, and the total behavior count fits the build and QA budget the project actually has.

### 7. Maintenance cost

Name who maintains this site after launch, at what skill level, with how much time per month. Then check the direction against that person: can they add a page that looks native to the design, swap a hero image without breaking the composition, and update the content type that changes most often, using only the tools the platform gives them? A design whose layout signature requires a developer for routine content changes is a recurring cost the client did not agree to. Either the design adapts (a signature the editor can reproduce), the maintenance arrangement changes (a retainer, named and priced), or the client accepts the cost in writing. All three are legitimate outcomes. The illegitimate outcome is not asking.

## Verdicts

Each evaluation receives exactly one verdict:

- **Feasible as designed.** The direction passes this evaluation unchanged. No record beyond the verdict and one line of evidence.
- **Feasible with adaptation.** The direction survives, but a named element changes in a named way. The adaptation is written into the record in enough detail that the build can follow it without further interpretation, and the [alternatives method](alternatives.md) is used when the adaptation replaces a mechanism.
- **Not feasible.** The direction, or the element under evaluation, cannot be produced on this platform, for this audience, with these assets, or by these maintainers. A Not feasible verdict does not end the project; it returns the affected element to creative direction with the evidence attached, and the direction is revised and re-checked before build. What a Not feasible verdict may never do is be noted and built anyway.

One Not feasible verdict anywhere stops the start of implementation until it is resolved. Feasible with adaptation verdicts do not stop the build, because their adaptations are already agreed and recorded; that is the bargain the record represents.

## Output: the feasibility record

The record is a single document filed with the project in [project memory](../../core/project-memory.md), alongside the synthesis brief and the decision record. It contains:

- The direction and platform versions checked (direction statement date, platform and module versions, matrix compilation date)
- The seven evaluations, each with its verdict and its evidence in one to three lines
- Every agreed adaptation, stated as an instruction the build can follow
- Every Not feasible item, the element it returns to creative direction, and the resolution once direction is revised
- The names of who ran the check and who accepted the adaptations, with dates

The record is also the input to the [design originality](../design-originality/README.md) comparison at project close: adaptations forced by one platform tend to recur on the next project on the same platform, and the identity record should show whether the recurrence is a platform constraint (acceptable, documented) or a habit (repetition, to be challenged).

## When to re-run

The check runs in full once, before implementation. It runs again, scoped to the affected evaluations only, when: the platform changes, the direction is revised after a Not feasible verdict, a new signature component is introduced mid-project, or the maintenance arrangement changes hands. A design system that grows new components after launch re-runs evaluations 1, 4, and 7 for each new signature component before it ships.
