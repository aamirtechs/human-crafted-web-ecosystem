# Platform Capability Matrix

One table to compare the ten platforms in this repository on the capabilities that decide real projects. The matrix is a selection aid, not a substitute for the platform modules. Every cell is a summary; the module for that platform carries the detail, the requirements, and the gotchas.

The ten modules:

- [WordPress](../wordpress/README.md)
- [Shopify](../shopify/README.md)
- [Webflow](../webflow/README.md)
- [Framer](../framer/README.md)
- [Wix](../wix/README.md)
- [Squarespace](../squarespace/README.md)
- [Next.js](../nextjs/README.md)
- [Astro](../astro/README.md)
- [Nuxt](../nuxt/README.md)
- [Vanilla HTML, CSS, and JavaScript](../vanilla/README.md)

## Value vocabulary

Cells use these values wherever the value fits:

| Value | Meaning |
|---|---|
| Native | The platform provides the capability itself, as part of the product. |
| Plugin-based | The capability arrives through an official or mainstream plugin or app layer on top of the platform. |
| Integration | The capability is real, but it comes from connecting an external service or writing integration code. |
| Limited | The capability exists inside boundaries the platform sets. Read the note for that cell before relying on it. |
| Yes | The capability is available without a meaningful platform-imposed restriction. |
| No | The platform does not provide the capability. |
| N/A | The concept does not apply to this platform's model. |

Two rows, Deployment model and Typical build approach, describe how a platform works rather than whether a capability exists. Those rows use short phrases instead of the vocabulary above.

## Matrix part 1: building capabilities

| Capability | WordPress | Shopify | Webflow | Framer | Wix | Squarespace | Next.js | Astro | Nuxt | Vanilla |
|---|---|---|---|---|---|---|---|---|---|---|
| Custom themes | Yes | Yes | Limited | Limited | Limited | Limited | N/A | N/A | N/A | N/A |
| CMS | Native | Native | Native | Native | Native | Native | Integration | Integration | Integration | No |
| Ecommerce | Plugin-based | Native | Native | Integration | Native | Native | Integration | Integration | Integration | Integration |
| Custom components | Yes | Yes | Limited | Yes | Limited | Limited | Yes | Yes | Yes | Yes |
| Code access | Yes | Limited | Limited | Limited | Limited | Limited | Yes | Yes | Yes | Yes |

## Matrix part 2: operation and control

| Capability | WordPress | Shopify | Webflow | Framer | Wix | Squarespace | Next.js | Astro | Nuxt | Vanilla |
|---|---|---|---|---|---|---|---|---|---|---|
| Deployment model | Self-hosted | Managed | Managed | Managed | Managed | Managed | Hosting-dependent | Hosting-dependent | Hosting-dependent | Any static file host |
| Hosting control | Yes | No | No | No | No | No | Yes | Yes | Yes | Yes |
| SEO control | Yes | Limited | Yes | Limited | Limited | Limited | Yes | Yes | Yes | Yes |
| Checkout control | Plugin-based | Limited | Limited | N/A | Limited | Limited | Integration | Integration | Integration | Integration |
| Multilingual support | Plugin-based | Native | Native | Native | Native | Integration | Integration | Integration | Integration | No |
| Typical build approach | Theme built as files, installed on self-hosted WordPress | Liquid theme built and synced with Shopify CLI | Visual build in the Designer, custom code added inside the project | Visual build on the canvas, React code components where needed | Visual build in the editor, Velo JavaScript where needed | Visual build in the editor, code injection and custom CSS at the edges | React and TypeScript codebase, built and run on Node.js or a platform that hosts it | Component codebase, built to static files by default | Vue and TypeScript codebase, built and run on Node.js or an equivalent runtime | Hand-written files, no required build step |

## Notes on cells that need qualification

**Custom themes.** WordPress and Shopify are the only two platforms here with a real theme layer a developer authors as files and installs. Webflow, Framer, Wix, and Squarespace offer templates and visual starting points, but the design lives inside the platform's editor, not in a theme package you own. On Squarespace, full template file access exists only on the legacy 7.0 Developer Platform; new sites start on 7.1, where design control is visual plus custom CSS and code injection. Frameworks (Next.js, Astro, Nuxt) and vanilla have no theme concept at all: the interface is built directly, so the row is N/A rather than No.

