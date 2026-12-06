# Dropdowns

## Purpose

A dropdown is a small, single list that opens from a trigger.
It covers two related jobs: a menu of actions or links, such
as an account menu, and a custom select like control that
sets one value, such as a language or a sort choice.
It is the small surface counterpart to `./mega-menu.md`.
For the surrounding navigation rules, see `./navigation.md`.

## Use it when

- The list holds 3 to 12 items. Fewer than 3 belongs inline
  as links or radio options. More than 12 needs grouping,
  search inside the list, or a different pattern.
- Items are peers: actions on one object, destinations in
  one section, or values of one field.
- The trigger label can state the current value or the job,
  for example "Account", "Sort: Newest", or "English".
- The choice is made in place, without leaving the page,
  except when an item is a normal navigation link.

## Do not use it when

- The field is a standard form field with native options and
  no styling or grouping need. Use a native `select`.
  It brings free keyboard support, free mobile pickers,
  and free form behavior.
- Items need descriptions, images, or two line labels.
  That is a mega menu, a list, or a dialog, not a dropdown.
- There are 2 options. Use two radio buttons or a toggle.
- The list holds destructive actions mixed with normal ones
  with no separation. Split them, or use a dialog for the
  destructive path. A dropdown must not make deletion the
  easiest slip to make.
- The trigger would be the only way to discover a primary
  action. Primary actions stay visible on the page.

## Anatomy

In order:

1. **Trigger.** A `button` for menus and action lists.
   For select like controls, a `button` that shows the field
   label or the current value, plus a chevron icon.
   The trigger is at least 36 px tall in dense toolbars and
   44 px tall elsewhere.
2. **Chevron.** A decorative icon, `aria-hidden="true"`,
   pointing down when closed and up, or rotated 180 degrees,
   when open. It is never the only difference between states.
3. **List container.** Positioned below the trigger by
   default, aligned to the trigger start edge, or to the end
   edge when the trigger sits near the right viewport edge.
   Width is at least the trigger width for select like
   controls, and 180 to 280 px for action menus.
   It never exceeds the viewport width minus 16 px.
4. **Items.** Links for navigation, buttons for actions,
   and options for select like controls.
   Each item row is at least 36 px tall, 44 px on coarse
   pointers. Item text is one line and does not wrap.
5. **Selected item (select like only).** Shows a check mark
   or equivalent non color cue, plus the selected styling.
6. **Group label (optional).** For 2 groups at most.
   A small, non interactive heading between item groups.
   Beyond 2 groups, use a different pattern.
7. **Separator (optional).** A horizontal rule between an
   action group and a separated destructive action, which
   sits last and uses the danger text color.

## Behavior specification

- Closed by default. No dropdown opens on page load.
- Click on the trigger toggles the list. Enter and Space
  on the trigger also toggle it.
- The list opens below the trigger. If fewer than 180 px
  remain below and more room exists above, it opens above.
  Once open, it does not flip sides during scrolling.
- Opening is instant or fades in over 120 to 150 ms with
  no vertical travel larger than 4 px. The motion marks the
  trigger as the source. Menus do not scale up from a corner.
- Choosing a link or action item activates it and closes
  the list. Choosing a value in a select like control sets
  the value, updates the trigger label, closes the list,
  and fires the same change event a native control would.
- Clicking outside the trigger and the list closes it.
- Pressing Tab out of the list closes it.
- Escape closes it, as specified under Keyboard and focus.
- Only one dropdown in a container is open at a time.
  Opening a second closes the first without an announcement.
- On scroll of the page, a dropdown attached to scrolling
  content closes when its trigger scrolls out of view, or
  stays attached and moves with the trigger. It never stays
  floating in place while its trigger scrolls away.
  Pick the close on scroll behavior as the default.
- Inside a scrolling panel, such as a table toolbar, the
  list may render in a portal to avoid clipping. Its position
  is recalculated on scroll of that panel, and it closes on
  page scroll.
- On resize, an open list closes if the trigger moves to a
  different breakpoint layout. Otherwise it stays open and
  keeps its width rules.
- On route change, any open list closes.
- Hover does not open dropdowns. Hover intent patterns belong
  to navigation submenus only. Click is the documented trigger
  because dropdowns appear in forms and toolbars where hover
  opening causes accidental state changes.

### Keyboard and focus

Two keyboard models exist. Use the one that matches the job.

**Menu model (actions and links):**

- With the trigger focused, Enter, Space, or ArrowDown
  opens the list and moves focus to the first item.
  ArrowUp opens it and moves focus to the last item.
- ArrowDown and ArrowUp move between items and wrap from
  last to first and first to last.
- Home moves to the first item. End moves to the last item.
- Tab closes the list and moves focus to the next focusable
  element after the trigger. Shift+Tab closes it and moves
  focus to the element before the trigger.
- Escape closes the list and returns focus to the trigger.
- Typing a letter moves focus to the next item whose label
  starts with that character. Repeated presses cycle matches.
  This typeahead window is 500 ms between keystrokes.
- Enter or Space on an item activates it, closes the list,
  and returns focus to the trigger, unless the item is a
  link, in which case focus follows navigation.

**Select like model (one value):**

- The control follows the native `select` contract as
  closely as a custom control can. Prefer a native `select`
  whenever this model is needed in a form.
- With the trigger focused and the list closed, ArrowUp
  and ArrowDown change the value in place without opening,
  matching native behavior, and announce the new value.
