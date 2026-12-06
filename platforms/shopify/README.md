# Shopify

## 1. What it is, and when to choose it

Shopify is a hosted commerce platform. Merchants rent the whole stack: hosting, checkout, payments, orders, and admin. A theme is the storefront layer only, written in Liquid, and it is the part this repository builds. You never touch the server, the database, or the checkout code.

Choose Shopify when, in the Phase 6 order of deciding factors:

- **Commerce requirements** dominate. The site exists to sell physical or digital products, and cart, checkout, tax, and order management matter more than publishing features.
- **Content management needs** are light to moderate: product copy, a blog, a set of brand pages. Shopify's CMS is a product catalog with pages attached, not a publishing platform.
- **The maintainer** is a merchant, not an editor or a developer. The theme editor must let them run the store, which makes section and setting design the real deliverable.
- **Integrations** are the standard commerce set: shipping, email marketing, reviews, subscriptions. They arrive as apps and app blocks.
- **Budget** accepts a monthly platform fee in exchange for never patching a server.

Do not choose Shopify when the project is content-led with commerce as a side feature, when the design needs page types the template system cannot express, or when the client needs to own and move the whole stack. A theme cannot be taken to another platform; it is Liquid for Shopify, permanently.

## 2. Official documentation

- Themes overview and architecture: https://shopify.dev/docs/storefronts/themes/architecture
- Theme Store requirements (the full submission rulebook): https://shopify.dev/docs/storefronts/themes/store/requirements
- Liquid reference: https://shopify.dev/docs/api/liquid
- Shopify CLI for themes: https://shopify.dev/docs/api/shopify-cli

## 3. Supported languages and technologies

- Liquid, Shopify's templating language, renders every page on Shopify's servers.
- HTML, CSS, and JavaScript for presentation and behavior. CSS must be native CSS in submitted themes; Sass is not allowed (see section 5).
- JSON for templates, section schemas, settings, locales, and section groups.
- No server-side code of your own, no database access, and no build step required. Shopify serves and minifies theme assets itself.

## 4. Project structure

Shopify enforces one directory structure. Subdirectories other than the ones listed are not supported. Only `layout/theme.liquid` is strictly required for a theme to upload, but a real theme uses all of it:

```
my-theme/
├── assets/              CSS, JavaScript, images, fonts. Served from Shopify's CDN.
├── blocks/              Theme blocks: small reusable, nestable components.
├── config/
│   ├── settings_schema.json   Theme settings definition for the editor.
│   └── settings_data.json     The merchant's current setting values.
├── layout/
│   ├── theme.liquid     Required. The shell every page renders through.
│   └── password.liquid  Optional second layout for the password page.
├── locales/             Translation JSON, e.g. en.default.json, de.json.
├── sections/            Section .liquid files and section group .json files.
│   ├── header-group.json
│   ├── footer-group.json
│   └── main-product.liquid
├── snippets/            Reusable Liquid partials, rendered with the render tag.
└── templates/           One template per page type, JSON in modern themes.
    ├── index.json
    ├── product.json
    ├── collection.json
    ├── cart.json
    ├── page.json
    ├── page.contact.json
    ├── blog.json
    ├── article.json
    ├── search.json
    ├── list-collections.json
    ├── 404.json
    ├── password.json
    ├── gift_card.liquid
    └── customers/       Legacy customer account templates.
```

## 5. Requirements

The classification below separates two bars. "For upload" is what Shopify enforces for any theme on any store. "For the Theme Store" is the additional rulebook for themes sold in Shopify's marketplace. Client themes should be built to the Theme Store bar wherever it costs nothing extra; it is a competent quality standard written by the platform owner.

### Mandatory

For upload:

- `layout/theme.liquid` exists, and the theme uses only the supported directories.
- Every page type the store uses has a matching template. A missing template means that page type cannot render.

For the Theme Store, additionally:

- All of these templates present: `theme.liquid`, `404.json`, `article.json`, `blog.json`, `cart.json`, `collection.json`, `index.json`, `list-collections.json`, `page.json`, `page.contact.json`, `password.json`, `product.json`, `search.json`, `gift_card.liquid`, plus `settings_data.json` and `settings_schema.json`.
- Every template supports sections (JSON templates), except customer account pages, gift card pages, and checkout.
- A Custom Liquid section, with a setting of type `liquid`, available on all templates that support sections.
- Header and footer rendered inside section groups, so merchants can add and reorder sections there.
- App blocks (`@app`) supported in the main product section and the featured product section.
- The main product section built from blocks for its elements (price, vendor, description, and so on), so merchants can reorder them.
- Required storefront features working: discounts displayed in the cart, accelerated checkout buttons on product and cart pages with their branded colors unmodified, faceted filtering on collection and search pages, the gift card template, image focal points, `page_image` for social sharing, country and language selectors following Shopify's UX guidelines, multi-level menus, a newsletter signup, pickup availability on the product page, product recommendations and complementary products, rich product media (video and 3D), predictive search, selling plans shown in the cart, the Shop Pay Installments banner on the product page, unit pricing on collection, product, and cart pages, the Follow on Shop button, and the `<shopify-account>` component visible in both desktop and mobile headers.
- Performance: a minimum average Lighthouse performance score of 60 across the home, collection, and product pages, on desktop and mobile, measured against Shopify's benchmark dataset with real content in the sections.
- Accessibility: a minimum average Lighthouse accessibility score of 90 across the same pages and devices.
- Native CSS only. No Sass, no `.scss` or `.scss.liquid` files. No minified CSS or JS files either, except ES6 and third-party libraries; Shopify minifies on delivery.
- Scripts hosted on Shopify's servers, apart from approved third-party libraries. Assets linked with protocol-relative URLs. URLs generated with the `routes` object, not hard-coded paths. The `content_for_header` object left untouched.
- The theme SEO metadata snippet (title, meta description, canonical URL) included, and no `robots.txt.liquid` template.
- A favicon setting. A minimum of four colors in the color settings, every background color setting paired with a foreground color setting. Fonts chosen through `font_picker` settings from Shopify's font library; custom fonts are not accepted.
- The design is original. Shopify's Skeleton theme is the only approved starting codebase for submissions; themes built on or derived from Dawn or Horizon are not eligible. The theme is sold only through the Theme Store, contains no designer credits or affiliate links, and the submission zip excludes `config/markets.json`.
- Version number and release notes with every submission and update, and a complete, realistic demo store per preset, with no placeholder text.

### Recommended

- Run Theme Check, Shopify's linter, as part of your own QA even for client themes, and fix what it flags.
- Give every section a `presets` entry so merchants can add it from the editor with sensible starting content.
- Use dynamic sources (metafields and metaobjects bound to settings) instead of hard-coding product data into sections.
- Write setting labels the way Shopify requires for the Store anyway: sentence case, American English, plain words a merchant uses ("Button label", not "CTA label"), declarative statements, no ampersands.
- Prefer the render tag with passed parameters over global variables in snippets; rendered snippets cannot see the calling template's variables unless you pass them.

### Optional

- Theme blocks (`blocks/`) for deeply nestable components, where the design genuinely needs merchants to compose inside a section.
- Additional layouts, for example a bare layout for landing campaigns.
- `.css.liquid` and `.js.liquid` assets when a style or script truly needs a theme setting value. Use sparingly; most assets should be static.
- Alternate templates per resource (a second product template for a different product line) when the catalog needs two presentations.

## 6. Component and template architecture

A page is assembled in layers, outside in:

