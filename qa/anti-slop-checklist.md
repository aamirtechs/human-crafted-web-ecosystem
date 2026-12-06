# Anti-slop checklist: the delivery gate

This is the gate a project must pass before Phase 14 delivery. It expands the standard in `core/anti-ai-slop.md` into items a reviewer can check one by one. Run it in Phase 12, after `python3 scripts/check_all.py`, alongside `qa/visual-checklist.md`, `qa/content-checklist.md`, and `qa/technical-checklist.md`. Fix failures in Phase 13 and re-run the failed items.

Copy this file into the project folder as `qa-record.md`, fill it in there, and keep the completed record with the delivered project. The example projects in `examples/` include their completed records in this format.

## How to mark items

- **Pass**: verified by looking, reading, or running. Not assumed.
- **Fail**: the problem is present. Write what you saw and where (page, section, line).
- **N/A**: genuinely not applicable to this project (a one-page site has no mega menu). Write the reason. N/A is not a way to skip an uncomfortable item; if a reviewer cannot explain the N/A in one sentence, it is a Fail.

Every Fail needs a note. A checklist with no notes was not reviewed, it was waved through.

## Test 1: The squint test

Blur your eyes or step back from the screen on each launch page, at desktop and mobile widths.

- [ ] One element is clearly dominant in the first viewport of every page.
- [ ] Heading levels are distinguishable by size and weight alone, without reading the words.
- [ ] The primary action on each page is findable within two seconds at arm's length.
- [ ] No viewport contains two elements competing at the same visual volume.
- [ ] Section boundaries are visible from spacing and composition, not only from background color changes.

## Test 2: The swap test

Replace the logo, business name, and brand colors with a direct competitor's, in a screenshot or a staging copy.

- [ ] The result looks wrong, not merely different. Layout, imagery, or voice still belongs to the original business.
- [ ] At least one layout signature (a compositional move named in the decision log) would not survive the swap.
- [ ] The imagery shows this business's place, products, or process, not interchangeable stock scenes.
- [ ] The homepage headline could not run on the competitor's site unchanged.

Result of the swap test as a whole: **Pass / Fail**. A Fail here is an identity failure and blocks delivery (see Scoring).

## Test 3: The source test

Open the decision log next to the site. For each major choice, point to the reference analysis or brand fact that produced it.

- [ ] Type pairing: source named (reference worksheet or brand fact).
- [ ] Palette: source named, drawn from the brand's world (materials, place, products, photography).
- [ ] Hero structure: source named. "It is the default" is not a source.
- [ ] Imagery treatment: source named (crop logic and color treatment are consistent across the site).
- [ ] Section order: follows the visitor questions recorded in the intake, not a fixed template sequence.
- [ ] Any trend in use (bento grid, brutalism, glass panels) has a decision-log entry saying why this brand earns it.

Any major choice with no source is a Fail. A Fail on type, palette, or hero structure is an identity failure and blocks delivery.

## Test 4: The read-aloud test

Read every headline, subheading, button label, and first paragraph aloud, in order, per page.

- [ ] Nothing sounds like a brochure. If you would be embarrassed to say it to a customer standing in front of you, it fails.
- [ ] Every headline contains a fact, a promise, a number, a name, or a point of view.
- [ ] Button labels say what happens ("Book a table", "See the winter menu"), not "Learn more" or "Get started" without context.
- [ ] Sentence lengths vary. No page reads as a metronome of identical sentence shapes.
- [ ] Prices, dates, places, and names are real and specific where the business has them.

## Test 5: The removal test

For each decorative element on each launch page, hide it (dev tools, a screenshot edit, or a staging toggle) and look again.

- [ ] Every icon that remains carries information. Icons removed during this test stay removed.
- [ ] Every gradient, glow, shadow, and background effect that remains means something (depth, heat, separation) or is gone.
- [ ] Every animation that remains explains a state change, directs attention, or confirms an action.
- [ ] Every section that remains answers one visitor question. Sections answering none were cut, not decorated.
- [ ] The removals made during this test are committed to the build, not just noted.

## Test 6: The repetition test

Compare the finished site against the identity records of the studio's previous projects (procedure in `qa/originality/`).

- [ ] Hero composition differs from the last three comparable projects, or the decision record gives a reason specific to this brand.
- [ ] No more than three of the nine identity fields match any single earlier project.
- [ ] Page structure, section order, and visual rhythm are not a previous project's with new colors and a new logo.
- [ ] Intentional consistency inside this brand's own family of pages is recorded as intentional, not counted as repetition.

## Test 7: The mobile test

Judge the mobile rendering as its own design (standard in `qa/responsive-quality.md`, protocol in `qa/responsive-testing/`).

- [ ] The mobile lead element was chosen for the mobile visitor's task, not inherited from desktop by default.
- [ ] At least one visible mobile-specific decision per primary page: a re-crop, a re-order, a restructured table, a mobile-only navigation behavior.
- [ ] No horizontal overflow at any tested width. No meaningful truncation of headlines or instructions.
- [ ] Touch targets meet the 44 px guidance, including icon buttons and table actions.

## Test 8: The interaction test

For every interaction and animation (standard in `qa/interaction-quality.md`):

- [ ] It serves a user purpose: feedback, orientation, continuity, or explanation.
- [ ] Its character fits the brand, and its motion values come from the project's motion tokens.
- [ ] `prefers-reduced-motion` is honored with a designed reduced state.
- [ ] It works on touch, gives feedback, and imposes no unnecessary delay on requested content.

