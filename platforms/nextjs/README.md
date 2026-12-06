# Next.js

This module covers Next.js 16, the current major version, with the App Router. Where 15 differs in a way that matters for existing projects, it is noted.

## 1. What it is, and when to choose it

Next.js is an open-source React framework maintained by Vercel. It renders pages on the server or at build time, routes by file system, and includes server-side code (Route Handlers) in the same project. It is a framework you host and operate, not a managed website product: there is no visual editor and no built-in CMS.

Phase 6 decides on content management needs, commerce requirements, who maintains the site, integrations, and budget, in that order. Against those criteria:

**Choose Next.js when:**

- The team works in React and TypeScript and will maintain the site as software.
- Pages mix static content with per-request data: logged-in views, personalized dashboards, search-driven catalogs.
- SEO matters on pages whose content changes often, and server rendering or static generation per route is worth controlling precisely.
- The project needs its own API endpoints in the same codebase (form handling, webhooks, integrations).

**Do not choose Next.js when:**

- The maintainer is a non-technical client who expects to edit pages visually. Next.js has no editor; content changes go through a CMS you add or through a developer.
- The site is a straightforward content site with little interactivity. Astro or plain HTML will cost less to build, host, and keep fast.
- There is no budget or skill for operating a Node.js server (or a platform account that runs one). A purely static export exists, but at that point the framework is mostly overhead.
- The project is really a WordPress-shaped problem: plugins, an admin the client already knows, cheap shared hosting.

## 2. Official documentation

- Documentation home: https://nextjs.org/docs
- Getting Started, Installation (system requirements, create-next-app): https://nextjs.org/docs/app/getting-started/installation
- Getting Started, Project Structure: https://nextjs.org/docs/app/getting-started/project-structure
- App Router documentation: https://nextjs.org/docs/app
- Upgrading to Version 16: https://nextjs.org/docs/app/guides/upgrading/version-16

## 3. Supported languages and technologies

- React 19.2 (the version Next.js 16 builds against) with JSX.
- TypeScript (5.1 or later for Next.js 16) or JavaScript. `create-next-app` offers TypeScript by default.
- CSS: global stylesheets, CSS Modules, and Tailwind CSS, which `create-next-app` can configure during setup. PostCSS underlies the Tailwind setup.
- Node.js runtime for server features; the framework also supports static export for plain hosting.
- Turbopack is the default bundler for `next dev` and `next build` in version 16. Webpack remains available as an opt-out per command.

## 4. Project structure

The structure `create-next-app` generates, with the App Router and no `src/` directory (the generator offers `src/` as an option; pick one convention per project and keep it):

```text
my-app/
  app/                   App Router: routes live here
    layout.tsx           Root layout. Required.
    page.tsx             Home page (/)
    globals.css          Global stylesheet
    about/
      page.tsx           /about
    blog/
      [slug]/
        page.tsx         Dynamic route
    api/
      contact/
        route.ts         Route Handler for /api/contact
  components/            Shared components (project convention)
  public/                Static files served as-is (images, fonts, favicon)
  next.config.ts         Next.js configuration
  tsconfig.json          TypeScript configuration
  eslint.config.mjs      ESLint configuration
  postcss.config.mjs     PostCSS configuration (when Tailwind is used)
  package.json
```

Conventions that are the framework's, not taste: the `app` folder defines routes, `layout.tsx` and `page.tsx` are special filenames, files in `public` are served from the site root, and configuration lives in `next.config.*` at the project root.

## 5. Requirements

### Mandatory

- Node.js 20.9 or later for Next.js 16. Node 18 is not supported. TypeScript projects need TypeScript 5.1 or later.
- The root layout (`app/layout.tsx`) must exist and must render the `<html>` and `<body>` tags. It is the one layout that cannot be omitted.
- A route exists only when a `page.tsx` (or `route.ts`) file defines it. Folders alone do not create pages.
- Server-side secrets stay on the server. Anything prefixed for client exposure in environment variables is public by design; treat it that way.
- Production runs come from `next build` output. Do not ship the dev server.

