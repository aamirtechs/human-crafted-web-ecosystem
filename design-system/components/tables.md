# Tables

## Purpose

A table presents structured data for comparison across rows and columns. It is the right structure whenever the visitor's task is to compare, sort, or look up values, and it is chronically underused by template-driven design, which reaches for cards because cards are prettier in a screenshot. Pricing comparisons, schedules, specifications, order histories, and inventories are tables. Presenting them as cards forces the visitor to do the alignment work the layout refused to do.

## Anatomy

- **Caption or heading.** States what the data is and, where relevant, its date or scope ("Prices per night, June to August"). A table without a stated scope invites misreading.
- **Header row.** Column labels, concise, with units in the label ("Weight (kg)") rather than repeated in every cell. Sortable columns show their state in the header.
- **Body rows.** One record per row. Row actions, when present, sit in a final column.
- **Numeric columns.** Right-aligned, tabular figures (`font-variant-numeric: tabular-nums`), so digits align vertically.
- **Footer row (optional).** Totals and aggregates, separated by a `border-strong` rule.

## Variants

- **Data table.** The default: hairline row dividers, no vertical rules, no zebra striping unless rows are long and dense (see anti-patterns).
- **Comparison table.** Plans or products across columns, attributes down the side. The recommended option may be marked with the accent or a `surface-sunken` column background, one device only. Feature presence is stated as text or a meaningful mark with a text equivalent, not a bare check icon.
- **Ledger / statement table.** Dates, descriptions, amounts, running balance. Mono face for figures is appropriate here.
- **Schedule table.** Times down the side or across the top. The current day or next event is marked in the meta, not with a full-row accent fill.
- **Compact table.** Reduced padding for dashboards and admin contexts where the user is a repeat operator, not a first-time visitor.

## States

- **Sort:** sortable headers are buttons. The sorted column shows direction with an arrow and `aria-sort` on the header cell. Sorting is a state change the user caused; it never happens silently on load beyond the documented default order.
- **Hover:** row background steps to `bg-subtle` only in tables where rows are selectable or clickable. In a static reference table, hover highlighting is decoration.
- **Selected:** checkbox column plus a `surface-sunken` or `info` bg row tint, with a bulk-action bar that appears and states the count ("3 selected").
- **Loading:** skeleton rows at the table's real column structure, or a stated loading message. The table shell and headers render immediately.
- **Empty:** an empty state inside the table frame stating what would appear here and what to do ("No orders yet. Orders you place appear here."). Never a blank frame or a lone "No data".
- **Error:** a row-spanning message in `danger` treatment with a retry action when the data failed to load.

## Spacing and token usage

- Cell padding: `space-3` vertical, `space-4` horizontal (standard); `space-2` by `space-3` compact.
- Row dividers: hairline `border`. Header bottom rule: `border-strong`. No outer box border plus inner rules plus striping; one system.
- Header text: `small` size, semibold, `text-secondary`, uppercase only in the editorial/industrial posture with `letter-spacing-overline`.
- Numbers use the body face with tabular figures, or the mono face in ledger contexts. Never a display face.
- Wide tables on small screens: the treatment is chosen per table in Phase 9 (horizontal scroll with a sticky first column, priority columns, or transposed key-value rows). "Let it overflow" is not a treatment.

## Accessibility requirements

- Real `<table>` markup with `th` and correct `scope`. A grid of divs styled as a table is a fail.
- A `caption` element or an associated heading names the table for screen reader users.
- Sort controls are buttons inside header cells, with `aria-sort` on the `th`.
- Do not use layout tables, and do not put heading elements inside cells to make text bigger.
- Row selection checkboxes have labels naming the row ("Select order 1042").
- Color is never the only carrier of meaning in a cell (status dots pair with text).

## Anti-patterns

- **Zebra striping plus borders plus hover fills** all at once. Striping exists to guide the eye across wide rows; if the table is narrow or already ruled, striping is noise.
- **Cards on desktop, because the template had no table component.** The comparison task does not disappear because the layout avoided it.
- **Centered numbers, or numbers in a proportional font,** so columns of figures wobble. Right-align, tabular figures.
- **A checkmark-only comparison table** where every plan shows the same column of checks and the differences hide in footnotes. State the actual limits: "5 projects", "Unlimited" is a claim, not a specification.
- **Truncating cell content with an ellipsis and no way to see the rest.** If the full value matters, the column is wider or the value wraps.
- **Tables as images or screenshots** in marketing pages. Unsearchable, unreadable on mobile, and a reliable sign the page was assembled rather than built.
