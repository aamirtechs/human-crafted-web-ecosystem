# Badges

## Purpose

A badge attaches one short fact to another element: a status (Paid, Draft), a category (New, Bestseller), a count (3 unread), or a qualifier (Vegan, Free cancellation). It is metadata, not decoration and not a headline. If the text would work as a heading or a sentence, it is not a badge.

## Anatomy

- **Text.** One to three words, or a number. Sentence case by default; uppercase micro only in editorial or industrial postures.
- **Optional dot or icon.** A status dot may precede the text for live states (Available, Closed). Icons inside badges are rare and must be standard symbols.
- **Container.** `radius-full` for pill badges, or `radius-xs` in sharp systems. The badge inherits the project's radius posture like everything else.

## Variants

- **Status badge.** Maps to the semantic colors: success, warning, danger, info, each using its `bg`, `border`, and `text` roles together. The set of statuses is finite and defined by the product (an order is Placed, Paid, Shipped, Delivered, Refunded), not invented per page.
- **Category badge.** Neutral: `surface-sunken` fill, `text-secondary` text, hairline border. Categories are taxonomy, not states, and must not borrow semantic colors.
- **Accent badge.** Reserved for the one commercial signal a listing needs (Bestseller, Only 2 left). Uses the accent ramp sparingly; this is a sanctioned accent appearance, which means it cannot appear on every item in a grid.
- **Count badge.** A number attached to a nav item, tab, or button. Shows the exact count up to 99, then "99+". Never used for counts the user cannot act on.
- **Removable tag.** In filters and form inputs (selected filters, added recipients): a badge with a remove button. The remove control is a real button with a label ("Remove filter: Vegan").

## States

Badges are mostly inert, so most states do not apply:

- **Default:** as per variant.
- **Interactive badges** (filter chips, selectable tags) are buttons or links and take the full state set from `buttons.md`: hover, focus with `shadow-focus`, active, and a selected state that differs by more than color (weight change, check mark, or fill inversion).
- **Disabled:** only for selectable tags in a disabled filter group; shown at reduced contrast with the reason available in the surrounding UI. Status badges are never disabled.

## Spacing and token usage

- Padding: `space-1` vertical, `space-2` horizontal (text badges); count badges are near-square with `space-1` on all sides and a minimum width equal to their height.
- Type: `micro` size, medium or semibold weight. A badge set in body size is a label that lost its way.
- Placement: inline after the element it describes, gap `space-2`; or overlaid on media corners for listing badges, offset `space-2` from the corner. One placement system per project.
- Semantic badge colors come only from the semantic token set. A project does not mint a purple "Pending" because the grid looked plain.

## Accessibility requirements

- Status is text, so it is already accessible; never reduce a status to a colored dot alone.
- Count badges: the accessible name of the parent element includes the count ("Messages, 3 unread"), and the badge itself is `aria-hidden` to avoid double announcement.
- Removable tags: the remove button is focusable, labelled, and operable by keyboard; focus moves sensibly after removal (to the next tag or the input).
- Contrast: badge text meets AA against its own background. Semantic `text` roles are calibrated for their `bg` roles; do not pair them across states.

## Anti-patterns

- **Badge confetti.** New, Sale, Popular, Limited, and Eco on one product card. Each badge devalues the others; one signal per item.
- **A badge on every item in a grid.** If everything is a Bestseller, nothing is. Grid-wide badges mean the taxonomy or the merchandising is broken.
- **Rainbow status systems.** Eight statuses in eight invented colors, none matching the semantic set. Visitors cannot learn a private color language.
- **Badges as buttons that are not buttons.** A filter chip that looks tappable but does nothing, or a status badge styled exactly like the site's pill buttons. Interactive and inert elements must be distinguishable.
- **ALL CAPS badge text with wide tracking on a friendly brand.** The badge shouts in a voice the brand does not have. Match the project's posture.
- **Percentage badges without a reference.** "Save 20%" needs the basis visible in the card (the struck-through price). A floating percentage is a claim without evidence.
