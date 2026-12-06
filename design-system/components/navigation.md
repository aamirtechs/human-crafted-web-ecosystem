# Navigation

## Purpose

Navigation answers three questions at all times: where am I, what else is here, and how do I get to the thing I came for. It is the site's map and its table of contents. The items, their order, and their names are information architecture decisions made in Phase 1 and Phase 3, not styling decisions made here.

## Anatomy

- **Primary navigation.** The five to seven destinations that carry the business. Lives in the header on desktop, in a menu pattern on mobile (see `patterns/` for menu mechanics; this spec governs the nav itself).
- **Current-section indicator.** One treatment per site: accent underline, weight change, or background step. Exactly one. It marks the section, not just the exact page, so a visitor deep in a subsection still sees where they are.
- **Secondary navigation.** Utility destinations (account, cart, search, language) kept visually subordinate to the primary set.
- **Local navigation.** In-section navigation for deep areas: docs sidebars, account sections, product category trees. Appears only where the depth is real.

## Variants

- **Flat header nav.** Up to seven items, no dropdowns. The right choice for most sites, and the one to reach for first.
- **Dropdown nav.** For one or two sections with a short, stable list of children (at most eight). Opens on hover for pointer users and on click for everyone; both paths must work.
- **Mega menu.** Only when a section genuinely contains multiple groups a visitor compares (a catalog with categories and featured collections). A mega menu over a six-item sitemap is theater.
- **Sidebar nav.** For applications, documentation, and account areas: persistent, hierarchical, with collapsible groups. The sidebar is a working tool, not a brand surface.
- **Breadcrumbs.** On pages three or more levels deep. They show the path, not the full tree, and the current page is plain text, not a link.
- **Tabs as navigation.** When sibling pages share a parent and users switch between them often (settings sections, product detail views). Governed by `tabs.md`.

## States

- **Default:** `text` color, regular weight.
- **Hover:** underline offset, color shift to `action`, or background `bg-subtle`. One treatment per site.
- **Focus:** `shadow-focus` ring on the link. Header focus states are skipped by template builders more than any other; check them explicitly.
- **Active (pressed, for menu buttons):** the menu button exposes `aria-expanded` and shows its open state visually.
- **Current:** the indicator treatment from the anatomy section, plus `aria-current="page"` or `"location"`. Current state is never conveyed by color alone.
- **Disabled:** navigation items are not disabled. A destination that cannot be visited is removed or explained, never greyed in the nav.

## Spacing and token usage

- Item gap `space-5` to `space-6` on desktop; each item's hit area extends at least `space-2` beyond its text.
- Nav type is `body` size or `small` for dense application headers; uppercase micro labels are a legitimate nav treatment in editorial and industrial directions, with `letter-spacing-overline`.
- The current indicator, if an underline, is `border-width-strong` in `accent` or `action`. This is one of the accent's sanctioned appearances.
- Sidebar nav rows: `space-2` vertical padding, `space-3` horizontal, current item on `surface-sunken` or with a 2 px accent bar at its left edge.

## Accessibility requirements

- A `nav` landmark with an `aria-label` per nav instance ("Primary", "Footer", "Account") whenever more than one exists.
- Menu buttons use `aria-expanded` and `aria-controls`; dropdowns close on Escape and return focus to the button.
- Keyboard users can reach every destination. Hover-only dropdowns are a fail.
- Skip link before the header: "Skip to content", visible on focus, present on every page.
- Current page marked programmatically, not just visually.
- Mobile menu focus is trapped while open and returned to the trigger on close.

## Anti-patterns

- **Hamburger on desktop** to keep the header "clean". It hides the business's main destinations to serve an aesthetic. If the items fit, show them.
- **Nav labels from the org chart.** "Solutions", "Offerings", "What we do" tell the visitor nothing. Name destinations by what is there: "Pricing", "Rooms", "Case studies".
- **A dropdown for two items.** Click the parent instead.
- **Duplicate destinations** in header and utility nav under different names. One destination, one name, everywhere.
- **The logo as the only way home** with no Home item and no explanation. Keep the convention (logo links home) and make sure the logo is a real link with an accessible name.
- **Sticky nav that shrinks, changes color, gains a shadow, and swaps its contents on scroll.** Pick one scroll behavior. Choreography is not clarity.
- **Social icons in the primary nav.** They are footer content. In the header they spend the site's most valuable space on exits.
