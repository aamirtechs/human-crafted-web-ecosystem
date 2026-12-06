# Changelog

All notable changes to this repository are documented here. The format follows Keep a Changelog, and the project follows semantic versioning.

## [1.2.5] - 2026-12-06

### Changed

- The remaining lessons from the StockLedger live test and screenshot review, completing the v1.2.4 fixes. The demo content standard now requires a store demo's settings step to carry the store setup values (currency and country the demo prices are written in, and the store visibility state), with every platform setting the import touches reported as its own line in the import results, and requires the demo menu to mirror the store's structure (home, shop, populated categories, then information pages) rather than listing pages only. The package QA settings test now applies the wiring rule to script-driven components and requires at least one to be exercised in a browser, after the StockLedger sticky buy bar shipped with a class name its stylesheet and script did not use and no static check caught it.

## [1.2.4] - 2026-12-06

### Changed

- Fixes from the first live test of a package built with this system (the StockLedger Wholesale theme, installed and demo-imported on a fresh WordPress): the import and pages were complete, but the shop and product pages sat behind WooCommerce's coming soon page, which new WooCommerce installs enable by default, and the site still carried the platform's default title and tagline. The standards now close both gaps. The WordPress module documents the coming soon default and the logged-out check it demands. The demo content standard makes site title and tagline part of the imported settings and adds a completeness check: viewed logged out, no page may show a platform placeholder. The package QA demo-import test verifies the storefront logged out before it can pass. The commerce audit gains a storefront availability section, checked first, with a hidden store graded Critical.

## [1.2.3] - 2026-12-06

### Changed

