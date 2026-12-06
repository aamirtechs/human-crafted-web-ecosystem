# Scroll interactions

## Purpose

Scrolling is how the visitor reads the page, so anything that reacts to scrolling is intervening in the act of reading. This pattern covers the small set of scroll driven behaviours that earn that intervention: revealing content as it arrives, keeping a useful element in reach, showing reading progress where progress matters, returning to the top, and depth effects. The governing principle is number 8 in `../core/design-philosophy.md`: motion with a job. A scroll effect with no job is decoration charged to the visitor's attention and battery.

## Use it when

- **Reveal on scroll:** a long page has distinct sections, and a gentle arrival helps the visitor register that a new section has begun, without delaying content that is already on screen.
- **Sticky elements:** a control or summary stays useful for the whole length of a region: a buy panel beside a long product description, a table of contents beside an article, a filter bar above a long list. See `../templates/pages/product-detail.md` for the sticky buy column.
- **Scroll progress:** the content is long form with a real end the visitor is working toward, such as an article, a guide, or a multi part report, and knowing how far through it they are changes behaviour.
- **Back to top:** the page is long, the footer is far from the header navigation, and returning by hand is a genuine chore, typically beyond about five viewport heights.
- **Parallax:** almost never. See the restraint rules below for the narrow case where a background moving slower than the foreground carries meaning, such as depth in a product scene.

## Do not use it when

- The page is short. A page of two or three viewports needs no progress bar, no back to top button, and no reveal choreography. The scrollbar already does all three jobs.
- Reveal animation would delay content the visitor came for: prices, specifications, the answer in the first section. Content above the fold is never revealed on scroll. It is simply there.
- A sticky element would compete with a sticky header, a sticky cookie notice, and a chat widget for the same edges of the same small screen. One sticky element per edge per viewport is the ceiling, and on mobile usually zero is right.
- Progress would be a lie: an infinite feed, a page whose length grows as it loads, or a short page where the bar completes in the first screenful.
- Parallax is proposed as atmosphere. "It adds depth" is not a job. If the effect cannot be described as information, cut it.

## Anatomy

1. **Reveal target.** A section or element that starts in its resting state and transitions to its final state when it enters the viewport. Its final state is its only real state: with no script, the content shows in full.
2. **Sticky element.** An element with a defined stick range: the parent region it may travel within, the offset from the viewport edge where it stops, and the point where it releases and scrolls away with its parent.
3. **Progress indicator.** A bar or a percentage figure, fixed at the top of the viewport or placed in the article header, that fills in proportion to reading position in one specific article or document region.
4. **Back to top control.** A button, not a link styled as one, with a text label or an arrow icon plus the label "Back to top", appearing after a defined scroll threshold.
5. **Parallax layer.** A background layer with a defined speed ratio against the foreground scroll, inside a container with a fixed height, where the layer is decorative and hidden from assistive technology.

## Behavior specification

### Reveal on scroll

- Trigger threshold: an element reveals when at least 15 percent of it, or its top edge plus 50 px, has entered the viewport, whichever comes first for tall elements. Elements taller than the viewport trigger on their top edge, never on a percentage they can never reach.
- The reveal is a fade from opacity 0.9 or a rise of 8 to 16 px with a fade, lasting 250 to 400 ms, ease out. Full opacity 0 to 1 fades over large areas read as content arriving late. A small rise plus a short fade reads as settling into place. Pick one reveal style per site and use it everywhere.
- Reveal happens once. Scrolling back up never hides content again, and scrolling down a second time never replays the effect. Content that disappears when scrolled past is content the visitor cannot re-read.
- Staggering inside a group is capped: items in one grid may offset by 50 ms each, to a maximum total of 300 ms. A six card grid that takes a second and a half to assemble is a loading screen wearing an animation's clothes.
- No script, no hiding. Elements are never set invisible in CSS and then made visible by JavaScript. If the script fails, is blocked, or has not run yet, every element is visible in its final state. The enhancement adds the starting offset only after the observer is running, immediately before it can be triggered.
- Content that enters the viewport because the visitor jumped, via a fragment link, a find in page match, or a restored scroll position, shows instantly in its final state. Animation is for arrival by scrolling only.

### Sticky elements

