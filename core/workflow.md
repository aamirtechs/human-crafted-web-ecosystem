# The creation workflow

Fourteen phases. Each phase has an entry condition and an exit artifact. Skipping a phase does not save time; it moves the cost into the QA phase, where fixes are expensive.

Six of the phases end at an approval gate, listed at the end of this document. A gate is a recorded decision by a named person, not a document existing. Work past a gate does not begin until the gate is passed.

## Phase 1: Understand the project

Entry: a client or a brief. Work: complete `core/reference-intake.md`, and analyze the brand itself with `intelligence/brand-analysis/`. Exit: a completed brand and project intake containing, at minimum: business identity, industry, and history; target audiences and their needs; products or services and differentiators; brand personality, tone, and positioning; geography and relevant cultural context; competitors and market position; business goals and the visitor actions that serve them; required pages, features, and integrations; the content, imagery, and brand assets actually available; and technical, budget, and maintenance constraints. The intake separates known facts from information still unknown, and missing brand facts are recorded as unknown, never invented. The identity sentence is derived from this information, not written to fill a field. Exit also includes the success measures for the first ninety days. **Gate 1: brand and project understanding confirmed.**

## Phase 2: Collect references

Entry: intake complete. Work: gather two to five reference sites and one anti-reference, with the client's specific likes recorded per site. Exit: the reference list. No list, no Phase 3.

## Phase 3: Analyze the references

Entry: reference list. Work: one worksheet per reference using `core/reference-analysis.md`, then the synthesis (convergences, divergences, the gap, borrow list, avoid list) under `intelligence/design-synthesis/`, with conflicts settled by its conflict resolution framework. Every significant observation carries its evidence classification from `intelligence/reference-intelligence/evidence-tracking.md`: observed, inferred, or unknown. An inferred font, color, measurement, or behavior is never presented as observed, and an unknown is recorded as unknown with the path that would verify it. Exit: the synthesis document, with borrow and avoid decisions an auditor can trace to classified evidence. This is the design's evidence base. **Gate 2: reference analysis complete.**

## Phase 4: Define the visual direction

Entry: synthesis. Work: translate the brand intake and the synthesis into a concrete creative direction with the engine in `intelligence/creative-direction/`. The direction specifies: brand personality and the intended visitor feeling; the selected visual territory and its rationale; typography and color direction; composition strategy and the layout signatures (the two or three compositional moves this site will be recognized by); photography and image treatment; interaction and motion direction; what will be borrowed, adapted, and deliberately avoided; and how the direction differs from the references it learned from. Exit: a complete creative direction brief, reviewed and approved by the client, with feedback, revisions, and the approval itself recorded in the decision log. No token generation or visual implementation begins before this approval. If approval is withheld, Phase 4 is revised and resubmitted; the rejection and its reasons are recorded, not argued around. **Gate 3: creative direction approved.**

## Phase 5: Establish the design system

Entry: approved direction brief. Work: generate the project's tokens under the rules in `design-system/token-generation/`: semantic color tokens, a defined typography scale and font weights, a consistent spacing scale, responsive grid definitions, container widths, breakpoint strategy, radius rules by component class, elevation and shadow rules, and motion tokens. The minimum token set is all of the above; a project does not proceed with a partial set. Any custom value outside the scales is recorded in the decision record with its reason, or it does not ship. Exit: the project's token file, validated against the generation rules and checked for internal consistency per `design-system/design-validation/`, plus a components-needed list. Components use the approved tokens; arbitrary values introduced at component stage are defects. Tokens are now frozen for the build; changing them later requires a decision-log entry.

## Phase 6: Select the platform

Entry: tokens set, plus the intake's constraints. Work: choose from the ten modules in `platforms/`, using the capability matrix in `platforms/compatibility-matrix/`. The deciding factors are content management needs, commerce requirements, who maintains the site, integrations, and budget, in that order. Aesthetics never decide the platform, but feasibility can veto one: a direction may be possible on a platform in principle and impractical or disproportionately expensive on it in fact. Run the feasibility check in `intelligence/design-feasibility/` against the approved direction: platform limitations, browser compatibility, performance, accessibility, asset availability, interaction complexity, and maintenance cost. Where the platform cannot support part of the approved direction, record the adaptation (an alternative that preserves the visual intent, per the feasibility method) and obtain the client's approval for any material compromise before building. Exit: the platform decision recorded with reasons, feasibility findings, known limitations, agreed adaptations, and the platform module's checklist copied into the project folder. **Gate 4: design system and platform validated.**

## Phase 7: Generate the project structure

Entry: platform chosen. Work: scaffold exactly the structure the platform module specifies, including required metadata files, configuration, and asset folders. Exit: an empty but valid project that builds or previews cleanly on the platform.

## Phase 8: Develop pages and components

Entry: valid scaffold, plus the page inventory. Before building, the inventory records every launch page: name and purpose; target audience and visitor intent; required sections and content; primary and secondary actions; the components and interactions it uses; SEO requirements; and responsive considerations. A page is built only from its inventory entry. Work: build pages from `templates/pages/` adapted to the direction, compositions from `design-system/compositions/`, components per `design-system/components/`, interactions from `patterns/`. Real content from the start, at real lengths; missing information is identified as missing, never fabricated. Exit: every page in the inventory implemented with its intended sections, real content, functional actions, metadata, and its page-level acceptance criteria satisfied. A page that exists and contains text but does not fulfill its visitor task is not complete.

