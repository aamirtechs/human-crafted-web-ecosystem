# Vanilla HTML, CSS, and JavaScript

## 1. What it is, and when to choose it

This module covers websites built with the platform itself: semantic HTML, modern CSS, and plain JavaScript, with no framework and no required build step. The authorities are not a vendor. They are MDN's documentation of the web platform and the W3C and WAI standards, principally WCAG 2.2 for accessibility.

Phase 6 decides on content management needs, commerce requirements, who maintains the site, integrations, and budget, in that order. Against those criteria:

**Choose vanilla when:**

- The site is small to medium, mostly content, and expected to live for years. A site with no dependencies does not break when a framework releases a new major version.
- Performance is a hard requirement. Nothing ships that you did not write.
- The team knows HTML, CSS, and JavaScript well enough to supply the structure a framework would otherwise enforce.
- Hosting must be trivial: any static file host, including the cheapest shared hosting, can serve the result.

**Do not choose vanilla when:**

- The site is an application with heavy shared state, many contributors, or frequent interactive features. You will end up writing a framework, badly, under deadline.
- The client needs to edit content and there is no plan for how. Vanilla has no CMS; pair it with one, generate the site with a tool, or pick a platform that includes editing.
- The project needs dozens of pages kept consistent by hand. Templating discipline is human here, and humans drift. A static site generator or a framework earns its keep past a certain page count.
- Commerce is more than a link to a hosted checkout.

## 2. Official documentation

- MDN Web Docs home: https://developer.mozilla.org/
- HTML elements reference (MDN): https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements
- Structuring documents (MDN Learn): https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Structuring_content/Structuring_documents
- CSS reference (MDN): https://developer.mozilla.org/en-US/docs/Web/CSS
- JavaScript reference (MDN): https://developer.mozilla.org/en-US/docs/Web/JavaScript
- WCAG 2.2, the current W3C Recommendation: https://www.w3.org/TR/WCAG22/
- WAI standards and guidelines overview: https://www.w3.org/WAI/standards-guidelines/wcag/

## 3. Supported languages and technologies

- HTML, the current WHATWG living standard, documented by MDN.
- CSS, including custom properties, cascade layers, flexbox, grid, and container queries, all documented on MDN.
- JavaScript (ECMAScript) in the browser, including ES modules loaded with `<script type="module">`.
- Web platform APIs as needed (Fetch, Intersection Observer, and friends), each checked against MDN for support before use.
- No transpiler, bundler, or runtime is required. Tools may be added for convenience; the site must not depend on them to be correct.

## 4. Project structure

No standard mandates a folder layout. The structure below is this repository's convention for vanilla projects; it is a working agreement, not a platform requirement, and the delivery notes should say so.

```text
my-site/
  index.html             Home page
  about/
    index.html           /about (folder per page keeps URLs clean on any host)
  services/
    index.html
  contact/
    index.html
  404.html               Error page, served by the host's configuration
  css/
    tokens.css           Design tokens as custom properties
    base.css             Reset, elements, typography
    layout.css           Page structure and grid
    components.css       Component styles, organized by cascade layer
    pages.css            Page-specific styles, kept small
  js/
    main.js              Entry module: imports and initializes the rest
    nav.js               Navigation behavior
    forms.js             Form validation and submission states
  assets/
    fonts/               Self-hosted fonts with @font-face
    img/                 Optimized images, sized for their slots
    icons/               SVG icons, inlined or as a sprite
  robots.txt
  sitemap.xml
  site.webmanifest
  favicon.ico
```

Rules that matter more than the folders: every page is a complete HTML document that reads correctly with CSS and JavaScript disabled, CSS and JS are separate files (not inline blocks), and asset file names describe content, not appearance (`roastery-interior.jpg`, not `img-final-2.jpg`).

## 5. Requirements

### Mandatory

These come from the HTML standard and WCAG 2.2, not from taste:

- Every document starts with `<!doctype html>`, declares its language (`<html lang="en">`), and has a unique, descriptive `<title>`.
- Use the semantic element for the job: `header`, `nav`, `main`, `article`, `section`, `aside`, `footer`, `figure` with `figcaption`, `time` with a machine-readable `datetime`. MDN is explicit that `<main>` appears only once per page and sits directly inside `<body>`.
- Headings form an outline: one `h1` per page, levels in order, no level chosen for its font size. Size comes from CSS.
- Every image that carries information has alt text; decorative images have empty alt (`alt=""`) so assistive technology skips them.
- Every form control has a programmatically associated label. Placeholder text is not a label.
- Text and interactive elements meet WCAG 2.2 AA contrast, focus is visible and not obscured, and everything operable by pointer is operable by keyboard. WCAG 2.2 is the current W3C Recommendation; AA is the level this repository builds to.
- The page must be usable with JavaScript disabled for all core content and navigation. JavaScript enhances; it does not gate the content.

