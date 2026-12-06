# Webflow

## 1. What it is, and when to choose it

Webflow is a hosted visual development platform. You design in the Designer, a browser-based canvas that manipulates real HTML and CSS, and Webflow hosts the result. There is no server code, no database you administer, and no theme file to install. The project itself is the deliverable, plus whatever code you export or sync out of it.

Choose Webflow when, in the Phase 6 order of deciding factors:

- **Content management needs** fit collections: articles, case studies, team members, listings, events. Structured, repeatable content with a template page per collection.
- **Commerce requirements** are modest: a defined catalog, standard checkout, no exotic pricing or account logic. Webflow Ecommerce handles the standard shape of a store.
- **The maintainer** is a marketing team that needs to edit pages and publish content without tickets to a developer, but does not need the depth of a full CMS like WordPress.
- **Integrations** are embed- and API-shaped: forms to a CRM, analytics, booking widgets, automation through the Data APIs or third-party connectors.
- **Budget** accepts a per-site subscription in exchange for hosting, SSL, and backups being someone else's job.

Do not choose Webflow when the client needs to own the full stack or leave cheaply with everything intact (see the export limits in section 12), when content volume or relational complexity outgrows collections, or when the design system must live as code in a repository. The Designer is the source of truth, and it does not diff.

## 2. Official documentation

- Webflow Developer Documentation (APIs, DevLink, code components): https://developers.webflow.com
- DevLink component architecture guidelines: https://developers.webflow.com/devlink/docs/component-export/design-guidelines/component-architecture
- DevLink Export (Help Center): https://help.webflow.com/hc/en-us/articles/44746282129427-Export-components-with-DevLink-Export
- Custom code character limit increase (Webflow product update): https://webflow.com/updates/increased-custom-code-character-limit
- Help Center and Webflow University: https://help.webflow.com and https://university.webflow.com

## 3. Supported languages and technologies

- HTML and CSS, produced visually in the Designer and written directly in custom code.
- JavaScript for custom code and interactions. No server-side languages anywhere in the platform; Webflow's own documentation for custom code covers HTML, CSS, and JavaScript only.
- The Data APIs (REST) and Webflow's JavaScript SDKs for integrations, and DevLink for exporting components into a React and TypeScript codebase.
- Logic and forms are platform features, not code you host.

## 4. Project structure

A Webflow project is not a folder of files. Its structure is the structure inside the Designer, and naming it precisely matters because the client inherits it:

```
Webflow project
├── Pages
│   ├── Static pages (Home, About, Pricing, ...)
│   ├── Collection pages (one template per CMS collection)
│   └── Utility pages (404, password, search results)
├── CMS
│   └── Collections (Blog Posts, Case Studies, Team, ...)
│       └── Fields (name, slug, image, rich text, reference, ...)
├── Ecommerce (on Ecommerce plans)
│   ├── Products and categories
│   └── Orders
├── Components
│   └── Reusable components with properties and slots
├── Variables
│   └── Color, font, and size variables, with modes
├── Assets
│   └── Images, documents, and fonts uploaded to the project
├── Site settings
│   ├── Custom code (head and footer, site-wide)
│   ├── Fonts, favicons, and integrations
│   └── Hosting: domains, SSL, redirects
└── Page settings (per page)
    ├── SEO title and description, Open Graph
    └── Custom code (head and before </body>)
```

If the project is exported (a paid Workspace feature), the download is a static site: one HTML file per page, a `css` folder with the generated stylesheets, a `js` folder with Webflow's runtime, plus `images` and `fonts` folders. Treat the export as a snapshot, not a working copy.

## 5. Requirements

Webflow has no file-level requirements of the WordPress or Shopify kind. Its requirements are plan gates and platform rules. The classification below is about what a professional delivery must satisfy.

### Mandatory

- A paid Site plan to publish to a custom domain and to use custom code. Custom code is limited to 50,000 characters per location across site settings, page settings, Code Embed elements, and CMS rich text fields.
- Every page that should be found has its SEO title and description set in page settings. Webflow does not write these for you.
- Collection structure decided before design begins. Changing a collection's fields after pages are bound to them is the most expensive edit in the platform.
- Breakpoint coverage checked at all four default breakpoints (see section 10). Styles set on the desktop breakpoint cascade down and silently wreck smaller widths if nobody looks.

