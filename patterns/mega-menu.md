# Mega Menu

## Purpose

A mega menu is a large panel under a primary navigation item.
It shows a grouped set of child destinations at once, so a visitor
can compare sections and go directly to a second or third level
page without loading an intermediate landing page.
It belongs to the navigation system in `./navigation.md`.
This file covers only the large panel variant.

## Use it when

- One primary item owns at least 8 child destinations.
- Those destinations fall into 2 to 4 clear groups with headings.
- Visitors commonly cross shop between groups, for example
  product categories in a store or programs in a university.
- The panel can show every group at once without scrolling
  at a 1280 px wide viewport.
- A featured slot, if used, points to one current item with
  a real date or a real product, not a generic promotion.
- The same structure is needed on most visits, not once a year.

## Do not use it when

- The item owns 7 or fewer children. Use `./dropdowns.md` instead.
- Groups have no headings a visitor would recognize.
  A panel of 20 ungrouped links is a sitemap, not a menu.
- Most children are rarely visited. Promote the 3 to 5 common
  destinations as plain links and put the rest on a landing page.
- The site is used mainly on phones. A mega menu has no room
  to work below 1024 px. Use `./mobile-menu.md` instead.
- Content changes daily and the panel would go stale.
  Menus need stable labels and stable order.

## Anatomy

In order, inside the panel:

1. **Trigger.** A button in the primary navigation.
   It carries the section label and a chevron icon.
   It is a `button`, not a link, even when the section has
   its own landing page.
2. **Panel.** A full width or wide container aligned to the
   header container, not to the trigger alone.
   Typical width is the content container, up to 1200 px.
   It sits directly below the header bar with no gap.
   A gap breaks hover travel between trigger and panel.
3. **Group columns.** 2 to 4 columns, one per group.
   Each column starts with a group heading.
   The heading is text, or a link to the group landing page.
4. **Link list.** 3 to 8 links per column.
   Each link is a label, with an optional one line description
   of 40 to 70 characters when labels alone are ambiguous.
5. **Section landing link.** When the section has a landing page,
   it appears as the first item in the first column or as a
   final row link, labelled "All [section]" or "Overview".
6. **Featured slot (optional).** At most one.
   It occupies no more than one quarter of the panel width.
   It contains one image, one heading, and one link.
   It never contains a carousel or a form.
7. **Panel footer row (optional).** One row for a single
   cross cutting link, such as support or a store locator.
   Skip it when there is nothing that applies to every group.

## Behavior specification

- Closed by default on page load.
- Click on the trigger toggles the panel.
- Enter or Space on the focused trigger also toggles it.
- Hover may open the panel on devices with a fine pointer
  and hover capability, under these exact conditions:
  the pointer rests on the trigger for 150 ms before opening,
  and the panel closes 300 ms after the pointer leaves both
  the trigger and the panel.
- Hover never opens the panel when the visitor is using
  touch, a keyboard, or a screen reader.
- Moving the pointer diagonally from the trigger toward the
  panel must not close it. Keep the panel adjacent to the
  header and keep the close delay at 300 ms to allow travel.
- Opening one mega menu closes any other open panel or
  dropdown in the same navigation. Only one is open at a time.
- Escape closes the panel and returns focus to the trigger.
- Clicking a link inside the panel navigates and closes it.
- Clicking anywhere outside the header closes the panel
  without moving focus.
- On route change, the panel closes and does not reopen.
- On scroll, an open panel stays open while the header is
  visible. If the header is sticky, the panel scrolls away
  with the page content below it and does not float over text.
  If the visitor scrolls more than 400 px with the panel open
  and the pointer is not inside it, close the panel.
- On resize below 1024 px, the panel closes, the trigger is
  replaced by the mobile menu button, and no panel state
  carries over. On resize back up, the panel stays closed.
- Motion: the panel appears with a fade and a vertical shift
  of no more than 8 px, over 150 to 200 ms, using the standard
  easing token. The motion has one job: it shows that the panel
  came from the trigger. It does not slide across the screen,
  stagger its columns, or animate its links in one by one.

### Keyboard and focus

- The trigger is reached by Tab in normal header order.
- Tab and Shift+Tab are the primary movement inside the panel.
  Tab moves through group headings that are links, then links,
  in reading order, column by column.
- ArrowDown on the trigger, when closed, opens the panel and
  moves focus to the first link in the first column.
- Arrow keys inside the panel are optional support, not a
  replacement for Tab. If implemented: ArrowRight and
  ArrowLeft move between columns to the link in the same row
  position where one exists, ArrowDown and ArrowUp move within
  a column, Home moves to the first link in the column,
  End moves to the last link in the column.
