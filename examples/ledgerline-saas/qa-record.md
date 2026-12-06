# QA record: Ledgerline

Completed per Phase 12 of the workflow: the automated scan, then the five tests from `core/anti-ai-slop.md` by hand, then the checklists in summary.

## Automated checks

A scan of this example folder for the repository's automated rules (em dash characters, banned brochure phrases, placeholder text) returns zero hits. The TypeScript sources type-check against the App Router conventions they target, and the pages are server components with no client JavaScript, so there is no hydration surface to test. The tables were checked at phone width: each sits in a labeled, focusable scroll region rather than overflowing the page or shrinking to unreadability.

## The five tests

1. **Squint test. Pass.** Each viewport has one dominant element: the headline, then the table, then a numbered section head with a rule. Nothing competes with the reconciliation table on the first screen, and that is the intent: the table is the loudest thing the company owns.
2. **Swap test. Pass.** Put a rival automation vendor's name in the header and the page contradicts it within two sections: the "What it will not do" list is this product's actual matching policy, the match rate is this company's published figure with its method attached, and the pricing math names the tier where our own product stops being the right buy. A generic competitor could not run this copy without rewriting their product.
3. **Source test. Pass.** The document posture, flat presentation, and index footer trace to the Mercury worksheet. Published pricing with worked math traces to Bench. The table-as-hero traces to the synthesis gap, not to either reference. The palette is the product's own interface palette, per the brief's shared-token constraint.
4. **Read-aloud test. Pass, after one rewrite.** The first hero subline promised to "give your team their Fridays back", which is a greeting card, not a fact. It was replaced with the division of labor stated as operations: what the system posts, what it queues, what people do. Every remaining sentence was read aloud against the brief's voice standard. The approved sentence from the intake ("Your staff should spend their judgment on the exceptions, not their eyesight on the routine") survives in edited form inside section 01.
5. **Removal test. Pass, with one removal made.** An early draft carried small status icons beside the chips in the table. Removed: the chip text already says the status, so the icons were decoration wearing a uniform. The section numbers in mono stay: they are the ledger-entry signature and they carry the page's navigation logic in the table of contents sense.

## Checklist summaries

- **Visual.** No cards anywhere. Sections are separated by rules and numbers; parallel items (steps, integrations, tiers) are set as lists and tables, which is what they are. Radius is 4px on buttons, 6px on table panels, full only on status chips, where a pill is the honest shape for a status tag. The action blue appears on buttons and links only.
- **Content.** Every number on both pages is either the published match rate with its method, a price, or arithmetic the reader can check (the 38-file example and the 58-file break-even both recompute correctly). Headlines state operations, not feelings. The single testimonial is a named person at a named firm with a file count attached, per the brief's permission rule.
- **Technical.** Semantic structure: one h1 per page, section headings in order, tables with captions and scoped headers, definition lists for steps and FAQs, blockquote with footer attribution. Focus is visible on links, buttons, and the scrollable table regions, which are keyboard reachable. Color contrast: slate on paper passes AA for body text; the amber exception chip is used at label size in bold mono and is paired with the word itself, never color alone.
- **Performance.** Server components only, two font families loaded through next/font with swap, no images on either page, no third-party scripts. The homepage's largest payload is its own table markup.

## Known limitations, recorded honestly

- The trial and sign-in routes are linked but not built in this example; the pages here are the marketing surface the workflow's Phase 8 produced, and the flow work belongs to the product app.
- The reconciliation table is a static sample with the client name replaced, per the brief's asset rules. It is labeled as a sample on the page itself. Shipping it as if it were a live feed would fail the source test, and the caption exists to prevent exactly that reading.
