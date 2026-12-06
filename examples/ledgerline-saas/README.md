# Ledgerline: bookkeeping automation for small firms

An example project built with the Human-Crafted Web Ecosystem. It shows the workflow applied to a B2B software product on Next.js (App Router), with a product-led, typographic direction: restrained blue-grey palette, left-aligned everything, and data tables used as the primary design element instead of screenshots and cards.

## The project in one paragraph

Ledgerline is bookkeeping automation sold to small bookkeeping and accounting firms. It pulls bank and card transactions, matches them to the general ledger, posts the routine entries, and stops where judgment starts, flagging exceptions for a human. The website sells that behavior by demonstrating it: the hero visual is not a screenshot but a reconciliation table with real-looking rows, statuses, and amounts, set in tabular figures.

## Files

| File | What it is |
| --- | --- |
| [brief.md](brief.md) | The completed intake in miniature, ending with the identity sentence. |
| [reference-analysis.md](reference-analysis.md) | Worksheets for Mercury and Bench, plus the synthesis, borrow list, and avoid list. |
| [decisions.md](decisions.md) | The decision log: direction, tokens, layout signatures, rejected options. |
| [tokens.css](tokens.css) | The project's design tokens as CSS custom properties. |
| [implementation/](implementation/) | The Next.js app: layout, homepage, pricing page, components, global CSS. |
| [qa-record.md](qa-record.md) | The completed QA record, including the five anti-slop tests. |

## Running the implementation

The implementation folder is a set of source files in standard App Router structure. Drop them into a scaffolded Next.js 14+ app (TypeScript, App Router), run `npm install` and `npm run dev`. The only runtime dependency beyond Next and React is the two Google fonts, loaded through `next/font`. All data on the pages is static example content written for this project.
