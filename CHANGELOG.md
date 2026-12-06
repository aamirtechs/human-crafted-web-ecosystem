# Changelog

All notable changes to this repository are documented here. The format follows Keep a Changelog, and the project follows semantic versioning.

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