1. **Layout** (`theme.liquid`): the HTML shell, head, and the header and footer section groups. Every page renders through it.
2. **Template** (JSON): an ordered list of sections and their setting values for one page type. It holds no markup.
3. **Section groups** (JSON in `sections/`): containers the layout renders, holding the header and footer sections merchants can rearrange.
4. **Sections** (Liquid with an embedded schema block): reusable modules with their own settings and blocks. This is the unit merchants compose with.
5. **Blocks**: smaller units inside sections, added, removed, and reordered by merchants. Theme blocks in `blocks/` can nest inside sections and inside each other.
6. **Snippets**: developer-only partials, invisible in the editor, rendered with the render tag.

The design consequence: you are not designing pages, you are designing a kit of sections with well-chosen settings, plus good default templates assembled from them. A section whose content can only be changed in code is a failed section. Decide for every element whether it is a setting, a block, or fixed, and write the reason in the decision log.

## 7. Styling conventions

- Plain CSS in `assets/`, referenced with the `asset_url` filter. No preprocessors in submitted themes; if you author with tooling locally, the shipped files are compiled native CSS.
- Drive colors and type from theme settings (color schemes and `font_picker` settings) so the merchant can re-skin without code, and map the design system's tokens onto those settings one to one.
- Do not ship minified files (ES6 and third-party libraries excepted). Shopify minifies CSS and ES5 JavaScript when serving.
- Keep selectors scoped to the section or component. A theme is one global namespace; collisions surface as mystery bugs on templates you did not test.

## 8. Content management and dynamic content

Merchants manage products, collections, pages, blogs, menus, and files in the Shopify admin, and arrange the storefront in the theme editor. The theme's dynamic range comes from:

- **Settings**: theme-level in `config/settings_schema.json`, section-level in each schema. Values live in `settings_data.json` and section JSON.
- **Metafields and metaobjects**: custom data on products, collections, and other resources, bound to settings as dynamic sources so editors fill fields instead of editing code.
- **Locales**: every merchant-facing string in a section should be translatable through the locale files and the t translation filter.
- **Markets and languages**: country and language selectors are part of the theme's job, not the merchant's problem.

Rule for this repository: if a merchant needs to change it weekly, it is a setting, a block, or a metafield. Never a Liquid constant.

## 9. Ecommerce

Ecommerce is the platform, not a feature of the theme. The theme must present Shopify's commerce correctly:

- Product pages must output the full product title, variant price, unit price, compare-at price, description, and option names and values; show variant images when a variant is selected; load the first available variant; and update price and sold-out states by callback when the selection changes.
- Collection pages must output title, description, and image, list products with title, price, images, and unit price, show the sale badge when a compare-at price exists, support sorting and faceted filtering, and handle the empty collection case with a message.
- The cart must support quantity changes that refresh totals, cart notes, selling plans, automatic discount codes, accelerated checkout buttons, and an empty-cart message, and must show whether taxes are included when the store uses tax-inclusive pricing.
- Checkout itself is Shopify's hosted flow. Themes do not style or restructure it; checkout extensibility is an app concern, and full checkout customization sits behind Shopify Plus and its extensibility framework.
- Gift cards, the password page, and order status are templates too. They are the ones everyone forgets to design. The Theme Store list in section 5 includes them for exactly that reason.

## 10. Responsive, SEO, accessibility, performance, security

- **Responsive:** The Theme Store requires themes to be mobile responsive, and requires support for current browsers: on desktop, the latest two Safari releases, latest three Chrome and Firefox releases, and latest two Edge releases; on mobile, the latest two Mobile Safari and Samsung Internet releases and latest three Chrome Mobile releases, plus the latest Instagram, Facebook, and Pinterest in-app webviews. Design to that matrix and test the purchasing flow, not just the layout.
- **SEO:** Include Shopify's theme SEO metadata snippet with title, meta description, and canonical URL. Use the `routes` object for internal URLs so links survive language and market changes. Never add a `robots.txt.liquid`.
- **Accessibility:** Everything keyboard reachable, including dropdown navigation; visible focus states; form inputs with unique IDs and matching `label for` attributes; valid HTML; contrast of at least 4.5:1 for body text and 3:1 for large text and non-text elements; focus order matching DOM order; touch targets at least 24 by 24 CSS pixels; heading levels visually distinct. Then the Lighthouse accessibility average of 90 is a consequence, not a target you game.
- **Performance:** The 60 Lighthouse performance floor is measured on Shopify's benchmark data with real images and content, so a theme that is fast on empty sections and slow on real ones fails. Use responsive images, load images only as needed, and treat every app embed and third-party script as a performance cost charged to your score.
- **Security:** The theme layer holds no secrets and processes no payments; Shopify does. Your obligations are narrower: no code that interferes with the admin or theme editor, no fake urgency or scarcity (fictitious countdown timers and stock counts are explicitly banned in Theme Store review), licensed third-party assets only, and no functionality that secretly depends on an app.

