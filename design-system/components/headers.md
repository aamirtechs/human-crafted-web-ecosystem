# Headers

## Purpose

The header identifies the site and carries its primary navigation. It is the one element present on every page, which makes it the strongest identity carrier the site has and the easiest place to waste that strength on clutter. A good header is recognizable in a screenshot cropped to the top 80 pixels.

## Anatomy

- **Brand mark.** Logo or wordmark, left in LTR layouts, linking home, with an accessible name. Sized for legibility at a glance, not for drama.
- **Primary navigation.** Per `navigation.md`.
- **Utility area.** Search, account, cart, and the primary action if the project has one (Book, Buy, Sign in). Utility items are subordinate in size and weight to the nav.
- **Optional announcement bar.** A single line above the header for time-bound information (a closure, a delivery cutoff, a sale with dates). One message, dismissible where the platform allows, and removed when it expires.

## Variants

- **Standard bar.** Brand left, nav center or right, utility right. The default for most sites.
- **Split header.** Nav split on both sides of a centered brand mark. For editorial and luxury directions where symmetry is the point and the nav is short.
- **Two-tier header.** A utility strip (contact details, location, account) above the main bar. For businesses whose visitors genuinely need the phone number or opening hours before anything else: trades, clinics, hospitality.
- **Application header.** Denser, with product switcher, search, and user menu. Branding recedes; the working tools lead.
- **Minimal header.** Brand and one action, for landing pages and focused flows (checkout keeps brand plus a help contact and nothing that invites leaving).

## States

- **At rest:** `surface` or transparent over a hero, per the design. If transparent, the scrolled state must be designed at the same time, not discovered later.
- **Scrolled (sticky headers only):** one change: a hairline bottom border appears, or the background becomes solid, or the height reduces by a set amount. Pick one. The sticky behavior itself is a decision: sticky for long pages and applications, static for short editorial pages where the header's return is a scroll away.
- **Focus:** skip link appears as the first focusable element; all header controls take `shadow-focus`.
- **Menu open (mobile):** the menu button shows its close state, the panel follows `patterns/` menu mechanics, and the header's background becomes solid regardless of scroll position.
- **Announcement bar dismissed:** the header reclaims the space without a layout jump; dismissal persists for the session at minimum.

## Spacing and token usage

- Header height: 4rem to 5rem standard, set once. Content is vertically centered; the header does not grow with the logo's mood.
- Horizontal padding: the container gutter token, aligned with the page container so the brand mark lines up with page content.
- Internal gaps: `space-6` between brand and nav, `space-4` among utility items, per `navigation.md` for nav items.
- The primary action in the header, when present, is the small or default button size. It is the one header element allowed the `action` fill; the accent is not spent here unless the action is the accent moment for the page.
- Bottom border: hairline `border`, always present in the solid variant. A shadow under the header at rest is a smell; elevation appears on scroll if at all.

## Accessibility requirements

- Landmark structure: one `header` (banner) per page, containing the labeled primary `nav`.
- Skip link first, before the announcement bar's dismiss button.
- The mobile menu button has `aria-expanded`, `aria-controls`, and a name that states its job ("Menu" or "Open menu", changing appropriately).
- Logo link's accessible name is the business name plus, where useful, "home". Alt text on a logo image is the business name, not "logo".
- Header content order in the DOM matches visual order; a right-aligned nav that appears first in the tab order is a fail.
- Sticky headers must not cover focused elements: use `scroll-margin-top` on anchored content and check keyboard navigation on long pages.

## Anti-patterns

- **Everything in the header.** Phone, email, address, social icons, search, cart, account, two buttons, and a tagline. The header becomes a junk drawer and the brand disappears inside it.
- **A different header per page** because templates were assembled. One header, one behavior, everywhere except deliberately minimal flows.
- **The mega header over a five-page site.** Two tiers, a mega menu, and a promo bar serving six destinations. Scale the apparatus to the content.
- **Logo rendered tiny** to fit an oversized nav, or huge, pushing the nav to a second row by accident rather than by the two-tier decision.
- **Announcement bars that never expire**, still advertising a sale from two seasons ago. Time-bound content has an owner and a removal date.
- **Hiding the header on scroll down and showing on scroll up** with aggressive sensitivity, so it flickers while reading. If used, the threshold is generous and tested on real content.
