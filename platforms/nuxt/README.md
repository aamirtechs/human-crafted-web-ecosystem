# Nuxt

This module covers the current Nuxt documented at nuxt.com (the v5 documentation line). The directory structure described here is the convention introduced with Nuxt 4, where the application code lives in an `app/` directory; projects on Nuxt 3 keep the same directories at the project root instead.

## 1. What it is, and when to choose it

Nuxt is an open-source full-stack framework built on Vue. It provides file-based routing, server-side rendering, automatic code splitting, a server engine (Nitro) that runs the same build on Node.js hosts, serverless platforms, and the edge, and a module system that wires in common tooling. Like Next.js, it is software you host and operate. There is no visual editor and no built-in CMS.

Phase 6 decides on content management needs, commerce requirements, who maintains the site, integrations, and budget, in that order. Against those criteria:

**Choose Nuxt when:**

- The team works in Vue and TypeScript and will maintain the site as software.
- The site needs server rendering for SEO or first-load speed, with the option to prerender some or all routes.
- The project benefits from conventions over configuration: routing, component registration, and data fetching decided by directory structure rather than wiring.
- One codebase should serve the pages and the API endpoints behind them.

**Do not choose Nuxt when:**

- The team is a React team. Next.js is the same shape of tool in their language.
- The maintainer is a non-technical client expecting an editor. Nuxt has none; content editing needs a module, a headless CMS, or a developer.
- The site is a small content site with little dynamic behavior. Astro or plain HTML will be cheaper to run and faster by default.
- Nobody will own the Node.js (or equivalent) runtime in production. The build output is a server; someone has to run it, unless the project is fully prerendered.

## 2. Official documentation

- Documentation home: https://nuxt.com/docs
- Getting Started, Installation (prerequisites, project creation): https://nuxt.com/docs/5.x/getting-started/installation
- The same documentation covers the directory structure, configuration, data fetching, SEO, and deployment guides this module summarizes. Read the pages for the version you ship; Nuxt's conventions have moved between major versions.

## 3. Supported languages and technologies

- Vue 3 single-file components (`.vue`) with the Composition API.
- TypeScript throughout, or JavaScript. The starter and documentation are TypeScript-first.
- Nitro, the server engine, for API routes, server middleware, and deployment presets.
- Vite as the build tool.
- CSS, with preprocessors and frameworks such as Tailwind added as modules or plain dependencies.
- Nuxt modules: first-party and community packages that register components, composables, server routes, and configuration (content, image, and testing modules are common examples).

## 4. Project structure

```text
my-app/
  nuxt.config.ts         Framework configuration: modules, runtime config, CSS
  package.json
  tsconfig.json
  app/                   Application source (the default srcDir)
    app.vue              Root component
    app.config.ts        App-level configuration, exposed to the client
    pages/               File-based routes
      index.vue          /
      about.vue          /about
      blog/
        [slug].vue       Dynamic route
    layouts/             Page layouts
      default.vue
    components/          Auto-imported components
    composables/         Auto-imported composables
    middleware/          Route middleware
    plugins/             Plugins that run at app startup
    assets/              Assets processed by the build (CSS, images, fonts)
  server/                Server code, kept outside app/
    api/                 API endpoints, e.g. server/api/contact.post.ts
    middleware/          Server middleware
  public/                Static files served as-is
  shared/                Code shared between app and server (per docs)
  .nuxt/                 Generated types and build cache (not committed)
  .output/               Production build output (not committed)
```

The directories are the framework's conventions: Nuxt scans them and wires what it finds. Files outside these conventions are just files, and code placed in the wrong directory silently does nothing.

## 5. Requirements

### Mandatory

- Node.js `22.x` or newer, per the current installation documentation, which recommends the active LTS release.
- `nuxt.config.ts` at the project root. It is where modules, global CSS, and runtime configuration are declared.
- Pages must live in `app/pages/` to become routes. The root component is `app/app.vue`.
- Server endpoints must live under `server/`. Code in `app/` ships to the client unless it is server-only by construction; secrets do not belong there.
- Private runtime configuration stays private: values under `runtimeConfig` are server-only unless placed under its `public` key, which sends them to every visitor's browser.

