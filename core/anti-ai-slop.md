# The anti-AI-slop standard

AI slop is output that is fluent, plausible, and generic. It is the statistical average of a million websites, and visitors can feel it even when they cannot name it. This standard defines the specific failure modes this repository exists to prevent, and the tests a project must pass before shipping.

## Visual failure modes

| Failure | What it looks like | The fix |
| --- | --- | --- |
| The default hero | Centered headline, gradient wash, two buttons, floating dashboard screenshot | Choose a hero pattern from the reference analysis. There are at least nine legitimate hero structures; the centered gradient is one and it needs a reason. |
| Card grid monotony | Every section is three or four identical rounded cards with an icon, a title, and two lines of text | Vary section structures: lists, tables, timelines, editorial splits, full-bleed imagery, numbered sequences. Cards are for genuinely parallel items only. |
| Radius inflation | Everything rounded to 16 px or more, pills everywhere | Radius is a token with a system: small for inputs, medium for cards, full only for true pills and avatars. Sharp corners are allowed and often more distinctive. |
| Glow and gradient wallpaper | Purple-blue gradients, glowing orbs, glassmorphism panels as decoration | Color from the brand's world. Effects only when they carry meaning. |
| Icon confetti | A generic line icon above every heading and bullet | Icons only where they aid scanning or recognition. If removing the icon loses no information, it was decoration. Remove it. |
| Stock-photo smell | Perfectly lit strangers high-fiving in a loft office | Provenance rule from the philosophy: images of the actual business, or stock chosen for specific real detail, treated consistently. |
| Symmetry addiction | Every section centered, every split 50/50 | Use asymmetric splits (7/5, 8/4), offset headlines, and left-aligned editorial layouts where the content suits them. |
| Trend cosplay | Brutalism, bento grids, or aurora backgrounds because they are fashionable this quarter | Trends are allowed only when the references and brand justify them, and the decision log says why. |

## Content failure modes

- **Filler headlines.** "Welcome to our website", "Quality you can trust", "Solutions for your needs". A headline must contain a fact, a promise, a number, a name, or a point of view.
- **Brochure verbs.** Elevate, empower, leverage, unlock, seamless, cutting-edge, revolutionize, in today's fast-paced world. Banned in this repository's own writing and flagged by `scripts/check_all.py` in templates. Say the plain thing.
- **Em dashes as a crutch.** Prose in this system uses periods, commas, and colons. Em dashes are banned in repository prose and in delivered copy unless the brand voice explicitly calls for them.
- **Fake specificity.** Invented statistics, unnamed "industry leaders", testimonials without people. If a number appears, it has a source or it is clearly the client's own.
- **Symmetry in copy.** Three parallel bullet points of identical length, every heading the same grammatical shape. Human writing varies its rhythm.

## Structural failure modes

- The same section order on every site: hero, logos, features, how it works, testimonials, pricing, FAQ, CTA. Order follows the visitor's questions for this business, not a template habit.
- Every page built from the same three components. A site needs a layout signature: something in its composition a visitor could describe afterward.
- Placeholder realism failure: "Lorem ipsum", "John Doe", "Your Company". Templates in this repository carry realistic, category-appropriate content so structure decisions are made against real text lengths.

## The design decision record

