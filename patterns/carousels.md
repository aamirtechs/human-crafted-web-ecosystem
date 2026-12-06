# Carousels

## Purpose

A carousel shows a sequence of panels in one space, one or a few at a time, under the visitor's control. It exists for content that is genuinely sequential or genuinely too long for the space, and it earns its complexity only in those cases. This file starts from the position that a carousel is a cost: every panel after the first is seen by a fraction of the audience, so the pattern must justify hiding content that a list or grid would show.

## Use it when

All of these should hold:

- The panels form a real sequence: steps in a process, before and after states, a product from several angles where a gallery strip will not fit the layout. See `./galleries.md` first if the content is images of one subject.
- Each panel makes sense alone, because most visitors will see only one or two of them.
- Nothing essential is placed after the first panel. No sole call to action, no only copy of a price, no legal notice, in panel three.
- The visitor benefits from the comparison or the order. Testimonials are the usual test case: they pass only when the page has room for one quote at a time and the quotes are interchangeable in importance.
- On a narrow mobile layout, a row of cards that would stack to a very long page is shown as a swipeable carousel instead, while the desktop layout shows the full row or grid.

## Do not use it when

- The panels are the main content of the page. Lay them out. A hero carousel that rotates three different value propositions tells the visitor the business could not decide what it does.
- There are two panels. Use two blocks side by side or stacked.
- The reason is "the homepage looked empty". Fill the space with content in the open, not content on a conveyor.
- Autoplay is the only way the later panels would ever be seen. That is the design admitting the panels should not be there.
- The panels contain forms, long text, or anything the visitor must read at their own pace and act on. Reading speed and acting speed are the visitor's, not a timer's.
- Navigation is inside the carousel. Menus do not move.

## Anatomy

1. **Carousel region.** A labelled landmark: `role="region"`, `aria-roledescription="carousel"`, and an `aria-label` naming the set, for example "Customer stories".
2. **Slide track.** The container that holds the slides and clips or scrolls to show the current one or group.
3. **Slide.** Each panel, with `role="group"`, `aria-roledescription="slide"`, and an `aria-label` such as "2 of 5". One slide, or one defined group of slides, is visible at a time.
4. **Previous and next buttons.** Buttons with arrow icons and text labels or `aria-label` values "Previous" and "Next", specific to the set where the page has more than one carousel: "Previous story".
5. **Slide picker, optional.** Dot or thumbnail indicators, one per slide, where there are 7 or fewer slides. Beyond 7, dots become noise: use a counter and the previous and next buttons instead.
6. **Counter.** Text such as "2 of 5", always present where there is no picker, and a useful addition alongside one.
7. **Pause and play button.** Mandatory if autoplay is on. A real button, labelled "Pause" and "Play", not a hover state. See the autoplay rules below.
8. **Live region.** A visually hidden `aria-live="polite"` region that announces slide changes made by the controls, and stays silent during autoplay. See Accessibility requirements.

## Behavior specification

### The justification test

Before building, write down which condition in "Use it when" applies and what the visitor loses if panels two onward are never seen. If the loss is more than minor, use a grid, a list, or tabs (`./tabs.md`) instead. This test is the pattern's first behaviour, and it happens on paper.

### Manual navigation

- Previous and next move by one slide, or by one full group where the layout shows a group. The move takes 300 to 450 ms with an ease out curve. Faster feels twitchy, slower feels like waiting.
- At the ends, choose one behaviour per carousel and keep it: wrap around to the other end, or stop and disable the button in that direction. Wrapping suits image and story sets. Stopping suits step sequences, where going past the last step makes no sense.
- The picker, where present, jumps directly to its slide in the same 300 to 450 ms, or instantly if the jump crosses more than two slides, since a long sweep past intermediate slides reads as an error.
- Touch swipe is supported where the platform allows it, with a threshold of about 50 px of horizontal travel before the slide changes, so vertical page scrolling is never hijacked by a near vertical swipe.
- Mouse drag is optional and never the only way to move. If drag is implemented, a drag under 50 px snaps back, and text inside slides remains selectable for visitors who are not dragging.
- Keyboard focus inside a slide never triggers a slide change by itself. Focus moving to a partly visible slide scrolls the track to show that slide fully, so a keyboard visitor is never reading a panel that is half off screen.

### Autoplay rules

Autoplay is off by default. It may be turned on only when all of the following hold:

- The slides are ambient or illustrative in character: photographs, short quotes. Never instructions, offers with deadlines, prices, or anything the visitor must act on.
- The interval is at least 5000 ms per slide, and at least 1000 ms per 10 words for any slide containing text, whichever is longer. A quote of 40 words gets at least 5000 ms by the first rule and is still too fast for many readers, which is why quotes are the edge case, not the model.
- A visible pause button is present from the first second, at least 44 by 44 px, and pausing is permanent until the visitor presses play. Hover or focus pausing is an addition, never a substitute for the button.
- Autoplay pauses immediately and stays paused while: the pointer is over the carousel, keyboard focus is anywhere inside it, the browser tab is not visible, or the carousel is off screen in the page.
- Autoplay never resumes on its own after the visitor has paused it, after focus has left, or after the tab becomes visible again, unless the visitor presses play. A carousel that restarts itself teaches the visitor that their action did not count.
- Autoplay is disabled entirely under `prefers-reduced-motion`, with no play button offered as a workaround. The visitor who asked their system for less motion does not get a moving carousel with extra steps.
- Autoplay stops permanently at the last slide if the carousel does not wrap. A looping carousel with autoplay and wrapping must still obey every pause rule above.

