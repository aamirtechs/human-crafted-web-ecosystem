# Getting started: your first project with this system

This is a guided first run, from a client brief to a delivered site, using the repository the way it is meant to be used. It assumes you have a real project, however small. A one-page site for a local business is a good first run: small enough to finish, real enough to teach you where the system bites.

Before anything else, read two short files: `core/design-philosophy.md` and `core/anti-ai-slop.md`. Twenty minutes. Everything else in the repository is an application of those two documents, and the QA gate at the end will test whether you followed them.

## Time expectations

For a typical small business site (five to eight pages, no commerce), a first run through all fourteen phases takes roughly:

| Phase | Work | Typical time |
| --- | --- | --- |
| 1. Understand | Intake and identity sentence | 1 to 2 hours, plus client response time |
| 2. Collect references | Reference list with likes recorded | 1 hour of your time; often 2 to 3 days waiting on the client |
| 3. Analyze references | One worksheet per reference, then synthesis | 30 to 45 minutes per reference |
| 4. Visual direction | Direction statement and layout signatures | 1 to 2 hours |
| 5. Design system | Adapt tokens to the brand | 2 to 4 hours |
| 6. Platform | Choose and read the module | 30 minutes to choose; 1 hour to read the module properly |
| 7. Structure | Scaffold the project | 30 minutes to 2 hours, platform dependent |
| 8. Pages and components | The build | 2 to 5 days |
| 9. Responsive | Breakpoint pass on every page | Half a day |
| 10. Interactions | Forms, menus, flows, states | Half a day to 2 days |
| 11. Optimize | SEO, accessibility, performance | Half a day to 1 day |
| 12. QA | Script plus three human checklists | 2 to 4 hours |
| 13. Fixes | Work the failures | Half a day to 2 days, depending on what QA found |
| 14. Deliver | Package and handover document | 1 to 2 hours |

Experienced users compress phases 1 to 7 into a day or two. Nobody compresses Phase 12 to zero. If your schedule has no room for QA and fixes, the schedule is the problem, and it is cheaper to learn that now than at delivery.

## The run, step by step

### 1. Intake (Phase 1)

Open `core/reference-intake.md` and fill it in with the client. You need brand facts, not adjectives: audience, price position, geography, history, what success looks like in ninety days. End by writing the identity sentence, one sentence that says what this business is. The philosophy file has an example. If you cannot write the sentence, you do not yet know enough to design anything; ask more questions.

### 2 and 3. References and analysis (Phases 2 and 3)

Ask the client for two to five sites they admire and one they dislike. For each admired site, record what specifically they like. "It looks professional" is not usable; "the menu fits on one page and the photos look like the actual place" is.

Then work through `core/reference-analysis.md` once per reference: type, palette, layout, navigation, spacing, imagery, the rest of its fifteen dimensions. Finish with the synthesis: where the references agree, where they differ, the gap your site can occupy, a borrow list, and an avoid list. This synthesis is the evidence every later decision points back to. Keep it in the project folder.

If the client has no references, see `docs/faq.md`. It happens; there is a procedure.

### 4 and 5. Direction and tokens (Phases 4 and 5)

Name the direction the evidence supports (editorial, product-led, photographic, typographic, playful, luxury, industrial, or a hybrid) and write the one-page direction statement, including two or three layout signatures: the compositional moves this site will be recognized by.

Then adapt the tokens in `design-system/tokens/` to the brand. Palette from the brand's world, type pairing from `design-system/font-pairings.md` chosen for a stated reason, spacing and radius scales set once. Save the project's token file in the project folder. Tokens are now frozen; changing them later means a decision-log entry explaining why.

Start the decision log now if you have not already: identity sentence, references, what you borrowed and rejected, type and palette reasoning, layout signatures. Short entries, written as you decide, not reconstructed at the end.

### 6 and 7. Platform and scaffold (Phases 6 and 7)

Choose the platform from the modules in `platforms/` using the intake's constraints, in this order: content management needs, commerce requirements, who maintains the site, integrations, budget. Read the chosen module fully before scaffolding; it separates mandatory platform requirements from recommendations, and the mandatory ones are the ones that break projects late. Copy the module's checklist into the project folder.

Scaffold exactly the structure the module specifies, including metadata and config files, and confirm the empty project builds or previews cleanly before adding anything. A scaffold that does not build is a Phase 7 problem; finding it in Phase 8 costs ten times more.

### 8, 9, and 10. Build (Phases 8 to 10)

Build pages from `templates/pages/`, adapted to the direction, with components per `design-system/components/` and interactions from `patterns/`. Check the playbook for your site type in `categories/` before inventing a layout the playbook already solved.

Use real content from the first day, at real lengths: the client's longest product name, their real address, their actual menu. Layouts designed around tidy placeholder text break on contact with reality, and the breakage surfaces in Phase 9 or in front of the client.

Responsive pass next: every page at small, medium, and large widths, with explicit mobile treatments for tables, galleries, and navigation from `patterns/`. Then interactions: forms with validation and every state (default, hover, focus, active, disabled, loading, error, success, empty), menus, search or cart flows where they exist, each completable end to end including its failure paths.

### 11. Optimize (Phase 11)

Metadata and structured data per page type, heading hierarchy, alt text, keyboard paths, focus visibility, contrast checks, image sizing and formats, font loading. Work through `qa/technical-checklist.md`; it is the exit condition for this phase, not an optional extra.

### 12 and 13. QA and fixes (Phases 12 and 13)

Run the automated checks from the repository root:

```
python3 scripts/check_all.py
```

Then complete `qa/anti-slop-checklist.md`, `qa/visual-checklist.md`, and `qa/content-checklist.md` by hand, including the five tests: squint, swap, source, read-aloud, removal. Record everything in the project's `qa-record.md`. `qa/README.md` explains the record format, and the examples in `examples/` show completed ones.

Expect failures on a first run. That is the system working. Fix in Phase 13 in priority order (identity, usability, polish), re-run the failed items plus the swap test on any page whose layout changed, and append the re-run results to the record.

### 14. Deliver (Phase 14)

Package the project per the platform module's delivery rules, with a short handover document: what was built, the decision log, the QA record, how the client updates content, and what to watch in the first months. The test of a delivery: the client can run, edit, and extend the site without you in the room.

## Where to go next

- Second project: read the category playbook in `categories/` before Phase 4, not during Phase 8.
- Stuck on a specific situation: `docs/troubleshooting.md`.
- Questions about how strict a rule really is: `docs/faq.md`.
- How the repository itself is organized and extended: `docs/architecture.md`.