### Recommended

- Build the token layer as Variables (colors, fonts, sizes) with modes where the design needs them, and bind components to variables instead of raw values. This is the Webflow equivalent of the repository's design tokens.
- Use Components with properties and slots for anything repeated. A header edited in nine places will diverge in nine places.
- Follow the DevLink component architecture guidelines even if you never export: they are Webflow's own rules for components that stay clean, with content passed through properties and slots rather than baked in.
- Keep a class naming convention and use combo classes sparingly. The generated CSS is only as maintainable as the naming discipline in the Designer.
- Put global custom code in site settings, page-specific code in page settings, and positional code in Embed elements. Never paste the same snippet in two places.
- Set 301 redirects for every URL that changes during a redesign, in site settings, before launch.

### Optional

- Code export, for a static snapshot or a handoff to a developer who will re-platform the front end.
- DevLink Export, to sync components into an external React codebase while design continues in Webflow.
- Webflow Apps from the marketplace, and custom integrations through the Data APIs.
- Localization, where the audience genuinely needs it; plan it before building, because it multiplies page and collection work.

## 6. Component and template architecture

There are three building levels:

- **Elements** are the raw HTML building blocks, styled with classes. The cascade is literal CSS: a class holds the styles, combo classes modify them.
- **Components** are reusable groups of elements with properties (text, image, link, visibility) and slots that accept content at each instance. This is where the design system lives. Per Webflow's component architecture guidelines, content should flow in through properties and slots, not be duplicated inside each instance.
- **Collection pages** are the templates: one per CMS collection, with elements bound to collection fields. A collection list renders items anywhere, with a documented display limit of 100 items per list by default, pagination available, and up to 40 collection lists per page.

Interactions are built in the Interactions panel (the current generation is IX3) as triggers and animations on elements. They are part of the project, travel with code export as Webflow's generated JavaScript, and do not export through DevLink at page level; DevLink only carries interactions scoped to the exported component.

## 7. Styling conventions

- The desktop breakpoint (Main) is the base. Styles cascade from Main down to Tablet, Mobile landscape, and Mobile portrait, and up to any larger breakpoints you add. Set base styles on Main, then adjust downward deliberately.
- Variables first: colors, fonts, and recurring sizes as variables, so a palette change is one edit. Raw hex values scattered through classes are the Webflow version of hard-coded styles.
- One naming system for classes, applied from the first page. Renaming classes mid-project breaks instances in ways the Designer does not warn about.
- Custom CSS belongs in the head custom code, wrapped in a `style` tag, and only for what the Designer cannot express. If the Designer can do it, the Designer should, so the client can maintain it.

## 8. Content management and dynamic content

The CMS is collections: typed fields (text, rich text, image, multi-image, link, date, number, switch, option, reference, multi-reference, and more), one collection page template per collection, and collection lists to render items on any page. Editors work in the Editor interface or the CMS panel without touching layout.

Working rules:

- Model collections around the content's real shape, not around the first page that displays it. Reference and multi-reference fields are how related content (author, category, related posts) is expressed.
- Dynamic SEO: collection pages take their title and meta patterns from field values. Set the patterns, then check the longest and shortest real items against them.
- Respect the documented display limits when designing lists: 100 items per collection list by default means large directories need pagination or filtering by design, not by hope.
- Forms are a platform feature on hosted sites. The moment a site is exported, form processing stops working and every form needs a new endpoint. Decide the form's destination (Webflow, a CRM, a form service) in Phase 6, not at launch.

## 9. Ecommerce

Webflow Ecommerce is a Site plan tier. Products and categories are managed in the Ecommerce panel, product pages are collection pages with commerce elements (price, variants, add to cart), and the cart and checkout are Webflow-hosted surfaces you style but do not restructure. Orders are managed in the Designer and Editor.

Design consequences:

- Product, cart, and checkout styling must be tested with real variants, sale prices, and out-of-stock states, not with one perfect product.
- Anything beyond the standard commerce shape (subscriptions with complex rules, customer accounts with order logic, multi-currency pricing strategies) is a signal to re-run Phase 6. Shopify exists for a reason.
- Ecommerce elements do not export through DevLink, and the ecommerce database does not leave with a code export. An exported storefront has no working store.

## 10. Responsive, SEO, accessibility, performance, security

