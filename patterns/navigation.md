# Navigation

## Purpose

Navigation is the system that lets a visitor answer three questions on any page: where am I, what else is here, and how do I get there. It covers the header navigation, the footer navigation, breadcrumbs, and the skip link as one system with shared labels and order. When the system is consistent, a visitor learns it once and reuses that knowledge on every page.

## Use it when

- The site has at least two pages reachable by browsing, not only by search or direct link.
- There are 3 to 7 top level destinations that cover most visitor tasks. Order them by visitor priority, not by internal org chart.
- At least one section contains 2 or more child pages, so hierarchy and current state need to be visible.
- The site will grow. A defined navigation system prevents each new page from inventing its own header treatment.

## Do not use it when

- The site is a single page with no separate routes. Use in-page anchor links in a simple header instead, and label them as on-page links.
- There are more than 7 top level items and no grouping has been agreed. Fix the information architecture first. A navigation pattern cannot hide a taxonomy problem.
- The primary wayfinding is a task flow, such as a checkout or an application form. Those flows use step indicators and a reduced header with no competing navigation.
- Content is personalized per account and changes daily. Define the stable shell here and document the dynamic slots separately.

## Anatomy

In document order:

1. **Skip link.** The first focusable element on the page. Text is "Skip to main content". It is visually hidden until it receives keyboard focus, then it appears at the top left above the header. Its target is the `main` element, which carries `id="main"` and `tabindex="-1"`.
2. **Header bar.** Contains, left to right in LTR layouts: the site identity link to the home page, the primary navigation, utility actions (search trigger, account, cart where relevant), and the mobile menu button below the desktop breakpoint. Height is 56 to 72 px on desktop and 52 to 60 px on mobile. It does not grow to fit extra items.
3. **Primary navigation list.** A `nav` element with `aria-label="Primary"` containing a list of links. One item may own a disclosure button for a submenu, a mega menu (see `./mega-menu.md`), or a dropdown (see `./dropdowns.md`). Plain links and disclosure buttons never share the same visual treatment.
4. **Current page indicator.** The link matching the current route, or the parent of the current route for child pages. Indicated in markup and in appearance, never by color alone.
5. **Breadcrumbs.** A second `nav` with `aria-label="Breadcrumb"` placed above the page heading on pages at depth 2 or deeper. Contains an ordered list from home to the parent of the current page. The current page itself is plain text, not a link.
6. **Footer navigation.** A `nav` with `aria-label="Footer"` inside the footer. Repeats the primary destinations, adds secondary destinations that did not fit the header (legal, careers, press, help), and groups them under visible headings. The footer is the recovery path when the header fails the visitor.
7. **Mobile menu trigger and panel.** Documented in `./mobile-menu.md`. Listed here because its label set and order must match the primary navigation exactly.

## Behavior specification

- On page load, no submenu is open. The header renders in its final position before first paint. No layout shift is permitted from navigation after load.
- The header is not sticky by default. Make it sticky only when the page is long, the primary action must stay reachable, and the team accepts the viewport cost. A sticky header is at most 72 px tall, gains a bottom border or shadow only after the page has scrolled more than 8 px, and never hides and reappears on scroll direction changes. Hide on scroll down patterns disorient keyboard and screen reader users and are not used.
- Submenus open and close according to their own pattern files. This file governs the shell: opening one submenu closes any other open submenu in the same navigation, and only one submenu is open at a time.
- On route change, all submenus close, focus moves to the main heading or the `main` element as defined by the router contract, and the current indicator updates before the new page is announced. A submenu never survives navigation.
- On resize across the desktop breakpoint (1024 px in the token set, `--breakpoint-lg`), the desktop list and the mobile trigger swap. Any open mobile panel closes, `aria-expanded` resets to `false`, and body scroll lock is released. Resize within a breakpoint range changes nothing about open state.
- On scroll, breadcrumbs and footer navigation do not move. Only the header may be sticky, per the rule above.
- Clicking a plain link navigates. Clicking a disclosure button toggles its submenu and does not navigate, even if the parent section also has a landing page. In that case the landing page link appears as the first item inside the submenu.
- Pointer users who move the pointer off an open submenu and its trigger for more than 300 ms see it close, unless focus is inside it. Focus inside always wins over pointer leave.
- The footer navigation has no interactive behavior beyond links. No accordions in the footer on desktop. On mobile the footer may stack groups, but it does not hide links behind toggles by default.

