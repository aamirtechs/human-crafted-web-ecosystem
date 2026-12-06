# Content sections

## Purpose

A content section is one block of a page that answers one question in the visitor's head (Principle 6 of `core/design-philosophy.md`). Sections are the page's paragraphs. This spec governs how sections are built, separated, and sequenced. It is the component that most determines whether a page feels composed or assembled.

## Anatomy

- **Kicker (optional).** A micro label naming the section's subject ("Pricing", "Our process"). A kicker is a signpost, not a headline substitute.
- **Heading.** The section's claim or question, in the page's heading hierarchy.
- **Intro (optional).** One or two sentences setting up the content. If the heading needs a paragraph of explanation, the heading is wrong.
- **Body.** The content itself: prose, a list, a table, a grid of genuinely parallel items, a timeline, a gallery, a form. The body structure is chosen for the content, not from habit.
- **Action (optional).** One link or button when the section has a next step. Not every section needs one.

## Variants (body structures)

- **Prose section.** Heading plus measured text, possibly two columns of text on wide screens for long reads. For stories, policies, explanations.
- **Editorial split.** Text beside media in a 7/5 or 8/4 split (see `heroes.md` for the hero-scale version). The workhorse for features and case studies, used in both directions across a page at most twice before it becomes a rhythm problem.
- **List section.** Rows with dividers: services with prices, team members, locations, links. Underused and often the honest answer.
- **Table section.** Data presented per `tables.md` inside a section frame.
- **Parallel grid.** Cards per `cards.md`, only for genuinely parallel items.
- **Numbered sequence.** Steps or a process, numbered because order matters. Numbers are set in the display face or mono, large enough to be structural.
- **Timeline.** Dated events down a rule: histories, changelogs, itineraries.
- **Full-bleed media section.** One image or gallery at container-wide or viewport width, with a caption. A pacing device: it gives the page a breath and proves the business has a physical reality.
- **Quote section.** A testimonial or statement given the full section width, set large, attributed with a name and a role. One per page at most.
- **FAQ section.** Questions as an accordion per `accordions.md` or as plain heading-and-text pairs when answers are short.

## States

Sections are static containers; states apply to what they contain (handled by the relevant component specs). Two section-level concerns:

- **Loading (dynamic sections):** a section fed by data (latest posts, availability) renders its heading and frame immediately with a stated loading treatment, and an empty state with an honest message when there is nothing to show. A section that vanishes when empty breaks the page's rhythm and its heading hierarchy.
- **Background alternation:** sections may alternate `bg` and `bg-subtle` to pace a long page. Alternation is a rhythm device, not a default: two adjacent sections with the same background and no divider read as one, which is sometimes the intent.

## Spacing and token usage

- Section vertical padding: `section` (6rem) default, `section-sm` for minor sections, `section-lg` for the one or two sections carrying the page's argument. Halved below the `md` breakpoint.
- Heading to body: `space-4` to `space-5`. Kicker to heading: `space-2`. Body elements follow their own specs.
- Section separation is space first, then optionally a hairline rule or a background step. Never all three.
- Content width follows the content: prose sections use the `prose` container even inside a `content`-width page; media sections may use `wide`. Width changes between sections are composition decisions, made deliberately and visibly.

## Accessibility requirements

- Heading hierarchy is a page outline: one `h1`, section headings at `h2`, subsections at `h3`. Heading levels are never chosen for size; sizes come from the type scale mapped to levels in the page template.
- Sections with headings use `section` with `aria-labelledby` where the platform's patterns call for named regions, particularly when a page has many similar sections.
- Reading order in the DOM matches visual order in split layouts; a media-first visual arrangement does not put the image's caption before the heading for screen readers without intent.
- Background alternation never carries meaning. Information is not encoded by which tint a section sits on.
- Anchor links to sections use stable ids named for content ("pricing", "visit"), and anchored headings get `scroll-margin-top` under sticky headers.

## Anti-patterns

- **The standard stack.** Hero, logo strip, three-card features, how it works, testimonial grid, pricing, FAQ, CTA banner, in that order, on every site. Section order follows this visitor's questions for this business. If two unrelated projects from this repository produce the same order, the order was not designed.
- **Every section centered.** Centered headings, centered text, centered grids. Centering is one alignment; a page built entirely from it has no composition. Left-aligned editorial flow is the default; centering is spent on the sections that earn it (a quote, a closing statement).
- **The CTA banner reflex.** A colored band with "Ready to get started?" between every two sections. One closing call to action per page, written for this business, plus contextual links inside sections.
- **Sections that answer nothing.** A decorative band, a stats row with invented numbers, a "Why choose us" block of adjectives. Cut them; the removal test from `core/anti-ai-slop.md` applies section by section.
- **Identical section shells.** Same kicker style, same heading size, same spacing, same background for eight sections. Rhythm needs variation in structure and density, or the page reads as one long scroll of sameness.
- **Padding as a substitute for hierarchy.** Doubling the whitespace around a weak section does not make it important. Importance is established by position, size, and content.
