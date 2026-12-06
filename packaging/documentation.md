# Documentation: what ships in the package

A premium theme package includes its documentation. Not a link to a website that may change or disappear, and not a readme that says "install and enjoy": the full set below, inside the package, written for a competent non-developer owner. The owner this is written for can run their store, install a plugin or upload a theme, and follow precise steps. They do not read code, and the documentation never asks them to.

Documentation is a deliverable, and it is tested like one. The demo-import test in [packaging/package-qa.md](package-qa.md) is run from the documentation alone, and a step that confuses the tester is a documentation defect, fixed in the text and re-tested. The settings guide is checked against the settings inventory in [packaging/admin-and-settings.md](admin-and-settings.md): every setting in the inventory appears in the guide, and every claim in the guide is true of the shipped theme.

## The required documents

### 1. Installation

Step by step, per platform, in the order the owner performs them:

- **Requirements first.** The platform version, PHP version and hosting requirements for WordPress (including WooCommerce, where the theme integrates it), or the Shopify plan and store conditions for a Shopify theme. Stated before step one, so a buyer on the wrong setup learns it before uploading anything.
- **The install itself.** Where the package file is, which file inside it is the installable theme (marketplace packages nest folders; the document names the exact zip or folder to upload), the upload route in the admin, activation, and what the owner should see when it succeeds.
- **Plugins, for WordPress.** Which required and recommended plugins to install and activate, in what order, and what each one does, matching the declaration in [packaging/admin-and-settings.md](admin-and-settings.md).
- **First checks.** The three or four things to verify immediately (homepage renders, logo present, menus assigned, one product page opens), each with the fix pointer into troubleshooting if it fails.

### 2. Demo import

The document the demo-import test executes, written to be followed literally:

- What the import creates: the pages, products, menus, settings, and media from the demo content set described in [packaging/demo-content.md](demo-content.md), stated as counts or a list the owner can check off.
- The exact steps, in order, using the platform's standard mechanisms: on WordPress, the export files the package supplies (content export, Customizer settings export, and widget or menu assignments) through the standard import tools; on Shopify, applying the theme preset and the documented manual steps for the content Shopify does not move between stores, stated honestly as manual steps with the source content supplied in the package.
- Expected duration for each step and for the whole import, so a slow import is recognized as a problem rather than waited on forever.
- What success looks like: the short verification list (these pages exist, the homepage matches the reference demo, settings match the preset).
- **How to start over.** How to remove the demo content and run the import again cleanly, and how to remove demo content permanently when the store goes live with real products. Demo data is namespaced and listed, so removal never touches the owner's own products or pages.

### 3. Settings guide

One entry per setting in the inventory in [packaging/admin-and-settings.md](admin-and-settings.md), in the same group order the owner sees in the admin:

- Where the setting lives, named the way the admin names it.
- What it changes on the storefront, in one or two plain sentences.
- The value the demo uses, so the owner can always return to the configuration they bought.
- Where relevant, what not to do: the combination that produces a broken layout or an unreadable page, and the safe range instead.

### 4. Customization guide

For the owner who wants changes beyond the settings, and for the developer they hire:

- **The child theme route (WordPress).** What a child theme is, that the package includes a starter child theme, how to activate it, and the rule stated without ambiguity: customize in the child theme; never edit the parent theme, because the next parent update erases direct edits. What belongs in the child theme (template overrides, additional styles) and what belongs in a plugin (functionality), following [platforms/wordpress/README.md](../platforms/wordpress/README.md).
- **Shopify equivalent.** Which changes are settings, which are section or template edits in a duplicate of the theme (never the live theme), and the warning from [platforms/shopify/README.md](../platforms/shopify/README.md) that merchant edits live in the theme files, so work happens on a copy and is published deliberately.
- **How tokens map to settings.** The design system's tokens (see [design-system/tokens/tokens.css](../design-system/tokens/tokens.css)) and their visible counterparts: the primary and accent token families behind the color scheme settings, the neutral scale behind surfaces and borders, the semantic success, warning, and danger colors behind notices and badges, and the type scale behind the font and size settings. A developer changing a token value knows which setting it feeds; an owner changing a setting knows the change stays inside the system.

### 5. Troubleshooting

The common failures, each with its symptom, its usual cause, and its fix, in the order an owner is likely to meet them:

| Failure | Usual cause | Fix |
| --- | --- | --- |
| Demo import times out or stops partway | Server time or memory limits on shared hosting | Re-run the import (it resumes or safely repeats), raise the limits per the hosting steps given, or import in the smaller parts the package provides |
| Imported pages exist but images are missing | Media import skipped, or attachment downloads blocked by the host | Run the media import step, check the host allows outbound downloads, re-import media only |
| The store looks unstyled after activation | Wrong file uploaded (the outer package folder instead of the theme), or a caching or optimization plugin serving old files | Install the exact theme file named in the installation document; clear caches and regenerate assets |
| A plugin conflict breaks a page or the Customizer | Two plugins doing the same job, or an outdated plugin | Deactivate plugins one at a time to find the conflict; update or replace the offender; the known-conflict list in this document names the ones already found |
| A setting changes nothing on the front end | A cached page, or the setting was changed on an unpublished theme copy | Publish the theme being edited, clear the cache, and re-check; if it persists, it is a theme defect and goes to the support route |
| Menus or footer columns are empty after import | Menu locations unassigned after import | Assign the imported menus to the theme's locations, per the demo import document |

The table grows from real support cases. Every resolved case that cost an owner more than a few minutes earns a row.

### 6. Changelog

Every released version, newest first: the version number, the date, and what changed, in language an owner can act on (what is fixed, what is added, what a setting now does differently). Update instructions live with the relevant entry when an update needs a step beyond the normal route. The changelog ships in the package and matches the version the package reports in the admin.

### 7. Credits and licenses

Every third-party asset in the package and the demo, with its source and license: images (including every demo photograph), fonts, icons, and any code libraries the platform permits. Demo images are licensed for use in the demo and, where the license allows, in the buyer's store; where it does not, the document says so and names the source the buyer can license from. Nothing ships on an unclear license. This document is also where the asset register from the build is handed over, so the buyer owns the provenance of everything on their store.

### 8. Support route

Where a buyer asks for help, stated in one place: the channel (the marketplace's support system or the seller's stated support address), what is covered (theme defects, installation and import help, settings questions) and what is not (customization work, third-party plugin support, hosting problems, with a pointer to where those are handled), the expected first-response time, and what to include in a request: platform and theme version, the page or setting involved, what was expected and what happened, and a screenshot or the exact error text. A buyer who follows this gets a useful first answer instead of a round of questions.

## Keeping the documents true

Documentation is versioned with the theme. A change to a setting, a default, or an import step is not complete until the matching document changes with it, and the release check in [packaging/package-qa.md](package-qa.md) compares the settings guide against the shipped inventory on every release. Documents live in the package as readable files (Markdown or HTML the owner can open without special tools), and any online copy is a mirror, never the only copy.