- Space or Enter opens the list. Focus moves to the
  selected option.
- Arrow keys move between options. Home and End move to
  the first and last options.
- Enter or Space commits the focused option, closes the
  list, and returns focus to the trigger.
- Escape closes the list with no change and returns focus
  to the trigger.
- Tab commits nothing extra. If the list is open, Tab
  commits the currently selected option (not a merely
  focused different option, unless the implementation
  documents selection follows focus), closes the list,
  and moves on.

**Both models:**

- Focus is not trapped. The list is small, and Tab is an
  exit path, not a cycle.
- Visible focus: the trigger shows the `:focus-visible`
  ring, 2 px outline with 2 px offset. The focused item
  shows a full row background plus the ring or an inset
  indicator that survives the row background.

## States

| State | Appearance and behavior |
| --- | --- |
| Closed | List hidden with `hidden`. Trigger has `aria-expanded="false"`. |
| Open | List visible. Trigger has `aria-expanded="true"`. Chevron rotated. |
| Trigger hover | Background change within 120 ms. List does not open. |
| Trigger focus-visible | Focus ring shown. List does not open on focus alone. |
| Item hover | Row background change. Focus does not move on hover in the menu model. Pointer and keyboard focus may differ briefly. Activation uses the item under the pointer on click. |
| Item focused | Row background plus focus indicator. This is the item Enter will activate. |
| Selected (select like) | Check mark at the item start, semibold label or equivalent, and `aria-selected="true"` where a listbox role is used. |
| Current (menu) | For menus that mark state, such as the active view, same treatment as selected. Only one item is current. |
| Disabled trigger | Native `disabled` or `aria-disabled="true"`. It does not open. In a form, prefer native `disabled` so the value is excluded correctly. A reason is given adjacent when the state is not obvious. |
| Disabled item | `aria-disabled="true"`, reduced opacity, skipped by arrow keys and typeahead, not activatable. Use sparingly. A hidden item is usually clearer than a disabled one. |
| Loading | For lists fetched on open: show 3 skeleton rows or a single "Loading" row for up to 800 ms, then items, or an error row with a retry button. The trigger stays operable to close the list while loading. |
| Empty | One non interactive row states the fact, for example "No saved views yet". No empty white box. |

## Accessibility requirements

- Menu model markup: the trigger is a `button` with
  `aria-haspopup="menu"` or `aria-haspopup="true"`,
  `aria-expanded`, and `aria-controls`.
  The container uses `role="menu"` and items use
  `role="menuitem"`, `role="menuitemradio"`, or
  `role="menuitemcheckbox"` only when the keyboard model
  above is fully implemented. If it is not, do not use
  menu roles. Use plain links and buttons in a disclosed
  region instead. Wrong roles are worse than no roles.
- Navigation dropdowns inside the primary `nav` follow
  `./navigation.md` instead: a disclosure button with
  `aria-expanded` and a list of links, with no menu roles.
- Select like markup: use a native `select` by default.
  A custom version uses a `button` trigger with
  `aria-haspopup="listbox"`, a container with
  `role="listbox"`, options with `role="option"` and
  `aria-selected`, and a labelling relationship to the
  field label using `aria-labelledby`. The value must be
  submittable in a form through a hidden input that stays
  in sync. If any of that is missing, ship the native control.
- No `aria-live` announcement on open or close.
  `aria-expanded` carries the state.
  A value change in a form is conveyed by the control
  itself, not by a live region toast.
- Touch targets: items are 44 px tall on coarse pointers
  and never under 32 px tall on fine pointers.
  Adjacent triggers in a toolbar keep 8 px of separation.
- Contrast: item text, selected check, and disabled text
  that still carries information meet WCAG AA against the
  list background. The list has a border or shadow that
  separates it from page content at low contrast settings.
- Reduced motion: with `prefers-reduced-motion: reduce`,
  the fade is removed. Opening and closing are instant.
- The list remains usable at 200 percent zoom. It may
  grow to the viewport edge and scroll internally past
  10 items, with a maximum height of 320 px or 50 percent
  of the viewport height, whichever is smaller.

## Performance notes

- Small lists ship in the HTML. Fetching a 6 item account
  menu from an API is a network cost with no benefit.
- Lists that are fetched use one request per control, cached
  for the session. No request fires on hover.
- Positioning uses CSS anchoring or a small positioning
  helper. Do not load a general popover library for a
  200 px list alone. If the project already has one, use it
  for all dropdowns consistently.
- Event cost: one document level pointer listener closes
  open dropdowns. Do not add a listener per item.
- Layout shift: a closed dropdown contributes none.
  An open list is an overlay and must not push page content.
  Select like triggers reserve the width of the longest
  likely value, or use a fixed field width, so a value
  change does not reflow the form row.
- Shadow and backdrop filter on the list are limited to
  one small surface. No blur filters on dropdowns.

## The anti-pattern

The common failure is a div styled as a select, with a list
that opens on hover, cannot be reached by keyboard, closes
when the pointer slips 1 px off its edge, and submits
nothing because no real form control sits behind it.
On a phone it opens a tiny custom list instead of the
system picker the visitor already knows.

A second failure is the account menu built with menu roles
in markup but link behavior in code, so a screen reader
announces a menu, expects arrow key commands, and gets a
tab stop maze instead. Both failures come from copying the
look of a control without its contract. The fix is to pick
the native control or the full custom contract, implement
its keys exactly, and test it with the keyboard unplugged
from the mouse, not the other way around.
