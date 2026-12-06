# Filtering and Sorting

## Purpose

Filtering and sorting controls let a visitor narrow and
order a known set of items on a listing page: products,
articles, listings, records, or results.
Filtering removes items that do not match chosen criteria.
Sorting changes order without removing items.
This file covers the controls, the applied filter display,
and the result count. Item cards and grids are covered
elsewhere. For query based narrowing, see
`./search-interface.md` and
`../templates/pages/search-results.md`.

## Use it when

- The listing holds 20 or more items, or spans more than
  one page of results, and visitors arrive with constraints
  such as size, price, date, or availability.
- Filter values come from the data itself and each value
  matches at least one item in the current set.
- Counts per value can be shown truthfully from the index.
- Sorting offers at least 2 orders a visitor would choose
  for different reasons, for example newest and price.

## Do not use it when

- The listing holds fewer than 12 items that fit on one
  screen. Show them all, ordered well, with no controls.
- A filter would have only one value, or every value
  returns the full set. A control that changes nothing
  teaches visitors to ignore all controls.
- Categories are the real structure. Use navigation and
  separate listing pages instead of a category filter
  that recreates the site map on one page.
- The data cannot support honest counts. Do not show counts that are guessed or stale.

## Anatomy

In order, in the listing layout:

1. **Result count and context line.** At the top of the
   results region. Text such as "48 products" or, with
   filters applied, "12 of 48 products".
   It updates when filters or sort change.
2. **Sort control.** A labelled control, "Sort by",
   implemented as a native `select` by default, or a
   `./dropdowns.md` select like control when the design
   requires it. It sits at the top right of the results
   region on desktop and in the filter bar on mobile.
3. **Filter bar or filter panel trigger (mobile).**
   On desktop, a sidebar panel or a top bar.
   On mobile, a button labelled "Filters" with the count
   of active filters, for example "Filters (2)", which
   opens the filter panel as a drawer or page level panel.
4. **Filter groups.** 3 to 6 groups in most listings.
   Each group has a visible heading that names the
   attribute: Size, Color, Price, Availability.
   A group holds 2 to 10 values. More than 10 values needs
   a show more control, an internal scroll area with a
   stated height, or a search within that group.
5. **Filter controls.** Checkboxes for multi select groups,
   radio buttons or links for single select groups, and
   appropriate inputs for ranges: two number inputs plus
   an optional slider for price, never a slider alone.
6. **Value counts (optional per group).** A count after
   each value label, for example "Boots (14)".
   Counts reflect the set narrowed by all other active
   filters, not the unfiltered total, and the rule in
   use is applied consistently across groups.
7. **Applied filters row.** Appears above the results when
   1 or more filters are active. Contains one removable
   chip per applied value, and a "Clear all" control at
   the end. Chips name the group and the value,
   for example "Size: 10".
8. **Apply control (conditional).** Only in the staged
   model described under Behavior. A button labelled
   "Show N results" or "Apply filters", plus a "Clear all"
   control inside the panel.
9. **Results region.** The list itself, with
   `aria-live` handling as specified below, and an empty
   state area when no items match.

## Behavior specification

Pick one update model per listing and use it everywhere
on that listing. Do not mix models between groups.

**Live update model (default for fast listings):**

- Changing any filter or the sort updates the results
  without a full page reload, within 200 to 400 ms for a
  server round trip, faster for client side sets.
- The URL updates with the filter and sort state in the
  query string, so the view is shareable, bookmarkable,
  and survives reload and the back button.
- Back and forward navigation restores the prior filter
  state, the prior scroll position in the results, and
  the prior count.
- Focus never moves on a live update, except as specified
  for the mobile panel below. A visitor toggling three
  checkboxes in a row must be able to keep toggling.

**Staged model (for slow queries or mobile panels):**

- Changes inside the panel mark the view as staged.
  The apply button label carries the pending count,
  for example "Show 12 results", updated after a 250 ms
  debounce.
