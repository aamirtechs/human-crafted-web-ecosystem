# Buttons

## Purpose

A button performs an action: submits, saves, deletes, opens, confirms. Links navigate; buttons act. The distinction is semantic and practical. Screen readers announce them differently, and visitors predict behavior from the distinction. A "button" that navigates to another page is a link wearing a costume, and it breaks both expectations.

## Anatomy

- **Label.** A verb phrase stating the outcome: "Save changes", "Book the table", "Download the report". Never "OK", "Submit", or "Click here".
- **Optional leading icon.** Only when the icon is a recognized symbol for the action (download arrow, plus, trash). The icon supports the label; it never replaces it, except in icon-only buttons under the rules below.
- **Optional count or value.** A badge inside a button ("Add 3 items") is allowed when the number changes the decision.

## Variants

- **Primary.** One per view. Filled with the `action` role color, inverse text. This is the action the page exists to produce.
- **Secondary.** Outlined (hairline `border-strong`) or filled with `surface-sunken`. For the credible alternative: "Save draft" beside "Publish".
- **Tertiary / text button.** No fill, no border, underlined on hover or treated as a link with button semantics. For low-stakes actions: cancel, dismiss, skip.
- **Destructive.** Filled or outlined in `danger` base. Reserved for actions that delete or cannot be undone. Destructive actions are never the primary variant unless destruction is the page's purpose.
- **Icon-only.** Permitted in toolbars and dense tables only, with an accessible name and a tooltip. Never for a page's primary action.

Sizes: default height 2.75rem (44 px, the minimum touch target), small 2.25rem for dense toolbars and tables only, large 3.25rem for hero-level calls to action. Horizontal padding is `space-5` for default, `space-4` for small, `space-6` for large.

## States

- **Default:** primary uses `action`; secondary uses transparent or `surface-sunken` fill with `border-strong`.
- **Hover:** primary moves to `action-hover`; secondary gains a `bg-subtle` fill. Hover never changes size, weight, or position. A button that grows on hover shifts the layout and looks nervous.
- **Focus:** the `shadow-focus` ring token, always visible, never removed. `outline: none` without a replacement ring is an automatic fail in review.
- **Active:** primary moves to `action-active`; a 1 px downward translate is acceptable on large buttons only.
- **Disabled:** `neutral-300` fill, `neutral-500` text, no hover response, `aria-disabled` where the element must remain focusable for discoverability. Disabled buttons must still explain themselves: pair with a hint ("Select a date to continue") whenever the reason is not obvious.
- **Loading:** label replaced or joined by a spinner at the label's left, width held constant so the layout does not jump, button disabled for the duration, `aria-busy="true"`. The label during loading states the action in progress ("Saving..."), not a generic "Please wait".

## Spacing and token usage

- Radius follows the project posture from `design-system/README.md`: `radius-sm` in sharp systems, `radius-md` in standard systems, `radius-full` only when pill buttons are the project's declared signature.
- Button groups: `space-3` between a primary and its secondary; `space-2` inside a toolbar group. Primary sits rightmost in left-to-right action rows at the end of a form, leftmost in a hero. Pick per project, then be consistent.
- Vertical rhythm: a button following a paragraph gets at least `space-5` above it.

## Accessibility requirements

- Real `<button>` elements for actions, real `<a>` for navigation. No `div` buttons.
- Minimum target 44 by 44 px (WCAG 2.5.8 AA at 24 px is a floor; this system holds 44 for anything a finger touches).
- Focus ring visible on every background the button can sit on, including photography: the two-part `shadow-focus` token exists for this.
- Loading and disabled states conveyed to assistive technology, not by color alone.
- Icon-only buttons carry an `aria-label` that states the action, and the same text in a tooltip for sighted users.

## Anti-patterns

- **Two primary buttons side by side.** The page has not decided what it wants. Demote one.
- **A pill, a rounded rectangle, and a sharp button in one view.** Radius drift reads as three templates stitched together.
- **Gradient fill on the primary button.** The default SaaS look. A flat brand color with a confident label looks designed; a gradient looks generated.
- **Labels like "Get started", "Learn more", "Explore"** with no object. State the destination or the outcome.
- **Full-width primary buttons on desktop** outside of checkout and mobile patterns. They read as desperation.
- **Hover lift with a growing shadow** on every button. One site-wide hover behavior, subtle, or none.