### Recommended

- Scaffold with `npm create nuxt@latest` and keep the generated structure rather than rearranging it.
- Use TypeScript. The framework generates types for routes, configuration, and auto-imports, and most of the safety Nuxt offers depends on them.
- Fetch data with the framework's composables (`useFetch`, `useAsyncData`) so server rendering, hydration, and caching agree with each other. Raw client-side fetching in a server-rendered page causes mismatches and double work.
- Set page metadata with `useSeoMeta` or `useHead` in the page or layout that owns it.
- Prefer modules from the official module directory over hand-wiring the same integration.
- Pin the Node.js version in CI and production to the version used in development.

### Optional

- Full static generation (`nuxi generate`) for sites whose routes can all be prerendered, hosted as plain files.
- The `@nuxt/content` module, when content should live as files with a query API.
- Hybrid rendering: per-route rules that mix prerendering, server rendering, and client rendering in one project.
- Nuxt DevTools during development for inspecting routes, components, and payloads.

## 6. Component and template architecture

- **Pages** are Vue components in `app/pages/`. The file path is the route; `[slug].vue` is a dynamic segment.
- **Layouts** in `app/layouts/` wrap pages through a `<slot />`. `default.vue` applies everywhere unless a page names another layout. Layouts carry the header, footer, and navigation.
- **Components** in `app/components/` are auto-imported: the file name becomes the component name, and no import statement or registration is needed. Path prefixing applies, so `components/base/Button.vue` is used as `<BaseButton />` by default.
- **Composables** in `app/composables/` are auto-imported the same way, which is where shared stateful logic and data helpers belong.
- **Server routes** in `server/api/` are files named by method (`contact.post.ts`, `products.get.ts`) exporting a handler. They run on Nitro and never ship to the browser.
- **Route middleware** in `app/middleware/` runs before navigation, for guards and redirects; named middleware is applied per page, global middleware runs everywhere.

Auto-import is the framework's central convenience and its central trap: names resolve by convention, so a file in the wrong folder or with a colliding name fails quietly or overrides unexpectedly. Keep the conventions exact.

## 7. Styling conventions

- Global CSS is declared in `nuxt.config.ts` (the `css` array) and typically lives in `app/assets/css/`, where the build processes it. This is where the design tokens go, as CSS custom properties.
- Component styles live in the single-file component's `<style>` block, scoped where the style is truly local.
- Assets in `app/assets/` are processed and fingerprinted by the build; files in `public/` are copied untouched and referenced by URL. Choose per file: processed for anything the design system owns, public for files that need a stable name.
- A CSS framework, if the project uses one, is installed as a module or dependency and configured once. Token values come from `design-system/tokens/`, not from the framework's defaults.

## 8. Content management and dynamic content

Nuxt ships no CMS. The documented routes:

- **The `@nuxt/content` module** for file-based content (Markdown and data files) with querying and rendering components. It fits developer-maintained sites and documentation.
- **A headless CMS**, fetched through `useFetch` or `useAsyncData` at render time or prerender time. This is the answer when a client edits content.
- **Your own API**, internal (in `server/api/`) or external, for application data.

Rendering mode is a per-project and per-route decision: server rendering by default, prerendering where content allows, client rendering only where a page is genuinely an application screen. Record the decision per route in the project notes; it determines hosting cost and cache behavior.

## 9. Ecommerce functionality

There is no built-in commerce. As with Next.js, a Nuxt store is an integration: catalog and checkout come from a commerce backend or payment provider, the storefront renders in Nuxt, and provider webhooks land in `server/api/` routes. Hosted checkout keeps payment compliance with the provider. If the client needs a standard shop with an admin they can operate themselves, a commerce platform is the right Phase 6 answer and Nuxt is the storefront only when the design genuinely demands a custom front end.

