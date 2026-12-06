# Wix

## 1. What it is, and when to choose it

Wix is a hosted website platform with two design surfaces and a JavaScript development layer. Wix Studio is the current professional editor, built around responsive breakpoints and aimed at agencies and freelancers. The classic Wix Editor is the older drag-and-drop editor with a separate mobile view. On top of either sits Velo, Wix's development platform: page code, shared public files, and a server-side backend written in JavaScript. Business functionality (stores, bookings, events, restaurants) comes from Wix's own apps, installed onto the site.

Choose Wix when, in the Phase 6 order of deciding factors:

- **Content management needs** are moderate and structured: collections of services, properties, menus, team members, driven through dynamic pages.
- **Commerce requirements** match Wix's own business solutions: a store with standard checkout (Wix Stores), appointments (Wix Bookings), classes, events, or restaurant ordering, without custom commerce logic.
- **The maintainer** is the business owner. Wix's pitch is that the owner runs everything, and the admin is built for that.
- **Integrations** are covered by the App Market or by Velo backend code calling third-party APIs.
- **Budget** favors one subscription covering hosting, business apps, and support over assembling separate services.

Do not choose Wix when the client needs to move the site to other hosting later (there is no code export for sites), when the design demands pixel-level responsive control beyond what Studio's layout system expresses comfortably, or when the project is really a web application that happens to have pages. Velo extends a website; it does not turn Wix into an application platform.

## 2. Official documentation

- Wix developer documentation home: https://dev.wix.com
- Where to put your code (Velo file model): https://dev.wix.com/docs/develop-websites/articles/coding-with-velo/overview/where-do-i-put-my-code
- Git integration and Wix CLI for Sites, repository file structure: https://dev.wix.com/docs/develop-websites/articles/workspace-tools/developer-tools/git-integration-wix-cli-for-sites/git-hub-repository-file-structure
- Publishing a Blocks app to the App Market: https://dev.wix.com/docs/build-apps/develop-your-app/develop-an-app-with-blocks/publish-blocks-apps-to-the-app-market/publish-a-blocks-app-to-the-app-market
- Speeding up Blocks app approval: https://dev.wix.com/docs/build-apps/develop-your-app/develop-an-app-with-blocks/publish-blocks-apps-to-the-app-market/top-ways-to-speed-up-approval-in-blocks
- Wix Help Center (editor and business solutions): https://support.wix.com

## 3. Supported languages and technologies

- JavaScript everywhere code is allowed: frontend page code and public files in the browser, backend files on Wix's servers (a Node.js environment). Velo APIs are imported as `wix-*` modules (for example `wix-data`).
- npm packages can be installed for use in backend and public code; the first install creates the `velo.dependencies.json` file in a Git-connected project.
- HTML and CSS are not edited directly. Layout and styling are produced by the editor; code manipulates elements through the `$w` API.
- No other languages, no shell access, no self-hosting.

## 4. Project structure

Inside the editor, code is organized as Page Code, Public files, and Backend files. With Git integration and the Wix CLI for Sites, that same structure becomes a repository:

```
my-wix-site/
├── wix.config.json          Site configuration for the CLI.
├── package.json
└── src/
    ├── pages/               One code file per page, plus masterPage.js.
    │   ├── masterPage.js    Global code: runs on every page.
    │   ├── Home.js
    │   └── Product Page.js
    ├── public/              Shared frontend code, imported by any other file.
    │   └── helpers.js
    ├── backend/             Server-side code, never exposed to visitors.
    │   ├── *.web.js         Web modules: backend functions callable from the frontend.
    │   ├── data.js          Data hooks for collections.
    │   ├── events.js        Backend event handlers.
    │   ├── http-functions.js  Exposed HTTP endpoints.
    │   ├── routers.js       Dynamic routing and sitemap logic.
    │   ├── jobs.config      Scheduled recurring jobs.
    │   └── permissions.json Function permissions for web modules (Git workflow).
    └── velo.dependencies.json   Appears after the first npm package install.
```

Files added to the root of `src/` are ignored. Site content itself (pages, design, collections, media) is managed in the editor and the dashboard, not in these files. A Wix delivery is therefore two things: the site in the client's Wix account, and, if the project uses Git integration, the code repository beside it.

Note on file naming: older projects use `.jsw` web modules. Wix has deprecated `.jsw` in favor of `.web.js`; `.jsw` files are still supported, and their permissions are managed through `permissions.json` in the Git workflow.

## 5. Requirements

### Mandatory

