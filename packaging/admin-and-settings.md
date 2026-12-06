# Admin and settings: the functional backend standard

A premium theme is judged in the admin as much as on the storefront. A buyer who cannot change the announcement bar without editing code has not bought a finished product, whatever the demo looked like. This file sets the standard every packaged theme in this system meets. It sits beside the module overview in [packaging/README.md](README.md) and the demo standard in [packaging/demo-content.md](demo-content.md), and the release check in [packaging/package-qa.md](package-qa.md) tests every rule here before a package ships.

## The wiring rule

Every setting the theme exposes must be wired to the output. Changing the setting changes the storefront, in the way the setting's label promises. A setting that exists in the admin and changes nothing is a defect, not a cosmetic issue: it tells the owner the theme is broken, and it is. The same rule runs in reverse. No visible behavior of the theme may depend on a value buried in code that the owner cannot reach through a setting, a block, or a documented child theme override.

The release check enforces this mechanically. Every setting in the inventory table below is changed during [the settings test](package-qa.md), and its effect is verified on the front end. A setting that fails is fixed or removed before the package ships. There is no third option where it ships anyway with a note.

## Organize settings the way an owner thinks

Settings are grouped by the job the owner is doing, not by the template file that consumes the value. The standard groups:

| Group | What it holds |
| --- | --- |
| Identity and logo | Site or store name treatment, logo and its variants (header, footer, mobile), favicon, social and contact details shown in the chrome |
| Header and footer | Navigation behavior, announcement bar content and on/off state, header layout choice, footer columns and their content sources, copyright line |
| Shop behavior | Product grid density and card contents, quick view on or off, cart behavior (drawer or page), stock and badge display, currency and price display options the platform leaves to the theme |
| Colors and type | The token-mapped choices described below |
| Page features | Per-template options the owner genuinely needs: blog layout, search behavior, product page extras such as tabs or accordions |

Two disciplines apply inside every group:

- **Sensible defaults.** The theme presents correctly before any setting is touched. Defaults reproduce the demo's configuration, so a fresh install already looks like the product the buyer saw. A theme that looks broken until twenty settings are fixed has failed its first impression and its demo promise.
- **No raw values that break the system.** Owners choose among the design system's values, not arbitrary ones. A color setting offers the theme's color schemes or token steps, not a free hex field that can produce an unreadable page. A spacing or type setting offers named steps from the token scale. Freedom that lets an owner destroy the design is not a feature; it is the absence of one.

## Colors and type stay inside the token system

The design system's tokens (see [design-system/tokens/tokens.css](../design-system/tokens/tokens.css)) are the single source for color and type values. Theme settings map onto tokens one to one:

- Color settings select or set the values behind the primary, accent, and neutral token families, plus the semantic success, warning, and danger colors where the platform exposes them. Every background color is paired with its foreground color, so contrast is a property of the pair, never an accident of two independent choices.
- Type settings select the heading and body fonts and the size steps the theme's scale defines. Owners can re-skin the theme (new primary color, new heading font) without touching code, and the result still obeys the token scale, the spacing rhythm, and the contrast pairings.

What a setting must never do is bypass the tokens: no inline style output, no per-section hex values that drift from the palette, no font sizes typed as raw numbers. The customization guide in [packaging/documentation.md](documentation.md) documents this mapping for the buyer.

## WordPress specifics

The platform facts are in [platforms/wordpress/README.md](../platforms/wordpress/README.md). Applied to a packaged theme:

