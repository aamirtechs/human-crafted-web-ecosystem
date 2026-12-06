# Decision log: Ledgerline

## Identity sentence

Bookkeeping software that behaves like a careful junior accountant: it reconciles the routine, shows its work in tables, and stops where judgment starts.

## Direction

Product-led and typographic. The product's output, a reconciliation, is the visual material. Chosen from the synthesis gap: neither reference uses the work product as the design system. For a reader who reconciles accounts professionally, a well-set table is not a supporting graphic. It is the most persuasive object the company owns.

## Layout signatures

1. **The table is the hero visual.** The homepage opens with a headline, then a full-width reconciliation table with real rows, amounts in tabular figures, and statuses a bookkeeper recognizes: matched, posted, exception. No screenshot, no angle, no gradient.
2. **Sections numbered like ledger entries.** 01, 02, 03 in mono at the left margin, with hairline rules between sections. The page reads as a document that was posted, not a deck that was presented.
3. **Figures in mono, everywhere.** Every number on the site, including pricing, is set in IBM Plex Mono with tabular alignment. A price and a bank balance get the same typographic treatment, because to this reader they are the same kind of fact.

## Type pairing

- **Text and display: Inter**, one family at four weights. Mercury's worksheet showed a single grotesque carrying a financial product without strain; a second display face would be decoration.
- **Figures and labels: IBM Plex Mono.** The contrast is of function, not era: prose in a grotesque, data in a mono. Mono labels also mark the section numbers and table furniture.
- Scale ratio 1.2 from a 16px base. Headlines cap at 40px on the homepage. The reader is at a desk, close to the screen, and unimpressed by shouting.

## Palette

Blue-grey, from the reference and from the product's own interface: the marketing site and the app share tokens so a trial user crosses over without a visual seam.

- Paper `#F7F9FA`, panel white `#FFFFFF`, ink `#1B2634`.
- Slate `#54677A` for secondary text, hairline `#D9E1E8` for rules and table grid.
- Primary action blue `#2E5A88`, used for the primary button and links only.
- Status colors are semantic and muted: matched green `#2E7D4F`, exception amber `#9C6A10`. They appear only inside tables and status contexts, never as decoration.

## Tokens

Frozen in [tokens.css](tokens.css) at Phase 5. Radius: 4px on buttons, 6px on panels, nothing rounder. Shadows: one, barely, under the sticky header. Tables carry the design, so the token file spends most of its length on table and figure settings.

## Platform

Next.js, App Router, TypeScript. The marketing pages and the product shell share the token file and the header component, so the platform choice is a maintenance decision. Server components by default; the pages in this example need no client JavaScript at all, which the QA record notes as a performance position, not an accident.

## Rejected, with reasons

- **Illustration program** (the Bench pull). Rejected: it addresses an anxious business owner. Ledgerline's reader employs the people Bench sells to. Illustrating her workflow back at her, in rounded shapes, would read as condescension.
- **A dark theme for the marketing site.** Rejected: the product is a light, dense, daytime tool, and the document metaphor depends on paper. Dark would also break the shared-token argument.
- **An interactive ROI calculator.** Rejected at intake review: the inputs would be guesses dressed as math, which violates the brief's rule that every number must be defensible. The pricing page works one firm's math in the open instead, with the assumptions named.
- **Testimonial cards.** Rejected: two named firms are quoted in full sentences inside the text flow. Two quotes in cards would look thinner, not stronger.