- Stick with CSS `position: sticky` and a stated `top` or `bottom` offset. Do not rebuild sticky behaviour in script with scroll listeners and transforms: the CSS version is smoother, cheaper, and survives conditions the script version gets wrong.
- The stick range is the parent. A buy panel sticks within the product section and releases at its end. It never follows the visitor into the reviews, the footer, or the next product.
- Leave a gap: the sticky offset clears the sticky header by at least 16 px, so the two never touch or overlap. If the page has no sticky header, the offset is 16 to 24 px from the viewport edge.
- A sticky element taller than the viewport minus its offsets must not stick in a way that traps its own lower content off screen. Either let it scroll internally with its own scrollbar removed from the design (prefer not to), or do not stick it, or stick it to the bottom edge so its end is reachable. Test at 600 px viewport height, not only on a tall monitor.
- On viewports under the site's main breakpoint, sticky side panels unstick and stack in document order, unless the element is a compact bar whose mobile sticky behaviour is specified separately, such as a product buy bar. Unsticking is the default. Every exception is a decision.
- Sticky elements never cover content. Reserve the space they occupy in the layout. An element that floats over text it was not designed to cover is a bug, however it was described in the handover.

### Scroll progress

- Progress measures one named region, usually the article body, from its first line to its last. It does not measure the whole document including comments, recommendations, and the footer, which would make the bar stall at 70 percent for the part the visitor actually came to read.
- Update with `IntersectionObserver` on sentinel points or with a passive scroll handler throttled by `requestAnimationFrame`. The bar width is a transform scale, not a width change, so updates cost no layout.
- The bar is 2 to 4 px tall, sits at the very top of the viewport above or in place of a border, and carries no text, no percentage, and no controls. It is a gauge, not a widget.
- At the top of the region the bar reads empty, at the end it reads full, and it moves in both directions with scrolling. A bar that only fills and never empties on scroll up is reporting history, not position.

### Back to top

- Appearance threshold: the control appears after the visitor has scrolled at least two viewport heights, and only when the page is at least five viewport heights long. Below those numbers it is clutter solving an absence.
- It sits in a consistent corner, bottom right by default, clear of chat widgets and sticky bars, at least 44 by 44 px, and fades or slides in over 200 ms. It disappears again within 200 ms of returning above the threshold.
- Activation scrolls to the top smoothly over a duration based on distance, roughly 300 to 600 ms, capped at 600 ms, unless reduced motion applies, in which case the jump is instant.
- After the scroll, focus handling matters: if the control was activated by keyboard, focus moves to the top of the page, to the main heading or a `tabindex="-1"` target at the document start. Leaving focus on a button that has scrolled a full page away from the visitor's new position strands keyboard users at the bottom of a page they are no longer looking at.

### Parallax restraint

- The permitted case: a background image or layer moving at 0.8 to 0.95 of the foreground speed, inside a bounded section, where the relative movement shows depth that is part of the subject, such as layers of a landscape the business operates in, or a product photographed in a real space.
- Ratios below 0.8, foreground elements moving at different speeds from each other, and horizontal parallax are all banned. They are the settings that produce motion sickness complaints and the ones with no information in them.
- Parallax never applies to text, controls, or anything the visitor must read or tap. Text moves at exactly the scroll speed, always.
- The layer is sized so its edges never show at any point in its travel: oversize it by the full travel distance plus 10 percent, and clip it inside its section.
- Parallax is the first effect removed when a page has a performance problem, and it is removed entirely under reduced motion, where the layer scrolls at speed 1.0 like everything else.

### Keyboard and focus

- No scroll interaction may require scrolling to reach a control. Every sticky or revealed control is also reachable in normal document order by Tab.
- Reveal on scroll never moves focus and never hides focusable content from the Tab order. An element not yet revealed is still in the document, and if a keyboard visitor tabs to a link inside an unrevealed section, the page scrolls to it and the section shows its final state immediately.
- Sticky elements keep their natural Tab order. A buy panel that sticks visually beside the description does not change where its button falls in the focus sequence.
- Back to top follows the focus rule above. With a pointer, focus is not forced. With a keyboard, focus goes to the top target.
- Smooth scrolling from any control in this pattern respects the reduced motion setting: under `prefers-reduced-motion`, all programmatic scrolls are instant, including anchor jumps initiated elsewhere on the page, which is set once with CSS `scroll-behavior` guarded by the media query, not reimplemented per component.
- Focus indicator visibility: a sticky header or bar must never cover the focused element. Use `scroll-margin-top` on focusable targets and section headings equal to the sticky header height plus 16 px, so fragment jumps and focus scrolls land clear of the header.