### Keyboard and focus

- Tab order: pause or play button where present, then previous button, then the focusable elements of the currently visible slide only, then next button, then the picker where present. Non visible slides and their links and buttons are removed from the Tab order with `inert` or `visibility` handling, never left as invisible Tab stops.
- Left Arrow and Right Arrow move between slides only when focus is on the previous or next buttons or the picker, following the tabs pattern convention. Arrow keys must not hijack a visitor who is arrowing through text or a form field inside a slide.
- Picker dots are a radio group in behaviour: one Tab stop, arrow keys move between dots, and the selected dot carries `aria-current="true"`. Where dots are individual buttons instead, each is a Tab stop and labelled "Go to slide 3".
- Slide changes triggered by the controls keep focus where it is. Focus never jumps to the incoming slide. The change is announced in the live region instead.
- Focus indicator: at least 2 px outline, at least 3 to 1 contrast, visible against the slide imagery. Test over the lightest and darkest slide.

## States

| State | Appearance | Behaviour |
| --- | --- | --- |
| First slide, no wrap | Previous button disabled, shown at reduced opacity with `disabled` set | Next moves forward, picker and counter show position 1 |
| Middle slide | Both buttons enabled | Both directions move, counter current |
| Last slide, no wrap | Next button disabled | Previous moves back, autoplay if on has stopped |
| Wrapping | Both buttons always enabled | Next on the last slide goes to the first |
| Autoplaying | Pause button showing "Pause", slides advancing on the interval | All pause conditions in force |
| Paused by visitor | Play button showing "Play" | No automatic resume, ever |
| Paused by hover or focus | Slides hold position | Resumes only if the visitor never used the pause button, after pointer or focus leaves, with the full interval restarted |
| Reduced motion | No autoplay, slide changes instant | Buttons, picker, swipe still work, transitions are 0 ms |
| Loading | Fixed height track with a neutral placeholder | Height set by the tallest defined slide ratio, so the page does not shift |

## Accessibility requirements

- The accessibility case against autoplay is direct, and this pattern states it plainly: moving content that starts on its own and lasts more than five seconds must have a mechanism to pause, stop, or hide it, under WCAG 2.2 Success Criterion 2.2.2. Beyond the rule, autoplay takes reading time away from people who read slowly, moves content away from screen magnifier users mid sentence, and creates motion that vestibular disorders make genuinely painful. That is why autoplay here is opt in per carousel, text light, slow, and permanently pausable, and why the default answer is no autoplay.
- Structure: `aria-roledescription="carousel"` on the region and `"slide"` on each panel, with numbered labels ("2 of 5"), so assistive technology can say what the thing is and where the visitor is in it. A plain list of divs with buttons announces as neither.
- The live region announces control driven changes only: "Slide 2 of 5: [slide title]". During autoplay it is silent, set with `aria-live="off"` on the rotating container, because announcing every five seconds over the visitor's own reading is worse than saying nothing.
- Slides that are not visible are hidden from assistive technology as well as from sight: `aria-hidden="true"` plus removal from the Tab order, kept in sync on every change. A screen reader visitor must never be offered a link the sighted visitor cannot see.
- Controls meet the standard target and contrast rules: 44 by 44 px minimum, text or icon plus label, 4.5 to 1 for the counter text, 3 to 1 for the button icons and focus outlines against the slide behind them. Arrow buttons overlaid on photography sit on a solid chip.
- Reduced motion handling is total for this pattern: no autoplay, no slide transition, no parallax or scale effect on slide images. See `./scroll-interactions.md` for the same rule applied to scrolling.
- Every slide's content passes the same checks as static content: heading order is not broken by slide order, links have meaningful text, and images have alt text per `./galleries.md`.

## Performance notes

- Render the first slide eagerly and load the rest lazily. Slides two onward load when the carousel becomes visible or on first interaction, whichever comes first. Downloading eight hero images to show one is the classic carousel tax.
- Fix the track height from the slide aspect ratio or the tallest slide before images load. Carousels are a leading cause of layout shift because each new slide image arrives at a different height.
- Use transform based movement for the track, not left, top, or margin animation, so the transition runs on the compositor and does not trigger layout on every frame.
- One resize or visibility observer per carousel, no scroll listeners for basic operation. Pause off screen work with `IntersectionObserver`, which is also what the autoplay pause rule needs.
- Keep the slide count honest. Above 8 slides, performance and attention both argue for a grid or list. If the set must be long, virtualise nothing: paginate it as a list instead.

