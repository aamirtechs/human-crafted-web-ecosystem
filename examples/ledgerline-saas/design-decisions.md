# Design decisions: Ledgerline

The decision record for this project, in the format defined in [../../core/design-decisions.md](../../core/design-decisions.md). The narrative log is [decisions.md](decisions.md); this record is the auditable table the source test samples.

| Decision | Selection | Reason | Source |
| --- | --- | --- | --- |
| Visual direction | Product-led and typographic: the product's output, a reconciliation, is the visual material | The synthesis gap: neither reference uses the work product as the design system. For a professional reader, a well-set table is the most persuasive object the company owns | Synthesis brief; reference analysis of Mercury and Bench |
| Typography | Inter, one family at four weights, for text and display; IBM Plex Mono for figures, labels, and section numbers; ratio 1.2 from a 16px base, headlines capped at 40px | The contrast is of function, not era: prose in a grotesque, data in a mono. The reader is at a desk and unimpressed by shouting | Mercury reference analysis; brand brief |
| Color | Paper #F7F9FA, panel white, ink #1B2634, slate #54677A secondary, action blue #2E5A88 for the primary button and links only; status colors (matched green, exception amber) inside tables only | Blue-grey from the product's own interface: marketing site and app share tokens, so a trial user crosses over without a visual seam | Product interface; brand brief |
| Hero composition | A full-width reconciliation table with real rows, amounts in tabular figures, statuses a bookkeeper recognizes (matched, posted, exception) | The table is the hero visual. No screenshot, no angle, no gradient could argue the product's competence the way its own output does | Original direction, from the synthesis gap |
| Layout system | Sections numbered like ledger entries (01, 02, 03 in mono at the left margin), hairline rules between sections | The page reads as a document that was posted, not a deck that was presented | Original direction |
| Image art direction | No photography and no illustration program. Imagery is the product's data, set properly. Full document: [art-direction.md](art-direction.md) | An illustration program addresses an anxious business owner; Ledgerline's reader employs those people, and illustrating her workflow back at her would read as condescension | Reference analysis (Bench, rejected); art direction document |
| Component patterns | Radius 4px on buttons, 6px on panels, nothing rounder; one shadow, barely, under the sticky header; the token file spends most of its length on table and figure settings | Tables carry the design, so the system invests where the design lives | Original direction |
| Motion philosophy | None on the marketing pages: they need no client JavaScript at all | Recorded in the QA record as a performance position, not an accident. A document does not animate | Original direction; platform decision |

## Change notes

- An interactive ROI calculator was rejected at intake review: its inputs would be guesses dressed as math, which violates the brief's rule that every number must be defensible. The pricing page works one firm's math in the open, with assumptions named.
- Testimonial cards were rejected: two named firms are quoted in full sentences inside the text flow, where they read stronger than cards would.
