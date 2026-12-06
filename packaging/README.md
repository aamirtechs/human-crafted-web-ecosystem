# The premium package standard

A theme this system produces is not delivered as a bare theme folder. It is delivered as a complete package, of the standard buyers expect from premium marketplaces such as ThemeForest: one download that installs, reproduces the demo site, and keeps working without the original developer in the room.

This module defines that standard. [demo-content.md](demo-content.md) defines the demo data, [admin-and-settings.md](admin-and-settings.md) defines the settings backend, [documentation.md](documentation.md) defines the written documentation, and [package-qa.md](package-qa.md) defines how a finished package is checked before it ships.

## What "complete" means

A package is complete when all four of these are true at the same time:

1. **It installs as one package.** The buyer or client downloads one archive, installs it on a fresh site on the target platform, and activates it without errors, missing files, or steps that exist only in the developer's head.
2. **It reproduces the demo exactly.** The site the buyer saw before purchase, or the site the client approved, is the site they get. The one-action demo import in [demo-content.md](demo-content.md) rebuilds the pages, menus, settings, and (for store themes) the demo catalog, so the installed site matches the demo page for page.
3. **Its backend works.** Every setting the theme exposes is wired to the front end and changes what it claims to change. There are no decorative options, no settings that only work in the demo, and no layout that can only be adjusted by editing code. The standard is in [admin-and-settings.md](admin-and-settings.md).
4. **It explains itself.** The documentation in the package takes a competent stranger from installation to a running site, and covers customization, updates, and troubleshooting. No step in that path requires contacting the original developer.

A package that fails any one of the four is not finished, whatever the front end looks like. A beautiful theme with a broken import, a settings panel full of dead switches, or documentation that stops at "install the theme" is an unfinished product sold as a finished one.

## The package contents checklist

Every item is graded **Mandatory** or **Situational**, with the situation named.

| Item | Grade | Standard |
| --- | --- | --- |
| The theme itself | Mandatory | The complete template set for the platform and the site type. For a WordPress store theme that means the full template set in [the WordPress module](../platforms/wordpress/README.md) plus the WooCommerce templates the store needs: shop, category, product, cart, checkout, account. For a Shopify theme, the full template and section set in [the Shopify module](../platforms/shopify/README.md). No template the demo shows is missing, and no page type falls back to an unstyled default. |
| Child theme (WordPress) | Mandatory for WordPress | A ready-made child theme ships in the package, so buyer customizations live outside the parent and survive updates. The documentation tells the buyer to activate the child theme and explains what belongs in it. |
| Untouched duplicate workflow (Shopify) | Mandatory for Shopify | Shopify has no child themes. The package instead documents the duplicate-theme workflow: duplicate the live theme before editing, keep one untouched copy as the restore point, and publish only from the working copy. The documentation names this as the update and customization path. |
| Demo content with one-action import | Mandatory | Content, menus, widgets or sections, and theme settings import together in one guided flow, in the right order, with the result checked against the demo. There is an undo or fresh-start path that removes imported demo content cleanly, so a buyer can start from their own content without hunting down demo pages by hand. The full standard is in [demo-content.md](demo-content.md). |
| Demo products (store themes) | Mandatory for store themes | A complete demo catalog, not three sample products: every category populated, variants and attributes in place, and the full range of stock and price states a real shop shows. Defined in [demo-content.md](demo-content.md). |
| Theme settings, all wired | Mandatory | The settings backend described in [admin-and-settings.md](admin-and-settings.md): every option functional, grouped the way a site owner thinks, with the demo's settings included in the import so the reproduced site matches. |
| Documentation | Mandatory | The written documentation set defined in [documentation.md](documentation.md): installation, demo import, settings reference, customization, updates, and troubleshooting, written for the buyer, not for the developer who built the theme. |
| Changelog | Mandatory | A dated changelog in the package, one entry per released version, stating what changed, what was fixed, and anything a buyer must do when updating. The changelog starts at the first delivered version; it is never backfilled from memory later. |
| Asset credits and licenses | Mandatory | Every image, font, icon set, and third-party asset in the theme and the demo is listed with its source and license. An asset whose license does not allow redistribution does not ship in the package, in the demo, or hidden in a screenshot. See the licensing rule in [demo-content.md](demo-content.md). |
| Translation readiness | Situational: where the platform supports it | On WordPress, all theme strings run through the theme's text domain and the package ships the translation template (the .pot file) in the languages folder. On platforms with their own locale system, the theme uses that system instead of hard-coded text. Hard-coded English strings in templates are a defect. |
| The update path | Mandatory | The documentation states how a buyer updates the theme without losing customizations: child theme active (WordPress) or duplicate workflow followed (Shopify), settings preserved across the update, and any manual step the update requires named in the changelog entry for that version. An update that silently resets settings or overwrites buyer changes is a package defect, not a buyer error. |

## How this connects to the rest of the system

The package is the delivery form of the work, not a separate phase of it. The workflow in [core/workflow.md](../core/workflow.md) builds the site; this module defines what the finished site is handed over as. For store themes, the demo catalog exists to prove the product page standard in [the product page blueprint](../commerce/product-page-blueprint.md) on real-shaped data, and the category requirements in [the ecommerce playbook](../categories/ecommerce.md) decide which templates the package must contain. Before delivery, the package passes the checks in [package-qa.md](package-qa.md) alongside the site checks in [qa/README.md](../qa/README.md).

## The standard's test

One test decides whether a package meets this standard:

**A person who has never seen the project installs the package on a fresh site, imports the demo, and reaches the demo site exactly, using only the documentation.**

Every page matches. Every setting the demo uses is in place. The catalog is complete. Nothing is missing, broken, or explained only in a message from the developer. If that person gets stuck at any point, the package has failed, and the failure belongs to the package: a missing file, a dead setting, an undocumented step. Fix the package, not the person's expectations, and run the test again.