- Activating apply closes a mobile panel, updates the
  results and the URL, and moves focus as specified below.
- Discarding the panel with Escape or its close button
  restores the last applied state. Staged changes are
  not silently applied on close.

**Shared rules:**

- Sort changes keep all filters. Filter changes keep the sort, unless documented per listing.
- Pagination, if present, resets to page 1 on any filter
  or sort change. Infinite scroll resets to the start
  of the new set.
- Removing the last filter restores the full set and the
  original count line. "Clear all" does the same in one
  action and is always available when filters are active.
- A value that would return zero items in combination
  with the other active filters is disabled with its
  count shown as 0, or hidden, per one consistent rule
  per site. It is never left enabled to produce a surprise
  empty page without warning.
- Price ranges: the two inputs validate on apply or on
  change in the live model. A minimum above the maximum
  swaps the values or shows an inline error next to the
  inputs. It never submits an impossible range silently.
  Slider handles, if present, stay in sync with the inputs.
- On scroll, desktop filter sidebars may be sticky within
  their column. They stop at the end of the results region
  and never overlap the footer.
- On resize across the mobile breakpoint, an open mobile
  filter panel closes. Applied filters persist. Staged,
  unapplied changes are discarded, matching the close rule.
- On route change away and back, state comes from the URL,
  not from a stored component state. A URL with no
  parameters means no filters and the default sort.
- The default sort is named and stable: for commerce,
  featured or best selling as defined by the business,
  for editorial, newest first. "Relevance" is used only
  when a search query exists to be relevant to.

### Keyboard and focus

- All controls are native where possible: `checkbox`,
  `radio`, `select`, `button`, and number inputs.
  Their native keyboard behavior is the specification.
  Do not reimplement a checkbox as a clickable div.
- Tab order: count line is not focusable. Then the sort
  control, then the mobile filter button where present,
  then filter groups in order, controls in order inside
  each group, then applied filter chips in order, then
  "Clear all", then the first result item.
- Enter and Space toggle checkboxes and radios natively.
  Space toggles a chip remove button and buttons generally.
  Enter activates links used as single select filters.
- Chips: each chip is one focusable remove button.
  Its accessible name states the removal, for example
  "Remove filter Size: 10". Activating it removes that
  one filter, updates the results, and moves focus to
  the next chip, or to "Clear all" if it was the last chip,
  or to the filter panel heading area if no chips remain.
  Focus never drops to the body.
- Mobile panel: opening moves focus to the panel close
  button or heading. Focus is trapped while it behaves as
  a modal drawer, following `./mobile-menu.md`.
  Applying closes it and moves focus to the result count
  line, which carries `tabindex="-1"`, so the new count is
  the first thing read. Closing without applying returns
  focus to the "Filters" button.
- Desktop live updates do not move focus and do not steal
  it when results re-render. The results region keeps its
  place in the Tab order after the controls.
- Focus treatment: every control shows the `:focus-visible`
  ring, 2 px outline with 2 px offset. Custom checkbox
  styling keeps a visible indicator at least as clear as
  the native one it replaces.

## States

| State | Appearance and behavior |
| --- | --- |
| Default, no filters | No applied row. Count shows the full total. Sort shows the default order. Mobile button reads "Filters" with no count. |
| Filter checked | Checkbox checked, label weight or check treatment per the design system. Count line and applied row update in the live model. |
| Filter unchecked | Resting state. No chip for the value. |
| Staged, unapplied | Panel apply button shows the pending count. A visual marker distinguishes staged state from applied state, for example the apply button uses the primary style only when changes are pending. Results behind the panel still show the old set. |
| Applied | Chips row visible. URL carries the state. Mobile button shows the active count. |
| Sort changed | Sort control shows the new order label. Results reorder. Count total is unchanged by sorting alone. |
| Loading results | After 300 ms without results, the results region shows 4 to 8 skeleton items matching the grid shape, or a single status line for list layouts. Controls stay enabled during load, except in listings where rapid toggles corrupt state, which must be documented. The previous results are replaced, not dimmed indefinitely. |
| Empty results | Results region shows a plain statement of the fact, the active filters restated, a "Clear all filters" button, and 2 to 4 links to the nearest non empty views, for example the parent category. No illustration only empty state with no exit. |
| Disabled value | Checkbox disabled, count 0 shown, label at reduced opacity but still readable at 4.5 to 1 if it carries information the visitor needs. Disabled values are skipped in Tab order natively. |
| Error loading results | Results region shows an error line and a retry button. Applied filters and sort remain set and visible. The count line shows the last known count or a dash, never a fabricated number. |

