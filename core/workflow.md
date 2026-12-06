# The creation workflow

Fourteen phases. Each phase has an entry condition and an exit artifact. Skipping a phase does not save time; it moves the cost into the QA phase, where fixes are expensive.

## Phase 1: Understand the project

Entry: a client or a brief. Work: complete `core/reference-intake.md`. Exit: the filled intake, the identity sentence, and the success measures for the first ninety days.

## Phase 2: Collect references

Entry: intake complete. Work: gather two to five reference sites and one anti-reference, with the client's specific likes recorded per site. Exit: the reference list. No list, no Phase 3.

## Phase 3: Analyze the references

Entry: reference list. Work: one worksheet per reference using `core/reference-analysis.md`, then the synthesis (convergences, divergences, the gap, borrow list, avoid list). Exit: the synthesis document. This is the design's evidence base.

## Phase 4: Define the visual direction

Entry: synthesis. Work: choose the direction the evidence supports: editorial, product-led, photographic, typographic, playful, luxury, industrial, or a deliberate hybrid. Name the layout signatures (the two or three compositional moves this site will be recognized by). Exit: a one-page direction statement added to the decision log.

## Phase 5: Establish the design system

Entry: direction statement. Work: adapt the tokens in `design-system/tokens/` to the brand: palette from the brand's world, type pairing from `design-system/font-pairings.md`, spacing and radius scales, component variants needed. Exit: the project's token file and a components-needed list. Tokens are now frozen for the build; changing them later requires a decision-log entry.

## Phase 6: Select the platform

Entry: tokens set, plus the intake's constraints. Work: choose from the ten modules in `platforms/`. The deciding factors are content management needs, commerce requirements, who maintains the site, integrations, and budget, in that order. Aesthetics never decide the platform; every platform here can carry every direction. Exit: the platform choice recorded with reasons, and the platform module's checklist copied into the project folder.

## Phase 7: Generate the project structure

Entry: platform chosen. Work: scaffold exactly the structure the platform module specifies, including required metadata files, configuration, and asset folders. Exit: an empty but valid project that builds or previews cleanly on the platform.

## Phase 8: Develop pages and components

Entry: valid scaffold. Work: build pages from `templates/pages/` adapted to the direction, components per `design-system/components/`, interactions from `patterns/`. Real content from the start, at real lengths. Exit: all launch pages present with real content.

## Phase 9: Implement responsive behavior

Entry: pages built. Work: apply the breakpoints from the token set. Check every page at small, medium, and large widths. Tables, galleries, and navigation get explicit mobile treatments from `patterns/`, not default stacking. Exit: no page overflows, clips, or strands its primary action at any width.

## Phase 10: Implement interactions and functionality

Entry: responsive pages. Work: forms with validation and states, search, filtering, cart or booking flows, menus. Every interactive element gets its full state set: default, hover, focus, active, disabled, loading, error, success, empty. Exit: every flow completable end to end, including its failure paths.

## Phase 11: Optimize SEO, accessibility, performance

Entry: working site. Work: metadata and structured data per page type, heading hierarchy audit, alt text, keyboard paths, focus visibility, contrast verification, image sizing and formats, font loading, and the platform module's performance notes. Exit: the technical checklist in `qa/technical-checklist.md` passes.

## Phase 12: Run quality checks

Entry: optimized site. Work: run `python3 scripts/check_all.py` against the project, then complete `qa/anti-slop-checklist.md`, `qa/visual-checklist.md`, and `qa/content-checklist.md` by hand, including the five tests from `core/anti-ai-slop.md`. Exit: a completed QA record with scores.

## Phase 13: Fix identified issues

Entry: QA record. Work: fix in priority order: identity failures first, then usability, then polish. Re-run the failed checks only, plus the swap test on any page whose layout changed. Exit: all checks pass.

## Phase 14: Deliver

Entry: QA passed. Work: package the complete project per the platform module's delivery rules, with a short handover document: what was built, the decision log, the QA record, how to update content, and what to watch. Exit: the client can run, edit, and extend the site without the builder in the room.

## Adapting the workflow

- **Small landing page:** phases compress but none disappear. The intake fits on one page; the analysis still happens; QA still runs.
- **Redesign:** Phase 1 adds an audit of the current site using the same fifteen dimensions as the reference worksheet, and the avoid list usually writes itself.
- **Template or theme for sale:** Phase 6 also applies the platform module's marketplace requirements, and Phase 8 builds the demo content set the marketplace expects.
