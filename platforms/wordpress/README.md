# WordPress

## 1. What it is, and when to choose it

WordPress is a self-hosted, open-source content management system written in PHP with a MySQL or MariaDB database. You install it on hosting you control, and a theme controls presentation while plugins add functionality. The theme is the part this repository builds.

Choose WordPress when, in the Phase 6 order of deciding factors:

- **Content management needs** are heavy and ongoing: articles, documentation, directories, anything an editor team updates weekly without a developer.
- **Commerce requirements** point at WooCommerce, or at content and commerce living in one system.
- **The maintainer** is a non-technical client or an in-house editor. The admin is familiar, training material is everywhere, and hiring help is easy in most markets.
- **Integrations** are mainstream: payment gateways, CRMs, email platforms, learning systems. A maintained plugin usually exists.
- **Budget** favors low platform fees. There is no license cost; the money goes to hosting and maintenance time.

Do not choose WordPress when the client will never maintain it (an unmaintained WordPress install is a security liability, not an asset), when the site is a pure design showcase with almost no content updates (a static or visual-builder platform is less machinery), or when the project needs application behavior that would require fighting the CMS instead of using it.

## 2. Official documentation

- Theme Handbook (start here): https://developer.wordpress.org/themes/
- Required theme files: https://developer.wordpress.org/themes/releasing-your-theme/required-theme-files/
- Your first theme (classic and block theme basics): https://developer.wordpress.org/themes/classic-themes/your-first-theme/
- Theme Directory review requirements: https://make.wordpress.org/themes/handbook/review/required/
- WordPress server requirements: https://wordpress.org/about/requirements/
- Code reference for every function, hook, and class: https://developer.wordpress.org/reference/
- WooCommerce theme development (for commerce work): https://developer.woocommerce.com/docs/theming/block-theme-development/migrating-from-classic-to-block-themes/

## 3. Supported languages and technologies

- PHP on the server. WordPress.org currently recommends PHP 8.3 or greater for the host, with MariaDB 10.11 or greater, or MySQL 8.4 or greater, and HTTPS support. WordPress still runs on PHP 7.4 and MySQL 5.5.5, but WordPress.org flags both as end-of-life and a security risk. Build and test against the recommended versions, not the floor.
- HTML, CSS, and JavaScript on the front end.
- MySQL or MariaDB for storage. Themes should almost never query the database directly; use the WordPress APIs.
- Block themes add JSON (`theme.json`) and HTML templates built from block markup.

## 4. Project structure

A theme is one folder inside `wp-content/themes/`. WordPress recognizes the folder as a theme because of the header comment in `style.css`.

Classic theme:

```
my-theme/
├── style.css            Required. Theme header comment lives here.
├── index.php            Required. The fallback template for everything.
├── functions.php        Theme setup, enqueues, supports. Present in every real theme.
├── header.php
├── footer.php
├── sidebar.php
├── single.php           Single post.
├── page.php             Static page.
├── archive.php          Category, tag, date, author archives.
├── search.php
├── comments.php         Required by the Theme Directory review team.
├── 404.php
├── screenshot.png       Required for the Directory. Max 1200 x 900 px.
├── readme.txt           Required for the Directory. License and resource credits.
├── inc/                 Optional. Split functions.php when it grows.
├── template-parts/      Optional. Reusable partials loaded with get_template_part().
├── assets/
│   ├── css/
│   ├── js/
│   └── images/
└── languages/           Optional. Translation files for the text domain.
```

Block theme:

```
my-theme/
├── style.css            Required. Theme header comment lives here.
├── theme.json           Design tokens: palette, type scale, spacing, layout widths.
├── functions.php        Enqueues, pattern categories, editor settings.
├── templates/           Required. HTML templates built from blocks.
│   ├── index.html       Required. The fallback template.
│   ├── single.html
│   ├── page.html
│   ├── archive.html
│   └── 404.html
├── parts/               Template parts: header.html, footer.html.
├── patterns/            Block patterns shipped with the theme.
├── styles/              Optional. Style variation JSON files.
├── screenshot.png
└── readme.txt
```

A child theme is the same folder plus a `Template:` header in its `style.css` naming the parent theme's directory. Use a child theme whenever you customize a theme you did not write. Editing a parent theme directly means the next update erases the work.

## 5. Requirements

### Mandatory

For WordPress to recognize and run a theme at all:

- `style.css` with a valid theme header comment (at minimum `Theme Name:`). Without it, the folder is invisible in Appearance, Themes.
- `index.php` in a classic theme, or `templates/index.html` in a block theme.

For acceptance into the WordPress.org Theme Directory, the review team additionally requires:

- `comments.php`, providing threaded comment support, and a `screenshot` no larger than 1200 x 900 px showing the actual theme.
- Everything in the theme zip, code, fonts, and images included, licensed under the GPL or a GPL-compatible license, with copyright and license information for every bundled resource collected in one file (the `readme.txt`).
- A unique prefix of at least four characters on everything the theme defines in the public namespace: functions, options, constants, global variables, enqueue handles, image size names, and similar.
- All untrusted data sanitized before it is stored and escaped before it is output. No exceptions for "internal" data that arrives from a form or a URL.
- No PHP or JavaScript errors, warnings, or notices, and no use of deprecated functions.
- Every user-facing string translatable, using one text domain that matches the theme slug.
- A skip link that takes keyboard and screen reader users directly to the content or navigation.
- Keyboard navigation that works, with visible focus highlighting in menus, form fields, buttons, and links.
- User tracking, if any, disabled by default and opt-in only, documented in the `readme.txt`.
- Functionality that belongs to plugins stays out of the theme. Themes present content; they do not register post types that vanish when the theme changes, and they may only recommend plugins hosted on WordPress.org.
- The theme passes the Theme Check plugin's required tests.

For a client theme that will never enter the Directory, treat the Directory list as mandatory anyway. It is a free, expert code review encoded as rules.

### Recommended

- Enqueue every stylesheet and script with `wp_enqueue_style()` and `wp_enqueue_script()` on the proper hooks. Never hard-code `<link>` or `<script>` tags in templates.
- Split templates with `get_template_part()` instead of duplicating markup.
- Follow the template hierarchy deliberately. Add a specific template only when its output genuinely differs from the fallback.
- Declare theme supports explicitly: `title-tag`, `post-thumbnails`, `custom-logo`, `html5`, responsive embeds, and editor styles, as the design needs them.
- Load the theme's styles in the editor too, so what editors see matches the front end.
- Test with the current WordPress version and the one before it, on the recommended PHP version.
- Keep a `readme.txt` with a changelog even for client work. It becomes the project's memory.

### Optional

- Customizer settings, where the client genuinely needs a visual option. Every setting needs a sanitize callback.
- Block patterns and style variations, which give editors designed starting points without new code.
- A `theme.json` in a classic theme, to control the block editor's palette and type scale so client content stays on-system.
- WooCommerce support declarations and template overrides (see section 9).

## 6. Component and template architecture

WordPress picks a template per request by walking the template hierarchy: the most specific file that exists wins, and `index.php` is the floor. A single post looks for `single-post-{slug}.php`, then `single-post.php`, then `single.php`, then `singular.php`, then `index.php`. Design decisions live in which files you create, so create them on purpose.

Reusable pieces are template parts, loaded with `get_template_part('template-parts/card', 'post')`. The Loop (`have_posts()` / `the_post()`) is the rendering engine inside templates. Hooks are the extension system: actions add behavior, filters modify data, and a theme that needs behavior it cannot get from template tags should use hooks before it reaches for raw queries.

Block themes replace PHP templates with HTML files of block markup, and `theme.json` becomes the token layer: color palette, font families and sizes, spacing scale, and content widths, all exposed to the Site Editor. Template parts (`parts/header.html`) are the block equivalent of `header.php`. Patterns are the reusable designed sections editors insert.

Hybrid themes exist and are legitimate: PHP templates with a `theme.json` controlling the editor. Pick one architecture per project and record why in the decision log.

## 7. Styling conventions

- `style.css` in the theme root is the metadata file first and a stylesheet second. In production themes it usually holds the header plus base styles, with the rest enqueued from `assets/css/`.
- Use the design system's tokens. In a block theme they live in `theme.json` and surface as CSS custom properties (`--wp--preset--color--...`). In a classic theme, define the same tokens as custom properties in your own CSS and use them everywhere.
- Style the WordPress-generated classes the review expects themes to support (alignment classes, captions, galleries) instead of stripping them out.
- Never edit core files, and never ship edits to a parent theme outside a child theme.

## 8. Content management and dynamic content

Content lives in posts, pages, custom post types, taxonomies, and meta fields, all editable in the admin. Menus and widgets (or template parts in block themes) are editor-controlled. The Customizer and the Site Editor expose the settings the theme declares, nothing more, which is why the declarations in section 5 matter: an option the theme does not register is an option the client cannot change.

Dynamic content rules for this repository:

- If the client needs to change it, it must come from the CMS, not from a template file. Headlines, prices, team members, opening hours: database, not code.
- Custom fields carry structured data. Present them through templates so the design survives bad or missing values.
- Anything entered once and used in ten places (phone number, address) belongs in one option or one reusable block, edited in one place.

## 9. Ecommerce

Commerce on WordPress means WooCommerce, a plugin. The theme's job is integration, not commerce logic:

- Classic themes declare support in `functions.php` with `add_theme_support('woocommerce')`. Without the declaration, WooCommerce shows an incompatibility notice and ignores theme overrides.
- Template overrides live in a `woocommerce/` folder inside the theme, mirroring the plugin's `templates/` structure (for example `woocommerce/cart/cart.php`). Override the fewest templates possible; every override is a file you must re-check on WooCommerce updates.
- Product gallery features are separate declarations: `wc-product-gallery-zoom`, `wc-product-gallery-lightbox`, `wc-product-gallery-slider`.
- Block themes are treated as WooCommerce-compatible without the base declaration, and WooCommerce pages are customized with blocks and HTML templates instead.
- Checkout, payment gateways, tax, and orders are WooCommerce and gateway concerns. A theme must never touch payment handling.
- New WooCommerce installs (version 8 and later) turn on the store coming soon mode by default: shop, category, and product pages show a coming soon page to logged-out visitors while the rest of the site looks finished, until the store is set live under WooCommerce settings, Site visibility. A theme cannot and should not override this. Every store delivery, demo import, and QA run therefore includes one check made logged out: the shop page and a product page render the catalog. A store that only the admin can see has not launched. (Learned on a live test install, 2026-12-06: pages and imported content were perfect while the shop sat behind the coming soon page.)

## 10. Responsive, SEO, accessibility, performance, security

- **Responsive:** WordPress imposes no breakpoints. Use the token set from Phase 5, declare a proper viewport meta tag via the `wp_head` output, and test menus and tables at phone width explicitly; both are default failure points.
- **SEO:** Declare `title-tag` support and let WordPress (or one SEO plugin, not two) own titles and meta. Keep one `h1` per view, use semantic templates (`article`, `nav`, `main`), and make sure archive and search templates exist so nothing falls back to a broken `index.php` rendering.
- **Accessibility:** The Directory requirements are the floor: skip link, keyboard-operable menus with visible focus, labeled form fields, and contrast at WCAG AA. If the theme claims the `accessibility-ready` tag, it is audited against a stricter list.
- **Performance:** Enqueue only what the page needs, conditionally load scripts, use core's image sizes and responsive `srcset` instead of shipping originals, and keep the number of enqueued files small. Most WordPress slowness is plugin accumulation, but a theme that loads everything everywhere starts the problem.
- **Security:** Escape output (`esc_html`, `esc_attr`, `esc_url`, `wp_kses` where HTML is allowed), sanitize input, check capabilities and nonces on any form the theme processes, and prefix everything. Keep WordPress, the theme, and plugins updated; the update habit is the security feature.

## 11. Build, deployment, and submission

There is no build step unless you add one. A theme deploys as a zip uploaded in Appearance, Themes, or as a folder placed in `wp-content/themes/`, then activated. Version the theme in the `style.css` header and record changes in the `readme.txt` changelog.

For the WordPress.org Theme Directory: upload the zip through the theme submission page, pass Theme Check with no required errors, and expect a human review against the requirements in section 5. Themes with three or more distinct issues can be closed as not approved; fix and resubmit. Directory themes must be 100 percent GPL or GPL-compatible, including every image and font in the zip.

## 12. Restrictions and gotchas

- A theme folder without the `style.css` header is not a theme. WordPress will not list it, and the error message is easy to misread.
- Functionality in a theme disappears when the client switches themes. Anything the business depends on (post types, shortcodes with stored content, SEO data) belongs in a plugin.
- Hard-coded scripts and styles bypass dependency management and break when plugins or core change load order. Enqueue, always.
- The `?>` closing tag is omitted at the end of pure PHP files by convention; trailing whitespace after it sends output early and breaks redirects and headers.
- Screenshot files over 1200 x 900 px fail Directory review.
- WooCommerce overrides go stale silently. After a WooCommerce update, check its system status report for outdated theme templates.
- Multisite and the block editor both change behavior. Test the exact configuration the client runs.

## 13. Delivery checklist

- [ ] Theme activates cleanly on a fresh install with no errors, warnings, or notices, with debug mode on.
- [ ] `style.css` header is complete: name, version, author, description, license, text domain.
- [ ] Every string is translatable under one text domain matching the theme slug.
- [ ] All output escaped, all input sanitized, all theme-defined names prefixed.
- [ ] Skip link present; full site navigable by keyboard with visible focus.
- [ ] Menus, tables, galleries, and forms checked at phone, tablet, and desktop widths.
- [ ] Editor experience matches the front end (editor styles or `theme.json` in place).
- [ ] Client-editable content actually comes from the CMS, verified by editing it as the client would.
- [ ] Theme Check passes with no required errors.
- [ ] `readme.txt` lists licenses and sources for every bundled font, image, and library.
- [ ] Handover notes cover: how to update content, how to update the theme, and what breaks if plugins are removed.

## Theme packages

When the deliverable is a theme rather than a single client's site, it ships to the premium package standard in `../../packaging/`: the theme plus a child theme, demo content with one-action import (for a store, a complete demo catalog), a Customizer backend where every setting is wired and tested, documentation inside the package, and the release check in `../../packaging/package-qa.md` passed before delivery.

Last verified: 2026-12-06
Sources used: WordPress Theme Handbook, Required Theme Files (developer.wordpress.org); Your First Theme (developer.wordpress.org); Theme Directory Review Requirements (make.wordpress.org); WordPress Requirements (wordpress.org/about/requirements); WooCommerce developer documentation on block theme migration and theme support (developer.woocommerce.com).
