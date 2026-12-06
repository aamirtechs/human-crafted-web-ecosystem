# Tabs

## Purpose

Tabs switch between sibling views of the same subject without leaving the page: a product's description, specifications, and reviews; a profile's posts, media, and likes; a settings area's sections. The views share context and the user compares or moves between them. If the views do not share context, they are separate pages and navigation should say so.

## Anatomy

- **Tab list.** A row (or, in dense applications, a column) of tab buttons. Three to seven tabs. More than seven means the grouping is wrong.
- **Selected tab.** Distinguished by the project's indicator: an accent or action underline at `border-width-strong`, a filled pill, or a weight and color change. One device.
- **Panel.** One visible panel, directly below the list, sharing the list's width and alignment.
- **Optional count or status in a tab.** A badge per `badges.md` ("Reviews (214)"). Counts that inform the choice belong; decorative counts do not.

## Variants

- **Underlined.** The default for content tabs on marketing and editorial pages. Restrained, reads as text navigation.
- **Contained / pill.** Tabs inside a filled track (`surface-sunken`), selected tab on `surface` with `shadow-xs`. For application interfaces and compact switchers (a pricing period toggle is this pattern at two tabs).
- **Boxed.** Tabs attached to a bordered panel, the classic folder look. For specification and document contexts where the panel is a distinct record.
- **Vertical.** Tab list as a left column for settings and account areas with many sections and long panels. Effectively merges with sidebar navigation; choose one pattern per area, not both.

## States

- **Default:** `text-secondary`, regular weight.
- **Hover:** text darkens to `text`, or a `border` underline appears under the hovered tab in underlined variant.
- **Focus:** `shadow-focus` ring on the tab.
- **Selected:** indicator applied, text in `text` or `action`, `aria-selected="true"`. Selected must differ by more than color alone (the underline or fill is the second signal).
- **Active:** momentary press state; rarely distinct in tabs and may be omitted.
- **Disabled:** a tab whose content is unavailable (Reviews on a product with none) is better omitted; where it must appear, it is `text-muted`, not focusable as a tab, with the reason in the panel area or a tooltip. Use sparingly.
- **Loading:** switching to a tab whose content loads shows the loading state inside the panel only; the tab list never disables or dims during a load.

## Spacing and token usage

- Tab padding: `space-3` vertical, `space-4` horizontal (underlined); `space-2` by `space-4` inside a contained track with `space-1` track padding.
- The tab list sits on a hairline baseline rule in the underlined variant; the selected tab's strong underline overlaps it.
- Panel top padding: `space-5`. Panel content follows the rules of whatever it contains (prose, table, cards).
- Tab type: `body` size semibold for selected, medium for the rest, or `small` in dense application contexts.

## Accessibility requirements

- Implement the WAI-ARIA tabs pattern in full: `role="tablist"`, `role="tab"`, `role="tabpanel"`, `aria-selected`, `aria-controls`, and panels labelled by their tabs.
- Keyboard: arrow keys move between tabs, Home and End jump, Tab moves into the panel. Activation is automatic on focus for instant panels, manual (Enter or Space) when loading a panel is expensive; pick per the pattern's guidance and be consistent.
- Only the selected tab is in the Tab order (roving tabindex). All tabs reachable by arrows.
- Do not use tabs for content that must be printable or findable as a whole: browsers print the active panel. Legal terms, full specifications, and long documentation do not belong behind tabs.
- Tab state survives in the URL (query or hash) where the platform allows, so a view can be linked and the back button behaves.

## Anti-patterns

- **Tabs as a space-saving device for unrelated content.** "Company / Products / Careers" as tabs on one page is three pages in a trench coat. Navigation exists for this.
- **Five tabs where two panels are near-empty.** Merge them. A tab promises a body of content.
- **Auto-rotating tabs** that advance on a timer, especially carousels wearing tab clothing. The user reads at their speed, not the template's.
- **Nested tabs.** Tabs inside a tab panel. Restructure: the inner set is a filter, a sub-navigation, or a sign the grouping failed.
- **Icons-only tabs without labels** outside of expert applications. A chart icon and a gear icon are a guessing game.
- **Different tab styles on one site** (underlined on product pages, pills in settings, boxed in support). One variant per context class, documented, and held.
