# Accordions

## Purpose

An accordion is a vertical list of headed sections where each heading opens and closes its section in place. It lets a long page stay scannable: the visitor reads the headings as a summary, opens what they need, and keeps their place in the list. It suits content read top to bottom, in order, where sections are independent and some will be skipped by most visitors.

## Use it when

- The page is a list of named sections in a natural order: frequently asked questions, delivery and returns topics, the parts of a policy, the sessions in a course outline.
- Headings are informative enough that a visitor can decide from the heading alone whether to open the section. This is the pattern's core requirement.
- Sections vary in importance per visitor, so hiding most of them behind headings saves real scrolling for real people, not hypothetical tidiness.
- More than one section open at once would help comparison, or the sections are long enough that tab labels could never summarise them. See the decision below.
- The viewport is narrow. Accordions are the default answer for sectioned content on mobile, where a tab strip cannot fit its labels.

## Do not use it when

- The content is short. Three sections of two lines each belong on the page in the open, with headings. An accordion around short content adds clicks and hides answers for no saving.
- A section must be read: safety warnings, eligibility conditions, the total price breakdown at checkout. Content with consequences stays visible. At checkout, see `./forms-validation.md` for what may never be collapsed.
- The sections are peers under one subject with short labels that fit a tab strip, and the visitor needs exactly one at a time. That is tabs: `./tabs.md`.
- The list is navigation. A menu that expands is a navigation pattern with its own rules, not an accordion of content sections, and it does not inherit this file's open and close behaviour for reading.
- There are more than about 15 sections. At that length the page wants a search, a table of contents, or a split into pages. An accordion of 30 questions is a haystack with better manners.

## Accordion versus tabs

The short version, stated here and in `./tabs.md`:

- Choose an accordion when the sections read as one list from top to bottom, when headings are long or sentence shaped, when more than one section open at once is useful, or on narrow viewports.
- Choose tabs when the panels are peers under one subject, the visitor picks one and is done with the others for now, and the labels fit on one line at every viewport.
- The deciding question: would the visitor plausibly open two of these in the same visit and compare them, or work down the list in order? If yes, accordion. If they pick one view of one subject, tabs.

## Anatomy

1. **Section.** One unit of heading plus panel, repeated down the list. Sections share one visual system: same heading size, same divider or border treatment, same icon position.
2. **Heading.** A real heading element (`h2` or `h3`, matching the page outline) that wraps the toggle button. The heading text is the section title, written as a statement or a question in the visitor's words: "How long does delivery take?" not "Delivery information".
3. **Toggle button.** A `button` inside the heading, spanning the full width of the heading row, carrying `aria-expanded` and `aria-controls`. The whole row is the click target, not just the icon.
4. **State icon.** A chevron, plus and minus, or arrow at a consistent end of the row, rotating or swapping when the section opens. It supports the text and the `aria-expanded` state. It never carries the meaning alone.
5. **Panel.** A region with `role="region"` and `aria-labelledby` pointing to its button, holding the section content. Panels contain normal flow content: paragraphs, lists, links, tables.
6. **Divider.** A border or spacing rule between sections that groups each heading with its panel and separates it from the next heading. Spacing inside an open section is tighter than spacing between sections.

## Behavior specification

### Open and close rules

- Default to **multi-open**: opening a section does not close any other. Comparison and reading in order both need it, and closing a section the visitor opened deliberately, because they opened another one, destroys their place and their work.
- **Single-open** is allowed only where the sections are strict alternatives and screen space is the documented constraint, such as a filter list in a narrow sidebar. If single-open is used, closing is animated the same as opening, and the choice is recorded in the project decision log. FAQ lists and policy pages are never single-open.
- Initial state: all sections closed, except the first where the page's main job is in it, or a section named by the URL fragment, which opens on load and scrolls into view. A page that opens everything has not used an accordion, it has used headings with extra steps.
- Open and close animation: height transition of 200 to 300 ms with an ease out curve, animating a grid rows or max height technique that does not require measuring content in script where CSS can do it. Under `prefers-reduced-motion`, sections open and close instantly.
- Toggling never scrolls the page, with one exception: when closing a long section would leave the visitor looking at empty space where the panel was, scroll the minimum amount to keep the section heading visible. Opening a section pushes content below it down. That movement is expected and is not compensated.
- Deep linking: opening a section updates nothing in the URL by default. Where sections have ids and the fragment names one, honour it on load as above. Do not write history entries per toggle: the Back button is for navigation, not for undoing an accordion click.

### Content rules

- Panel content is in the document on load, hidden when closed. Do not fetch panel content on first open for ordinary text sections: the click must feel instant, under 100 ms to first visible change.
- Links and controls inside an open panel behave normally. Closing a section that contains a half completed form preserves the values, following `./forms-validation.md`. Reopening shows the work as left.
- A section heading shows a count or a qualifier where it changes the decision to open: "Reviews (128)", "Ingredients and allergens". A heading that hides a surprise has failed its one job.