- **Customizer first.** Theme settings live in the Customizer, with live preview, so the owner sees the effect before publishing. Every setting carries a sanitize callback, as the platform module requires. Settings that genuinely cannot preview (behavior toggles, for example) still live in the Customizer next to their group, not on a separate settings page the owner has to discover. A theme settings page is acceptable only for content the Customizer cannot hold, such as the demo import tool and license or support information, and it links back to the Customizer groups rather than duplicating them.
- **Child theme survival.** Behavior and presentation the theme defines must survive the buyer's move to a child theme, which is the documented customization route. Settings are read through the theme's own functions, not hard-coded into template files a child theme replaces, and nothing in the parent theme assumes it is the active theme rather than the parent.
- **Plugins are declared, never assumed.** The package declares its required and recommended plugins in the inventory and in the installation document. For each plugin: what it does, whether the theme works without it, and exactly what breaks or degrades if it is absent. Commerce on WordPress means WooCommerce, and the declaration says so plainly, including which theme features are WooCommerce templates. Recommended plugins come from WordPress.org, per the platform module. No core feature of the theme may depend on a paid plugin the package does not disclose up front, in the listing and in the documentation, with the cost named.
- **Functionality stays in plugins.** Following the platform module, the theme presents content and does not register post types, shortcodes with stored content, or other functionality that vanishes when the theme changes. Where the package needs such functionality, it ships or declares a companion plugin, so a theme switch never takes the store's features or data with it.

## Shopify specifics

The platform facts are in [platforms/shopify/README.md](../platforms/shopify/README.md). Applied to a packaged theme:

- **Settings live in the theme editor schema.** Theme-level settings are defined in `config/settings_schema.json`; section-level settings live in each section's schema block. Values are stored by Shopify in `settings_data.json` and the template JSON files. The wiring rule applies unchanged: every setting in the schema changes the storefront as labeled, and the release check tests each one in the editor.
- **Presets reproduce the demo.** Every section ships with a `presets` entry carrying sensible starting content, and each theme preset's settings and default templates reproduce one of the demo configurations the buyer saw, so applying a preset is the fastest route from install to the demo look. A preset that assembles a page the demo never showed, with placeholder content, fails this standard.
- **Platform mechanisms only.** Fonts come through `font_picker` settings from Shopify's font library. Color settings are organized as color schemes with paired background and foreground values, at minimum the four colors the platform module requires. Product and collection data reach sections through settings and dynamic sources (metafields and metaobjects), never hard-coded into Liquid.

## Data safety

Installing, switching, updating, or removing the theme must never delete or damage the store's own data:

- Products, orders, customers, pages, posts, and media belong to the platform and the owner, not the theme. The theme reads them and presents them. It never writes to them destructively, and uninstalling or switching away from the theme leaves every one of them intact. The removal test in [packaging/package-qa.md](package-qa.md) proves this on a real install.
- Theme-specific data is namespaced. On WordPress, options and theme mods carry the theme's prefix, post meta keys are prefixed, and nothing is written into unprefixed keys another theme or plugin might own. On Shopify, theme data lives in the theme's own settings and template files, and any metafields the theme relies on are documented with their namespace and key so the merchant can see and keep them.
- Demo content is the one exception, and it is handled by the start-over route in the demo import document: removing demo products and pages is an owner-initiated, documented action, never a side effect of a theme change.

## The settings inventory

Every packaged theme ships this inventory, filled in, in its documentation. It is the contract the settings test checks against. One row per setting, grouped in the order the groups appear in the admin.

| Setting | Location | What it controls | Default |
| --- | --- | --- | --- |
| _(example)_ Logo image | Customizer, Identity and logo (WordPress) / Theme editor, theme settings (Shopify) | The logo shown in the header and footer | The demo logo supplied in the package |
| _(example)_ Announcement bar text | Header and footer group | The message in the bar above the header; empty hides the bar | The demo store's shipping message |
| _(example)_ Color scheme | Colors and type group | The primary, accent, and neutral token values across the storefront | The demo preset's scheme |
| _(example)_ Products per row | Shop behavior group | Grid density on collection and category pages | 4 on desktop, 2 on mobile |

An inventory with an empty row, a setting missing from the admin, or a default that does not match a fresh install fails the release check. The inventory is also the index of the settings guide in [packaging/documentation.md](documentation.md): every row gets its explanation there.
