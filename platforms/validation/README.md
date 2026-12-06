# Platform Validation

Validation answers one question: does the finished build actually satisfy the platform it runs on? Not whether the code is tidy, and not whether the design is good. Those are covered by the QA system in [qa/](../../qa/). This module covers the platform-shaped checks: the right files are present, the build and deployment behave the way the platform expects, no retired platform surface is in use, and the parts only the real platform can prove have been tested on the real platform.

The ten platforms fall into four types, and validation differs by type. The types follow the [compatibility matrix](../compatibility-matrix/README.md): how much of the deliverable is files you own determines how much of validation is a file check.

| Type | Platforms | What the deliverable is |
|---|---|---|
| Theme-based | WordPress, Shopify | A package of theme files installed into a platform someone else runs |
| Builder-based | Webflow, Framer, Wix, Squarespace | A project inside the platform's editor, plus custom code and content structure |
| Framework-based | Next.js, Astro, Nuxt | A codebase that builds into a running site or static output |
| Static | Vanilla | Hand-written files served as they are |

## File completeness validation

### Theme-based

Check the package against the required file list in the platform module before anything is uploaded.

- **WordPress:** `style.css` with a complete and valid theme header, and `index.php` for a classic theme or `templates/index.html` for a block theme. Then the review-grade set from the [WordPress module](../wordpress/README.md): `comments.php`, a `screenshot.png` within the size limit, and `readme.txt` carrying license and resource credits. A folder missing the header in `style.css` is not an incomplete theme; it is not a theme at all, and WordPress will not list it.
- **Shopify:** `layout/theme.liquid` must exist and the theme must use only the supported directories. For the Theme Store bar, check the full template list in the [Shopify module](../shopify/README.md) (index, product, collection, cart, page, page.contact, blog, article, search, list-collections, 404, password, gift card) plus `config/settings_schema.json` and `config/settings_data.json`. The forgotten templates (404, password, gift card) are the usual misses.

Method: list the package contents and diff them against the module's list, by hand for a small theme or with the [project validator](../../tools/project-validator/README.md) for a repeatable check. A missing required file stops delivery. A missing optional file is a decision, recorded in the project notes.

### Builder-based

There is no package to diff. Completeness means the project's inventory inside the platform matches the plan:

- Every page in the sitemap exists in the project, with its slug, title, and meta description set.
- Every CMS collection the design depends on exists, with the fields the templates bind to, and at least the launch content loaded.
- Every piece of custom code is present where the platform expects it (site-level and page-level code areas, code embeds, Velo page and backend files on Wix) and listed in the project's code inventory, so nothing lives only in someone's memory of having pasted it.
- Platform settings the design assumes are configured: custom domain and SSL, favicon, 404 page, form handling destination, and the commerce settings where the platform sells.

Method: walk the platform's own page and collection lists against the project plan, item by item, and record the pass in the delivery checklist. On Wix projects connected to Git, the repository structure can be checked like a file set; on the other builders the inventory walk is the check, and it is done in the editor, not from an export.

### Framework-based

Completeness is defined by the framework's conventions plus the project's own contract:

- The files the framework requires are present: for Next.js, the root layout and a page file per route; for Nuxt, the app structure for the version in use; for Astro, `src/pages/` with a route file per page. The [Next.js](../nextjs/README.md), [Nuxt](../nuxt/README.md), and [Astro](../astro/README.md) modules list the conventions per framework.
- Configuration files the build depends on are committed: framework config, TypeScript and lint config, `package.json` with the dependency set the build was verified against.
- The project-level files this repository requires are present: metadata handling per route, sitemap and robots output, error and not-found pages that look like the site.

Method: a clean checkout builds. If the project only builds on the original developer's machine, the file set is incomplete by definition, whatever the folder listing says.

### Static

The vanilla file set is whatever the project plan says it is, which makes the plan the checklist. Verify: every page in the sitemap exists as a file, shared assets (stylesheets, scripts, images, fonts) resolve from every page that references them, and the server-level files the host needs (redirects, error page, robots and sitemap) are in the deploy set. Method: crawl the built folder locally and follow every internal reference; a reference that resolves on the developer's machine through a case-insensitive filesystem and fails on the host is the classic static-site miss, so check path case exactly.

## Build validation

- **Theme-based.** There is usually no compile step, so build validation is the platform's own tooling: Theme Check on Shopify themes, the Theme Check plugin on WordPress themes, both run clean of required errors. If the project authors styles or scripts with local tooling, the compiled output is what ships, and the check runs on the shipped files, not the sources.
- **Builder-based.** The platform builds. Validation is a publish to the platform's staging or preview address, never the first publish being the live one where the platform offers a preview route. Confirm the preview reflects the latest editor state, including custom code saved in every location the inventory lists.
- **Framework-based.** Run the production build, not the dev server: the framework's build command must pass clean, including type checking where configured. Read the build output. For Next.js and Nuxt, confirm the static and dynamic route split matches the plan; an unexpectedly dynamic route is a hosting cost and a caching bug. For Astro, confirm the output contains the pages and assets expected and nothing that belonged only in `public/` drafts.
- **Static.** If a build step exists it must run from a clean copy. If none exists, validation is the crawl described above, run against the exact folder that will be uploaded.