### Recommended

- Scaffold with `create-next-app` and accept its TypeScript, ESLint, and App Router defaults unless the project has a stated reason not to.
- Use the App Router for new projects. The Pages Router still works, and the docs advise using one router per project to avoid confusion.
- Use `next/image` for images and `next/font` for fonts instead of hand-written tags, so sizing, formats, and font loading are handled by the framework.
- Keep components as Server Components by default. Add the `use client` directive only to the smallest subtree that needs browser interactivity.
- Define metadata through the Metadata API (a static `metadata` export or `generateMetadata`) rather than hand-writing head tags per page.
- Pin the Node.js version in CI and in the deploy environment to the same release used in development.

### Optional

- A `src/` directory to separate application code from configuration files.
- Static export (`output: 'export'`) for sites with no server features, hosted as plain files.
- Route Handlers for APIs and webhooks, where the project needs them.
- MDX support for content written as Markdown with components.
- Internationalization routing, where the project genuinely serves multiple locales.

## 6. Component and template architecture

The App Router composes a page from nested layouts and a page component:

- A **layout** wraps its segment and everything below it. Layouts nest: the root layout carries the document shell and global navigation; a section layout can add a sidebar or a local header. Layouts preserve state on navigation and do not re-render wholesale.
- A **page** is the leaf component for a route. It receives `params` and `searchParams`, which are asynchronous in current versions and must be awaited.
- **Server Components** are the default. They run on the server, can read data directly, and ship no JavaScript for themselves. **Client Components** (marked `use client`) run in the browser and form the interactive islands of the page. The boundary is per file: a Server Component can render a Client Component, not the reverse for imports of server-only code.
- Special files add behavior per segment: `loading.tsx` for a loading state, `error.tsx` for an error boundary, `not-found.tsx` for 404 handling, and `route.ts` for an HTTP endpoint instead of a page.
- Data flows down as props. Fetch in the Server Component that needs the data, close to where it is rendered.

## 7. Styling conventions

- One global stylesheet, imported in the root layout, holds the design tokens as CSS custom properties plus base element styles. This repository's token system maps directly onto custom properties.
- Component-scoped styles use CSS Modules (`.module.css`) or Tailwind utility classes, per the project's chosen convention. Do not mix both systems on the same component.
- If Tailwind is used, the theme extension is where project tokens belong; arbitrary values scattered through markup are how a design system quietly stops existing.
- Class names and file organization follow the design system in `design-system/`, not the framework. Next.js has opinions about routes, not about your CSS.

## 8. Content management and dynamic content

Next.js ships no CMS and no content model. Content comes from one of three routes, chosen in Phase 6 and recorded in the decision log:

- **Files in the repo.** Markdown or MDX rendered at build time. Right for developer-maintained sites and documentation.
- **A headless CMS.** Fetched at build time for static pages or per request for dynamic ones. This is the standard answer when a client edits content.
- **A database or external API.** Read in Server Components or Route Handlers.

Rendering is decided per route: static generation for content that changes at build time, server rendering for per-request data, and time-based or on-demand revalidation for content in between. State the choice per route in the project notes; the framework's caching defaults have changed between major versions, so never rely on remembered behavior. Version 16 makes caching explicit through its Cache Components model; read the caching documentation for the version you ship.

## 9. Ecommerce functionality

There is no built-in commerce. A Next.js store is an integration project: a commerce backend or payment provider supplies catalog, cart, and checkout, and Next.js renders the storefront and hosts the glue code. Webhooks from the provider land in Route Handlers. Checkout should be hosted by the payment provider unless the team is prepared to own payment compliance. Budget for this honestly in Phase 6: if the client needs a standard shop with an admin they can run, Shopify is usually the correct platform and Next.js is not.

## 10. Responsive, SEO, accessibility, performance, and security notes