### Keyboard and focus

- Each toggle button is a normal Tab stop. Tab moves through the headings in order, and into the links and controls of any open panel, in document order. There is no roving tabindex in an accordion: the list can be long, and Tab is the honest way through it.
- Enter or Space toggles the focused section, following native button behaviour. Nothing else is required, because the button does the work.
- Optional, and recommended for lists of eight or more sections: Up Arrow and Down Arrow move between toggle buttons, Home goes to the first, End to the last. If implemented, it must not interfere with Tab, and arrowing never opens or closes a section.
- Focus stays on the toggle button when its section opens or closes. Focus never moves into the panel on toggle, and never gets lost when a section containing the focused element is closed by a single-open rule: in that case focus moves to the toggle button of the section that was just opened, or back to the closed section's button, whichever keeps the visitor oriented. Pick one, and be consistent.
- Focus indicator: at least 2 px outline on the full heading row button, at least 3 to 1 contrast, visible in both open and closed states. The open state styling and the focus styling must be distinguishable at a glance.

## States

| State | Appearance | Behaviour |
| --- | --- | --- |
| Closed | Heading row with the closed icon state, panel hidden | `aria-expanded="false"`, panel not focusable or announced |
| Open | Heading row with the open icon state, panel visible | `aria-expanded="true"`, panel content in Tab order |
| Opening or closing | Height animating over 200 to 300 ms | Toggle still operable, a second toggle reverses the animation |
| Focused | Focus outline on the heading row | Enter or Space toggles |
| Hover | Background change on the heading row within 150 ms | No state change on hover |
| Disabled section, rare | Heading shown as text with no button behaviour | Only for a section that does not exist yet in a sequence, with the reason in the heading text itself |
| Print | All panels expanded | Print stylesheet opens every section: nobody prints a page of closed questions |

## Accessibility requirements

- Structure: the toggle is a real `button` inside a real heading element. This gives screen reader visitors the heading list as a map of the page and the button as the control, both at once. A clickable div with a chevron gives them neither.
- `aria-expanded` on every toggle, `true` or `false`, updated at the moment of toggle, not at the end of the animation. `aria-controls` names the panel. The panel has `role="region"` and `aria-labelledby` naming the button, on lists where each panel is a distinct named section. On very long lists, over about 10 sections, drop `role="region"` from the panels to avoid flooding the landmark list, and keep the labelledby relationship.
- Closed panels are hidden from assistive technology and the Tab order, with the `hidden` attribute or `display: none`. A panel hidden only by a zero height and overflow is still read out and still focusable, which is the most common accordion accessibility failure.
- Icon meaning is never icon only. The button's accessible name is the heading text. The chevron is decorative, `aria-hidden="true"`, because `aria-expanded` already states the fact.
- Touch targets: the full heading row is the target, at least 44 px tall, full width. A 24 px chevron as the only clickable area fails touch and motor access at once.
- Contrast: heading text and any count or qualifier meet 4.5 to 1 in closed, open, hover, and focused states. Open state colour changes must not drop the heading below that line.
- Reduced motion: no height animation, instant open and close, and no icon rotation animation. The state change is still conveyed by `aria-expanded` and the icon's static form.
- Heading order: accordion headings sit at the correct level for the page outline, and panel content does not skip levels below them. Collapsing a section does not remove its heading from the outline: the heading is always visible, which is the point of the pattern.

## Performance notes

- All panels ship with the page for text content. The accordion's performance job is therefore about rendering, not loading: closed panels use `display: none`, which removes them from layout cost entirely.
- Animate height with the CSS grid template rows technique (`0fr` to `1fr`) or a transform based approach, not by reading `scrollHeight` and setting pixel heights on every frame in script. Script measured animation janks on long panels and breaks when fonts load late.
- Avoid animating many sections at once. Single-open with a long closing panel and a long opening panel is the worst case: cap the combined animation at 300 ms and never animate more than two panels simultaneously.
- Images inside closed panels load lazily and carry fixed dimensions, per `./galleries.md`, so a panel opening later does not shift the sections below it as its images arrive.
- One delegated click listener on the accordion container covers every toggle. A listener per section is waste that grows with the list.

## Heading writing

- A heading is a promise about what is inside. Write it as the visitor's question or the section's plain subject: "Paying by instalments", "If your parcel arrives damaged".
- One heading style per list. All questions or all statements. Mixing "Delivery" with "How do I return something?" makes the list read as two lists stitched together.
- Front load the distinguishing words. In a list of twelve questions about an order, the words that differ (tracking, changing, cancelling, refund) come first, because visitors scan the first two or three words of each line.
- Never use "More information", "Details", or "Learn more" as a heading. They promise nothing, so the visitor must open every section to find anything, which converts the accordion into a slot machine.
- Keep headings to one line at desktop width where possible, two at mobile. A heading that wraps to three lines is a paragraph asking to be a section of open text.

