# Cards

## Purpose

A card groups one self-contained item (a product, a case study, a person, a post) so a set of parallel items can be scanned and compared. That is the entire job. Cards are for genuinely parallel items only. The moment content is not parallel, a card grid is the wrong structure and a list, table, timeline, or editorial layout will serve better.

## Anatomy

- **Media (optional).** Image or graphic with a fixed aspect ratio per grid, cropped consistently. Ratios are a per-project decision (4:3, 3:2, 16:10); mixed ratios in one grid are a defect.
- **Kicker (optional).** Category or type label in micro size, uppercase, `text-secondary`.
- **Title.** The item's real name. Links to the item when the card is a link.
- **Summary.** One to two lines of specific text. If every summary in the grid is the same length and shape, the content was written to fit the card, which is backwards.
- **Meta row (optional).** Date, price, location, duration: the facts a visitor compares.
- **Action (optional).** A link styled as a link, or nothing. The whole card is often the link; see accessibility.

## Variants

- **Standard content card.** Media, kicker, title, summary, meta. The default.
- **Product card.** Image, name, price, one differentiating fact (material, origin, capacity). Price alignment across the grid is mandatory: prices sit on a shared baseline.
- **Person card.** Portrait (consistent crop and treatment), name, role, one line of credential or context. No social icon rows.
- **Text-only card.** For items without honest imagery: documents, services, policies. A text-only card with a strong title beats a card with decorative stock.
- **Horizontal card.** Media left, content right, for lists and search results where vertical space is the constraint.
- **Stat card (dashboards).** One number, its label, and its comparison ("up 4% on last month"). The number is the loudest element; nothing else competes.

## States

Cards are usually containers, so states apply to the card-as-link case:

- **Default:** `surface` fill, hairline `border`, `radius-md` (or the project posture), no shadow.
- **Hover (linked card):** one change only: border darkens to `border-strong`, or the title takes the `action` color, or the media scales by 2 to 3 percent inside its crop. Choose per project. Lifting with a growing shadow is not on the list.
- **Focus:** when the card contains or is a link, the focus ring appears around the card or the title link, using `shadow-focus`. Keyboard users must see which card they are on.
- **Active:** no distinct state required beyond the link's.
- **Disabled / unavailable:** for product cards, an out-of-stock state changes the meta row and removes the action; the card itself stays legible. Do not grey the whole card into illegibility.

## Spacing and token usage

- Card padding: `space-4` compact, `space-5` standard. Internal gaps: `space-2` between kicker and title, `space-2` title to summary, `space-3` summary to meta.
- Grid gap: `space-5` to `space-6`, uniform. A grid with uneven gaps looks broken even when the cards are fine.
- Media bleeds to the card's edges (padding 0 at the media edge) or sits inside the padding. Per grid, one choice.
- Radius: `radius-md` default; in sharp systems cards are `radius-none` with borders, which is often the more distinctive result.

## Accessibility requirements

- One link per card. The pattern is a stretched link on the title, or a real link wrapping the card where the platform allows valid HTML. Never nest multiple links pointing at the same destination inside one card ("Read more" plus title plus image).
- Card images that duplicate the title link are decorative: empty `alt`.
- Heading order: card titles use the heading level the page structure requires, not a fixed level from the template.
- Stat cards: the comparison direction (up is good, down is good) is stated in text, never carried by color or arrow alone.
- Touch targets: the whole card may be the target; adjacent card targets keep the grid gap as separation.

## Anti-patterns

- **The icon-title-two-lines card** repeated for every feature, service, and value on the site. This is the single most recognizable generated layout. If the items have real differences, show them; if they do not, use a list.
- **Cards inside cards inside a section card.** Nesting beyond one level means the structure is wrong.
- **A card grid as the default section type** for testimonials, steps, team, pricing, and FAQs on the same page. Five grids in a row is a template, not a design.
- **Shadow on every card plus a border plus a background tint.** Pick one separation device.
- **"Learn more" as every card's action.** The link text should name the item or the outcome.
- **Equal-height cards forcing truncated, padded, or stretched content.** Let content set height where comparison does not matter; align the elements that do matter (price, action) deliberately.
