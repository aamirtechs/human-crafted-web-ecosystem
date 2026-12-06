# Technical checklist

Build, structure, behavior, and standards checks for the finished project. Run in Phase 11 as the exit check and again in Phase 12 as part of the QA record. Items marked **[auto]** are covered by `python3 scripts/check_all.py`; everything else is checked by hand or with the platform's own preview and validation tools. An automated pass never substitutes for the manual items: a project can compile and still fail here.

Record results in the project QA record (`qa-record.md`), with the platform name and the check script's output summary noted at the top.

## Build and project structure

- [ ] The project builds or previews cleanly from a fresh checkout or a fresh import, following only the steps in the platform module. No undocumented local fix is required.
- [ ] No build warnings that indicate real problems (missing assets, unresolved imports, deprecated platform APIs). Cosmetic warnings are listed in the QA record with a reason.
- [ ] **[auto]** All files the platform module lists as required are present, in the required locations, with the required names. Required files per platform live in `platforms/`; this checklist does not duplicate them, because the modules are the verified source.
- [ ] **[auto]** No placeholder files, empty templates, or leftover scaffold demo pages remain in the project.
- [ ] Configuration matches the module: environment settings, site metadata, and platform config files carry this project's real values, not scaffold defaults.
- [ ] Assets are organized per the module's asset rules. No file is referenced from a location the platform will not serve.

## Links and interactions

- [ ] Every internal link resolves to a real page or anchor. Click through the full navigation, footer, and in-content links once; do not rely on memory.
- [ ] **[auto]** Internal links and referenced asset paths in templates point at files that exist in the project.
- [ ] Every external link goes where its text says it goes, and opens the way the pattern library specifies (same tab by default, new tab only where the pattern says so).
- [ ] Every button and control does something. No dead buttons, including in empty states, error states, and the mobile menu.
- [ ] Every form can be completed and submitted end to end, including its failure paths: invalid input shows a specific message next to the field, a failed submission preserves the visitor's input, and success shows the confirmation state.
- [ ] Interactive elements show their full state set where applicable: default, hover, focus, active, disabled, loading, error, success, empty (per Phase 10 of `core/workflow.md`).
- [ ] Search, filtering, sorting, cart, or booking flows, where present, work with real data volumes, not only with the demo set.
- [ ] No interaction depends on hover alone. Everything reachable by mouse is reachable by touch and by keyboard.

## Responsive verification

- [ ] Every launch page checked at a small width (around 360 px), a medium width (around 768 px), and a large width (1440 px or wider). No horizontal scrolling, clipping, or overlapping at any of the three.
- [ ] The primary action on each page is visible or one tap away at mobile width. Nothing strands it below an oversized hero or inside a collapsed element with no cue.
- [ ] Navigation has its planned mobile treatment from `patterns/` (menu pattern, not the desktop bar shrunk or wrapped).
- [ ] Tables, galleries, and pricing layouts use their planned mobile treatment from `patterns/`, not default stacking that breaks their meaning.
- [ ] Tap targets are at least 44 px in their smallest dimension on touch layouts.
- [ ] Text remains readable without zooming at mobile width; no page relies on the visitor pinching to read body copy.
- [ ] Long real content (longest product name, longest address, longest menu item in the content set) does not overflow its container at any width.

## Accessibility

- [ ] Heading hierarchy is logical: one `h1` per page, levels descend without skipping, and headings describe their sections (Phase 11 audit).
- [ ] Every informative image has alt text that conveys its content or purpose. Decorative images are marked decorative so assistive technology skips them.
- [ ] Every page is fully operable by keyboard alone: navigate the whole page with Tab and Enter, in a sensible order, and complete the primary flow.
- [ ] Focus is visible on every interactive element at all times. No `outline: none` without a replacement focus style.
- [ ] Text contrast meets WCAG AA: 4.5:1 for body text, 3:1 for large text, checked on the project's real color combinations including text over images and state colors.
- [ ] Forms have labels tied to their fields, required fields are identified in text (not by color alone), and error messages are announced and placed next to their fields.
- [ ] Motion respects `prefers-reduced-motion`: animations are reduced or removed under that setting, with no exceptions (per `core/design-philosophy.md`).
- [ ] Color is never the only signal: errors, required fields, chart series, and status indicators also differ by text, icon, or position.

## SEO

- [ ] Every page has a unique title and meta description written for that page, at sensible lengths, naming the business and the page's subject.
- [ ] **[auto]** No page ships with scaffold or template default titles, descriptions, or placeholder metadata.
- [ ] Canonical URLs are set where the platform supports them, and point at the live URLs.
- [ ] Structured data is present for the page types that call for it (local business, product, article, FAQ, event, per the category playbook in `categories/`) and validates with the platform's or schema.org's testing tool.
- [ ] A sitemap exists and is submitted or registered the way the platform module specifies, where the platform uses one. The sitemap lists live pages only.
- [ ] Robots and indexing settings match the launch intent: no staging `noindex` or disallow rules survive into the delivered project.
- [ ] Open Graph and social sharing tags are set with this project's real title, description, and image.
- [ ] Heading text and image file names describe their content; no keyword stuffing, no `IMG_2043.jpg` on content images where renaming is practical.

## Performance

Budgets are defaults; a project may tighten them in the decision log, and may loosen one only with a written reason recorded there.

- [ ] Largest contentful paint under 2.5 s on a mid-range mobile connection (throttled test), on the homepage and the heaviest page type.
- [ ] Total page weight under 2 MB on the homepage at first load, images included, unless the decision log records why this site earns more (for example, a photography-led portfolio).
- [ ] Images are served at the sizes they display at, in modern formats where the platform supports them (WebP or AVIF), with width and height set so the layout does not shift on load.
- [ ] Fonts: at most two families, limited weights, `font-display: swap`, subset where the platform allows (per `core/design-philosophy.md`). No font loads that no element uses.
- [ ] No render-blocking third-party scripts that are not essential at launch. Every third-party embed is listed in the QA record with its purpose.
- [ ] Cumulative layout shift is effectively zero on the checked pages: no content jumps when images, fonts, or embeds load.
- [ ] The platform module's own performance notes are followed; where this checklist and the module disagree, the module wins and the disagreement is reported as a repository issue (see `docs/maintenance.md`).