**CMS.** Shopify's CMS is Native but shaped around a product catalog: products, collections, pages, and a blog. It is not a general publishing system, and the [Shopify module](../shopify/README.md) says when that is the wrong fit. Astro ships file-based content collections as a framework feature, which covers developer-maintained content well; an admin interface for a client still means an Integration. Nuxt covers the same ground through its content module and headless CMS connections. Vanilla has no CMS of any kind until you add one from outside.

**Ecommerce.** Framer has no native commerce; a Framer storefront hands checkout to an external provider, which is why its Checkout control cell is N/A. Webflow Ecommerce is Native for a standard catalog and standard checkout, and is a plan-dependent feature, so confirm the project's plan covers it before designing around it. WordPress commerce means WooCommerce in practice: the capability is real and deep, but it is Plugin-based, and the theme's job is integration, not commerce logic.

**Code access.** Limited means very different things per platform. On Shopify it means full control of the theme layer (Liquid, HTML, CSS, JavaScript) and no access to the server, the database, or checkout code. On Webflow it means custom code inside a visual project, with the Designer as the source of truth. On Framer it means React code components, overrides, and inserted custom code, with no server code. On Wix it means Velo JavaScript against platform APIs, with HTML and CSS produced by the editor rather than edited directly. On Squarespace it means the Custom CSS panel, code blocks, and code injection on current sites.

**SEO control.** Shopify is Limited because the URL structure is fixed by the platform and some files a developer would normally edit are off limits; the theme supplies metadata, and the platform owns the rest. Framer, Wix, and Squarespace expose per-page SEO settings, but the surrounding structure (generated markup, sitemap behavior, some URL rules) is platform-managed. Webflow scores Yes because its per-page and structural controls are comparatively complete, but generated output is still not yours to rewrite line by line.

**Checkout control.** On every hosted platform the checkout itself belongs to the platform. Limited means you can present commerce correctly up to the checkout boundary and, on some plans or through the platform's extensibility route, adjust parts of the flow; you cannot restructure or restyle it freely. On WordPress the checkout is WooCommerce's, so control is Plugin-based: deep, but exercised through the plugin's templates and hooks. On frameworks and vanilla, checkout is Integration: a payment provider hosts it, and the site renders the storefront and the glue.

**Multilingual support.** Shopify (Markets with locale files), Webflow (Localization), Framer (localization), and Wix (Multilingual) provide the capability inside the platform. Squarespace is Integration: full multilingual sites are normally built with a translation integration or parallel site structure rather than one native locale system. WordPress is Plugin-based. Next.js, Astro, and Nuxt provide internationalized routing in the framework, but translated content and its management arrive through the CMS or files you connect, so the row reads Integration. Vanilla is No: nothing is built in, and multi-language output is a manual file discipline.

**Hosting control.** Managed platforms (Shopify, Webflow, Framer, Wix, Squarespace) answer No by design: hosting is part of the subscription and there is nothing to control. WordPress, the three frameworks, and vanilla answer Yes because you choose and operate the host, with the maintenance duty that comes with it.

## How the matrix is used during platform selection

Platform selection is Phase 6 of the [workflow](../../core/workflow.md), and it is decided on content management needs, commerce requirements, the maintainer, integrations, and budget, in that order. The matrix supports that phase in three passes:

1. **Eliminate on hard rows.** Read down the columns for the rows the project cannot compromise on. If the project needs checkout it fully controls, every hosted platform fails at once. If the maintainer is a non-technical merchant, the framework columns and vanilla fail on the CMS row no matter how good their other cells look. A single failing hard row removes the platform; do not average it away.
2. **Compare the survivors on the soft rows.** Among the platforms still standing, compare code access, SEO control, multilingual support, and hosting control against the project's actual plans, and open the platform module for each survivor to read its requirements and gotchas. The matrix tells you where to look; the module tells you what it costs.
3. **Record the decision and its reason.** Write the chosen platform, the rows that decided it, and the runner-up into the project's decision log, the way the workflow's Phase 6 requires. When a client later asks why the site is not on the platform their cousin recommended, the log is the answer.

Keep the matrix honest. When a project teaches you a cell is wrong, fix the cell and the note in the same commit, and update the module if the detail changed too. Version-sensitive cells are re-checked on the rhythm described in [version tracking](../version-tracking/README.md), and finished builds are checked against the matrix's claims using [platform validation](../validation/README.md).

Compiled 2026-12-06. Verify against official documentation at project start.