### Recommended

- Write CSS with cascade layers (`@layer`) so order is explicit: tokens, base, layout, components, utilities, in that order or your documented equivalent.
- Keep all design tokens as custom properties in one file, mapped from `design-system/tokens/`.
- Load JavaScript as ES modules. Module scripts are deferred by default, execute in order, and keep scope clean without a bundler.
- Self-host fonts with `font-display: swap`, subset where the license allows, and preload only the one or two files the first viewport needs.
- Use `loading="lazy"` and `decoding="async"` on below-the-fold images, and explicit `width` and `height` (or `aspect-ratio`) on every image to prevent layout shift.
- Add a `<meta name="description">` and social sharing tags per page, written by a human for that page.
- Validate the HTML (W3C validator) and keep the error count at zero before delivery.

### Optional

- A build step (minification, image pipelines, a static site generator) when the project outgrows hand maintenance. Adding one is a project decision recorded in the decision log, not a default.
- Web components (custom elements) for a repeated interactive widget that must carry its own behavior.
- A service worker for offline support, when the audience genuinely benefits.
- Structured data (JSON-LD) for articles, products, local businesses, and other types search engines document.

## 6. Component and template architecture

There are no components in the framework sense. There are patterns, kept consistent by discipline:

- A component is a named HTML structure plus its CSS class contract plus, where needed, one JS module that enhances it. Example: the site header is the same markup block on every page, styled by `.site-header`, with `nav.js` adding the mobile menu behavior.
- Class naming follows one documented scheme (the design system uses BEM-style names: block, element, modifier). The scheme matters less than its consistency; mixed schemes read as multiple authors who never met.
- Reuse is copy-and-adapt at authoring time. When the same block changes, it changes in every file. Past roughly twenty pages, that cost is the signal to adopt templating or a generator (see section 1).
- Progressive enhancement is the layering rule: HTML delivers content and function, CSS delivers layout and identity, JavaScript delivers convenience. Test each layer by disabling the next one.

## 7. Styling conventions

- Tokens first: color, type scale, spacing, radius, and shadow are custom properties in `tokens.css`. Component CSS references variables, never raw values, so a rebrand edits one file.
- Layout with grid for page structure and flexbox for component internals. Floats and absolute positioning are for specific effects, not structure.
- Responsive design is fluid first: flexible grids, `clamp()` for type that scales, and media or container queries at the token breakpoints where the design actually changes. A page should not need a breakpoint for every device width ever sold.
- Respect `prefers-reduced-motion` in a global rule that stills non-essential animation, and `prefers-color-scheme` only when the project ships a dark scheme on purpose.
- Print is a stylesheet too for content sites: articles and invoices should print legibly. One `@media print` block is cheap insurance.

## 8. Content management and dynamic content

There is none built in, and pretending otherwise is how vanilla projects rot. The honest options, chosen in Phase 6:

- **Hand-edited HTML.** Viable when the developer is the maintainer and changes are infrequent.
- **A generator or CMS in front.** A static site generator, or a headless CMS that publishes files or feeds a small build, produces the same plain output with an editing workflow attached. The delivered site stays vanilla; the authoring does not have to be.
- **Small dynamic features** (search, filtering of a local dataset, form handling) are plain JavaScript and a form endpoint or serverless function. Anything larger is a signal to revisit the platform choice.

Dynamic content loaded by JavaScript must still leave the page complete without it, per the mandatory rules: render the essential content in HTML, and let scripts improve it.

## 9. Ecommerce functionality

Vanilla HTML has no cart, checkout, or payments, and building payment handling by hand is out of the question. The workable patterns are a hosted checkout or payment links from a payment provider, an embeddable buy button or storefront widget from a commerce platform, or a full commerce platform for the shop section with the vanilla site around it. If the shop is the business, Phase 6 should choose a commerce platform and this module should not be stretched to cover it.

## 10. Responsive, SEO, accessibility, performance, and security notes