## Test 9: The accessibility test

Protocol in `qa/accessibility/`. Target WCAG 2.2 AA.

- [ ] Every essential task completes by keyboard alone, with visible focus throughout.
- [ ] Contrast passes for body text, large text, and non-text essentials, including text over photography.
- [ ] Forms are labeled, errors are announced in words near the control, and the screen-reader order matches the visual order.
- [ ] Meaningful images carry descriptive alternatives; decorative images are marked decorative.

## Test 10: The evidence test

- [ ] Every statistic, award, testimonial, and capability claim traces to a source the client can produce.
- [ ] Every image, illustration, icon set, and font has a register entry with a verified license; required attribution is present.
- [ ] Reference observations used in decisions carry their evidence classification (observed, inferred, unknown); no decision rests on an unknown presented as a fact.

## Visual failure modes

Answer each as a check on the finished pages, not the intentions.

- [ ] **Default hero**: the hero structure was chosen from the reference analysis. A centered headline over a gradient with two buttons appears only if the decision log gives a reason specific to this brand.
- [ ] **Card grid monotony**: no two adjacent sections use the same card grid structure. Cards appear only for genuinely parallel items.
- [ ] **Radius inflation**: corner radii follow the token scale (small for inputs, medium for cards, full only for pills and avatars). No element uses a radius outside the scale.
- [ ] **Glow and gradient wallpaper**: no decorative gradient backgrounds, glowing orbs, or glassmorphism panels. Gradients present are semantic and listed in the decision log.
- [ ] **Icon confetti**: no heading or bullet carries an icon by default. Count the icons on the homepage; each one is justified by the removal test.
- [ ] **Stock-photo smell**: no generic office, handshake, or smiling-team imagery. Stock images, where used, show specific real detail and share one crop and color treatment.
- [ ] **Symmetry addiction**: at least one major section per key page uses an asymmetric split (7/5, 8/4) or an offset, editorial alignment where the content suits it. Not every section is centered.
- [ ] **Trend cosplay**: every fashionable pattern in use traces to a reference or brand fact in the decision log.

## Content failure modes

- [ ] **Filler headlines**: no headline on any page is interchangeable with another business's headline. Search the copy for "welcome to", "quality you can trust", "solutions for your needs" and their cousins. Zero hits.
- [ ] **Brochure verbs**: the banned list from `core/anti-ai-slop.md` (elevate, empower, leverage, unlock, seamless, cutting-edge, revolutionize, "in today's fast-paced world") does not appear in delivered copy. `scripts/check_all.py` flags these; the reviewer also reads for near-synonyms used the same way.
- [ ] **Em dashes**: delivered copy contains no em dashes, unless the brand voice recorded in the intake explicitly calls for them and the decision log says so.
- [ ] **Fake specificity**: every statistic, award, and testimonial on the site has a source the client can produce, or is clearly the client's own number. No unnamed "industry leaders", no invented round numbers.
- [ ] **Symmetry in copy**: bullet groups and heading sets vary in length and grammatical shape. Three identical-length parallel bullets in a row is a Fail.
- [ ] **Placeholder realism**: no "Lorem ipsum", "John Doe", "Your Company", or equivalent anywhere, including footer legal lines, form placeholders, and sample data.

## Structural failure modes

- [ ] **Template section order**: the homepage section order differs from the generic sequence (hero, logos, features, how it works, testimonials, pricing, FAQ, CTA) unless the intake's visitor questions produce that order for this business, and the decision log says so.
- [ ] **Component monoculture**: the site is not built from one repeated component. Count distinct section structures on the homepage; fewer than four is a Fail for any site with six or more sections.
- [ ] **No layout signature**: the decision log names two or three compositional moves this site is recognized by, and a reviewer can find each one in the build.

## Scoring and the delivery rule

Record results in the project QA record with: project name, platform, reviewer name, date, the automated check result (`scripts/check_all.py` pass or fail), and the Pass / Fail / N/A count for each checklist used in Phase 12.

What counts as a fail:

- Any single item marked Fail.
- Any of the ten tests failed as a whole.
- A N/A with no written reason counts as a Fail.
- An automated check failure from `scripts/check_all.py` counts as a Fail until the underlying item is fixed. Editing the checker to pass is itself a Fail and must be noted in the project record if discovered.

Delivery rules:

1. **Identity failures block delivery, full stop.** An identity failure is: a failed swap test, a failed source test on type pairing, palette, or hero structure, or a filler headline on the homepage. The project does not ship, does not get presented as finished, and does not get waived by client approval or deadline pressure. Fix in Phase 13 and re-run this checklist.
2. **All other Fails block delivery too, but they fix faster.** Usability, content, and polish failures go to Phase 13 in that priority order, per `core/workflow.md`. Re-run only the failed items, plus the swap test on any page whose layout changed.
3. **There is no partial pass.** The record reads Passed or Not passed. "Passed with exceptions" is Not passed.
4. **Findings are graded.** Every failure found here is graded Critical, Major, or Minor under `qa/scoring-rubric.md`, which governs what blocks delivery, what waits for approval, and what is documented and prioritized. The grading never converts a failed gate test into a pass.
4. The completed record ships with the project in Phase 14, next to the decision log. If it is not in the delivery package, the delivery is incomplete.