- Do not trap focus in the panel. Tab from the last panel link
  moves to the next element after the navigation in the page.
  When that happens, the panel closes.
- Shift+Tab from the first panel link moves back to the trigger.
  The panel stays open while focus is on the trigger.
- Escape closes the panel from anywhere inside it and returns
  focus to the trigger.
- Focus treatment: every link and the trigger shows the
  `:focus-visible` ring, 2 px outline with 2 px offset.
  The focused link also gets a background change so its row
  is identifiable at a glance in a dense panel.

## States

| State | Appearance and behavior |
| --- | --- |
| Closed | Panel hidden with `hidden`. Trigger has `aria-expanded="false"`. Chevron points down. |
| Open, pointer | Panel visible. Trigger has `aria-expanded="true"`. Chevron rotated 180 degrees. |
| Open, keyboard | Same as pointer open, plus focus is visibly inside the panel or on the trigger. Hover leave does not close it while focus is inside. |
| Trigger hover | Background change within 120 ms. No panel opening before the 150 ms intent delay. |
| Trigger focus-visible | Focus ring shown. Panel does not open on focus alone. |
| Link hover | Underline or background change. Description text, if any, does not change. |
| Link focus-visible | Focus ring plus row background. |
| Current section | The trigger for the section the visitor is in carries the current section styling from `./navigation.md`. It does not carry `aria-current="page"` unless the visitor is on that exact page. |
| Loading | Only for panels loaded on first open. Show group headings and 3 to 5 skeleton rows for at most 600 ms, then content or an error line with a link to the section landing page. |
| Empty group | A group with no published children is omitted entirely. Never show a heading over an empty list. |
| Disabled | Individual links are never disabled in a mega menu. An unavailable destination is removed, not greyed out. |

## Accessibility requirements

- The trigger is a native `button` with `aria-expanded`
  and `aria-controls` pointing to the panel `id`.
- Do not use `role="menu"` or `role="menuitem"` for the panel.
  These links are navigation, not application menu commands.
  Use a plain container inside the primary `nav` landmark,
  with group headings marked up as headings or as
  `aria-labelledby` targets for grouped lists.
- Group headings are read in order. Keep heading levels
  consistent with the page outline, or use paragraph styling
  with list labelling so headings are not skipped.
- The panel is not a dialog. It has no `role="dialog"`,
  no `aria-modal`, and it does not lock scroll.
- No `aria-live` announcement is made when the panel opens.
  The `aria-expanded` change is the announcement.
- Touch targets: every link row is at least 44 px tall.
  Descriptions do not shrink the target. The target is the
  full row, not the text alone.
- Contrast: link text, description text, and group headings
  meet WCAG AA. Description text is secondary, but it still
  needs 4.5 to 1 because it is under 18 px.
- Reduced motion: with `prefers-reduced-motion: reduce`,
  the fade and shift are removed. The panel appears instantly.
  Chevron rotation is also removed.
- At 200 percent zoom, the panel reflows to 2 columns, then
  1 column, and never clips links off the right edge.
  Test at 320 px CSS width in the desktop layout fallback.

## Performance notes

- Ship the panel markup in the initial HTML for the primary
  sections. Fetching panel content on first hover adds a
  delay that visitors read as a broken menu.
- One mega menu panel in the DOM is cheap. Four panels with
  30 links each is still cheap as markup, but the styles for
  all of them should stay under 8 KB compressed.
- Featured images are the main weight risk. Use one image,
  sized to its slot, at most 40 KB, with width and height
  attributes set so the panel causes no layout shift.
- Hover handlers use `pointerenter` and `pointerleave` with
  timers, not `mousemove`. Clear timers on close, on Escape,
  and on route change.
- Do not observe scroll or resize to reposition the panel.
  Position it with CSS relative to the header container.
- Hidden panels use `display: none` or the `hidden`
  attribute, so their links are not focusable and do not
  cost layout work while closed.

## The anti-pattern

The common failure is a panel that opens on the slightest
hover, covers the full viewport height, and contains 40 links,
5 images, a newsletter form, and a video that starts muted.
Columns have no headings. Links are 13 px. Moving the pointer
toward a far column crosses the next trigger and swaps the
whole panel before the visitor arrives.

It fails in measurable ways. Zero hover delay means panels
flash open during normal mouse travel across the header.
Viewport height panels push the actual page out of sight and
read as a new page, not a menu. Ungrouped links force a full
scan of 40 items, which is slower than visiting the section
landing page the menu was meant to skip. The fix is a delay,
a bounded panel, named groups, and links large enough to hit.