## Accessibility requirements

- Structure: filter groups use `fieldset` and `legend`,
  or a group role with a labelled heading, so the group
  name is announced with its controls. The whole control
  area sits outside the results region it controls.
- The results region carries `aria-live="polite"` on the
  count line only, not on the full list. Filter or sort
  changes announce the new count, for example
  "12 products" or "No results", after the update settles.
  Announcing every re-rendered card is a failure.
  Debounce the announcement with the update, and do not
  repeat it for an unchanged count.
- Applied chips are buttons with the naming rule above.
  "Clear all" is a button, not a text link styled as one,
  when it changes state without navigation. If clearing
  navigates to the bare listing URL, a link is correct.
- Sort as a native `select` needs a visible label,
  "Sort by". A custom sort dropdown follows
  `./dropdowns.md`, including its select like keyboard model.
- Touch targets: checkboxes and radios keep their native
  hit area extended by their label, giving an effective
  target of at least 40 by 40 px per row, 44 px tall rows
  on coarse pointers. Chips are at least 32 px tall with
  an 8 px gap between chips. Slider handles are at least
  24 by 24 px, 44 px on coarse pointers, and the paired
  number inputs are always present as the precise path.
- Contrast: counts, disabled labels that remain readable,
  chip text, and group headings meet WCAG AA against
  their backgrounds. Selected state is never color alone:
  the checkbox check, the chip presence, and the sort
  label all carry state in non color form.
- Reduced motion: result grids do not animate items in
  with staggers under any setting. Under
  `prefers-reduced-motion: reduce`, any panel slide and
  any reorder transition are removed. Loading skeletons
  do not pulse in reduced motion mode.
- Keyboard only visitors can reach every filter, apply or
  clear every state, and reach the results, in the order
  specified above, with no mouse only control such as a
  hover revealed clear icon.

## Performance notes

- Filter counts are the usual cost. Compute them server
  side with the result query, in one response. Do not fire
  one request per checkbox toggle per group.
- Debounce live updates by 150 to 250 ms when toggles can
  fire in quick succession, and abort stale requests.
  A response for an older state must never overwrite a
  newer one. Compare a state token or the URL parameters
  before rendering.
- Client side filtering is acceptable up to roughly 500 items. Beyond that, filter on the server.
- Skeleton placeholders match real item dimensions, so loading contributes no layout shift.
- URL updates use the History API without a reload.
  Scroll position in the results is preserved on filter
  change in the live model. The visitor is never jumped
  to the top for toggling one checkbox on desktop.
- Images in refreshed results lazy load below the fold. The first row loads eagerly.

## The anti-pattern

The common failure is a filter sidebar with nine groups,
counts that never change, a price slider with no inputs,
and an apply button at the bottom of a panel that is
taller than the screen. On mobile the same sidebar is
pasted above the results, so the visitor scrolls past
200 controls before seeing a single product. Clearing
means unchecking items one by one because no "Clear all"
exists, and the URL never changes, so a shared link shows
the unfiltered set.

It fails on arithmetic and on trust. Wrong counts send
visitors into empty result sets the counts promised were
full. A slider alone cannot set an exact budget. Controls
placed before any result punish the majority who need no
filter at all. The fix is fewer groups, honest counts, an
applied row with a full clear, state in the URL, and
results visible before the second filter group on mobile.