### Labels and ordering

- Labels are 1 to 3 words where possible.
- A label names the destination, not the department that owns it.
- "Pricing", "Docs", and "Support" pass.
- "Solutions", "Resources", and "Company" pass only when the submenu
  immediately shows what sits behind the word.
- Order is fixed across header, mobile menu, and footer.
- Reordering items per page is not allowed.
- The primary call to action, if one exists, sits after the link list.
- It is visually distinct, but it is not larger than 48 px tall.
- Utility actions use icons plus visible text on desktop.
- Icon only utility actions are allowed only for search and account,
  and only with an accessible name and a tooltip on hover and focus.
- A cart count, when shown, is part of the link accessible name,
  for example "Cart, 3 items".

### Breadcrumb rules

- Show breadcrumbs on pages at depth 2 or deeper.
- Do not show breadcrumbs on the home page.
- Do not show a single crumb. The minimum useful trail is home,
  one parent, and the current page.
- Keep crumb labels identical to the navigation labels for the
  same pages. Shortening is allowed only when the full label would
  wrap past 40 characters on a 360 px viewport.
- On narrow viewports, collapse the middle of a trail longer than
  4 items to the first crumb, an ellipsis item, and the last two
  crumbs. The collapsed items stay reachable in the footer and in
  the primary navigation. Do not hide the parent crumb.
- Breadcrumbs never wrap to a second line. They scroll horizontally
  only if collapsing is impossible, and that case needs a design review.
- Place breadcrumbs in the main content flow, not inside the sticky
  header, so they do not consume permanent viewport height.

### Footer rules

- Group footer links under headings of 2 to 4 groups on small sites
  and 3 to 5 groups on large sites.
- Each group holds 3 to 7 links. A group with 12 links gets split
  or moved to a dedicated index page.
- Legal links (privacy, terms, accessibility statement) sit in a
  separate bottom row, after the grouped navigation.
- The footer repeats the site name and a one line description
  of what the site is. It does not repeat a marketing headline.
- A back to top link is optional. If present, it is a real link
  to the top of the page, it moves focus to the skip link target
  on activation in scripted implementations, and it is the last
  item in the footer, not a floating button.

### Responsive behavior

- At 1024 px and above, the full primary list is visible.
- Between 768 px and 1023 px, the list may shorten only by moving
  the lowest priority item into the mobile menu pattern.
  It does not shrink type below 14 px to force a fit.
- Below 768 px, the mobile menu trigger replaces the list.
  See `./mobile-menu.md` for the panel specification.
- The identity link and the primary action, if any, stay visible
  at every width. Search may collapse to an icon button.
- Nothing in the header wraps to a second row except by design
  at a named breakpoint. Accidental wrapping is a defect.

### Keyboard and focus

- Tab order follows document order: skip link, identity link, primary items in order, utility actions, mobile menu button where present, then page content.
- Tab and Shift+Tab move between top level items and actions. Arrow keys do not move between top level links in a plain horizontal navigation. Arrow key navigation belongs inside submenus, mega menus, and dropdowns, as specified in their files.
- Enter activates a link. Space and Enter activate a disclosure button. Space never activates a link and never scrolls the page while focus is on a button.
- Escape closes the open submenu and returns focus to its disclosure button. Escape in the header with no submenu open does nothing.
- Focus is never trapped in the header navigation. A keyboard user can Tab past the last header item into the page content at all times.
- The skip link, on Enter, moves focus to the `main` element and scrolls it into view. Activating it a second time on the same page behaves the same way.
- Visible focus: every link, button, and the skip link shows a focus indicator on `:focus-visible` using the focus ring token: a 2 px outline offset by 2 px, or the `--shadow-focus` treatment. The indicator is never removed without a replacement of equal or greater visibility.

## States

