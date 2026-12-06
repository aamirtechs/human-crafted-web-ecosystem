# Motion

## Purpose

Motion in this system has one job: explain. It shows where an element came from, where it went, and whether an action took effect. This file is the motion language every other pattern defers to: the duration scale, the easing curves, the choreography rules, and the reduced-motion contract. If an animation cannot name which of the three jobs it does (explain a state change, direct attention, confirm an action), it is cut. That rule is principle 8 of [core/design-philosophy.md](../core/design-philosophy.md), and this file is how it is enforced.

## Use it when

- An element enters, leaves, or changes state and the change would otherwise be a jump cut the user has to reconstruct: menus opening, items removed from a list, a panel replacing another panel.
- A spatial relationship needs showing: a thumbnail expanding into the product image, a card moving to the column it was dropped in.
- An action needs confirmation that static feedback cannot carry alone, such as a toggle knob traveling to its new position.
- Attention must move to one specific place, once: the field with the error, the result that just arrived off-screen.

## Do not use it when

- The change is instant by nature or by expectation: text appearing as the user types, a counter updating, a checkbox checking. Animate nothing under 100 ms of perceived work.
- The element animates on a loop with no user action behind it: floating shapes, pulsing logos, auto-scrolling logos or text. Loops are decoration by definition. The one permitted loop is a loading indicator, governed by [loading-states](loading-states.md).
- The animation repeats on every occurrence of a routine event. The tenth item added to a list animates exactly as little as the first: none, unless the first one needed it.
- The user is reading. Never animate text blocks, article content, or anything mid-paragraph.
- A page load. Content does not fade, rise, or stagger in on arrival. The user came for the content; making them wait 400 ms to watch it assemble is a tax on every visit.

## Anatomy

1. **Trigger.** A user action or a state change. Motion never starts on a timer for its own sake, except loading indicators.
2. **Property.** What changes: `transform` or `opacity`, per the property rules below.
3. **Duration.** One step from the duration scale. Nothing between steps, nothing invented per component.
4. **Curve.** One of the three named easing curves. No per-component custom curves.
5. **End state.** The element comes fully to rest in its final layout position. No resting offsets, no elements parked mid-transform.

## Behavior specification

This section is the motion system itself. Component and pattern specs pick values from it; they do not invent their own.

### Duration scale

| Token | Duration | Used for |
| --- | --- | --- |
| `motion-instant` | 0 ms | State changes under reduced motion; changes that must feel synchronous with input |
| `motion-fast` | 120 ms | Exits, small state changes: press feedback release, icon swaps, tooltip appearance, toggle color change |
| `motion-base` | 200 ms | The default: menus, dropdowns, toggle travel, tab indicator movement, inline expansions |
| `motion-slow` | 320 ms | Large surface changes: drawers, modals, full panels, image expansion |
| `motion-page` | 400 ms | The ceiling: shared-element transitions between views, used rarely and only with a written reason |

Rules:

- Nothing exceeds 400 ms. If a change needs longer to read, the change is too complex; split it or make it instant.
- Entrances use `motion-base` or `motion-slow`. Exits are one step faster than the entrance of the same element: a modal enters at 320 ms and leaves at 200 ms. Leaving is a dismissal; the user has already decided.
- Hover responses are 120 ms or instant. A hover effect that takes 320 ms to arrive feels like the interface is thinking.
- Distances under 8 px use `motion-fast`. Full-height drawers use `motion-slow`. Duration scales with the size of the change, not with how important the designer feels it is.

### Easing curves

Three curves, defined once as tokens. All are cubic-bezier values; use them verbatim.

| Token | Value | Used for |
| --- | --- | --- |
| `ease-out` | `cubic-bezier(0.16, 1, 0.3, 1)` | Entrances and arrivals. Starts fast, settles gently: the element is eager to appear and lands without a bounce. |
| `ease-in` | `cubic-bezier(0.55, 0, 1, 0.45)` | Exits only. Starts slow, accelerates away: the element is leaving and does not linger. |
| `ease-in-out` | `cubic-bezier(0.65, 0, 0.35, 1)` | Movement between two on-screen positions: tab indicators, reordering items, a panel sliding to swap with another. |

Rules:

- No bounce, no overshoot, no elastic curves. Overshoot says playful; almost no product in this system is making that claim, and an overshooting dialog undermines the serious ones.
- Linear is for loading indicators and progress only, where constant speed is the honest representation of the work.
- The CSS keywords `ease` and `ease-in-out` as shipped by browsers are not used; the tokens above replace them so every product moves the same way.

### Distance and scale conventions

