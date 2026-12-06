# The demo content standard

The demo is not decoration. It is the proof that the theme works, the reference the buyer compares their install against, and the starting point most buyers build from. A demo that shows three products and an empty blog proves nothing about the theme and leaves the buyer to discover every gap themselves. This standard defines the demo data a package ships, how it imports, and the rules it must obey. The package it belongs to is defined in [packaging/README.md](README.md).

## What a complete demo contains: store themes

| Part | Standard |
| --- | --- |
| The full page set | Every page the theme ships is present and built out: home, shop, category pages, product pages, cart, checkout, account, about, contact, delivery and returns, FAQ, and any page type the theme advertises. Each page carries real-length copy written for a plausible business of that type: full paragraphs, complete policy text, real answers in the FAQ. A page that exists in the menu but opens onto two sentences is not built out. |
| A complete product catalog | Every category the theme defines is populated, with enough products in each that the category page, its filters, and its sorting are genuinely exercised. A category with one product hides every layout and filtering defect the buyer will meet later. |
| Products with real structure | Products carry the structure a real catalog has: variants where the product type has them (size, color, capacity), attributes filled in (material, dimensions, weight, compatibility), and descriptions with the specification content the [product page blueprint](../commerce/product-page-blueprint.md) requires. |
| The full range of price states | Regular prices, at least one genuine sale example with a compare-at price, and any price presentation the theme supports (per-unit, tiered, from-price for variant ranges) shown at least once, so every price display in the theme is visible somewhere in the demo. |
| The full range of stock states | All four true stock states from the product page blueprint appear in the catalog: in stock, low stock, out of stock with the notify option, and backorder with its expected date. Each state renders somewhere the buyer can see it before they meet it on their own products. |
| Complete product galleries | Every demo product carries the full gallery set the [product page blueprint](../commerce/product-page-blueprint.md) requires: the clean product shot, the in-use shot where the product has a use context, the scale reference where size is a purchase factor, and the detail close-up. Per-variant images exist for variants that change appearance. A one-image product in a theme that advertises rich galleries is a demo defect. |
| Blog or lookbook posts | Where the theme shows a blog, lookbook, or journal, it ships populated: several complete posts with full text, images, categories, and an author, so listing pages, single posts, and archives all render as designed. |
| Navigation and site furniture | Menus are built and assigned, footer content is in place, and homepage sections are configured in the order the demo shows. Nothing in the demo's navigation leads to an empty page, an unstyled default, or a 404. |
| Reviews | Demo products may show reviews so the buyer can see the reviews design working. Those reviews are demonstration data, written for the demo catalog, and the documentation states plainly that they are demonstration data. They are never written to look like the record of a real business, and a buyer is told to delete them before launch. See the honesty rule below. |

## What a complete demo contains: other site types

The same completeness rule applies, translated to the site type. A restaurant theme ships the full menu with real dishes, prices, and dietary information, the reservations and contact pages built out, and the gallery populated. A portfolio theme ships complete case studies with full text and image sets, not one project with three screenshots. A services theme ships every service page written out, the team or about content in place, and testimonials handled under the same honesty rule as store reviews. In every case: every template the theme advertises is exercised by real-shaped content, every category or archive is populated, and no page is a stub.

## The honesty rule for demo data

Demo data demonstrates the theme. It does not pretend to be a business.

- Demo products, prices, stock counts, and reviews are demonstration data. The documentation says so, in the demo import section, in plain words.
- Demo reviews are plausible in form (a spread of ratings, specific comments) because that is what the design must handle, but they belong to demo products with demo names, and the documentation instructs the buyer to remove them with the rest of the demo content before launch.
- A package never ships fabricated content disguised as a real business's data: no invented sales figures, no testimonials attributed to real-sounding companies presented as genuine, no review counts copied from a real store. If a client project becomes a demo, its real data is replaced with demonstration data before the package ships, never shipped as-is.

## Import mechanics by platform

The import is one guided flow from the buyer's side, whatever it takes underneath.

**WordPress.** The package includes the content export file (pages, posts, products, menus), a Customizer settings export, and a widget export. One import flow runs them in the right order (content, then settings, then widgets and menu assignments) and ends by setting the homepage and reading settings the demo uses. The settings step includes the site identity: the demo's site title and tagline replace the platform defaults, because an imported demo that still calls itself "Just another WordPress site" is not the demo. For a store theme, the settings step also carries the store setup values the demo assumes (the store currency and store country, which the demo's prices are written in) and the store visibility state, so the imported shop is visible to visitors with its prices in the right currency. Every platform or plugin setting the import touches is reported as its own line in the import results; an import changes nothing silently. The demo menu mirrors the store's structure, not only its pages: home, the shop page, the populated category archives, then the information pages. Plugin dependencies are declared up front: the setup flow lists every plugin the demo requires (WooCommerce for a store theme, and any plugin the theme's features depend on), installs or prompts for them before the import runs, and says what the theme loses if a plugin is declined. The import never runs half-configured and calls itself done. An undo path removes the imported demo content as a set, and the documentation describes it next to the import instructions, not in an appendix.

**Shopify.** A theme file cannot carry a store's products, and the package does not pretend otherwise. The theme zip ships with its settings defaults set to the demo's configuration, so an uploaded theme reproduces the demo's look, section order, and settings without adjustment. The demo products are supplied as an importable products CSV with the package, with image references resolved per the licensing rule below, and the documentation gives the exact import steps and the order to run them in (products first, then collections, then theme upload and menu setup). Where a demo store exists, the documentation may also offer a store transfer or duplication route, named as an alternative, not a requirement.

**Other platforms.** The same principle in the platform's own mechanics: settings and content travel with the package in whatever export format the platform supports, the import is one documented flow run in a stated order, and any content the platform cannot export (products on some platforms, form entries, member data) is named in the documentation with the manual step that replaces it. Silence about a gap is the defect; a documented manual step is not.

## The image licensing rule

Every image in the demo must be licensed for redistribution inside a sold or delivered package, or it does not ship. In practice that means demo images come from one of three sources: created for the package (photography or generated images made for this demo), stock licensed under terms that permit redistribution in a template or theme package, or clearly marked placeholder images produced for demo use. Stock under a standard license that forbids redistribution in templates is not usable, however good it looks. The source and license of every demo image are recorded in the package's asset credits (see [packaging/README.md](README.md)), and the documentation tells the buyer which demo images they may keep for their own site and which they must replace, based on those licenses.

## The completeness checks

A demo fails this standard if any of these are true after a fresh import:

- Any page, product, or post contains lorem ipsum or leftover placeholder text of any kind.
- Any image, video, or file referenced by the imported content is missing or broken.
- Any category, archive, or listing the theme ships is empty.
- Any stock state, price state, or gallery behavior the theme advertises appears nowhere in the demo.
- The demo site reached by import differs from the reference demo in content, settings, or catalog.
- Viewed logged out, any page shows a platform placeholder instead of the demo: a coming soon or maintenance page (WooCommerce turns its store coming soon mode on by default on new installs), a default sample page, or the platform's default site title and tagline. The import is not complete until a visitor who has never logged in sees the demo itself, shop included.

These checks are run as part of the package QA in [package-qa.md](package-qa.md), on a fresh install, before the package ships.