| State | Applies to | Appearance and behavior |
| --- | --- | --- |
| Default | All items | Resting text color, no underline for header links unless the design system specifies it, full opacity. |
| Hover | Links, buttons | Background or underline change within 120 ms. No size or position change. Hover never opens a submenu on its own for touch capable devices. |
| Focus-visible | Links, buttons, skip link | Focus ring as specified above. Persists while focus remains, regardless of hover. |
| Active or pressed | Links, buttons | Darker step of the action color while pressed. Returns on release. |
| Current page | One primary item, breadcrumb tail | `aria-current="page"` on the link, plus a non-color cue: underline, weight change, or a 3 px indicator bar. Breadcrumb current item uses `aria-current="page"` and is not a link. |
| Current section | Parent item of a child page | `aria-current="true"` is not used. Style the parent with the same non-color cue at reduced strength and leave `aria-current` off, so only one element claims to be the current page. |
| Submenu open | Disclosure button and panel | Button has `aria-expanded="true"`, chevron rotates 180 degrees over 150 to 200 ms, panel is visible. |
| Submenu closed | Disclosure button and panel | Button has `aria-expanded="false"`, panel is hidden with `hidden` or `display: none`, not only visually clipped. |
| Disabled | Utility action only | Used rarely, for example checkout when the cart is empty. `aria-disabled="true"`, reduced opacity, still focusable, with a reason available adjacent or on activation. Primary links are never disabled. |
| Loading | Whole header | No skeleton header. The server rendered header appears complete. If identity or account state loads late, reserve its box so nothing shifts. |

## Accessibility requirements

- Use one `nav` landmark per navigation region, each with a distinct accessible name: "Primary", "Breadcrumb", "Footer". Two unnamed `nav` elements on one page is a failure.
- The home identity link has an accessible name that includes the site name. An image logo carries alt text equal to the site name. A logo that is only an image with empty alt and no text fails.
- Current state uses `aria-current="page"` as specified in States. Color alone never carries current state, hover, or focus.
- Breadcrumbs use an ordered list. Separators between crumbs are decorative, hidden from assistive technology with `aria-hidden="true"`, and are not part of any link text.
- Touch targets: header links and buttons are at least 44 by 44 px, or 44 px tall with at least 8 px of clear space to the next target. Footer links are at least 24 px tall with line height that keeps adjacent lines from overlapping targets, and 44 px tall on coarse pointer devices where space allows.
- Contrast: navigation text meets WCAG AA, 4.5 to 1 for text under 18 px, 3 to 1 for large text and for the focus indicator against adjacent colors.
- Reduced motion: with `prefers-reduced-motion: reduce`, chevron rotation and any header transition are removed. State changes are instant. Nothing in the navigation animates on page load.
- The skip link is present on every page, points to a target that exists on every page, and is the first element in the Tab order. Templates that omit it fail review.
- Headings and navigation do not duplicate. The breadcrumb is not a heading and the page `h1` is not inside the `nav`.
- Language and region switchers, when present, are labelled
  in the current language and name the language they switch to.
  They follow the dropdown rules in `./dropdowns.md`.
- Print styles hide the header navigation controls and any
  open panel, and show the site name, the page URL, and the
  breadcrumb as plain text.

## Performance notes

- Render the header and footer on the server or at build time. A header that appears after JavaScript loads causes layout shift and blocks the skip link.
- Keep the primary navigation in the initial HTML. Do not fetch menu items from an API on page load. A cached static structure is faster and works when the API is down.
- Submenu panels that are rarely opened may be lazy loaded, but the trigger and its `aria-expanded` behavior must work before the panel content arrives, and the panel must announce its loading state if the wait exceeds 300 ms.
- Event handling: use one delegated listener on the navigation container for submenu toggles. Do not attach scroll listeners that write styles on every scroll event. If a sticky shadow is needed, toggle a class with an IntersectionObserver on a 1 px sentinel.
- Asset weight: the navigation shell, including styles for header, footer, and breadcrumbs, should stay under 10 KB compressed before submenu panel styles. Icons for chevrons and the menu button are inline SVG, not an icon font.
- Layout shift: reserve fixed heights for the header bar and for account or avatar slots. CLS contributed by navigation must be 0.

## The anti-pattern

The common failure is a header copied from a template pack: a centered logo, eight top level links in 13 px uppercase text, a gradient button, and a hamburger icon at every viewport width. On mobile the hamburger opens a full screen overlay that lists the same eight links plus four more nobody prioritized. No item shows the current page. The footer repeats the header links in a single row and adds social icons with no labels.

It fails for concrete reasons. Eight unprioritized items means no hierarchy, so visitors scan all of them on every page. A hamburger on desktop hides destinations that would fit and removes the one glance that tells a visitor what the site offers. Missing current state forces visitors to use the page heading as their only location cue. Tiny targets and color only indicators shut out touch and low vision users. The fix is not a nicer header skin. It is fewer items, visible hierarchy, a named current state, and a footer that works as a real second chance.
