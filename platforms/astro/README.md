# Astro

## 1. What it is, and when to choose it

Astro is an open-source web framework for content-driven websites: marketing sites, blogs, documentation, portfolios, editorial sites. Its defining decision is that pages render to HTML and ship zero JavaScript to the browser by default. Interactivity is added per component, as isolated islands, only where a page actually needs it.

Phase 6 decides on content management needs, commerce requirements, who maintains the site, integrations, and budget, in that order. Against those criteria:

**Choose Astro when:**

- The site is mostly content and reading: pages, articles, listings, documentation. This is the case Astro is built for.
- Performance on modest hosting and modest devices matters, and the team wants the framework to help rather than hinder.
- The content can live as files in the repository, edited by the team or generated at build time from an external source.
- A few components need a UI framework (a configurator, a filterable catalog) but the site as a whole does not. Astro hosts React, Vue, Svelte, and other framework components side by side as islands.

**Do not choose Astro when:**

- The product is an application first: dense client-side state, real-time interfaces, app-like routing everywhere. Next.js or Nuxt will fit better.
- The maintainer is a non-technical client who needs a visual editor and a login. Astro has no admin interface; pair it with a headless CMS or choose a platform that has one.
- Most pages need per-request, per-user rendering. Astro can render on demand with an adapter, but a site that is dynamic everywhere gives up the static advantage that justifies choosing it.

## 2. Official documentation

- Documentation home: https://docs.astro.build/
- Install and set up Astro (prerequisites, create astro, manual setup): https://docs.astro.build/en/install-and-setup/
- Guides referenced throughout this module live in the same docs: project structure, components, layouts, content collections, client directives and islands, endpoints, on-demand rendering and adapters, and the deploy guides per hosting platform.

## 3. Supported languages and technologies

- `.astro` components: an HTML-like template with a JavaScript or TypeScript component script in the frontmatter (between `---` fences) that runs at build time or on the server.
- HTML, CSS, and JavaScript or TypeScript as the base languages.
- Markdown and MDX for content, including content collections with typed schemas.
- UI framework components through official integrations, including React, Vue, Svelte, Solid, and Preact, mixed freely in one project.
- Vite underlies the build tooling and dev server.
- TypeScript is supported out of the box; `astro check` type-checks the project, including content collection schemas.

## 4. Project structure

```text
my-site/
  astro.config.mjs       Configuration: integrations, adapter, site URL
  package.json
  tsconfig.json
  public/                Files copied to the output untouched (robots.txt, favicons)
  src/
    pages/               Routes. Required. Each file becomes a page or endpoint.
      index.astro        /
      about.astro        /about
      blog/
        [slug].astro     Dynamic route
    layouts/             Page shells shared across pages (convention)
      BaseLayout.astro
    components/          Reusable components (convention)
    content/             Content collection entries (Markdown, MDX, data files)
    content.config.ts    Content collection definitions and schemas
    styles/              Shared stylesheets (convention)
  dist/                  Build output (generated, not committed)
```

Only `src/pages/` is structurally required by the framework; the other `src/` folders are documented conventions that tooling and teammates rely on. Files in `public/` are copied to the root of the output exactly as they are, which is why processed assets do not belong there.

## 5. Requirements

### Mandatory

- Node.js `v22.23.4` or higher, per the current installation documentation. Odd-numbered Node.js releases (such as v23) are not supported. Check `node -v` before scaffolding, and pin the same version in CI; recent Astro releases have raised the minimum within the 22.x line, so an older 22.x in CI can fail after a routine upgrade.
- Routes come from files in `src/pages/`. A page that is not in that directory does not exist.
- Dynamic routes in static mode must export `getStaticPaths()` so the build knows which pages to generate.
- Any route that opts out of prerendering (`export const prerender = false`) requires a server adapter configured in `astro.config.mjs`. Without one, the build fails.
- Content collections are defined in `src/content.config.ts`. Entries that fail the schema fail the build; that is the point of the schema.

### Recommended

- Scaffold with `npm create astro@latest` and start from an official starter or theme rather than a hand-rolled setup.
- Default to static output. Opt individual routes into on-demand rendering only when they read request-time data.
- Hydrate islands with the latest client directive that still works: prefer `client:visible` or `client:idle` over `client:load` for anything below the first viewport or not needed at once.
- Keep content in collections with schemas from the first post, not after the fiftieth. Retrofitting schemas is miserable.
- Use Astro's image handling (`astro:assets`) for images in `src/` so sizes and formats are generated at build time. Reserve `public/` for files that must keep an exact name and URL.
- Run `astro check` in CI alongside the build.

### Optional

- UI framework integrations, only for components that need them.
- MDX integration, when content needs components inside prose.
- A server adapter (Node, Vercel, Netlify, Cloudflare, and others documented in the deploy guides), when some routes render on demand.
- Server islands (`server:defer`) for a personalized fragment inside an otherwise static page.
- View transitions through the built-in router support, when the design calls for page-to-page continuity.

## 6. Component and template architecture

An `.astro` component has two parts: the frontmatter script, which runs on the server or at build time and never ships to the browser, and the template below it, which is HTML with expressions and slots.

- **Pages** live in `src/pages/` and decide their own rendering mode.
- **Layouts** are ordinary components that wrap pages through a `<slot />`. One base layout carries the document head, header, and footer; narrower layouts add section structure.
- **Components** render to static HTML by default. A framework component placed in a page also renders to HTML unless it carries a client directive.
- **Islands** are framework components with a `client:*` directive. The directive is the contract: `client:load` hydrates immediately, `client:idle` when the browser is free, `client:visible` when scrolled into view, `client:media` when a media query matches, and `client:only` skips server rendering entirely.
- **Endpoints** are `.js` or `.ts` files in `src/pages/` that export HTTP method handlers, for form posts, feeds, and small APIs.

