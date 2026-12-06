# Maison Arlet: made-to-order fashion house

An example project built with the Human-Crafted Web Ecosystem. It shows the workflow applied to a small luxury fashion house on Shopify, with a photographic direction: warm ivory and charcoal, large full-length photography, and the least interface the platform allows.

## The project in one paragraph

Maison Arlet is a Paris atelier founded in 2016 by Claire Arlet. It makes two collections a year of twelve garments each, every piece cut and sewn to order in the atelier, delivered in six to eight weeks. The website's job is not to sell quickly. It is to present twelve garments at full length, state the fabric, the price, and the wait honestly, and book fittings. Commerce is present and quiet.

## Files

| File | What it is |
| --- | --- |
| [brief.md](brief.md) | The completed intake in miniature, ending with the identity sentence. |
| [reference-analysis.md](reference-analysis.md) | Worksheets for The Row and Jacquemus, plus the synthesis, borrow list, and avoid list. |
| [decisions.md](decisions.md) | The decision log: direction, tokens, layout signatures, rejected options. |
| [tokens.css](tokens.css) | The project's design tokens as CSS custom properties. |
| [implementation/](implementation/) | The Shopify theme: layout, JSON templates, sections, and the base stylesheet. |
| [qa-record.md](qa-record.md) | The completed QA record, including the five anti-slop tests. |

## Running the implementation

The implementation folder follows Shopify theme structure: `layout/theme.liquid`, `templates/index.json` and `templates/product.json`, the sections those templates reference, and `assets/base.css`. Upload it to a development store with the Shopify CLI (`shopify theme dev`) or as a zip in the admin. Product data, images, and the collection are created in the admin; the sections declare their settings and presets so the homepage assembles in the theme editor. Prices and product facts in the section copy are the house's real launch facts, written for this example.