- Small elements (menus, tooltips, popovers) enter by moving 4 to 8 px toward their final position while fading from opacity 0. They originate from their trigger: a dropdown travels down from its button, never up from below the screen.
- Large surfaces (drawers, modals) travel their full width or height on `transform`, with a fade only if the surface is a modal overlay scrim: scrim opacity 0 to 1 over the same duration as the panel.
- Scale is used sparingly: 0.96 to 1 for a modal or popover entering, nothing smaller. Elements never scale from 0; a thing growing from nothing reads as a cartoon, not an interface.
- List items being removed collapse: opacity to 0 over 120 ms, then height to 0 over 200 ms, so the items below move up once, smoothly, instead of jumping.
- Nothing moves on the diagonal. Movement is horizontal or vertical, matching the layout axis that caused it.

### Choreography and staggering

- One moving element per user action is the default. Two is acceptable when one causes the other (scrim plus panel). Three or more moving at once needs a written reason.
- Staggering is permitted only for a set of items arriving as one result (a gallery of search results, a set of cards from one fetch), and only under these limits: 30 ms offset per item, maximum 5 items staggered, items after the fifth arrive with the fifth. Total added time never exceeds 120 ms.
- Staggering is never used on page load, on lists the user scrolls through, or on text. Items entering on scroll do not animate at all in this system: no fade-up-on-scroll sections. Scroll-triggered reveals delay content the user has already reached, and they fire inconsistently on fast scrolling and keyboard navigation.
- When two changes happen together, the primary one (the thing the user acted on) moves first or at full duration; secondary feedback follows within the same total window. Sequences that chain animations end to end (open, then highlight, then tooltip) are banned: total motion per action stays under 400 ms.

### Properties: layout versus transform and opacity

- Animate `transform` and `opacity` only. They composite without layout or paint work.
- Never animate `width`, `height`, `top`, `left`, `margin`, or `padding` in a transition. Where an expansion seems to need height (accordions, expanding rows), use a `grid-template-rows` 0fr to 1fr transition or a measured `max-height` only when the content height is known and small, and accept the cost consciously; the accordion pattern states its choice.
- FLIP (measure, invert with transform, play) is the approved technique for reorder and shared-element movement: record the first position, apply the change, invert with a transform, then transition the transform to zero.
- `will-change` is applied only during the animation, by the component running it, and removed on completion. Leaving `will-change: transform` on standing elements wastes memory on every device.

### The reduced-motion contract

This contract has no exceptions, per principle 8. Every animation defined anywhere in this system ships with its reduced-motion behavior in the same specification.

Under `@media (prefers-reduced-motion: reduce)`:

1. **All travel is removed.** Nothing translates, scales, or slides. Elements appear in their final position.
2. **State changes still happen, instantly or by crossfade.** A permitted substitute is an opacity crossfade of 120 ms or less where an instant swap would be genuinely hard to follow (a full panel swap). Where a crossfade is used, the spec says so explicitly.
3. **Loading indicators stop rotating and pulsing.** A spinner becomes a static icon plus its text label, per [loading-states](loading-states.md).
4. **Auto-playing media does not play.** Video and animated images render their poster or first frame, with a working play control.
5. **Smooth scrolling is off.** Anchor jumps and programmatic scrolls are instant (`scroll-behavior: auto`). Parallax of any kind is disabled, not slowed.
6. **The end state is pixel-identical.** Reduced motion changes how elements arrive, never where they end up or what they say. A user who opts out of motion gets the same interface, minus the movement.
7. **JavaScript checks match too.** Code that animates through the Web Animations API or a library reads the same media query (`window.matchMedia('(prefers-reduced-motion: reduce)')`) and applies the same rules. CSS-only compliance is a common failure: the stylesheet behaves and the script does not.

Products also honor an in-app motion setting where the platform offers one, and the stricter of the two settings wins.

### Keyboard and focus

- Motion never moves focus. Focus changes are specified by the pattern that caused the state change (dialogs in [confirmation-states](confirmation-states.md), error summaries in [error-states](error-states.md)), and they happen immediately, not at the end of an animation.
- An element must be operable the moment it is visible, not when its entrance finishes. A menu button accepts keys during the 200 ms the menu is opening.
- Focus rings never animate. The ring appears instantly and stays put, even on an element that is itself moving; in practice, do not move the focused element at all.
- Escape and other dismissal keys take effect immediately and cut any exit animation to the end state. The user who presses Escape wants the thing gone, not gone in 200 ms.
- Content that appears as the result of keyboard action (search results, filtered lists) does not animate in; see the page-load rule above.

### Named transitions

The library's recurring transitions, specified once. Patterns reference these by name instead of restating values.

