# Mobile Menu

## Purpose

The mobile menu gives visitors on narrow viewports access to
the full navigation system defined in `./navigation.md`.
It presents the same destinations, in the same order, with the
same labels, in a panel designed for one thumb and a small
screen. It is a variant of the main navigation, not a second,
smaller site with its own priorities.

## Use it when

- The viewport is below the desktop navigation breakpoint,
  1024 px in the token set, and the primary list no longer fits.
- The site has 3 or more primary destinations.
- At least one destination has child pages the visitor
  needs to reach without first loading the parent page.
- Search is a real task on the site. If it is, the search
  entry point belongs in this menu or in the header bar.

## Do not use it when

- The site has 4 or fewer destinations and they fit in a
  visible bar or a simple stacked header. Do not hide four
  links behind a button.
- The page is a focused task flow such as checkout, sign in,
  or a form wizard. Use a reduced header with an exit link.
- A bottom tab bar is the chosen pattern for an app like
  product with 3 to 5 top level views. Do not run both a
  bottom bar and a hamburger panel for the same destinations.
- The audience is desktop only by contract, for example an
  internal tool with a stated minimum width. State that
  minimum in the project record instead of faking support.

## Anatomy

In order:

1. **Menu button.** Sits in the header bar, at the end of
   the bar in LTR layouts. It shows the word "Menu" or a
   hamburger icon plus the word "Menu". Icon only is allowed
   only when space is proven tight, and the accessible name
   is still "Menu". Minimum size 44 by 44 px.
2. **Close button.** The first control inside the panel,
   or the same header button toggled to a close state.
   Labelled "Close" or "Close menu". Minimum 44 by 44 px.
3. **Panel.** A drawer from the left or right edge, or a
   full width panel below the header. Width is 100 percent
   up to 360 px for a drawer. Full screen panels are used
   only when depth navigation needs the room.
4. **Search slot (optional).** If present, it is the first
   item in the panel, above the link list. See
   `./search-interface.md` for the input behavior.
5. **Primary link list.** The primary destinations in header
   order. Each row is at least 48 px tall. The current page
   row carries the same current indicator as the desktop nav.
6. **Subsection controls.** For a destination with children,
   a disclosure button in the row, or a drill in row that
   moves to a child panel. Pick one model per site.
7. **Child panel or expanded region.** Contains a back
   control when the drill in model is used, a link to the
   parent landing page first, then the child links.
8. **Utility row.** Account, search trigger if not above,
   language, or contact, placed after the primary list.
   Utility items never displace primary destinations.
9. **Primary action (optional).** The site primary action,
   pinned at the panel end or the panel footer, at full
   panel width, at least 48 px tall.

## Behavior specification

- Closed by default. The panel is not in the Tab order
  and not visible.
- Tapping the menu button opens the panel.
  Tapping it again, or tapping the close button, closes it.
- Opening takes 200 to 250 ms: the drawer translates in,
  or the full width panel fades and shifts down by no more
  than 8 px. The job of the motion is to show where the
  panel came from. Nothing inside the panel animates.
- Closing takes 150 to 200 ms with the exit easing token.
  On route change and on link activation, closing is
  instant and the new page loads without the panel.
- While open, the page behind the panel does not scroll.
  Lock scroll on the body, and restore the exact scroll
  position on close.
- A dimmed backdrop is shown for drawer panels.
  Tapping the backdrop closes the panel.
  The backdrop is not a separate focusable element.
- Swipe to close is a supplement, never the only close path.
  If implemented, a horizontal swipe of 80 px or more toward
  the panel edge closes it. Buttons remain the primary method.
- Disclosure model: tapping a disclosure button expands the
  child list inline, pushes content below it down, and keeps
  the visitor in place. Only one section is expanded at a
  time unless the list is short, 12 rows or fewer in total.
- Drill in model: tapping a parent row replaces the panel
  content with the child panel, with a 200 ms horizontal
  shift. The back control returns to the parent panel and
  restores its scroll position inside the panel.
- On resize to 1024 px or above, the panel closes, scroll
  lock is released, `aria-expanded` resets, and the desktop
  navigation takes over. No state carries across.
- On orientation change, an open panel stays open and
  reflows. It does not close unless the breakpoint is crossed.
- On route change, the panel closes and focus handling
  follows the router contract in `./navigation.md`.
- If the panel content is taller than the viewport, the
  panel itself scrolls. The close button and, in drill in
  mode, the back control stay pinned at the panel top.

### Keyboard and focus

Mobile menus still serve external keyboards, switch devices,
and voice control, so keyboard behavior is fully specified.

- Tab reaches the menu button in header order.
- Enter or Space opens the panel.
- On open, focus moves to the first element in the panel:
  the close button if it is first, otherwise the first link
  or the search input when present.
- Focus is trapped inside the open panel. Tab from the last
  focusable element wraps to the first. Shift+Tab from the
  first wraps to the last. This is the one navigation pattern
  in this set that traps focus, because the panel behaves
  as a modal layer over inert page content.