## 11. Build, deployment, and submission

The working tool is Shopify CLI:

- `shopify theme init` scaffolds a theme (clone Skeleton for a Store submission).
- `shopify theme dev` runs a local preview synced to a development store.
- `shopify theme pull` and `shopify theme push` sync files down and up.
- `shopify theme check` runs Theme Check.
- `shopify theme publish` makes an uploaded theme live.

There is no compile step; what you push is what runs. Deploy client work as an unpublished theme first, verify on the real store's data, then publish.

Theme Store submission adds: a Partner account, the requirements in section 5 verified against a demo store per preset (test mode or Bogus Gateway enabled, all other checkout options off), version number and release notes, preset templates in a `/listings` folder when the theme has more than one preset, and a review by Shopify. A submission that misses any requirement is rejected and resubmitted after correction.

## 12. Restrictions and gotchas

- Only the documented directories exist. Files placed elsewhere are ignored or rejected on upload.
- A JSON template can render a limited number of sections (Shopify documents a limit of 25 sections per template), and themes have documented caps on template counts. Compose within them instead of discovering them at upload.
- Liquid has no access to anything Shopify does not expose as an object. If the data is not in Liquid, the answer is a metafield, an app, or a redesign, not a workaround.
- `content_for_header` must not be modified or parsed. Apps inject through it; touching it breaks them.
- Settings changes by the merchant rewrite `settings_data.json` and template JSON on the live theme. Pull before you push, or your push overwrites the merchant's edits.
- Checkout, customer accounts on the new accounts system, and order status are Shopify-rendered surfaces with narrow customization seams. Promise design control only where the platform actually gives it.
- Theme Store naming is regulated: names must be one or two words, under 30 characters, and cannot borrow Shopify product names, company names, industry names, or benefit words like "Performance".

## 13. Delivery checklist

- [ ] Theme Check passes with no offenses.
- [ ] Every page type in the store has a designed template, including 404, password, gift card, search, and the contact page variant.
- [ ] Header and footer live in section groups; every section has presets and merchant-readable settings in sentence case.
- [ ] Product, collection, and cart pages verified against the feature list in section 9 with real store data.
- [ ] Lighthouse performance and accessibility measured on home, collection, and product with real content, not empty sections.
- [ ] Full purchase completed in test mode, including a discount code, a gift card, and an accelerated checkout button.
- [ ] Country and language selectors, pickup availability, and selling plans tested where the merchant uses them.
- [ ] Keyboard-only pass over navigation, product form, and cart; focus visible everywhere.
- [ ] Merchant edits made in the editor during testing were pulled back into the codebase before final push.
- [ ] Handover notes cover: what is a setting versus what is code, how to add a section, and which apps the theme depends on.

## Theme packages

When the deliverable is a theme rather than a single merchant's store, it ships to the premium package standard in `../../packaging/`: settings defaults that reproduce the demo configuration, demo products supplied as an importable file (a theme file cannot carry products), presets for the demo layouts, documentation inside the package, and the release check in `../../packaging/package-qa.md` passed before delivery.

Last verified: 2026-12-06
Sources used: Theme architecture (shopify.dev); Theme Store requirements (shopify.dev); Liquid reference and Shopify CLI documentation (shopify.dev).