## States

| State | Appearance | Behaviour |
| --- | --- | --- |
| Reveal pending | Element in final position, at most a 16 px offset and reduced opacity, applied by script only | Triggers once at the threshold |
| Revealed | Final state, indistinguishable from static content | Never reverses |
| No script | All content in final state | Page fully usable, no hidden sections |
| Sticky, unstuck | Element in its natural position at the top of its range | Scrolls normally |
| Sticky, stuck | Element fixed at its offset while its parent scrolls past | Releases at the parent end |
| Sticky, released | Element resting at the bottom of its parent range | Scrolls away with the page |
| Progress, start or end | Bar empty at region start, full at region end | Tracks in both directions |
| Back to top, hidden | Control not rendered or fully transparent and non focusable | Appears only past the threshold |
| Back to top, visible | Button at its corner, 44 by 44 px minimum | Smooth scrolls, or jumps instantly under reduced motion |
| Reduced motion | No reveals, no parallax, instant scrolls, progress bar still updates | Every informational behaviour kept, every decorative one removed |

## Accessibility requirements

- `prefers-reduced-motion` is honoured everywhere in this pattern, with no exceptions, following principle 8 of `../core/design-philosophy.md`. Reveal animations are removed, parallax speed becomes 1.0, smooth scrolling becomes instant, and sticky positioning, which is placement and not motion, stays.
- Nothing essential is available only after a scroll effect. Content hidden pending reveal is a failure mode, not a state: screen reader visitors navigate by heading and landmark, not by viewport, so a section that waits for a viewport trigger must already be present and readable in the accessibility tree in its final form.
- The progress bar is decorative information for sighted readers and is hidden from assistive technology with `aria-hidden="true"`. A screen reader already announces position through its own navigation. Do not give the bar a progressbar role on a page: that role belongs to a task the visitor is waiting on, not to reading position.
- The back to top button has a text accessible name, "Back to top". An arrow glyph alone is not a name.
- Sticky elements must not obscure the focused element or the current reading line at 200 percent zoom or on a 320 px viewport. At high zoom, unstick side panels entirely: a panel that takes half a magnified viewport is a wall.
- Scroll driven motion must never flash, blink, or change faster than three times per second. Nothing in this pattern comes close, and nothing may be added that does.
- Colour and contrast of sticky bars and the back to top button meet the standard rules against the content scrolling beneath them: give them a solid background, because text over passing photography has no stable contrast ratio.

## Performance notes

- Scroll listeners: at most one passive scroll listener per page for this pattern's needs, and prefer none. Reveal and sticky are handled by `IntersectionObserver` and CSS. Progress uses an observer or a single `requestAnimationFrame` throttled passive handler. A listener that runs layout reading code, such as offset measurements, on every scroll event is the classic cause of scroll jank.
- Never read layout (`getBoundingClientRect`, `offsetTop`, `scrollHeight`) and then write styles in the same handler across many elements. Cache measurements on resize, invalidate them there, and write only transforms and opacity during scroll.
- Animate only `transform` and `opacity` in reveal and parallax work. Height, top, margin, and width animations during scroll force layout on the main thread and drop frames on mid range phones, which is where most visitors are.
- Parallax implemented with a scroll listener and background position changes is the most expensive version of the most optional effect. If parallax survives the restraint test, implement it with `animation-timeline: scroll()` where supported and a static layer as the fallback, never with per frame script.
- Reveal observers disconnect after firing. An observer watching 200 revealed elements for the rest of the session is small but real waste, and it signals the reveal was set up as decoration rather than as a one time arrival.
- Sticky elements containing images, video, or heavy components cost paint on every frame they move. Keep sticky content light: a buy panel with a price and a button, a contents list, a filter bar. Not a video.
- Test on a throttled mid range Android profile, not only on a desktop. Scroll effects that hold 60 frames per second on a workstation routinely fall to 30 on the devices visitors actually use, and the visitor experiences that as the page feeling cheap.

## Choosing between the effects

A page may carry several of these behaviours, but each one is approved separately, against its own test:

