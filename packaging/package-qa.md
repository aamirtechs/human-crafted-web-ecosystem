# Package QA: the release check

No package ships until this check passes, in full, on the exact files being released. It is the packaging module's contribution to the quality gate described in [qa/README.md](../qa/README.md), and it runs in Phase 12 of [core/workflow.md](../core/workflow.md), with the record stored in the project and handed over at delivery in Phase 14. The check exists because a packaged theme is tested the way a buyer experiences it: on a clean install, from the documentation alone, with no help from the builder's memory.

One rule governs everything below: **a package that fails any test is not shipped.** The failure is fixed, and the full check is re-run from the first test, not just the failed one. Fixes change behavior in places nobody predicts; a partial re-run certifies a package that was never actually tested.

## The tests

### 1. Fresh-install test

Install the package on a clean platform install: a fresh WordPress (with WooCommerce, where the theme integrates it) on ordinary hosting, or a fresh Shopify development store. No content, no prior settings, no builder's machine advantages.

Pass conditions: the theme installs and activates with no errors, warnings, or missing-file notices; every required plugin installs and activates (WordPress); the homepage and one product page render with the defaults from [packaging/admin-and-settings.md](admin-and-settings.md), presenting the demo configuration before any setting is touched; the admin shows every settings group the inventory lists. On WordPress, the theme also passes the Theme Check plugin's required tests, per [platforms/wordpress/README.md](../platforms/wordpress/README.md).

### 2. Demo-import test

Run the demo import following only the shipped documentation in [packaging/documentation.md](documentation.md), performed by someone other than the builder wherever possible. The tester gets the package and the documents, nothing else, and notes every step where the text is unclear or wrong; those notes are documentation defects and are fixed even when the import succeeds.

Pass conditions: the import completes inside the documented duration; the result matches the reference demo from [packaging/demo-content.md](demo-content.md) on every point of the verification list: all pages present, all demo products present with their images, variants, and prices, menus assigned and working, settings matching the preset, no placeholder text anywhere. The final verification is made logged out, as a first-time visitor: the homepage carries the demo's site title and tagline (not the platform defaults), and for a store theme the shop page and one product page render the catalog, not a coming soon or maintenance page. WooCommerce enables its store coming soon mode by default on new installs, and a demo that only the admin can see has not passed. Then the start-over route is exercised: demo content removed by the documented method, the owner's own test product confirmed untouched, and the import run once more to the same result.

### 3. Settings test

Walk the settings inventory in [packaging/admin-and-settings.md](admin-and-settings.md) row by row. For every setting: change it to a different valid value, view the front end, confirm the promised effect, then return it to the demo value.

Pass conditions: every setting produces its documented effect (the wiring rule); defaults shown in the admin match the inventory; color and type settings stay inside the token system at every offered value, with background and foreground pairs holding contrast; settings survive a page reload and, on WordPress, a switch to the included child theme and back. A setting that changes nothing, changes the wrong thing, or only works in the parent theme fails the package.

The same wiring rule applies to script-driven components, and at least one is exercised in a browser during this test, not only inspected: a sticky buy bar scrolled into view, a menu opened on a phone-width screen, a gallery changed by a variant choice. A component whose markup, stylesheet, and script disagree on a class name or hook is an unwired setting by another name. (Learned on the StockLedger build, 2026-12-06: the sticky buy bar rendered with one class while the stylesheet and script used another, so it could never appear, and no static check caught it.)

### 4. Update test

Simulate the buyer's first update. Start from the previous released version, customized the documented way: on WordPress, an active child theme carrying template and style changes, plus changed settings; on Shopify, a theme copy with merchant setting changes and a section edit. Install the new version by the normal update route.

Pass conditions: the update completes without errors; the child theme's customizations and the merchant's settings are intact and still in effect; the changelog entry for the new version (see [packaging/documentation.md](documentation.md)) accurately names anything the owner must do, and doing it produces the promised result. Customizations lost in an update are a Critical failure, whatever else passes.

### 5. Removal test

Switch the store to a different theme (the platform default) and, on WordPress, deactivate and delete the packaged theme.

Pass conditions: products, orders, customers, pages, posts, and media are all intact and editable; no storefront or admin errors trace to the removed theme; theme-specific data left behind is limited to the namespaced items documented in [packaging/admin-and-settings.md](admin-and-settings.md) and breaks nothing. A theme whose removal takes store data or features with it has violated the data safety standard and does not ship.

### 6. Performance spot check

Measure the demo as shipped, on the fresh install from test 1 with demo content imported: the homepage, a collection or category page, and a product page. The store performance budgets in `commerce/optimization.md` apply to the demo exactly as they would to a live store, including image weight and third-party script discipline, because the demo is what the buyer benchmarks and what their store starts from.

Pass conditions: all three page types inside budget on the standard QA measurement setup, with the results recorded. A demo that only performs after the buyer removes half its content is a false promise and fails here, not in the buyer's hands later.

## The record

The completed check is stored with the project and a copy ships in the package's internal release notes. One record per release:

| Field | Entry |
| --- | --- |
| Package and version | _(theme name, version number, release date)_ |
| Platform and version tested | _(WordPress and WooCommerce versions, or Shopify store type)_ |
| Tested by | _(name; for the demo-import test, confirmation the tester was not the builder, or the exception noted)_ |
| Fresh-install test | Pass / fail, with the evidence (install log notes, screenshots) |
| Demo-import test | Pass / fail, import duration against the documented duration, documentation defects found and fixed |
| Settings test | Pass / fail, inventory rows checked (count), any setting fixed or removed |
| Update test | Pass / fail, from which version, customizations verified intact |
| Removal test | Pass / fail, data verified intact |
| Performance spot check | Pass / fail, the three page types with their measured results |
| Overall result | Ship / do not ship, signed off by the project lead |

A record with any test marked fail and an overall result of ship is itself a defect. Where a test could not be run as specified (no second tester available, for example), the record says so plainly in that row; an honest exception is acceptable once, a silent one never.