The architectural discipline is a budget: every island is JavaScript the visitor downloads and runs. Design reviews should ask of each island why it exists, the same question the removal test asks of decoration.

## 7. Styling conventions

- Styles written inside an `.astro` component are scoped to that component by default. Global styles belong in a shared stylesheet imported by the base layout.
- Design tokens live as CSS custom properties in the global stylesheet, per `design-system/tokens/`. Components consume tokens; they do not invent values.
- Astro does not require a CSS framework. If the project uses Tailwind, it goes through the documented integration; if it uses plain CSS, keep the token and layer structure from the design system.
- Because most pages ship no JavaScript, do not design interactions that need a framework to fix layout after load. The HTML the build emits is the layout.

## 8. Content management and dynamic content

Content has three documented routes:

- **Content collections.** Markdown, MDX, or data files in `src/content/`, typed by schemas in `src/content.config.ts`, queried with `getCollection()` and `getEntry()`. Frontmatter errors fail the build, which is the closest thing to an editor-proof content model a file-based system gets.
- **Pages as files.** Small sites can keep content directly in `.astro` pages. Fine at five pages, a liability at fifty.
- **External sources.** Data fetched at build time from a headless CMS or API and rendered statically, or fetched per request on routes that opt out of prerendering.

There is no built-in editor or admin. If the client edits content, Phase 6 must name the tool they will use (a headless CMS, or the repository itself with a git-based editor) and the decision log must record it.

## 9. Ecommerce functionality

Astro has no built-in commerce: no cart, no checkout, no product model. The workable patterns are:

- A static catalog generated at build time from product data, with purchase handled by a hosted checkout or a commerce platform's buy buttons and cart.
- A dedicated commerce backend or platform behind the content site, with Astro as the storefront layer.

If the shop is the site, rather than a section of it, choose a commerce platform in Phase 6 instead of assembling one here.

## 10. Responsive, SEO, accessibility, performance, and security notes

- **Responsive.** Layout is CSS you write; Astro adds nothing and hides nothing. Check every template at the token breakpoints. Islands must not change layout when they hydrate, or the page will visibly rearrange itself.
- **SEO.** Static HTML is the strong suit: crawlers get complete pages. Set titles and descriptions per page in the layout props, generate the sitemap with the documented sitemap integration, and keep canonical URLs honest.
- **Accessibility.** Semantic HTML is the default output of `.astro` templates, which helps. Islands are the risk: a hydrated widget must still be keyboard operable and correctly labeled, and content must be complete and readable before hydration, because some visitors get the unhydrated page.
- **Performance.** The framework's contribution is absence: no JavaScript unless an island asks for it. Protect that advantage. Audit the built output; a page with no islands should ship no component JavaScript at all.
- **Security.** A static site has almost no server surface. On-demand routes and endpoints are the surface: validate input in endpoints, keep secrets in environment configuration rather than frontmatter, and treat anything rendered from external data as untrusted.

## 11. Build and deployment processes

```bash
npm create astro@latest   # scaffold
npm run dev               # development server
npm run build             # build to dist/
npm run preview           # preview the production build locally
npx astro check           # type and content checks
```

Static output in `dist/` deploys to any static host or CDN by copying files; the official deploy guides cover the common hosts. With an adapter configured, the build produces a server bundle for the target platform instead, and the adapter's documentation governs how it runs.

## 12. Platform-specific restrictions and gotchas

- A framework component without a client directive renders to HTML and its event handlers never run. This is the most common first-week bug, and it fails silently.
- The content configuration file is `src/content.config.ts`. Older projects and older tutorials use a legacy location inside `src/content/`; current Astro does not read it there.
- `public/` files are not processed, fingerprinted, or optimized. Putting the hero image there gives up the image pipeline.
- Raising the Node.js minimum has happened within the 22.x line between Astro releases. An unpinned CI image is a future failed build.
- Hydration timing is a design decision, not a detail. `client:load` on every island quietly converts a zero-JavaScript page into a full application bundle.
- On-demand rendering is per route, and one route opting out does not make its neighbors dynamic. Keep a list of which routes are dynamic and why; it is a hosting cost list as much as a technical one.

## 13. Delivery checklist

- [ ] Node.js version recorded and pinned in CI; `npm run build` and `astro check` both pass.
- [ ] Every route's rendering mode (static or on-demand) listed, with a reason for each on-demand route.
- [ ] Adapter configured if any route renders on demand; deploy target matches the adapter.
- [ ] Content collections defined with schemas; a deliberately broken frontmatter entry fails the build in testing.
- [ ] Each island has a named reason and the laziest workable client directive; pages without islands ship no component JavaScript.
- [ ] Images in `src/` go through the image pipeline; `public/` holds only files that need exact URLs.
- [ ] Titles, descriptions, sitemap, and robots in place; canonical site URL set in configuration.
- [ ] Every page checked at small, medium, and large widths, including the unhydrated state of island pages.
- [ ] Keyboard path through navigation and every island widget tested.
- [ ] Endpoints validate input; no secrets in frontmatter, templates, or the repository.
- [ ] Content editing route for the client documented: who edits, in what tool, and how changes reach the site.
- [ ] QA gate from `qa/` passed and recorded in the project folder.

---

Last verified: 2026-12-06

Sources used:
- Astro documentation: https://docs.astro.build/
- Astro, Install and set up Astro: https://docs.astro.build/en/install-and-setup/