| Effect | The one sentence job | Cut it when |
| --- | --- | --- |
| Reveal on scroll | Marks the start of a new section on a long page | The page is under five viewports, or the reveal delays any content |
| Sticky element | Keeps one control or summary in reach for one region | A second element wants the same edge, or the element is taller than the viewport |
| Progress bar | Shows position inside one long document | The page is not a document, or the region has no clear end |
| Back to top | Saves a long climb on a long page | The page is under five viewport heights |
| Parallax | Shows depth that is part of the subject | The sentence cannot be finished without the word "atmosphere" |

## Anchor jumps and fragment links

- Fragment navigation is a scroll interaction, and it follows this file's rules: instant under reduced motion, smooth otherwise over 300 to 600 ms, and landing clear of sticky elements through `scroll-margin-top`.
- A fragment that names a closed accordion section opens it before scrolling, following `./accordions.md`. A fragment that names a tab panel selects its tab, following `./tabs.md`. Landing a visitor at a closed section that contains their link target is a failed jump.
- After a fragment jump, focus moves to the target where the target is the destination of a deliberate link activation, such as a table of contents entry or a skip link. Passive page load with a fragment scrolls without stealing focus from the document start for screen reader users, who navigate by structure.

## Scroll restoration and history

- Let the browser restore scroll position on Back and Forward by default. Overriding restoration to always start at the top makes a long list page hostile: the visitor opens an item, comes back, and loses their place.
- The exception is a genuine new page view in a single page application, which starts at the top and moves focus to the new page heading. State which rule a project follows in its decision log, because mixing them is what visitors experience as random.
- Infinite loading lists must offer a way back to a specific item: position in the URL, or a restored list state. A list that reloads from item one on return has discarded the visitor's work of scrolling.

## Scroll hijacking, banned outright

- Never take over the scroll itself: no script that converts wheel or touch input into staged full screen panels, no forced snap between sections on a content page, no scroll speed modification. The visitor's scroll is their reading pace, and overriding it breaks screen magnifiers, keyboard scrolling, and the basic contract of a web page.
- Full screen section snapping is allowed only in a genuine presentation format, such as a product story microsite built as slides, and only where every section is also reachable by normal navigation and the content survives with the snapping script removed.
- Horizontal scroll regions inside a page are limited to data tables, code blocks, and card carousels built to `./carousels.md`. Body text never scrolls sideways, at any viewport, for any effect.
- A scroll listener that triggers a modal, a signup prompt, or an exit offer at a percentage depth is a marketing interruption, not a scroll interaction, and it is not specified or defended by this file. If a project insists on one, it follows the popup rules of the project, fires at most once per visitor, and never on a page where the visitor is completing a task.

## Decision checklist before building

For each effect proposed on a page, record in the decision log:

- The effect, and its one sentence job from the table above.
- The threshold or range numbers chosen, not the defaults copied blindly.
- Its behaviour under `prefers-reduced-motion`, stated explicitly.
- Its behaviour with no script, stated explicitly.
- What it costs on a mid range phone, and how that was checked.

An effect with a blank line in this list does not ship. The list is short on purpose: if filling it in feels like paperwork, the effect was decoration and the paperwork just proved it.

## The anti-pattern

The sloppy version reveals everything: every heading, card, and image fades up 40 px over 800 ms, staggered, so the page assembles itself like a presentation while the visitor waits to read it. Half the content is invisible until JavaScript runs, and invisible forever when it does not. A parallax hero moves three layers at three speeds, a progress bar tracks the whole document including the footer, a back to top button appears after half a screen, and a sticky header, sticky buy bar, sticky chat bubble, and sticky cookie notice divide a phone screen between them, leaving a letterbox of actual page in the middle.

It fails because each effect was added as decoration, and decoration compounds. One 300 ms reveal is a courtesy. Forty of them are a tax on every scroll, paid in attention, in frames, and in the visitor's growing sense that the page is performing instead of informing. The test from the philosophy applies to every element here: name the job, in one sentence, or remove the effect. Reveal marks a new section. Sticky keeps one useful control in reach. Progress measures one long document. Back to top saves a long climb. Parallax, on almost every real page, has no sentence, and goes.

Related: `./galleries.md` for reveal behaviour inside portfolio grids, `./carousels.md` for swipe thresholds shared with touch scrolling, `./tabs.md` for the sticky sub navigation alternative when tabs outgrow their strip.