| Transition | Duration | Curve | Movement |
| --- | --- | --- | --- |
| Dropdown or menu open | 200 ms | `ease-out` | 6 px from trigger direction, opacity 0 to 1 |
| Dropdown or menu close | 120 ms | `ease-in` | Reverse of open |
| Modal open | 320 ms | `ease-out` | Scale 0.96 to 1, opacity 0 to 1, scrim fades with it |
| Modal close | 200 ms | `ease-in` | Reverse of open |
| Drawer open | 320 ms | `ease-out` | Full width travel on one axis |
| Drawer close | 200 ms | `ease-in` | Reverse of open |
| Tab indicator | 200 ms | `ease-in-out` | Horizontal travel to the active tab |
| Toast in and out | 200 ms in, 120 ms out | `ease-out`, then `ease-in` | 8 px vertical travel, opacity |
| List item removal | 120 ms, then 200 ms | `ease-in`, then `ease-in-out` | Opacity out, then height collapse |
| Accordion open and close | 200 ms | `ease-in-out` | Height via the grid rows technique in the accordion pattern |

Under reduced motion, every row in this table resolves to the contract below: instant, or a crossfade of 120 ms or less where the owning pattern specifies one.

### Implementation notes

Define the tokens once, as CSS custom properties, and reference them everywhere:

```css
:root {
  --motion-fast: 120ms;
  --motion-base: 200ms;
  --motion-slow: 320ms;
  --ease-out: cubic-bezier(0.16, 1, 0.3, 1);
  --ease-in: cubic-bezier(0.55, 0, 1, 0.45);
  --ease-in-out: cubic-bezier(0.65, 0, 0.35, 1);
}

@media (prefers-reduced-motion: reduce) {
  :root {
    --motion-fast: 0ms;
    --motion-base: 0ms;
    --motion-slow: 0ms;
  }
}
```

- Zeroing the duration tokens under reduced motion is the floor, not the whole contract: loops, parallax, autoplay, and smooth scrolling need their own explicit rules, as the contract states.
- Components use the tokens, never literal durations. A literal `transition: all 0.3s` in a stylesheet is a review defect: it animates properties nobody chose, at a duration nobody approved.
- The word `all` is banned in transitions in this system. Name the properties: `transform`, `opacity`, or the one other property a spec explicitly approves.

## States

| State | Treatment |
| --- | --- |
| Resting | No transform, full opacity, no animation running |
| Entering | `ease-out`, one step from the scale, from the offset defined above |
| Exiting | `ease-in`, one step faster than the entrance |
| Moving in place | `ease-in-out`, transform only |
| Reduced motion | Instant change, or crossfade of 120 ms or less where specified |

## Accessibility requirements

- The reduced-motion contract above is the core requirement and it is absolute. Test every animated component with the media query emulated and with it set at the operating system level.
- No animation flashes more than 3 times per second. Nothing in the duration scale can produce a strobe unless a loop is misused; loops other than loading indicators are already banned.
- Animation never carries information alone. A shake does not mean error (and is banned: see [error-states](error-states.md)); a slide does not mean saved. The state change must be readable from the end state, in text or position, with motion removed.
- Vestibular safety: no full-viewport movement, no parallax, no zoom transitions between pages. Large surfaces move along one axis only, per the distance rules.
- Focus and announcement behavior follows the owning pattern; motion adds no announcements of its own.

## Performance notes

- Budget: at most two composited animations running at once in normal use (typically one surface plus its scrim). Every additional concurrent animation is jank risk on low-end Android devices, which are the reference hardware for this system.
- Hold 60 frames per second on a mid-range device or cut the animation. Test with CPU throttling at 4 times slowdown; if frames drop, shorten the distance before shortening the duration, since distance is what the compositor pays for.
- Use the Web Animations API or CSS transitions; do not run animation loops in JavaScript with timers. Respect the page visibility state: animations in hidden tabs pause automatically with CSS, and script-driven ones must check.
- Images and video that animate in must already be loaded; an entrance animation over a blank box that pops an image in at the end is worse than no animation.

## The anti-pattern

The slop version is the page that fades up section by section as you scroll, floats two gradient shapes behind the hero, bounces its call to action every few seconds, and eases every hover with a different hand-tuned curve. Each element fails the removal test from [core/anti-ai-slop.md](../core/anti-ai-slop.md): remove any of them and nothing is lost, because none of them explained anything. Together they do active harm. They delay content, they make a fast scroller seasick, they announce that the design budget went to decoration instead of decisions, and under `prefers-reduced-motion` the whole layer collapses to nothing, revealing that it was carrying no information in the first place. One 200 ms ease-out on the menu, doing a real job, is the standard.
