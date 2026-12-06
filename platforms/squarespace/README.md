# Squarespace

## 1. What it is, and when to choose it

Squarespace is a hosted website builder with an integrated content management system and integrated commerce. Hosting, SSL, the CMS, and checkout are one subscription. There is no server to run and no server-side code to write.

There are two different Squarespaces, and a project must pick one consciously:

- **Version 7.1** is the current platform. Pages are built in the visual editor with the Fluid Engine grid. Custom code is limited to the Custom CSS panel, code blocks, and code injection. Every new site starts on 7.1.
- **Version 7.0 with the Developer Platform** gives a developer direct access to the template files through a hosted Git repository. Templates are written in JSON-T and LESS. This is the only route to real template control, and it exists only on 7.0.

Phase 6 of the workflow decides the platform on content management needs, commerce requirements, who maintains the site, integrations, and budget, in that order. Against those criteria:

**Choose Squarespace when:**

- The client will edit content themselves after handover and has no technical staff. The editor is the product.
- Commerce is a standard shop: physical or digital products, subscriptions, and checkout that the platform already handles.
- The budget fits a subscription better than hosting, maintenance, and update labor.
- Integrations are limited to what the built-in tools, code injection, and the Squarespace APIs cover.

**Do not choose Squarespace when:**

- The project needs custom server-side logic. Squarespace does not support server-side code at all (no PHP, Ruby, or SQL), on any plan.
- A new site needs full template control. Developer Mode does not exist on 7.1, and new sites start on 7.1.
- The design depends on structures the Fluid Engine grid cannot express and the client refuses 7.0.
- The client needs to own the full stack or migrate content out cheaply later. Content lives in the platform.

## 2. Official documentation

- Developer Platform home: https://developers.squarespace.com/
- Template overview and file structure: https://developers.squarespace.com/template-overview
- Beginner tutorial (enabling Developer Mode, Git workflow): https://developers.squarespace.com/beginner-tutorial
- Templating basics (JSON-T): https://developers.squarespace.com/templating-basics/
- Developer Platform FAQ (Help Center): https://support.squarespace.com/hc/articles/206545717
- Developer Tools settings explained (Help Center): https://support.squarespace.com/hc/articles/205815758-Developer-Tools

## 3. Supported languages and technologies

- HTML for markup.
- JSON-T (JSON Template) for template logic on the Developer Platform. Template files render data from the site's JSON context, which you can inspect by adding `?format=json-pretty` to any page URL.
- LESS for stylesheets. Template CSS files (`.css` or `.less`) are processed through LESS.
- JavaScript for client-side behavior, loaded from the template's scripts or by code injection.
- JSON for configuration files (`template.conf`, collection `.conf` files, block `.conf` files).
- Git for publishing Developer Platform template code.

## 4. Project structure

This is the Developer Platform (7.0) template structure. A 7.1 site has no project structure to scaffold; it is built in the editor.

```text
my-template/
  template.conf          Template configuration (JSON). Required.
  site.region            Default layout wrapper. At least one .region file is required.
  assets/                Design assets: images, fonts, icons
  blocks/                Reusable block templates
    navigation.block
    navigation.block.conf
  collections/           One set per collection type
    blog.conf            Collection configuration (JSON)
    blog.list            List view template (JSON-T)
    blog.item            Single item view template (JSON-T)
  pages/                 Static page templates
    about.page
    about.page.conf
  scripts/               JavaScript files
    site.js
  styles/                Stylesheets
    styles.less
```

Every template must have, at minimum, a `template.conf` and one `.region` file. Every collection must have a `.conf` file and at least one `.list` or `.item` file.

## 5. Requirements

### Mandatory

