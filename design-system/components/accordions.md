# Accordions

## Purpose

An accordion hides and reveals sections of content under headings. Its legitimate uses are narrow: content where the visitor needs one or two items from a long list (FAQs, policy details, specification groups), and space-constrained layouts where the list structure matters more than simultaneous visibility. An accordion is a compromise that trades scannability for compactness. Use it when that trade is honest.

## Anatomy

- **Header row.** A real button containing the section's heading text and an indicator (chevron or plus/minus). The whole row is the hit area.
- **Panel.** The revealed content, associated with its header.
- **Indicator.** One icon system per project: chevron rotating, or plus becoming minus. It communicates state; it does not perform.
- **Dividers.** Hairline rules between items, or container borders in a boxed treatment. One system per instance.

## Variants

- **Independent.** Each item opens and closes on its own. The default for FAQs and reference content.
- **Single-open.** Opening one item closes the others. For step-like content and mobile navigation subsections, where context is singular.
- **Boxed.** Items as separate bordered blocks with gaps, for settings pages and checkout summaries where each item is a distinct record.
- **Nested.** Discouraged. One level maximum, and only where the content is genuinely hierarchical (a category with subcategories). Two levels of accordion is a filing cabinet, not an interface.

## States

- **Closed (default):** header row at rest, panel hidden.
- **Open:** panel visible, indicator in its open position, header optionally semibold or with `bg-subtle` fill. One emphasis device.
- **Hover:** header background steps to `bg-subtle` or the heading takes the `action` color.
- **Focus:** `shadow-focus` ring on the header button.
- **Active:** brief `surface-sunken` press state.
- **Disabled:** an item that cannot be opened yet (a checkout step not reached) shows its heading in `text-muted` with the reason stated in the row ("Available after delivery details"). Rare; prefer hiding future steps entirely in flows.
- **Loading:** a panel whose content loads on first open shows a brief loading line inside the panel frame, not a spinner replacing the whole accordion.

## Spacing and token usage

- Header padding: `space-4` vertical, `space-4` horizontal in boxed variant, horizontal 0 in the ruled variant.
- Panel padding: 0 top (the header carries the separation), `space-4` bottom, aligned with the header text (not indented under the indicator).
- Panel content uses normal body type and the `prose` measure where the panel is wide.
- Animation: height transition at `duration` with the standard easing, or no animation. Under `prefers-reduced-motion`, panels open instantly.
- The indicator sits at the row's end (right in LTR), never between heading and text.

## Accessibility requirements

- Header is a `<button>` inside a heading element, with `aria-expanded` and `aria-controls`; the panel has `role="region"` and `aria-labelledby`. This is the WAI-ARIA accordion pattern; implement it fully or use a vetted library.
- Panels that are closed are hidden from assistive technology (`hidden` attribute or equivalent), not merely visually collapsed.
- Keyboard: Tab reaches headers; Enter and Space toggle. Arrow-key navigation between headers is part of the pattern and should be implemented in long accordions.
- Content inside an open panel is fully reachable and readable: links, form fields, and tables inside panels work normally.
- Do not put the page's only copy of critical content (prices, deadlines, eligibility rules) inside a closed-by-default panel without a strong reason.

## Anti-patterns

- **Accordion as page structure.** An entire services or about page built as five collapsed panels because the template offered them. The visitor came to read the page, not to open it.
- **Hiding weak content.** If a panel's content is not worth reading open, it is not worth shipping closed. Accordions do not rescue filler.
- **FAQ accordions where every answer is one line.** A definition list or plain sections would scan better. The accordion earns its place when answers are long and the list is longer.
- **Mystery indicators.** A bare arrow that could mean expand, navigate, or download. Pair the accordion pattern consistently so the chevron means one thing site-wide.
- **Auto-opening the first item** on every accordion regardless of context. It signals the other items are filler. Open the first only when the content is sequential.
- **Animating every property** (height, opacity, icon spin, background) for a quarter second each. One height transition, done.
