# Human-Crafted Web Ecosystem

A production-grade system for designing and building websites that look like an experienced human design team made them. Deliberately. With a point of view.

Most AI-built websites fail the same way: a gradient hero, three identical cards, a generic sans pairing, and copy that sounds like it was written by a brochure generator. This repository exists to make that outcome structurally impossible. It combines a strict design philosophy, a reference-driven workflow, a reusable design system, verified platform modules for ten platforms, a page and pattern library, category playbooks for 22 website types, complete example projects, and an anti-slop quality gate that a project must pass before it ships.

## Who this is for

- Designers and developers who use AI assistance but refuse to ship generic output.
- Agencies and freelancers who need a repeatable process across WordPress, Shopify, Webflow, Framer, Wix, Squarespace, Next.js, Astro, Nuxt, and plain HTML/CSS/JS.
- Anyone who wants every project to start from real references and real brand decisions instead of a blank prompt.

## How to use this

<p><a class="btn" href="https://github.com/aamirtechs/human-crafted-web-ecosystem">View on GitHub</a></p>

You do not read this repository cover to cover. You run a project through it.

1. **Start every project the same way.** Open `core/workflow.md` and work the phases in order. Phase 1 is the intake in `core/reference-intake.md`: business identity, references, constraints, and the unknowns list. Nothing is designed before that exists.
2. **Pick your route.** Building a website end to end: follow the workflow, the category playbook for the site type in `categories/`, and the platform module in `platforms/`. Building an online store: add the `commerce/` module, whose product page blueprint, checkout standards, and conversion audit are based on published usability research. Shipping a theme for clients or for sale: add the `packaging/` standard, so the theme ships complete with demo content, a working settings backend, and documentation. Improving an existing site: start at the QA gate in `qa/` and work backwards from what fails.
3. **Work with an AI assistant inside the system.** Clone the repository, point your assistant at it, and instruct it to follow the workflow and stop at the approval gates. The gates are where you decide: the intake, the reference synthesis, the creative direction, the tokens, and the final QA. The assistant does the analysis, the build, and the checking between them.
4. **Run the checks before anything ships.** `python3 scripts/check_all.py` from the repository root, then the human checklists in `qa/` for your project type. A project that fails the gate is not finished, whatever the deadline says.

New to the system? `docs/getting-started.md` walks the first project end to end.

## Prompts for your AI agent

Copy a prompt, fill in the parts in [brackets], and send it to your AI coding agent (Muse, ChatGPT, Cursor, or any agent that can read a repository). Each prompt puts the agent inside this system: it must follow the workflow, stop at the approval gates for your decisions, and run the checks before calling anything finished.

One thing to expect: a careful agent may pause after cloning and ask before running anything from this repository. That caution is healthy, and the prompts below already answer it. This repository is documentation plus a few small scripts: `scripts/check_all.py` and `tools/project-validator/validate.py` are zero-dependency Python you or the agent can read in full in minutes, and `tools/` holds three Node utilities whose dependencies are declared in their package files. Nothing in the repository runs on clone or on reading. The prompts grant the agent permission to read every document and, after inspecting a script, to run the repository's own checks.

**1. Start any project inside the system**

```text
Use the Human-Crafted Web Ecosystem at https://github.com/aamirtechs/human-crafted-web-ecosystem as the operating system for this project. Read core/workflow.md and follow its 14 phases in order. Start with Phase 1: ask me the intake questions from core/reference-intake.md, record anything unknown as unknown instead of inventing it, and produce the identity sentence. Then analyze my references with core/reference-analysis.md before proposing any design. Stop at every approval gate and wait for my decision. Do not skip ahead to building.
```

**2. Build a complete website**

```text
Build a website for [business name, what it sells, who buys it] on [platform, or: recommend a platform from platforms/ and explain the choice]. Use the Human-Crafted Web Ecosystem at https://github.com/aamirtechs/human-crafted-web-ecosystem. Run the intake with me first, analyze the references I give you, and get my approval on the creative direction brief from intelligence/creative-direction/ before you generate tokens or pages. Build with real content, not placeholders. Before delivery, run scripts/check_all.py and the QA checklists in qa/ and show me the results. You have my permission to read every document in the repository and, after inspecting them, to run its check scripts.
```

**3. Build an online store that converts**

```text
Build an online store for [business name and what it sells] on [Shopify / WooCommerce / platform]. Use the Human-Crafted Web Ecosystem at https://github.com/aamirtechs/human-crafted-web-ecosystem, including the commerce/ module. Follow the product page blueprint in commerce/product-page-blueprint.md, the listing and search standards, and the cart and checkout standards. Every conversion rule you apply must trace to commerce/conversion-evidence.md. No dark patterns: no fake scarcity, no fake countdowns, no pre-ticked add-ons, no hidden costs. Run the conversion audit in qa/commerce/ before delivery and show me the graded findings. You have my permission to read every document in the repository and, after inspecting them, to run its check scripts.
```

**4. Build a premium WordPress theme, packaged for sale or handover**