- The page behind the panel is inert while the panel is open:
  not focusable, not clickable except the backdrop close area.
- Escape closes the panel from anywhere inside it.
- On close by any method, focus returns to the menu button.
  On close by link activation, focus is not returned. It
  follows the navigation to the new page.
- Arrow keys are not required inside a simple link list.
  Tab and Shift+Tab move through rows.
  In the drill in model, ArrowLeft on the child panel heading
  area is not bound. The back button is the documented path.
- Focus treatment: every row and button shows the
  `:focus-visible` ring, 2 px outline with 2 px offset,
  plus a row background change, because a ring alone is hard
  to see on a full width row.

## States

| State | Appearance and behavior |
| --- | --- |
| Closed | Panel hidden, menu button has `aria-expanded="false"`, page scrolls normally. |
| Opening | Panel animating in for 200 to 250 ms. Input is accepted once the panel is visible, not blocked until animation ends. |
| Open, top level | Primary list visible. Button has `aria-expanded="true"`. Backdrop shown for drawers. Body scroll locked. |
| Open, section expanded | Child list visible inline. Disclosure button has `aria-expanded="true"`. Chevron rotated 180 degrees. |
| Open, drilled in | Child panel visible. Back control present and labelled with the parent name, for example "Back to Products". Panel heading names the parent section. |
| Current page | Row shows the current indicator: weight or bar plus `aria-current="page"`. It remains a link only if reloading the page is harmless. Otherwise it is plain text styled as a row. |
| Loading | The menu ships in the page HTML, so there is no loading state. Account specific rows reserve a fixed height slot so late data causes no shift. |
| Empty | A section with no children shows no disclosure control. Its row is a plain link. |
| Disabled | Menu button is never disabled. If navigation data fails, the button still opens a panel containing at least home, search, and contact links from static markup. |

## Accessibility requirements

- The menu button uses `aria-expanded` and `aria-controls`
  pointing to the panel `id`. Its accessible name does not
  change between states. State is carried by `aria-expanded`,
  not by renaming the button to "Close".
- When the panel is implemented as a modal layer, it uses
  `role="dialog"` with `aria-modal="true"` and
  `aria-label="Menu"`. When it is a non modal full width
  panel under a sticky header, it stays a `nav` landmark
  with `aria-label="Primary"` and does not claim modal behavior.
  Pick the markup that matches the actual focus behavior.
- The panel contains a `nav` landmark or is the `nav` itself.
  There is never a second primary `nav` visible at the same
  time as the desktop one in the accessibility tree. Hide the
  inactive variant from assistive technology as well as visually.
- Touch targets: rows are at least 48 px tall, buttons at
  least 44 by 44 px, and the disclosure hit area is the full
  row height and at least 44 px wide, separate from the link
  area if the row both navigates and expands. A row must not
  do two different things from the same tap target.
- Contrast: panel text and backdrop separated content meet
  WCAG AA. The backdrop dims the page but text contrast is
  measured against the panel background, not the dimmed page.
- Reduced motion: with `prefers-reduced-motion: reduce`,
  the drawer and drill in shifts are removed. Panels appear
  and replace instantly. Scroll lock and focus behavior
  are unchanged.
- Screen reader announcements: opening and closing are
  conveyed by `aria-expanded` and the focus move. No
  `aria-live` message is added for open or close.
- Support 200 percent zoom and landscape phones. At a
  320 px wide viewport the panel must not clip row labels.
  Labels wrap to two lines before they truncate.

## Performance notes

- The panel markup and styles ship with the page. A menu
  that loads on first tap adds 300 ms or more of delay on a
  slow connection, exactly when the visitor is trying to leave.
- Keep panel CSS under 6 KB compressed. Drawer translation
  uses `transform`, never `left` or `width`, so opening does
  not trigger layout on the page behind it.
- Do not render two copies of every link in the DOM without
  need. If desktop and mobile lists are separate markup,
  generate both from one source list at build time.
- Scroll locking must not install a permanent touch handler
  on the document. Install listeners on open, remove on close.
- Images do not belong in the mobile panel except a small
  featured image under 30 KB in an explicitly designed slot.
  No background images on the panel.
- Backdrop and panel use the overlay and modal z-index
  tokens. Do not invent per page z-index values.

## The anti-pattern

The common failure is a hamburger button with no label that
opens a full screen overlay containing a logo, a search box,
nine links in a different order from the desktop site, an
accordion for every item including items with no children,
and social icons at the bottom. There is no close button.
Escape does nothing. Focus stays on the page behind it, so a
keyboard user tabs through invisible content.

It fails because the menu became a redesign instead of a
variant. Different order forces relearning. Accordions on
childless items add taps that reveal nothing. A missing close
control and unmanaged focus strand exactly the visitors who
need the menu most. The fix is boring on purpose: same labels,
same order, one depth model, a labelled close path, and focus
that enters the panel and returns to the button.