- Work in Wix Studio for new professional builds, unless the project is maintaining an existing classic Editor site. The two editors have different responsive models, and a site cannot be half in each.
- Anything secret or privileged lives in backend code. Frontend code, including page code and public files, is publicly visible; Wix's own documentation warns against placing sensitive information there. API keys belong in backend files and the Secrets Manager, called through web modules.
- Every web module function gets an explicit permission decision: who may call it (anyone, site members, admins) is a security setting, not a detail. In the Git workflow, permissions for `.jsw` modules are set in `permissions.json`.
- Collections that hold personal or order data get their permissions set deliberately (who can read, create, update, delete) before launch. Default permissions are a starting state, not a decision.
- If the project ships an app to the App Market, Wix's pre-submission checklist items are mandatory and the app is reviewed manually before it can be published (section 11).

### Recommended

- Shared logic goes in `public/` files and is imported, never copied between page files. Wix's documentation makes the same recommendation, because page code is per page by design.
- Site-wide behavior belongs in `masterPage.js` only when it truly runs on every page. Global code is a cost every page pays.
- Use data hooks in `backend/data.js` for validation and derived fields, so rules hold no matter which page or import writes the data.
- Prefer Wix's own business apps and Velo APIs over third-party embeds for anything transactional. The supported path is the one that survives platform updates.
- Connect the site to Git through the Wix CLI for Sites on any project with substantial Velo code. Code that exists only inside one editor account has no history and no backup.

### Optional

- HTTP functions (`backend/http-functions.js`) when an external system must call the site: webhooks, integrations, a small public API.
- Routers (`backend/routers.js`) for dynamic pages whose URLs or sitemaps need custom logic beyond the standard dynamic page setup.
- Scheduled jobs (`jobs.config`) for recurring backend work such as syncing an external catalog.
- Wix Blocks, when a widget or app should be reused across several client sites or sold in the App Market.

## 6. Component and template architecture

Wix does not have templates in the WordPress or Shopify sense. The equivalents:

- **Pages and dynamic pages.** A dynamic page is the template: one design bound to a collection through a dataset, generating a page per item (or per category). This is where collection-driven design lives.
- **Repeaters** are the list component: one designed item, repeated per record, each element bound to a field. Cards, listings, and galleries are repeaters.
- **Master elements and `masterPage.js`** carry what appears or runs on every page: header, footer, global behavior.
- **Sections and prebuilt layouts** are Studio's composition units inside a page.
- **Apps and widgets** are the extension unit: Wix's own business apps, App Market apps, and your own Blocks apps, each with settings panels the site owner uses.

The design consequence mirrors Shopify's: you are designing a small set of bound, reusable structures (one dynamic page per collection, one repeater item per list type) and the discipline is in the bindings and the states, including empty, loading, and error states for every dataset.

## 7. Styling conventions

- Styling is done in the editor: Studio's layout tools (stacks, grids, flex containers), per-breakpoint adjustments, and theme colors and text styles set at site level. Set the site styles first and use them; one-off colors and fonts per element are how Wix sites rot.
- In Studio, larger breakpoints are the base and styles cascade to smaller ones; adjust per breakpoint deliberately, the same discipline as the other visual builders in this repository.
- The classic Editor is not fully responsive: it produces a desktop view and a separate mobile view that you arrange independently. Budget the second pass, and check the mobile view on real content.
- Code changes appearance through element properties and classes via `$w`, not through stylesheets. If a style needs code to exist, ask whether it should exist at all.

## 8. Content management and dynamic content