- Developer Platform work requires a version 7.0 site on a Core, Plus, or Advanced plan (legacy Business and Commerce plans also qualify). Version 7.1 sites cannot use it.
- A template must contain `template.conf` and at least one `.region` file, or the platform will not treat it as a valid template.
- Each collection must have a configuration file (`.conf`) and at least one `.list` or `.item` template.
- Template code is published by pushing to the site's hosted Git repository. There is no other deployment path for template files.
- No server-side code. Any feature that needs it must be redesigned, moved to an external service, or moved to another platform.
- Large binary files do not belong in the `assets` folder. Squarespace states the template repository is not a file storage system; images and media go through the CMS instead.

### Recommended

- Build and test template changes on a trial or secondary site before pushing to the live site's repository.
- Inspect the JSON context with `?format=json-pretty` before writing JSON-T, so templates are written against the real data shape.
- Keep 7.1 customizations (Custom CSS, code injection snippets) in version control outside Squarespace anyway. The editor is not a history you can rely on.
- Record which plan features the design depends on (for example code injection) in the project decision log, so a plan downgrade does not silently break the site.

### Optional

- Commerce APIs for integrating external systems with products, orders, and inventory. See the API documentation on the Developer Platform site for endpoints and plan requirements.
- Code injection for site-wide scripts and tracking, where the plan includes it.
- Custom CSS on 7.1 to adjust what the style settings cannot reach.

## 6. Component and template architecture

The Developer Platform thinks in three file categories:

- **Site-wide files.** `.region` files are layout wrappers. `site.region` typically carries the header, footer, and the placeholder where page content renders. A template can define several regions for different layout shapes.
- **Collections.** A collection (blog, gallery, products, events) renders through a `.list` template for the index view and an `.item` template for a single entry. The `.conf` file declares the collection's settings.
- **Blocks.** `.block` files are reusable fragments, such as a navigation block, included across regions and templates.

JSON-T scopes into the JSON context with `{.section ...}` and repeats arrays with `{.repeated section ...}`, with `{.or}` for the empty case. There is no component state, no build step, and no partial evaluation: the platform renders the template against the page's JSON on request.

On 7.1 there is no template architecture to design. The unit of composition is the section and the block inside the Fluid Engine grid, and the design system has to be expressed through site styles plus disciplined section patterns documented for the client.

## 7. Styling conventions

- Developer Platform stylesheets are written in LESS and processed by the platform. Keep one primary stylesheet and let the token values (color, type scale, spacing) live at the top of it as LESS variables.
- The Style Editor tweaks a 7.0 template exposes are declared in `template.conf`. Decide which values the client may change and expose only those; everything else stays fixed in the stylesheet.
- On 7.1, use the site styles panel first and Custom CSS second. Custom CSS that fights the panel produces a site the client cannot predict, so every Custom CSS rule should answer a gap the panel genuinely has.
- Squarespace injects its own markup and classes around blocks. Write selectors against stable structure, test after platform-driven markup changes, and avoid deep descendant chains that break when a wrapper moves.

## 8. Content management and dynamic content

Content is created and edited in the Squarespace editor and stored by the platform. On the Developer Platform, templates render that content from the JSON context; the developer does not get a content API inside the template, and template code cannot restructure how content is stored.

Practical consequences:

- Content modeling is limited to the collection types and fields Squarespace provides. A design that needs custom fields needs a workaround or a different platform.
- Editors work in the same interface before and after Developer Mode is enabled. Enabling Developer Mode forks the template; content and Style Editor options remain visible and editable.
- Dynamic behavior beyond template rendering (search filters, calculators, member logic) is client-side JavaScript calling external services, or it does not happen.

## 9. Ecommerce functionality

Commerce is a built-in platform feature, not something you build. Products, checkout, payments, discounts, and order management are configured in the admin. Design work concentrates on product and collection templates (on 7.0), product imagery, and the content around the shop.

For integrations, Squarespace documents Commerce APIs on the Developer Platform site for working with products, orders, transactions, and inventory from external systems. Check the API pages for the current plan and permission requirements before promising an integration in Phase 6.

## 10. Responsive, SEO, accessibility, performance, and security notes