- The agent prompts now carry their own permission line (read every document; run the repository's check scripts after inspecting them), and the prompts section explains what code the repository contains and that nothing runs on clone or on reading. This answers the caution a careful agent raises when asked to work from a cloned repository, which a live test of the theme prompt surfaced.

## [1.2.2] - 2026-12-06

### Added

- A "Prompts for your AI agent" section on the repository home page and the published site: five copy-ready prompts (start a project inside the system, build a complete website, build an online store that converts, build a premium WordPress theme package, audit an existing website), each instructing the agent to follow the workflow, stop at the approval gates, and run the checks before calling work finished.

## [1.2.1] - 2026-12-06

### Added

- A "How to use this" section on the repository home page and the published site: the four working routes (a website end to end, an online store, a theme package, improving an existing site), how to work with an AI assistant inside the system through the approval gates, and the checks to run before shipping, with a View on GitHub button.

## [1.2.0] - 2026-12-06

### Added

- `commerce/`: the evidence layer for online stores. `conversion-evidence.md` records the research base with attribution and dates (Baymard's abandonment average of about 70 percent and its survey reasons, the about 35 percent checkout design estimate, Nielsen Norman Group product page themes, Deloitte's 2020 speed study and the Google/SOASTA bounce findings), each finding paired with what it means for the build and governed by a re-verification rule. `product-page-blueprint.md` specifies the complete product page with every feature graded Mandatory, Recommended, or Situational; `listing-and-search.md`, `cart-and-checkout.md`, and `optimization.md` (store performance budgets and an honest experimentation method) complete the standards. The honesty rule overrides conversion advice: fake scarcity, fake countdowns, pre-ticked add-ons, and drip pricing are evidence-test failures.
- `qa/commerce/`: the conversion audit, severity-graded under the canonical rubric and run at Phase 12 with a test payment, a failed payment, and a wrong address.
- `packaging/`: the premium package standard for themes. Complete contents (theme, child theme where the platform has them, demo content, documentation, changelog, credits), a demo data standard with a full demo catalog for store themes and one-action import per platform, a settings backend standard (every setting wired, tested, and safe by default), the documentation set that ships inside the package, and a six-test release check covering fresh install, demo import, settings, update, removal, and performance.

### Changed

- The ecommerce playbook and both product page templates now point to the commerce blueprints; the WordPress and Shopify modules point to the packaging standard; Phase 14 delivery requires a theme deliverable to ship to the packaging standard with its release check recorded; the checker requires the new modules' entry files.

## [1.1.2] - 2026-12-06

### Changed

- `core/reference-intake.md` extended inside its existing six sections: Section 1 gains differentiation in the client's own words, the three most common customer objections, and the questions customers need answered before acting. Section 3 gains existing brand rules, preservation rulings (must be preserved, may be improved, may be replaced) for existing assets, and a missing information record. Section 4 requires a five-field record for every requested page (purpose, audience, main question, primary action, required content and functionality), which becomes the Phase 8 page inventory. Section 5 becomes Voice and personality, adding the visual half: how the business should feel, three characteristics the visual identity should communicate, and the visual expressions that would feel wrong. The output gains a fourth artifact, the open items list (unanswered questions, assumptions requiring confirmation, claims requiring verification, preserved assets and rules), and the governing distinction that a client preference is evidence to evaluate, not an instruction to execute.

## [1.1.1] - 2026-12-06

### Changed

- `core/workflow.md` strengthened without changing the fourteen phases: Phase 1 exit now specifies the minimum brand intake contents with known facts separated from unknowns; Phase 3 exit requires evidence classifications on observations; Phase 4 is an approval gate (no tokens or implementation before client approval, with a recorded rejection loop); Phase 5 defines the minimum token set and requires validation before components; Phase 6 adds the feasibility check against the approved direction, with adaptations approved before building, replacing the claim that every platform can carry every direction; Phase 8 requires a page inventory with page-level acceptance criteria; Phase 9 requires visual validation with screenshot evidence across desktop, tablet, and mobile as separate targets; Phase 12 runs all ten anti-slop tests with Critical, Major, and Minor grading and automated results kept separate from human review; Phase 13 requires revalidation of affected pages.
- Six approval gates defined (after Phases 1, 3, 4, 6, 10, and 13), each a recorded decision by a named approver.
- Stale five-test references in templates and docs updated to the ten-test standard.

## [1.1.0] - 2026-12-06

### Added

- Intelligence layer (`intelligence/`): brand analysis, reference intelligence with evidence tracking (observed, inferred, unknown), design synthesis with a conflict resolution framework, a creative direction engine with an approval gate, a design feasibility check with intent-preserving alternatives, the design originality engine, and typography, color, content, and asset intelligence, including a natural-language quality gate and an asset register.
- Core additions: the design decision record standard, design originality, creative direction, and project memory.
- Design system expansion: six design direction presets, a thirteen-entry section composition library, token generation procedure and rules, and design validation.
- Platform intelligence: a capability matrix for all ten platforms, version tracking, and platform validation.
- QA expansion: the anti-slop standard extended from five tests to ten (repetition, mobile, interaction, accessibility, evidence), severity levels (Critical, Major, Minor) with a canonical scoring rubric, quality standards for visual, responsive, interaction, asset, and platform quality, and test engines for visual regression, accessibility, responsive testing, performance, content quality, and the originality audit.
- Tools (`tools/`): Playwright screenshot capture, a reference style extractor, a sharp and svgo asset optimizer, and a zero-dependency project validator.
- Example projects: a design decision record and an image art direction document for each of the three examples.
- Project templates for the design decision record and image art direction.
- Docs: advanced workflows, integrations, and quality standards.

## [1.0.0] - 2026-12-06

### Added

- Core standards: design philosophy, anti-AI-slop standard, reference intake form, reference analysis worksheet, and the 14-phase creation workflow.
- Design system: token sets for color, typography, spacing, grid, radius, and shadow; a font pairing library with usage rules; component specifications for buttons, forms, navigation, cards, modals, tables, badges, accordions, tabs, headers, heroes, content sections, and footers.
- Platform modules for WordPress, Shopify, Webflow, Framer, Wix, Squarespace, Next.js, Astro, Nuxt, and vanilla HTML/CSS/JS, each verified against official documentation with source links and a last-verified date.
- Category playbooks for 22 website types.
- Page template library and interaction pattern library.
- Example projects with reference analyses, token adaptations, and QA records.
- QA system: visual, content, and technical checklists, a scoring rubric, and automated checks in `scripts/` (banned-pattern scan, em dash scan, internal link and structure validation).
- Documentation: getting started, architecture, FAQ, troubleshooting, and maintenance process.