## 10. Responsive, SEO, accessibility, performance, and security notes

- **Responsive.** Your CSS does the work; the framework contributes nothing to layout. Test every layout at the token breakpoints, including the mobile navigation pattern.
- **SEO.** Server rendering and prerendering give crawlers complete HTML. Metadata belongs in `useSeoMeta` per page; check the rendered head, not just the code, because layout and page metadata merge.
- **Accessibility.** Vue renders the semantics you write. Use native elements before ARIA, label controls, manage focus in dialogs and on route change, and test with a keyboard. Auto-imported components are still your markup.
- **Performance.** Prerender what can be prerendered; it is the cheapest fast page there is. Watch the client bundle: everything in `app/` is a candidate for it. Use lazy loading for heavy components below the fold and keep third-party scripts on a short leash.
- **Security.** The `runtimeConfig` public/private split is the main footgun: anything under `public` is printed into the page payload. Validate input in server routes, keep provider keys in private runtime config or the server environment, and keep Nuxt and its modules updated.

## 11. Build and deployment processes

```bash
npm create nuxt@latest <project-name>   # scaffold
npm run dev                             # development server
npm run build                           # production build into .output/
npm run preview                         # run the production build locally
npm run generate                        # full static generation into .output/public
```

A server build deploys as the `.output/` directory on a Node.js host, or to a serverless or edge platform through Nitro's deployment presets, selected by environment or configuration. A generated static build deploys to any file host. The official deployment documentation lists the supported targets and their presets; choose the target before Phase 7, because the preset shapes the build.

## 12. Platform-specific restrictions and gotchas

- The `app/` directory convention arrived with Nuxt 4. Tutorials and older projects put `pages/`, `components/`, and the rest at the project root. Both shapes exist in the wild; mixing them in one project produces routes and imports that half-work. Pick the shape for your version and follow it exactly.
- Auto-import scans the top level of `app/composables/` (and `app/utils/`) by default. A composable nested in a subfolder is not auto-imported unless the folder is registered in configuration.
- The `~` alias points at the application directory (`app/`), and `~~` at the project root. Imports written for one shape break in the other.
- Anything placed in public runtime config is visible in the page source. Review it before every release the way you would review a diff of secrets.
- Data fetched outside the framework composables on a server-rendered page can render one thing on the server and another in the browser. Hydration mismatches are the symptom; the composables are the cure.
- `.nuxt/` is generated. Deleting it is safe and is the first step when types or auto-imports behave as if the project were different from the one on disk.

## 13. Delivery checklist

- [ ] Node.js version recorded and consistent across development, CI, and production (22.x or newer).
- [ ] `npm run build` passes; the deployed artifact is `.output/` (or the static output from `generate`), not the dev server.
- [ ] Directory conventions match the shipped Nuxt version; no mixed root-level and `app/` layouts.
- [ ] Rendering mode per route listed, with prerendering used wherever content allows.
- [ ] Metadata set per page with `useSeoMeta` or `useHead` and verified in the rendered HTML.
- [ ] Runtime config audited: nothing private under the `public` key; keys live in the server environment.
- [ ] Server routes validate input and fail with useful errors; webhooks verified against the provider.
- [ ] Data fetching uses the framework composables; no hydration mismatch warnings in the browser console.
- [ ] Every page checked at small, medium, and large widths; keyboard path through navigation, forms, and dialogs tested.
- [ ] Content editing route for the client documented: module, CMS, or developer, with the update process written down.
- [ ] Images processed through `assets/` or an image module where resizing matters; `public/` holds only stable-name files.
- [ ] QA gate from `qa/` passed and recorded in the project folder.

---

Last verified: 2026-12-06

Sources used:
- Nuxt documentation: https://nuxt.com/docs
- Nuxt, Getting Started: Installation: https://nuxt.com/docs/5.x/getting-started/installation