Content lives in collections (Wix's CMS, formerly Wix Data): typed fields, managed in the dashboard or through the editor, with permissions per collection. Dynamic pages and repeaters bind to collections through datasets, with filtering, sorting, and pagination set on the dataset.

Working rules:

- Model collections around the business's real records, with reference fields for relationships (a service belongs to a location; a property has an agent).
- Validation and business rules go in `backend/data.js` hooks, not in page code, so imports and dashboard edits obey them too.
- Editors can also work through the dashboard's content manager. Decide who edits where, and write it into the handover notes; two editing surfaces for the same collection confuse owners.
- Members areas, forms, and stores write into collections and Wix's CRM. Know which system holds which record before designing a flow that spans them.

## 9. Ecommerce

Commerce is provided by Wix's business solutions, principally Wix Stores, installed as an app on the site: product catalog, cart, hosted checkout, orders, and payments are Wix-operated. Bookings, events, and restaurants follow the same pattern with their own apps. Your design surface is the store pages, product page, and gallery widgets; the transactional machinery is configured in the dashboard, not coded.

Velo's role is extension, not replacement: custom product logic, post-purchase flows, and integrations through backend code and the `wix-stores` and payment-related APIs, plus HTTP functions for webhooks from external systems. The moment a requirement reads like custom commerce logic (marketplace payouts, complex subscription rules), re-run Phase 6: that is Shopify or a code platform's job, and forcing it into Velo produces a fragile site.

## 10. Responsive, SEO, accessibility, performance, security

- **Responsive:** Studio designs per breakpoint with cascading styles; verify every page at every breakpoint the project uses, especially navigation and repeaters. On classic Editor sites, verify the separate mobile view as its own design pass.
- **SEO:** Per-page SEO settings (title, description, social share), SEO patterns for dynamic pages, and structured data fields are provided in the editor and dashboard. Set patterns per collection and check the longest real item. Redirects for changed URLs are managed in the dashboard.
- **Accessibility:** Wix provides an accessibility checker in its tooling and the semantic primitives (headings, alt text, labels), and enforces little. Keyboard operation of menus and custom `$w` interactions, focus visibility, and contrast remain the builder's responsibility; run the repository's checklist on the live site.
- **Performance:** Hosting, caching, and image delivery are Wix's. Your costs are heavy media, long pages, many apps, and frontend code that runs on every page through `masterPage.js`. Keep global code lean and audit installed apps at handover; each one is a script budget.
- **Security:** Backend code runs on Wix's servers and is not exposed to visitors; that boundary is the platform's main security feature, and it only holds if privileged work actually lives in the backend. Set web module and collection permissions explicitly, keep secrets in the Secrets Manager, and treat every `http-functions.js` endpoint as a public API, because it is one.

## 11. Build, deployment, and submission

There is no build. Sites are published from the editor (Publish in Studio or the classic Editor), with changes going live on the connected domain. Editor X-era and Studio sites support version history in the dashboard; use it before large changes. Git integration with the Wix CLI for Sites adds a code workflow around Velo files, but publishing still happens through Wix.

App Market submission applies to apps, not sites. Apps built in Wix Blocks (or with the Wix CLI and other frameworks) are submitted from the app dashboard in the Studio workspace's Custom Apps section. The submission requires contact information, an app icon, a one-line teaser, three features, a full description, images, search words, and privacy and security information. Review is manual and takes time; while an app is under review it cannot be built, duplicated, or shared in Blocks. After approval, versions are released as major (breaking changes, users update manually) or minor (compatible changes, applied automatically). Pricing plan changes and market listing changes are handled in the app dashboard, and pricing changes require resubmission for review.

## 12. Restrictions and gotchas

- No code export and no migration path that preserves the site. Leaving Wix means rebuilding the design elsewhere; content can be exported from collections, the site cannot.
- Frontend code is public. Anything in page code or `public/` can be read by any visitor, including logic you would rather they not see.
- `.jsw` web modules are deprecated in favor of `.web.js`. New backend modules should be `.web.js`; existing `.jsw` files still run, but their permissions behave differently in the Git workflow.
- Files placed at the root of `src/` in a Git-connected project are ignored. Code lives in `pages/`, `public/`, or `backend/`, nowhere else.
- Blocks apps are not supported in the newer Wix Harmony editor, per Wix's developer documentation. Check editor compatibility before building an app for a client on Harmony.
- The two editors are not interchangeable. A classic Editor site does not gain Studio's responsive system by being opened in Studio; migration is a rebuild decision, not a setting.
- App behavior inside the editor and on the live site can differ (Blocks approval guidance calls out making paid features work in the editor while gating them live). Test both surfaces.

## 13. Delivery checklist

- [ ] Site styles (colors, text styles) set once and used throughout; spot-check pages for one-off formatting.
- [ ] Every page checked at every breakpoint in Studio, or in both desktop and mobile views on the classic Editor.
- [ ] Collections modeled with reference fields where relationships exist; permissions set per collection and tested with a non-admin account.
- [ ] Data hooks tested by editing through the dashboard, not only through the site's own forms.
- [ ] Every web module's permissions reviewed function by function; secrets confirmed to live only in backend code and the Secrets Manager.
- [ ] Store test order completed end to end, including payment, confirmation email, and the order appearing in the dashboard, where commerce applies.
- [ ] SEO titles, descriptions, and dynamic page patterns set; redirects in place for changed URLs.
- [ ] Accessibility pass on the live site: keyboard path, focus visibility, alt text, contrast.
- [ ] Installed apps audited; anything unused removed.
- [ ] Handover notes cover: where content is edited, how the Velo code is organized (and its Git repository, if used), and which flows depend on which apps.

Last verified: 2026-12-06
Sources used: Wix developer documentation (dev.wix.com), including "Where Do I Put My Code?" and the Git Integration and Wix CLI for Sites repository file structure; Publishing a Blocks App to the App Market and Top Ways to Speed Up Approval in Blocks (dev.wix.com); Manage Blocks App Versions (dev.wix.com); Wix Help Center on creating custom apps in Wix Studio (support.wix.com).
