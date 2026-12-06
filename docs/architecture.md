# Repository architecture

How this repository is organized, why, and how to extend it without breaking the logic. Read this before adding a module, a template, or a category.

## The governing idea

The repository is layered by authority. Standards govern systems, systems govern implementations, implementations are demonstrated by examples, and QA gates everything. When two files disagree, the one higher in the dependency direction wins, and the lower one gets fixed.

```
core/  (standards: philosophy, anti-slop, intake, analysis, workflow)
  |
  +-- governs --> design-system/  (tokens, font pairings, component specs)
  +-- governs --> platforms/      (verified per-platform implementation rules)
  +-- governs --> templates/      (page templates built from the design system)
  +-- governs --> categories/     (per-category playbooks drawing on all of the above)
  +-- governs --> patterns/       (interaction patterns used by templates and categories)
  |
examples/  demonstrate core + design-system + platforms + templates in real projects
qa/        gates examples and every project built with the system
scripts/   automate the countable parts of qa/
docs/      explain the repository itself (this file's layer)
```

Nothing in `design-system/`, `platforms/`, `templates/`, `categories/`, or `patterns/` may contradict `core/`. A platform fact that appears to contradict the philosophy is not a contradiction to resolve by editing the philosophy; it is a constraint to design within, recorded in the platform module. A template that needs a component the design system does not have is a design-system gap: add the component spec first, then use it.

## What each top-level directory owns

| Directory | Owns | Does not own |
| --- | --- | --- |
| `core/` | The philosophy, the anti-slop standard, the intake form, the analysis worksheet, the workflow. The reasons behind everything. | Code, tokens, platform facts. |
| `design-system/` | Tokens (color, typography, spacing, grid, radius, shadow, as JSON plus CSS variables), the font pairing library, component specifications. | Whole pages. Components are specified here, assembled into pages in `templates/`. |
| `platforms/` | One module per platform: verified requirements with official documentation links, project structure, build and deployment, marketplace rules where they exist. Each module separates mandatory requirements from recommendations and carries a last-verified date. | Design decisions. A platform module says what the platform demands, never what a site should look like. |
| `categories/` | Playbooks for the 22 website categories: layout guidance, components, content needs, design considerations per category. | Platform specifics. A playbook says what a restaurant site needs; the platform module says how the chosen platform provides it. |
| `templates/` | Complete page templates with realistic content at realistic lengths, responsive behavior, and functional interactions where the page type requires them. | Brand identity. Templates are structure and behavior; identity comes from the project's tokens and direction. |
| `patterns/` | Interaction patterns: navigation systems, mega menus, mobile menus, forms and validation, galleries, tabs, accordions, scroll behavior, state patterns (loading, empty, error, success), motion rules. | Static layout. Patterns describe behavior over time; templates describe arrangement. |
| `examples/` | Complete projects, each with its intake, reference analysis, decision log, tokens, build, and completed QA record. | New standards. Examples demonstrate the system; they never quietly introduce rules that exist nowhere else. If an example teaches you something `core/` does not say, that is a documentation bug to report. |
| `qa/` | The checklists and the scoring rubric. The definition of "finished". | Fixes. QA identifies failures; the workflow's Phase 13 owns fixing them. |
| `scripts/` | `check_all.py` and its helpers: the automated part of QA (banned phrases, em dashes, placeholder text, required files, internal references). | Judgment. The scripts count and match; they do not evaluate design. |
| `docs/` | Documentation about the repository: getting started, this guide, FAQ, troubleshooting, maintenance. | Project standards. If a rule matters to a build, it lives in `core/`, not here. |

## Naming conventions

- Directories and files: lowercase, hyphen-separated (`design-system/`, `anti-ai-slop.md`, `font-pairings.md`).
- Platform modules: one directory per platform under `platforms/`, named for the platform in lowercase (`wordpress/`, `shopify/`, `nextjs/`, `html-css-js/`), containing the module document and its checklist.
- Category playbooks: one file per category under `categories/`, named for the category (`restaurant.md`, `saas.md`, `luxury-brand.md`).
- Page templates: under `templates/pages/`, named for the page type (`homepage.md`, `product-detail.md`, `checkout.md`), with implementation files grouped by platform where a template is platform-specific.
- Tokens: under `design-system/tokens/`, one file per token group, each published as JSON plus a CSS variables file with the same name stem.
- Every Markdown document states its purpose in the first two lines. A reader should know within ten seconds whether a file is the one they need.

## How to extend the system

### Add a platform module

1. Research the platform's official documentation first. The module states facts with links to authoritative sources, separates mandatory requirements from recommendations and optional features, and records a last-verified date. A module written from memory is rejected; see the verification process in `docs/maintenance.md`.
2. Cover the full module scope: supported languages and technologies, project structure, required files, configuration, component architecture, styling conventions, theme or template requirements, asset management, routing, content management, dynamic content, commerce where applicable, responsive requirements, SEO, accessibility, performance, security, testing, build and deployment, platform restrictions, and marketplace or submission requirements where they exist.
3. Add the platform's required-files list in the form `scripts/check_all.py` consumes, so the automated QA covers the new platform from day one.
4. Add a row for the platform wherever the repository enumerates platforms: the root `README.md` map, `core/workflow.md` Phase 6 if it names modules, and `docs/getting-started.md` if it lists them.
5. Build or adapt one example or template set on the new platform before calling the module done. A module nothing has been built with is a draft.

### Add a category playbook

1. Confirm the category is genuinely distinct: different visitor questions, different content types, or different conversion actions from every existing playbook. A category that differs only in color palette is a direction, not a category.
2. Write the playbook against the standard structure: visitor questions in order, layout guidance, components needed (referencing `design-system/components/` and adding specs there first if a component is missing), content requirements with realistic lengths, imagery guidance, and the category-specific QA concerns.
3. Cross-check against `templates/`: every page type the playbook calls essential either exists as a template or is listed as a gap in the playbook itself.

### Add a template or pattern

1. Templates carry realistic, category-appropriate content at real lengths, never placeholder text. `scripts/check_all.py` scans for lorem ipsum and placeholder names and will fail the build.
2. A new pattern documents its full state set (default, hover, focus, active, disabled, loading, error, success, empty, as applicable), its keyboard behavior, and its `prefers-reduced-motion` behavior. A pattern documented only in its resting state is incomplete.
3. Run the new material through `qa/anti-slop-checklist.md` itself. Repository content is held to the standard it teaches: no banned phrases, no em dashes, no generic filler, per `CONTRIBUTING.md`.

### Versioning your change

Follow the rules in `docs/maintenance.md`: new modules and playbooks are minor versions, corrections and clarifications are patches, changes to `core/` standards are major versions and need a changelog entry that explains the reasoning, not just the diff.