## Common variants and their rules

### Card carousel on mobile, grid on desktop

- The breakpoint switch is a layout decision, not a content decision. The same cards, in the same order, with the same text, in both layouts.
- On mobile, show a sliver of the next card, about 16 to 24 px, as the affordance that more exists. A full width card with dots alone undersells the swipe.
- Scroll snapping (`scroll-snap-type: x mandatory`) aligns cards on release. The previous and next buttons still appear where the design uses them on desktop widths. On the swipe layout, dots or a counter carry position.
- The desktop grid must not inherit the carousel's hidden content rules. Everything is visible, nothing is in a track.

### Testimonial carousel

- One quote at a time, with the person's name, role, and business under it, per the provenance rule in `../core/anti-ai-slop.md`. A quote without a person is filler in motion.
- No autoplay by default. A quote is reading, and reading time belongs to the reader. If autoplay is used at all, it follows the full autoplay rules above, including the word count interval.
- Quotes of very different lengths change the track height. Fix the height to the longest quote at each breakpoint, or accept a layout shift on every change and count it against the page's shift budget. The first option is almost always right.

### Step carousel

- Steps are numbered in their content, not only in the counter: "Step 2: Fit the hinge".
- Wrapping is off. The last step ends with the task's real next action, not a loop back to step one.
- A step the visitor must complete, such as an acknowledgement, blocks the next button with the reason stated in text beside it. It never blocks silently.

### Image carousel

- First check `./galleries.md`. If the images are of one product, a gallery strip is usually the better pattern because every angle stays visible and comparable.
- An image carousel is justified for a sequence in time: a renovation in stages, a process from raw material to finished piece.
- Captions sit below the image on a solid background, not overlaid, so the caption length never depends on the photograph's brightness.

## Measurement

- Instrument the carousel before arguing about it: how many visitors reach slide two, slide three, and beyond, and how many use the controls at all.
- If fewer than about 10 percent of visitors ever see slide two, the content after slide one is effectively unpublished. Move it into the open or cut it.
- If control use is high and completion is high, the sequence is real and the pattern is earning its cost. Record that in the decision log, because the next redesign will question it.

## Content rules for slides

- Each slide is written to stand alone: its own heading or clear opening line, its own complete point, no "as mentioned in the previous slide" references. Most readers arrive at one slide, not at the set.
- Text per slide stays short: a heading plus at most about 40 words for a reading slide. A slide that needs scrolling inside itself is a page section that took a wrong turn.
- Calls to action appear on the first slide or outside the carousel entirely. The same call to action repeated on every slide is an admission that the slides are interchangeable adverts, which is a layout problem, not a carousel setting.
- Links inside slides have text that makes sense out of context, because the slide a screen reader announces may be the only context the visitor gets: "Read the delivery study" rather than "Read more".
- Image slides follow `./galleries.md` for alt text, sizing, and compression. A carousel does not lower the standard for the images inside it.

## Failure and edge cases

- With JavaScript unavailable or failed, all slides show stacked in order, each fully readable. A carousel that renders as one clipped slide and four unreachable ones without script has hidden content behind a single point of failure.
- With one slide delivered by a content system that expected five, the controls, picker, and counter are not rendered. A carousel of one is a panel.
- Slides arriving late from a content system must not reorder a set the visitor is already reading. New content goes at the end, and the current slide never changes under the visitor without their action.
- Printing shows all slides in order, or the first slide with the rest as a list. A printed page showing only slide three of five, because that was current at print time, is a defect with a paper trail.

## Decision checklist before building

- Which "Use it when" condition applies, written in one sentence?
- What is lost if slides two onward are never seen, and is that loss minor?
- Autoplay: off, or on with every autoplay rule in this file implemented and tested?
- Wrap or stop at the ends, and why?
- What does the set look like with no script, and is that version acceptable?
- What will be measured after launch, and what number would trigger replacing the carousel with a list?

If the first two answers are uncomfortable, stop. The honest output of this pattern is often a grid.

## The anti-pattern

The sloppy version is the autoplaying homepage hero: five slides, five different messages, five different buttons, rotating every 3000 ms with no pause button, dot indicators at 8 px, and text baked into the images where it cannot be read by a screen reader or selected by anyone. The marketing team's second and third priorities live on slides that under five percent of visitors ever see, the first slide's button moves just as the visitor reaches for it, and the whole apparatus stops a screen magnifier user from ever finishing a sentence.

It fails because it inverts the pattern's logic. A carousel hides content by design, so it is only defensible for content that loses little by being hidden. The anti-pattern puts the page's most important content inside the hiding machine, then adds a timer to move it away faster. The fix is not a better carousel library. It is one hero message in the open, the secondary messages as sections below it, and a carousel only where a real sequence remains after that honest layout is done.

Related: `./galleries.md` for image sets that should sit still, `./tabs.md` for labelled panels the visitor chooses between without a timer, `./scroll-interactions.md` for swipe and scroll behaviour shared with this pattern.