## Deployment validation

Immediately after deployment, on the deployed address, not the preview:

1. The home page and one page of every template type load over HTTPS with no mixed-content warnings.
2. Internal links and asset references resolve on the real host (this is where case sensitivity and path assumptions surface).
3. Forms submit and arrive. Send a real test submission through every form type and confirm delivery at the destination, not just the success message on screen.
4. Platform-specific surfaces respond: search, the 404 page (request an address that does not exist and confirm the designed page answers), and redirects from any previous URLs the project promised to preserve.
5. The deployed version is the validated version. On theme platforms, confirm the published theme is the one that passed checks; on Shopify, pull the live theme's files back and confirm merchant edits made in the editor during testing were not overwritten by the final push.

## Deprecated API detection

Retired platform surface fails quietly: code keeps running until the platform stops honoring it, usually on the vendor's schedule rather than yours. Detection is a comparison habit, not a tool purchase.

**Method:**

1. **Start from the platform's own lists.** Each platform publishes deprecations somewhere official: developer changelogs and deprecation notices (Shopify.dev for Shopify APIs and Liquid changes), upgrade guides between major versions (Next.js, Nuxt, Astro), and the WordPress code reference, which marks deprecated functions and their replacements. [Version tracking](../version-tracking/README.md) names the source per platform and the rhythm for reading it.
2. **Search the codebase for the retired names.** Take each retired endpoint, helper, function, filter, or file convention from the current deprecation list and search the project for it. Text search over the whole project, including configuration and templates, not just the files someone remembers writing. On WordPress, also run the site with debug mode on during development; core reports deprecated function calls in its logs, which catches calls made through hooks that a text search reads poorly.
3. **Use the platform's linter where one exists.** Theme Check flags deprecated Liquid in Shopify themes. Framework upgrade tooling and codemods, where the vendor ships them, catch the mechanical renames. A linter pass is evidence; its absence on other platforms is not evidence of cleanliness, which is why steps 1 and 2 exist.
4. **Check the editor-side surface on builder platforms.** Deprecated surface there means retired elements, renamed settings, and app or integration versions the platform has superseded. Walk the project's installed apps and integrations against the platform's current listings during the maintenance review.

**Conservative guidance:** flag what you find, quote the official notice and its date, and replace retired surface with the documented successor. Do not guess at replacements, do not patch around a removal with an undocumented behavior, and do not silence a deprecation warning to make a log look clean. Where the successor changes behavior, the replacement is scoped work with its own test pass, not a drive-by edit during validation.

## Platform-specific testing: real platform versus local build

A local build proves the code. It cannot prove the platform. Split testing accordingly.

**Must be tested on the real platform:**

- **Checkout and payment.** A full test-mode purchase on the real store or site, including a discount, a gift card, and an accelerated checkout option where the platform offers them. Checkout is platform-rendered or platform-hosted everywhere in this repository's platform set; no local build contains it.
- **The editor experience.** On Shopify, change settings, add and reorder sections, and edit a template in the theme editor, then confirm the storefront follows. On WordPress, edit content in the block or classic editor as the client will. On builder platforms, the editor is the product: test that the maintainer can perform the five edits they will actually make, unaided.
- **CMS editing by a non-developer.** Hand the content model to someone who did not build it. If they cannot add a product, a post, or a collection item correctly, the build is not finished, whatever the front end looks like. This test belongs on the real platform because permissions, admin behavior, and editor quirks are part of the result.
- **Forms and notifications** on the production configuration, including spam protection behavior and the actual inbox or CRM destination.
- **Apps, plugins, and integrations** in their live configuration: app blocks rendering in the Shopify editor and storefront, WooCommerce template overrides after updates on WordPress, embeds and connected services on builder platforms.
- **Accounts, markets, and languages** where the project uses them: customer account flows, country and language selectors, and localized URLs behave only on the real platform.

**Belongs in the local build:**

- Layout, responsive behavior, and interaction states across breakpoints.
- Accessibility mechanics: keyboard order, focus visibility, labels, contrast.
- Performance budgets measured on representative content before platform overhead is added.
- Template and component correctness across content variations, including empty, long, and missing values.

The split in one line: if the behavior is produced by the platform rather than by your files, test it on the platform. The delivery checklists in the platform modules encode this split per platform; this module is the general rule behind them.

Compiled 2026-12-06. Verify against official documentation at project start.