- **Responsive.** 7.1's Fluid Engine is a grid editor; layouts adapt to mobile by the grid's rules, and the designer must check the mobile result section by section because stacking order is not always the desktop reading order. On 7.0, responsive behavior is entirely the template author's CSS.
- **SEO.** Page titles, descriptions, and URL slugs are managed in the admin per page. The platform generates the sitemap. The developer's job is heading discipline in templates and honest metadata, not plumbing.
- **Accessibility.** The platform's own blocks and checkout are Squarespace's responsibility; your templates, custom CSS, and injected code are yours. Check focus visibility and contrast wherever Custom CSS overrides platform styles, and never remove focus outlines to match a mockup.
- **Performance.** There is no build pipeline to optimize. Performance work is image weight, restraint with injected third-party scripts, and avoiding heavy client-side libraries for effects the platform already provides.
- **Security.** Squarespace runs the servers, patching, and SSL. Your exposure is third-party scripts you inject and API keys you handle. Keep keys out of template code and injected snippets that ship to the browser.

## 11. Build and deployment processes

There is no build step. For the Developer Platform:

1. Enable Developer Mode (Settings, Advanced, Developer Mode) on a 7.0 site. Squarespace forks the current template into an editable codebase.
2. Clone the site's Git repository.
3. Edit template files locally.
4. Push. The push publishes the template code to the site.

For 7.1, deployment is publishing changes in the editor. There is nothing to compile and nothing to release.

## 12. Platform-specific restrictions and gotchas

- Enabling Developer Mode replaces the template with a developer template that no longer receives Squarespace's template updates and bug fixes. That trade is permanent for that template.
- Developer Mode cannot create or modify a 7.1 site, customize blocks, customize cover pages, or modify Squarespace's default scripts, styles, and editing tools.
- If the site's Git connection sits idle, note the FAQ: after 60 days without a push you may need to disconnect and reconnect the site to GitHub.
- Moving a 7.0 site to 7.1 is a rebuild, not an upgrade of the template. Developer Mode must be off and the custom template work does not carry over. Read the version update guide in the Help Center before quoting a migration.
- Squarespace support does not troubleshoot custom code. Budget support accordingly: if the team cannot debug JSON-T and LESS, the Developer Platform is the wrong choice.
- The `assets` folder warning is real. Pushing large images and PDFs into the template repository creates a slow, fragile repo. Media belongs in the CMS.

## 13. Delivery checklist

- [ ] Site version (7.0 or 7.1) recorded in the decision log, with the reason.
- [ ] Plan confirmed to cover every feature the design uses, including Developer Mode or code injection where applicable.
- [ ] For 7.0: `template.conf` and `site.region` present, every collection has `.conf` plus `.list` or `.item`, and the repository pushes cleanly.
- [ ] For 7.0: client told, in writing, that the template no longer receives Squarespace updates.
- [ ] For 7.1: all Custom CSS and injected code copied into the project repository as the record of what is live.
- [ ] Every page checked on a phone-width viewport, including navigation and checkout.
- [ ] Page titles, descriptions, and slugs set for every launch page.
- [ ] Headings in templates follow one `h1` per page and a sane order below it.
- [ ] Images added through the CMS, not the template repository, and sized for the web.
- [ ] Forms tested end to end, including the notification email landing in the right inbox.
- [ ] Commerce test order placed if the site sells anything.
- [ ] Client trained on editing content and shown which settings not to touch.
- [ ] QA gate from `qa/` passed and recorded in the project folder.

---

Last verified: 2026-12-06

Sources used:
- Squarespace Developer Platform, Template Overview: https://developers.squarespace.com/template-overview
- Squarespace Developer Platform, Beginner Tutorial: https://developers.squarespace.com/beginner-tutorial
- Squarespace Developer Platform, Templating Basics: https://developers.squarespace.com/templating-basics/
- Squarespace Help Center, Developer Platform FAQ: https://support.squarespace.com/hc/articles/206545717
- Squarespace Help Center, Developer Tools: https://support.squarespace.com/hc/articles/205815758-Developer-Tools
