# Advanced workflow: the intelligence and QA layers, phase by phase

`core/workflow.md` defines the fourteen phases every project runs. This document shows where the expansion modules attach to those phases: which module is used, which tool runs, and which new artifact each phase produces. Nothing here replaces a phase. Each addition either sharpens an existing exit artifact or adds one beside it.

Read `core/workflow.md` first. This is the wiring diagram, not a second workflow.

## The wiring at a glance

| Phase | Addition | New artifact |
| --- | --- | --- |
| 1. Understand | Project memory lookup | Prior-project notes section in the intake |
| 2. Collect references | Screenshot capture starts | Dated screenshot set per reference |
| 3. Analyze references | Reference intelligence and extraction | Design intelligence report per reference |
| 4. Define direction | Synthesis engine, design directions, creative direction | Synthesis worksheet, direction statement v2 |
| 5. Design system | Token generation, originality record opened | Token generation record, identity record (draft) |
| 6. Select platform | Compatibility matrix, version tracking | Platform fit note |
| 7. Structure | Platform validation, scaffold checks | Scaffold validation note |
| 8. Build pages | Content intelligence, asset intelligence | Copy deck checks, asset register |
| 9. Responsive | Responsive testing plan | Breakpoint test record |
| 10. Interactions | Motion and interaction observations | Interaction state record (additions) |
| 11. Optimize | Asset optimizer, accessibility tooling, platform validation | Optimization evidence set |
| 12. Quality checks | Visual QA engine, project validator, originality check | Visual QA report, originality comparison |
| 13. Fix issues | Regression captures | Before and after capture pair |
| 14. Deliver | Project memory write-back | Project memory entry, identity record (final) |

## Phase 1: Understand the project

The base workflow completes the intake in `core/reference-intake.md`. The advanced step is a memory lookup before the intake is finalized: read [core/project-memory.md](../../core/project-memory.md) and the identity records of past projects stored under [intelligence/design-originality](../../intelligence/design-originality/README.md). Note any past project in the same category, for the same client, or with a similar audience. Those notes go into the intake, because a direction that repeats a recent project is a risk identified at the cheapest possible moment.

Artifact added: a prior-project notes section in the intake, naming the records consulted, even when the answer is "none apply".

## Phase 2: Collect references

References are captured, not just bookmarked. For each reference URL, run [tools/screenshot-capture](../../tools/screenshot-capture/README.md) so the project owns a dated desktop and mobile record of what the site looked like when it was chosen. Sites change; the analysis in Phase 3 must point at the version the team actually studied.

Artifact added: one dated screenshot set per reference, stored with the project.

## Phase 3: Analyze the references

The worksheet in `core/reference-analysis.md` remains the human instrument. Reference intelligence gives it a measured base:

1. Run [tools/reference-analyzer](../../tools/reference-analyzer/README.md) on each reference URL. The JSON skeleton carries fonts, colors, heading outline, navigation, and images.
2. Start one design intelligence report per reference from [intelligence/reference-intelligence/report-template.md](../../intelligence/reference-intelligence/report-template.md). Paste the measured fields in as extracted, then complete the judgment sections (layout and grid, section breakdown, motion, strengths, weaknesses) from the screenshots and a live visit.
3. Record typography findings against [intelligence/typography-intelligence](../../intelligence/typography-intelligence/README.md) and color findings against [intelligence/color-intelligence](../../intelligence/color-intelligence/README.md), so recurring patterns across projects stay comparable.

Artifact added: one completed design intelligence report per reference, replacing the lone worksheet as the Phase 3 evidence base. The synthesis the base workflow requires is now produced in Phase 4 with the synthesis engine.

## Phase 4: Define the visual direction

This is where synthesis happens. Complete the [synthesis worksheet](../../intelligence/design-synthesis/synthesis-worksheet.md) from [intelligence/design-synthesis](../../intelligence/design-synthesis/README.md): for each design characteristic that matters (typography, navigation, color, product presentation, imagery, motion), name which reference teaches it and what this project takes from it. The output is a combination no single reference contains.

Then set the direction:

- Start from a named direction in [design-system/design-directions](../../design-system/design-directions/README.md) when one fits, and record where the project departs from it. Directions are reference points, not templates. A project may also define a new direction; write it up in the same format and add it to the library at delivery.
- Write the creative direction statement using [core/creative-direction.md](../../core/creative-direction.md): the identity sentence expanded into visual direction, typography personality, color philosophy, and layout personality.

Artifact added: the completed synthesis worksheet, and a direction statement that names its sources per characteristic.

## Phase 5: Establish the design system

Tokens are generated, not picked from memory. Follow [design-system/token-generation](../../design-system/token-generation/README.md): derive the palette from the brand material and the color findings, set the type scale from the typography findings, and record each token group's source. Then validate the set with [design-system/design-validation](../../design-system/design-validation/README.md) before the build starts (contrast pairs, scale steps, radius and spacing consistency).

Open the design identity record now, from [intelligence/design-originality/identity-record-template.md](../../intelligence/design-originality/identity-record-template.md): visual direction, typography personality, color philosophy, layout personality, hero composition, image treatment, component style, motion philosophy, brand personality. Fill the fields the direction and tokens already settle. The record is compared against past projects in Phase 12, and it can only be compared if it was written before the build drifted.

Artifacts added: a token generation record (sources per token group) and the draft identity record.

## Phase 6: Select the platform

The base workflow weighs content management, commerce, maintenance, integrations, and budget. The [platform compatibility matrix](../../platforms/compatibility-matrix/README.md) makes that weighing factual: check the project's required capabilities against each candidate platform's row (custom themes, CMS model, commerce model, custom components, deployment model) and record the result in a platform fit note. Check the chosen platform's current version and support window in [platforms/version-tracking](../../platforms/version-tracking/README.md), and note any deprecated API the project might have reached for.