- **Responsive:** Four default breakpoints: Main (992 px and above), Tablet (991 px and below), Mobile landscape (767 px and below), Mobile portrait (479 px and below), with optional larger breakpoints at 1280, 1440, and 1920 px that must be added per project. Styles cascade downward from where they are set, so check every page at every breakpoint; the cascade guarantees that an unchecked breakpoint is a broken one.
- **SEO:** Per-page title, meta description, and Open Graph settings; dynamic patterns for collection pages; automatic sitemap generation on hosted plans; 301 redirects in site settings; custom code available for structured data. Canonical and indexing controls live in page and site settings. Verify the sitemap after launch, not before.
- **Accessibility:** Webflow gives you the primitives (semantic elements, alt text fields, focus states, heading order) and enforces none of them. DevLink-exported components inherit the accessibility of the elements they are built from, which makes the Designer work the whole game. Run the repository's accessibility checklist manually: keyboard path, visible focus, contrast, and a logical heading order on every template.
- **Performance:** Webflow serves hosted sites from its CDN with minified output. Your costs are image weight, font count, interaction complexity, and third-party embeds. Optimize images before upload, limit webfonts, and treat every embed as a budget item.
- **Security:** Hosting, SSL, and platform patching are Webflow's. Your surface is smaller: protect the account (two-factor on every collaborator), be careful with custom code from third parties, and remember that anything in custom code is public by definition. No secrets in the browser, ever.

## 11. Build, deployment, and submission

There is no build. You design, then publish: to a free staging subdomain for review, then to the connected custom domain. Publishing is a button, which makes version discipline a process problem: keep a pre-launch checklist, duplicate the site before major redesigns, and use the platform's backups on paid plans.

Code export requires a paid Workspace plan and produces the static snapshot described in section 4. DevLink Export requires a paid Workspace plan, or a CMS, Business, or Ecommerce Site plan, and runs through its CLI into a React project.

There is no Webflow theme marketplace submission for client sites. Webflow's template marketplace exists for template creators and has its own review; if the project is a template for sale, that review is a Phase 6 input, not an afterthought.

## 12. Restrictions and gotchas

- Export is a one-way door with missing rooms: CMS content and bindings, user accounts, ecommerce, and localized content do not export; site search and form processing do not work on exported sites; password protection is lost. Sell the client on Webflow as a home, not as a drafting tool, unless the exit is planned.
- Custom code does not run in the Designer canvas for head and footer code. Test on the published staging site.
- Custom code caps at 50,000 characters per location. Long scripts belong in an external file referenced by URL, which then becomes a dependency to document at handover.
- The cascade only flows one way. A style set on Mobile portrait cannot fix a bad base style on Main.
- CMS-bound components and collection lists do not export fully through DevLink; they arrive as placeholders. Keep components you plan to export free of CMS bindings.
- Renaming or deleting a collection field that pages are bound to breaks those bindings. Audit usages first.
- Per-site pricing means every staging copy and client site is a line item. Budget it in Phase 6.

## 13. Delivery checklist

- [ ] Every page checked at Main, Tablet, Mobile landscape, and Mobile portrait, plus any larger breakpoints the project added.
- [ ] Variables carry the token system; spot-check three components for raw values that should be variables.
- [ ] Components used for every repeated structure; no copy-pasted headers or footers.
- [ ] SEO title, description, and Open Graph set on every static page and patterned for every collection page; longest and shortest CMS items checked.
- [ ] 301 redirects in place for every changed URL; sitemap verified on the live domain.
- [ ] Forms submitted end to end and confirmed arriving at their destination.
- [ ] Ecommerce test purchase completed, including a variant product and an out-of-stock state, where commerce applies.
- [ ] Custom code inventoried: location, purpose, character count, and external dependencies listed in the handover notes.
- [ ] Client editor accounts created and a short editing walkthrough recorded: pages, CMS, and what not to touch.
- [ ] Backups enabled and a duplicate of the launch state saved.

Last verified: 2026-12-06
Sources used: Webflow Developer Documentation, including the DevLink component architecture guidelines (developers.webflow.com); DevLink Export, Help Center (help.webflow.com); Increased custom code character limit, Webflow product updates (webflow.com); breakpoint definitions from Webflow's developer documentation (main, medium, small, tiny).