## FAQ specifics

- Order questions by how often they are actually asked, using support records where they exist. The question the business wishes people asked goes nowhere near the top by default.
- Each answer is complete inside its panel. "See our delivery page" as the whole answer is a failed answer: link inside a real answer where detail genuinely lives elsewhere, and say what the visitor will find there.
- An FAQ list is not a hiding place for terms that change the deal: fees, exclusions, renewal conditions. Those belong in the open on the relevant page, and the FAQ may repeat them, never replace them.
- Add questions from real support tickets in the customer's wording, then edit for clarity. Invented FAQs answer questions nobody asked and miss the phrasing people search for.

## Settings and form sections

- Where accordion sections contain settings or form fields, opening and closing follows this file, and the fields follow `./forms-validation.md`.
- A section containing an error after a failed submit opens automatically on the submit's return, its heading gains a text marker such as "(1 problem)", and the error summary links to the field inside it. A closed section must never be the only place an error lives.
- A Save action belongs to the whole form, outside the accordion, not repeated per section where the visitor cannot tell which save covers what.

## Search and findability inside long lists

- Find in page does not open closed sections in most browsers, and text inside a closed panel may not be found at all. On lists over about 15 sections this is the deciding argument for adding a filter input above the list or splitting the page, as stated in "Do not use it when".
- If a filter input is added, it filters by heading and panel text, announces the result count politely, and has a clear way back to the full list. Filtering is an addition to the accordion, never a replacement for informative headings.

## Content rules for panels

- An answer or section is complete inside its panel, as with tabs (`./tabs.md`). Cross references are allowed as links inside a complete answer, never as the whole answer.
- Panel length has a ceiling in practice: beyond about 300 words plus a list or a table, the section probably deserves open placement on the page or its own page. Length is not banned, it is questioned, and the decision log records the answer.
- Tables inside panels keep their own headers and remain usable at mobile width. An accordion does not excuse a table that clips.
- Media inside a closed panel does not load, play, or make sound on page load. Video in a panel starts only on its own play control after the panel is open.
- Dates and review markers belong on time sensitive sections: "Updated March 2026" under a policy heading tells the visitor whether the answer they are about to open is current.

## Numbering and ordering signals

- Where order carries meaning, such as steps in a claims process, number the headings: "1. Report the damage". The numbers tell the visitor the list is a sequence before they open anything.
- Where order is by importance, do not number. Numbers on an FAQ list imply a ranking the business usually cannot defend, and they date badly when a question is inserted.
- Alphabetical order suits reference lists with uniform importance, such as a glossary of terms, and almost nothing else. It is the order people choose when they have not decided on one.

## Multiple accordion groups on one page

- Separate groups get separate headings above them and separate `aria` labelling where the page needs it. Two unrelated lists styled identically with no group heading read as one long list with a gap in it.
- Open state is independent per group by default. A single-open rule, where one is justified, applies within its group only. Opening a delivery question must never close a payment question in another group.
- A page with three or more accordion groups should be re-examined as a page structure problem first. Often it wants sub pages or a contents list with open sections, per `./scroll-interactions.md`.

## Decision checklist before building

- Can a visitor decide from each heading alone whether to open that section?
- Is any section required reading? If yes, it leaves the accordion and sits in the open.
- Multi-open or single-open, and if single, what is the written constraint that forces it?
- Which section, if any, starts open, and why that one?
- How many sections in total, and is the list still under the threshold where search or a page split serves better?
- Does the print stylesheet open every panel, and has a printed page been checked?

The first question is the pattern. If the headings cannot carry the decision, rewrite the headings before writing any code.
One more check: read only the headings aloud, in order. If that reading works as a summary of the page, the accordion is built on solid ground.

## The anti-pattern

The sloppy version is a stack of grey bars built from clickable divs. Every bar says something like "Learn more", so the headings carry no information and the visitor must open each one to find anything. Opening one slams the others shut, including the one the visitor was comparing it against. The animation measures the panel height in script, stutters, and lands at the wrong height when a web font arrives. Closed panels are hidden with zero height and overflow, so a screen reader reads the entire page straight through the closed sections and a keyboard visitor tabs into invisible links. In print, the page produces ten grey bars and no answers.

It fails because it keeps the accordion's cost, hidden content, and discards its only benefit, an informative list of headings that works as a summary and a map. Headings that say nothing, single-open that erases the visitor's place, and hidden that is not hidden are not three mistakes. They are the same mistake: treating the pattern as a visual effect instead of a reading structure.

Related: `./tabs.md` for the accordion versus tabs decision from the other side, `./forms-validation.md` for checkout content that must never be collapsed, `./scroll-interactions.md` for long accordion pages and sticky tables of contents.
