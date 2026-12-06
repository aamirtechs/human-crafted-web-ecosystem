# Human-Crafted Web Ecosystem

A production-grade system for designing and building websites that look like an experienced human design team made them. Deliberately. With a point of view.

Most AI-built websites fail the same way: a gradient hero, three identical cards, a generic sans pairing, and copy that sounds like it was written by a brochure generator. This repository exists to make that outcome structurally impossible. It combines a strict design philosophy, a reference-driven workflow, a reusable design system, verified platform modules for ten platforms, a page and pattern library, category playbooks for 22 website types, complete example projects, and an anti-slop quality gate that a project must pass before it ships.

## Who this is for

- Designers and developers who use AI assistance but refuse to ship generic output.
- Agencies and freelancers who need a repeatable process across WordPress, Shopify, Webflow, Framer, Wix, Squarespace, Next.js, Astro, Nuxt, and plain HTML/CSS/JS.
- Anyone who wants every project to start from real references and real brand decisions instead of a blank prompt.

## The non-negotiables

1. **References before pixels.** No design work starts until at least one reference site has been analyzed with the worksheet in `core/reference-analysis.md`.
2. **Every project gets its own identity.** Two projects in this system must never share the same hero layout, type pairing, and color story by accident. Identity is a decision, recorded in the project brief.
3. **Tokens before components.** Color, type, spacing, and radius come from the design system in `design-system/`, adapted per project, never invented mid-page.
4. **Platform rules are verified, not remembered.** Each module in `platforms/` documents requirements checked against official documentation, with links, and separates mandatory rules from recommendations.
5. **Nothing ships without the QA gate.** `qa/anti-slop-checklist.md` plus the automated checks in `scripts/` must pass. A site that compiles is not a site that is finished.

## Repository map

| Directory | What lives there |
| --- | --- |
| `core/` | Design philosophy, the anti-AI-slop standard, the reference intake and analysis system, and the 14-phase creation workflow. |
| `design-system/` | Tokens (color, typography, spacing, grid, radius, shadow), font pairing library, and component specifications. |
| `platforms/` | One module per platform: verified requirements, project structure, build and deploy, marketplace rules where they exist. |
| `categories/` | Playbooks for 22 website categories: layouts, components, content, and design considerations per category. |
| `templates/` | Complete page templates with realistic content structure and responsive behavior. |
| `patterns/` | Interaction patterns: navigation, mega menus, forms, galleries, states, and motion. |
| `examples/` | Complete example projects, each with its reference analysis, tokens, and QA record. |
| `qa/` | Visual, content, and technical checklists plus the scoring rubric. |
| `scripts/` | Automated checks: banned-pattern scan, em dash scan, link and structure validation. |
| `docs/` | Getting started, architecture, FAQ, troubleshooting, and the maintenance process. |

## Quick start

1. Read `core/design-philosophy.md` and `core/anti-ai-slop.md`. They are short and they govern everything else.
2. Start a project with the intake form in `core/reference-intake.md`. Collect references, platform, pages, and brand facts.
3. Analyze each reference with `core/reference-analysis.md`. Write down what to borrow and what to avoid.
4. Pick a design direction and adapt the tokens in `design-system/tokens/`.
5. Open the module for your platform in `platforms/` and follow its structure and checklist.
6. Build pages from `templates/` and interactions from `patterns/`, guided by the playbook in `categories/`.
7. Run the checks: `python3 scripts/check_all.py` from the repository root, then work through `qa/anti-slop-checklist.md` by hand.
8. Ship only when both pass. Record the QA result in the project folder, the way the examples in `examples/` do.

## The workflow in one line

Understand, collect references, analyze, set direction, set tokens, choose platform, scaffold, build pages, make it responsive, add interactions, optimize, run QA, fix, deliver. The full version with entry and exit criteria per phase is in `core/workflow.md`.

## Versioning and maintenance

This repository follows semantic versioning. Platform modules carry a "last verified" date and are re-checked against official documentation on the schedule in `docs/maintenance.md`. Changes are recorded in `CHANGELOG.md`.

## Contributing

See `CONTRIBUTING.md`. The short version: every addition must be something a senior practitioner would actually use, must cite its sources where it states platform facts, and must pass the same anti-slop standard it teaches.

## License

MIT. See `LICENSE`. Copyright 2026 Amir Hussain.