- **Responsive.** Nothing in the framework lays out a page. Responsive behavior comes from your CSS and from checking every template at the token breakpoints, per Phase 9.
- **SEO.** Use the Metadata API for titles, descriptions, and social cards, and the file conventions for `sitemap.xml` and `robots.txt` generation. Server-rendered and static pages give crawlers real HTML; pages that fetch everything in the browser give them a shell.
- **Accessibility.** React renders whatever semantics you write. Use real buttons and links, label form controls, manage focus on route changes and in dialogs, and test keyboard paths. The framework provides no guardrails here.
- **Performance.** Turbopack builds are fast; page weight is your problem. `next/image` handles responsive sizes and modern formats, `next/font` removes layout shift from font loading, and Server Components keep component code off the client. Audit what each Client Component pulls in; hydration cost is the usual failure.
- **Security.** Validate and sanitize input in Route Handlers and server actions; never trust data because it came from your own form. Keep secrets in server-only environment variables and out of client bundles. Keep Next.js patched: Vercel publishes security fixes in scheduled monthly releases, with out-of-band updates for critical issues.

## 11. Build and deployment processes

```bash
npx create-next-app@latest   # scaffold
npm run dev                  # development server on localhost:3000
npm run build                # production build (type-checks and prerenders)
npm run start                # run the production build on Node.js
```

Deployment options, all documented by the project:

- A Node.js host running `next start` behind a reverse proxy.
- A platform that runs Next.js natively, such as Vercel.
- A static export, when the project uses no server features, deployed to any file host.

The build prints a route table showing which routes are static and which are dynamic. Read it before every release; an unexpectedly dynamic route is a hosting cost and a caching bug.

## 12. Platform-specific restrictions and gotchas

- In Next.js 16, a custom webpack configuration makes `next build` fail on purpose, because Turbopack is the default. Migrate the configuration to Turbopack options or opt out per command with `next build --webpack`.
- `middleware.ts` was renamed to `proxy.ts` in version 16, and the Edge runtime is not supported there. Upgraded projects need the rename.
- Synchronous access to `params`, `searchParams`, `cookies()`, and `headers()` was removed. These are promises now; code that reads them synchronously breaks.
- `next lint` is gone. Linting runs through the ESLint CLI with the flat config the generator writes.
- The `app` and `pages` routers can coexist, with `app` taking priority, which is a reliable way to confuse a team. One router per project.
- Every dependency of a Client Component ships to the browser, including the ones you imported for one small helper. Watch bundle reports after adding libraries.

## 13. Delivery checklist

- [ ] Node.js version in development, CI, and production all at 20.9 or later, and recorded in the project.
- [ ] `npm run build` passes clean, and the route table matches the intended static and dynamic split.
- [ ] Root layout renders the document shell, global styles, and font loading; no page ships its own `<html>` or `<body>`.
- [ ] Metadata set per route through the Metadata API, including social cards; sitemap and robots in place.
- [ ] Images through `next/image` with real dimensions or fill behavior decided per use; fonts through `next/font`.
- [ ] Client Components are the minority and each one earns its JavaScript; bundle reviewed.
- [ ] Every form and Route Handler validates input and handles failure visibly.
- [ ] No secrets in client-visible environment variables; server-only values confirmed absent from the client bundle.
- [ ] Every page checked at small, medium, and large widths; keyboard path through navigation, forms, and dialogs tested.
- [ ] Error and not-found pages exist and look like the site, not the framework default.
- [ ] Content source (files, CMS, or API) documented, with who can edit what after handover.
- [ ] QA gate from `qa/` passed and recorded in the project folder.

---

Last verified: 2026-12-06

Sources used:
- Next.js documentation: https://nextjs.org/docs
- Next.js, Getting Started: Installation: https://nextjs.org/docs/app/getting-started/installation
- Next.js, Getting Started: Project Structure: https://nextjs.org/docs/app/getting-started/project-structure
- Next.js, Upgrading: Version 16: https://nextjs.org/docs/app/guides/upgrading/version-16