## Phase 9: Implement responsive behavior

Entry: pages built. Work: apply the breakpoints from the token set. Review desktop, tablet, and mobile as three separate design targets under `qa/responsive-quality.md`, not as one layout at three sizes. Check every page at small, medium, and large widths for technical fit and for visual quality: typography hierarchy and readability, image crops and focal points, section order and composition, navigation usability, touch-target sizes, content density and spacing, and mobile-specific visual identity. Tables, galleries, and navigation get explicit mobile treatments from `patterns/`, not default stacking. Record screenshot evidence of the review per page and width band, using `tools/screenshot-capture/`. Exit: no page overflows, clips, or strands its primary action at any width, and each viewport has an intentional composition. Mobile must not be a compressed copy of desktop.

## Phase 10: Implement interactions and functionality

Entry: responsive pages. Work: forms with validation and states, search, filtering, cart or booking flows, menus. Every interactive element gets its full state set: default, hover, focus, active, disabled, loading, error, success, empty. Exit: every flow completable end to end, including its failure paths. **Gate 5: pages and responsive implementation reviewed** against the page inventory, with all pages, functionality, and responsive layouts confirmed complete.

## Phase 11: Optimize SEO, accessibility, performance

Entry: working site. Work: metadata and structured data per page type, heading hierarchy audit, alt text, keyboard paths, focus visibility, contrast verification, image sizing and formats, font loading, and the platform module's performance notes. Exit: the technical checklist in `qa/technical-checklist.md` passes.

## Phase 12: Run quality checks

Entry: optimized site. Work: run the automated checks (the project validator in `tools/project-validator/` for a built project; `python3 scripts/check_all.py` when the target is this repository), then complete `qa/anti-slop-checklist.md`, `qa/visual-checklist.md`, and `qa/content-checklist.md` by hand, plus the engine protocols in `qa/` (visual regression, accessibility, responsive testing, performance, content quality, originality). Apply all ten tests from `core/anti-ai-slop.md`: squint, swap, source, read-aloud, removal, repetition, mobile, interaction, accessibility, and evidence. Automated results and human review are recorded as separate lists; a passing script is not evidence of visual originality or brand identity, and is never presented as such. Every finding is graded Critical, Major, or Minor under `qa/scoring-rubric.md`. Exit: a completed QA record with the evidence, the per-test results, severity grades, and a clear pass or fail decision. Critical and Major findings block approval and delivery.

## Phase 13: Fix identified issues

Entry: QA record. Work: fix in priority order: identity failures first, then usability, then polish. Resolve Critical and Major findings before delivery. Re-run the affected automated checks and repeat the relevant manual tests after every change, and revalidate responsive behavior and visual quality on every affected page, not only the page that was edited. Exit: all required checks pass, Critical and Major findings are closed, and the final QA record is approved. **Gate 6: quality approval.**

## Phase 14: Deliver

Entry: QA passed. Work: package the complete project per the platform module's delivery rules, with a short handover document: what was built, the decision log, the QA record, how to update content, and what to watch. When the deliverable is a theme (for the client's own use or for sale), it ships to the premium package standard in `packaging/`: complete contents, demo content, a fully wired settings backend, shipped documentation, and the package release check in `packaging/package-qa.md` passed and recorded. Exit: the client can run, edit, and extend the site without the builder in the room.

## Approval gates

A gate is a recorded decision: who approved, what they approved, and when, stored in the project decision log. Passing a gate on the strength of a document merely existing is the failure this section exists to prevent.

| Gate | After | What is confirmed | Who approves |
| --- | --- | --- | --- |
| Gate 1: Brand and project understanding | Phase 1 | Identity, audience, goals, content, assets, and constraints are sufficiently understood, with unknowns listed as unknowns | Project lead, with the client where facts are the client's |
| Gate 2: Reference analysis complete | Phase 3 | Every reference is analyzed and the synthesis holds evidence-based borrow and avoid decisions, with observations classified | Project lead |
| Gate 3: Creative direction approved | Phase 4 | The client approves the creative direction brief. No tokens or implementation before this gate | The client |
| Gate 4: Design system and platform validated | Phase 6 | Tokens validated, components-needed list complete, platform suitable, feasibility findings and adaptations recorded and approved | Project lead; the client for material compromises |
| Gate 5: Pages and responsive implementation reviewed | Phase 10 | All inventory pages, functionality, and responsive layouts are complete against their acceptance criteria | Project lead |
| Gate 6: Quality approval | Phase 13 | Critical and Major findings closed, all ten tests passed, QA evidence recorded | Project lead |

A rejected gate returns the work to its phase. The rejection, its reasons, and the revision are recorded. A gate that is skipped is recorded as skipped, with the name of whoever accepted that risk; it is never silently absent from the record.

## Adapting the workflow

- **Small landing page:** phases compress but none disappear. The intake fits on one page; the analysis still happens; QA still runs.
- **Redesign:** Phase 1 adds an audit of the current site using the same fifteen dimensions as the reference worksheet, and the avoid list usually writes itself.
- **Template or theme for sale:** Phase 6 also applies the platform module's marketplace requirements, and Phase 8 builds the demo content set the marketplace expects.