Artifact added: a platform fit note in the decision log, with the matrix rows that decided it and the version facts checked.

## Phase 7: Generate the project structure

Scaffold per the platform module, as before, then run the scaffold checks in [platforms/validation](../../platforms/validation/README.md): required files present, configuration valid, no placeholder content in the scaffold, build or preview clean. Record the result instead of relying on "it opened fine".

Artifact added: a scaffold validation note in the project record.

## Phase 8: Develop pages and components

Two intelligence modules run alongside the build:

- **Content intelligence.** Draft copy against [intelligence/content-intelligence](../../intelligence/content-intelligence/README.md): brand voice, headline rules, microcopy, calls to action, navigation labels, error messages, and form instructions. Before copy is placed, run it through the [natural language quality gate](../../intelligence/content-intelligence/natural-language-quality-gate.md), which flags repeated phrases, inflated claims, generic headings, and punctuation habits. Findings are fixed in the copy deck, not in the templates.
- **Asset intelligence.** Open the asset register from [intelligence/asset-intelligence/asset-register-template.md](../../intelligence/asset-intelligence/asset-register-template.md) when the first image is chosen, not when the last one is missing. Every image, icon set, and font gets a row: source, license, treatment, sizes needed. Photography and illustration choices are recorded with reasons, per the module.

Artifacts added: a checked copy deck and a live asset register.

## Phase 9: Implement responsive behavior

Breakpoints come from the token set, as before. The addition is a written test plan from [qa/responsive-testing](../../qa/responsive-testing/README.md): the widths that matter for this project (at minimum the capture viewports, 390 and 1440, plus the token breakpoints), the pages tested at each, and the specific treatments tables, galleries, and navigation must show. Capture the key pages with screenshot-capture at both viewports as the record.

Artifact added: a breakpoint test record with captures.

## Phase 10: Implement interactions and functionality

State coverage is unchanged: default, hover, focus, active, disabled, loading, error, success, empty. The addition is observation discipline borrowed from reference intelligence: compare the built interactions against the motion and interaction notes in the design intelligence reports. Where the build borrows an interaction pattern from a reference, the decision log says so; where it invents one, the pattern is checked against `patterns/` for its keyboard and focus behavior.

Artifact added: interaction notes appended to the decision log, naming borrowed versus invented patterns.

## Phase 11: Optimize SEO, accessibility, performance

The technical checklist still gates this phase. The tooling layer adds evidence:

- Run [tools/asset-optimizer](../../tools/asset-optimizer/README.md) on the project's image folders. File the size comparison table as optimization evidence, and update the asset register with the delivered formats.
- Run the accessibility tooling described in [qa/accessibility](../../qa/accessibility/README.md) (axe-core on the key templates, plus manual keyboard and focus passes). Automated results and manual findings are recorded separately, per [quality-standards](../quality-standards/README.md).
- Run the platform specific checks in [platforms/validation](../../platforms/validation/README.md) for the chosen platform: build output, deployment requirements, and platform file completeness.
- Run Lighthouse per [qa/performance](../../qa/performance/README.md) and record scores with the budgets they were judged against.

Artifact added: an optimization evidence set (asset size table, accessibility results, platform validation result, performance scores).

## Phase 12: Run quality checks

The formal gate, now with the visual QA engine:

1. Run `scripts/check_all.py` and [tools/project-validator](../../tools/project-validator/README.md). Both results go in the QA record. Objective failures from either are blockers until fixed.
2. Capture the finished pages with screenshot-capture and run the [visual regression](../../qa/visual-regression/README.md) comparison against the Phase 9 captures and, for redesigns, the pre-build captures. Differences are listed as facts; a reviewer marks each as intended or a defect.
3. Run the content quality pass in [qa/content-quality](../../qa/content-quality/README.md), including a second run of the natural language quality gate on the final placed copy.
4. Run the originality comparison in [qa/originality](../../qa/originality/README.md): the project's identity record is compared field by field against recent identity records in project memory. Repeated hero compositions, repeated type personalities, or a repeated layout personality across consecutive projects are findings that need a decision log justification or a design change.
5. Complete the human checklists and the ten tests, as the base workflow requires, grading every finding Critical, Major, or Minor.

Artifacts added: a visual QA report (captures, differences, verdicts) and an originality comparison note, both filed in the QA record.

## Phase 13: Fix identified issues

Priority order is unchanged: identity failures, then usability, then polish. For any fix that changes layout or imagery, re-capture the affected pages and file the before and after pair with the fix note. A fix that cannot be seen in a capture is described in words in the record. Re-run the failed automated checks after the fix; do not re-run only by eye.

Artifact added: before and after capture pairs for visual fixes.

## Phase 14: Deliver

The handover package gains two items:

- **The final identity record**, completed to match what actually shipped, filed with the decision log. If the shipped design departed from the draft record, the record is corrected and the departure is noted. Memory built on drafts would mislead the next comparison.
- **A project memory entry** per [core/project-memory.md](../../core/project-memory.md): category, platform, direction, layout signatures, and the one lesson the next similar project should inherit. This entry is what Phase 1 of the next project reads.

If the project defined a new design direction, its write-up is added to [design-system/design-directions](../../design-system/design-directions/README.md) as part of delivery.

## When to skip additions

Small projects compress phases, per `core/workflow.md`, and the additions compress with them: a one-page site still gets screenshots of its references, a one-line platform fit note, and an identity record, because those three are what stop the next project from repeating this one. The full evidence sets are for full builds. What never compresses away is the split between measured facts and human judgment, and the Phase 12 gate itself.