- **Responsive.** There is no framework grid to lean on, which is the point and the risk. Every layout is yours: test each template at small, medium, and large widths, and at 200 percent zoom, which is a WCAG requirement and a real user setting.
- **SEO.** Complete server-rendered (here, file-rendered) HTML, semantic structure, descriptive titles and descriptions, a maintained `sitemap.xml`, and an honest `robots.txt`. Nothing about vanilla holds SEO back; neglect does.
- **Accessibility.** WCAG 2.2 AA is the target standard. Semantic landmarks, a logical heading outline, visible focus, keyboard-operable menus and dialogs, sufficient contrast, and targets large enough to hit. Use native elements before reaching for ARIA: a `<button>` is accessible by default, a clickable `<div>` is a project.
- **Performance.** The budget is whatever you write. Keep total page weight deliberate: optimized images in modern formats with fallbacks where needed, subset fonts, no JavaScript libraries for jobs a few lines of platform API do, and CSS split so a page does not download the whole site's styles for one template if the project is large.
- **Security.** Static files have a small attack surface, and it is mostly the form endpoint and any third-party script. Load third-party scripts sparingly and with subresource integrity where the provider supports it, set a Content Security Policy at the host, and never place keys or tokens in client-side code. User input displayed back into a page must be escaped; prefer `textContent` over `innerHTML` in your own scripts.

## 11. Build and deployment processes

There is no required build. The workflow is:

1. Author and edit the files directly.
2. Validate: HTML validator, a link check, and the repository's own checks (`scripts/check_all.py`).
3. Preview by serving the folder with any static server (for example `python3 -m http.server`) rather than opening files from disk, so paths and the 404 page behave as they will in production.
4. Deploy by copying the folder to the host: SFTP, the host's file manager, or a git-based static host. The host must be configured to serve `404.html` for missing paths and to send sensible cache headers for fingerprinted or versioned assets.
5. If a build step was adopted (section 5, optional), it runs before step 4 and its output folder is what deploys.

## 12. Platform-specific restrictions and gotchas

- The browser is the runtime and it is not one runtime. Test in at least one Chromium browser, Firefox, and Safari. MDN's browser compatibility tables are the reference when a feature's support is in doubt; use feature detection (`@supports` in CSS, capability checks in JS) rather than browser sniffing.
- Relative paths break silently when pages move between folder depths. The folder-per-page structure plus root-relative paths for shared assets prevents most of it.
- Without components, global CSS is global. A generic class name (`.title`, `.box`) will collide eventually; the naming scheme in section 6 exists because of this.
- Caching works against you on hosts without fingerprinting: version CSS and JS file names or query strings on release, or visitors will run last month's styles against today's markup.
- Forms need somewhere to go. A static host cannot process a submission; agree the form service or endpoint in Phase 6, not at launch.
- Copy-paste drift is the maintenance failure mode. When a shared block changes, grep the whole site for it and change every instance, then note the sweep in the project log.

## 13. Delivery checklist

- [ ] Every page validates as HTML with zero errors and has a unique title and meta description.
- [ ] Semantic structure checked page by page: landmarks present, one `h1`, headings in order, one `<main>`.
- [ ] All content and navigation work with JavaScript disabled; all interactive features work with a keyboard alone.
- [ ] WCAG 2.2 AA pass recorded: contrast, focus visibility, labels, alt text, target sizes, reduced motion.
- [ ] Tokens live in one CSS file; no raw color or spacing values scattered through component styles.
- [ ] Images optimized, dimensioned, and lazy-loaded below the fold; fonts self-hosted with `font-display: swap`.
- [ ] Every page checked at small, medium, and large widths, at 200 percent zoom, and in Chromium, Firefox, and Safari.
- [ ] `404.html` exists and the host serves it; `robots.txt` and `sitemap.xml` are current.
- [ ] Forms submit to the agreed endpoint and the failure state is visible and tested.
- [ ] No third-party script without a named reason; no keys or tokens in client code.
- [ ] Cache strategy for CSS and JS agreed with the host so updates reach visitors.
- [ ] Handover note states plainly that there is no CMS, and documents how content gets edited.
- [ ] QA gate from `qa/` passed and recorded in the project folder.

---

Last verified: 2026-12-06

Sources used:
- MDN, HTML elements reference: https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements
- MDN Learn, Structuring documents: https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Structuring_content/Structuring_documents
- MDN, CSS reference: https://developer.mozilla.org/en-US/docs/Web/CSS
- MDN, JavaScript reference: https://developer.mozilla.org/en-US/docs/Web/JavaScript
- W3C, Web Content Accessibility Guidelines (WCAG) 2.2: https://www.w3.org/TR/WCAG22/
- W3C WAI, WCAG standards overview: https://www.w3.org/WAI/standards-guidelines/wcag/