```text
Build a WordPress theme for [site type, for example a WooCommerce store for computer wholesale] that ships as a complete premium package. Use the Human-Crafted Web Ecosystem at https://github.com/aamirtechs/human-crafted-web-ecosystem, the WordPress module in platforms/wordpress/, and the packaging standard in packaging/. The package must include the theme, a child theme, one-action demo import with a complete demo catalog (real-length copy, products with variants, attributes, and all stock states), a Customizer backend where every setting actually works, and documentation inside the package. Run the release check in packaging/package-qa.md and do not call it finished until every test passes. You have my permission to read every document in the repository and, after inspecting them, to run its check scripts.
```

**5. Audit an existing website**

```text
Audit my website at [URL] using the Human-Crafted Web Ecosystem at https://github.com/aamirtechs/human-crafted-web-ecosystem. Run the ten tests in core/anti-ai-slop.md, the visual, content, and technical checklists in qa/, and grade every finding Critical, Major, or Minor using qa/scoring-rubric.md. If it is a store, also run the conversion audit in qa/commerce/. Give me the findings in priority order with the evidence for each one. Do not change anything yet; I will approve fixes after I see the report. You have my permission to read every document in the repository and, after inspecting them, to run its check scripts against my project.
```

## The non-negotiables

1. **References before pixels.** No design work starts until at least one reference site has been analyzed with the worksheet in `core/reference-analysis.md`.
2. **Every project gets its own identity.** Two projects in this system must never share the same hero layout, type pairing, and color story by accident. Identity is a decision, recorded in the project's identity record and decision record, and compared against previous projects before design begins.
3. **Tokens before components.** Color, type, spacing, and radius come from the design system in `design-system/`, adapted per project, never invented mid-page.
4. **Platform rules are verified, not remembered.** Each module in `platforms/` documents requirements checked against official documentation, with links, and separates mandatory rules from recommendations.
5. **Nothing ships without the QA gate.** `qa/anti-slop-checklist.md` plus the automated checks in `scripts/` must pass. A site that compiles is not a site that is finished.

## Repository map

| Directory | What lives there |
| --- | --- |
| `core/` | Design philosophy, the anti-AI-slop standard (ten tests, severity levels, validation levels), the design decision record, creative direction, project memory, the reference intake and analysis system, and the 14-phase creation workflow. |
| `intelligence/` | The thinking layer: brand analysis, reference intelligence with evidence tracking, design synthesis with conflict resolution, the creative direction engine, design feasibility, the design originality engine, and typography, color, content, and asset intelligence. |
| `design-system/` | Tokens (color, typography, spacing, grid, radius, shadow), token generation rules, font pairing library, component specifications, six design direction presets, and a library of thirteen section compositions. |
| `platforms/` | One module per platform: verified requirements, project structure, build and deploy, marketplace rules where they exist. Plus the ten-platform capability matrix, version tracking, and platform validation. |
| `categories/` | Playbooks for 22 website categories: layouts, components, content, and design considerations per category. |
| `commerce/` | The evidence layer for online stores: the research base (Baymard, Nielsen Norman Group, Deloitte, Google), the product page blueprint, listing and search standards, cart and checkout standards, and optimization and experimentation. |
| `packaging/` | The premium package standard for themes: complete contents, demo content with full demo catalogs, a fully wired settings backend, shipped documentation, and the release check a package must pass before it ships. |
| `templates/` | Complete page templates with realistic content structure and responsive behavior, plus project templates (design decision record, image art direction). |
| `patterns/` | Interaction patterns: navigation, mega menus, forms, galleries, states, and motion. |
| `examples/` | Complete example projects, each with its reference analysis, design decision record, art direction document, tokens, and QA record. |
| `qa/` | The gate checklist, quality standards for visual, responsive, content, interaction, asset, and platform quality, the severity scoring rubric, and the test engines: visual regression, accessibility, responsive testing, performance, content quality, and the originality audit. |
| `tools/` | Working tools: screenshot capture and a style extractor (Playwright), an asset optimizer (sharp, svgo), and a zero-dependency project validator. |
| `scripts/` | Automated checks for this repository: banned-pattern scan, em dash scan, link and structure validation. |
| `docs/` | Getting started, architecture, FAQ, troubleshooting, maintenance, the advanced workflow wiring, tool integrations, and the quality standards summary. |

## Quick start

1. Read `core/design-philosophy.md` and `core/anti-ai-slop.md`. They are short and they govern everything else.
2. Start a project with the intake form in `core/reference-intake.md`. Collect references, platform, pages, and brand facts.
3. Analyze each reference with `core/reference-analysis.md`, classify every observation as observed, inferred, or unknown with `intelligence/reference-intelligence/evidence-tracking.md`, and synthesize with `intelligence/design-synthesis/`.
4. Produce and approve a creative direction brief with `intelligence/creative-direction/`, run the feasibility check in `intelligence/design-feasibility/`, then generate the project's tokens under `design-system/token-generation/`.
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