Every project keeps a decision record at `design-decisions.md` in the project folder, in the format defined in [core/design-decisions.md](design-decisions.md). Every significant decision is one row: the decision, the selection, the reason, and the source (a reference site, a brand fact, or the project's own direction). The record covers visual direction, typography, color, hero composition, layout system, image art direction, component patterns, and motion philosophy.

The record is what makes the source test enforceable. An auditor samples rows and follows each source. A decision with no source, or a source that does not support it, is an unsubstantiated decision: a major finding under the severity rules below. A copy-ready template lives at [templates/project/design-decisions-template.md](../templates/project/design-decisions-template.md).

## Responsive quality

Desktop is half the product. A site that is composed on desktop and merely compressed on mobile fails this standard even when nothing is technically broken. Mobile gets its own composition decisions: reordered hierarchy, imagery cropped for the small screen on purpose, navigation transformed with intent, type scaled on a deliberate ramp, touch targets sized for thumbs, tables and grids restructured rather than squeezed, and zero horizontal overflow at any width. The requirements are in [qa/responsive-quality.md](../qa/responsive-quality.md) and the test protocol in [qa/responsive-testing/README.md](../qa/responsive-testing/README.md).

## Image authenticity and art direction

The stock-photo smell rule extends to all imagery. Every project has an art direction document, written before images are gathered, defining subject matter, lighting, photography style, composition, color treatment, aspect ratios, cropping rules, placement, and how consistency is held across pages. The template is [templates/project/art-direction-template.md](../templates/project/art-direction-template.md). Every image also carries provenance: source, license, and attribution recorded in the project's asset register (see [intelligence/asset-intelligence/](../intelligence/asset-intelligence/README.md)). An image with no verified license does not ship. Enforcement detail is in [qa/asset-quality.md](../qa/asset-quality.md).

## Interaction quality

Motion and interaction are held to the same standard as layout. Every interaction must serve a user purpose, fit the brand, respect reduced-motion preferences, work on touch, give feedback, and avoid unnecessary delay. An animation that exists because the tool made it easy is decoration, and the removal test applies to it. The full standard is [qa/interaction-quality.md](../qa/interaction-quality.md).

## Accessibility

Craft that excludes people is not craft. Contrast ratios, keyboard navigation, visible focus states, semantic HTML, accessible forms, descriptive image alternatives, screen-reader order, and reduced-motion support are requirements of this standard, not a separate compliance exercise bolted on later. An essential interaction that cannot be completed by keyboard is a critical failure. The testing protocol is [qa/accessibility/README.md](../qa/accessibility/README.md).

## The ten tests

Before shipping, a project must pass all ten. The first five are the original tests; five more extend the same thinking to repetition, mobile, interaction, accessibility, and evidence. The full checklist is `qa/anti-slop-checklist.md`.

1. **The squint test.** At arm's length, does the page have a clear hierarchy and one dominant element per viewport?
2. **The swap test.** Swap in a competitor's logo and name. If nothing else needs to change, the design has no identity. Fail.
3. **The source test.** For every major choice (type, palette, hero structure, imagery), can you point to the reference or brand fact that produced it? The decision record is the evidence.
4. **The read-aloud test.** Read the copy aloud. Anything you would be embarrassed to say to a customer gets rewritten.
5. **The removal test.** Remove any decorative element. If nothing is lost, it should not have been there. Remove it permanently.
6. **The repetition test.** Compare the site against previous projects in project memory. If page structure, hero composition, component patterns, and visual rhythm are substantially identical to an earlier project without a documented reason, redesign. Different colors and a different logo on the same layout is repetition. Intentional consistency inside one brand's own family of pages is not.
7. **The mobile test.** Does the design remain intentional on mobile: its own composition, hierarchy, crops, and navigation behavior? A compressed desktop fails.
8. **The interaction test.** Does every interaction have a purpose, fit the brand, respect reduced motion, work on touch, and give feedback without unnecessary delay? An interaction that fails the purpose question is removed.
9. **The accessibility test.** Can people with different abilities complete every essential task: keyboard path, visible focus, contrast, semantic order, labeled forms, meaningful alt text, reduced motion honored?
10. **The evidence test.** Are factual claims, images, and assets properly sourced? Claims trace to the client's records, images to their register entries with licenses verified. An unsourced claim comes out, however good it sounds.

## Validation levels

Automated checks are necessary and nowhere near sufficient. A green scan means the mechanical rules passed; it says nothing about whether the design is any good. This standard is explicit about which level each check belongs to, so nobody mistakes a passing script for a passing design.

| Check | Method |
| --- | --- |
| Banned phrases | Automated |
| Em dashes | Automated |
| Placeholder content | Automated |
| Missing files | Automated |
| Broken links | Automated |
| Responsive overflow | Automated, on the rendered site |
| Accessibility | Automated plus manual |
| Visual originality | Human plus visual review |
| Brand identity | Human review |
| Content naturalness | Human plus language review |

## Severity levels

Findings are graded, because not every problem deserves the same response. The full rubric is [qa/scoring-rubric.md](../qa/scoring-rubric.md).

- **Critical.** Broken functionality, fabricated claims, inaccessible essential interactions, missing mandatory platform files. Critical failures block delivery. No exceptions.
- **Major.** Generic layouts, inconsistent typography, poor responsive composition, unsubstantiated design decisions. Major findings are resolved before final approval.
- **Minor.** Small spacing inconsistencies, minor decorative excess, isolated copy improvements. Minor findings are documented and prioritized; they do not block.

## Enforcement

- Automated: `scripts/check_all.py` scans for banned phrases, em dashes in prose, lorem ipsum, missing required files per platform, and the presence of each example project's decision record and art direction document. The project validator in `tools/project-validator/` applies the equivalent checks to a built client project.
- Human: the checklists in `qa/` are completed and stored in the project folder, graded with the severity levels above. The examples in `examples/` include their completed QA records, decision records, and art direction documents so the standard is visible, not theoretical.
- A project that fails a test gets fixed, not waived. The checklist has no "acceptable slop" column.
