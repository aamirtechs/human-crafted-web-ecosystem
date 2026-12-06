# Brief: Ledgerline

The intake from `core/reference-intake.md`, completed in miniature.

## The business

- **Name and offer.** Ledgerline, bookkeeping automation for small bookkeeping and accounting firms. It connects to a client's bank feeds and accounting platform, matches transactions to ledger entries, posts the routine ones, and queues the rest as exceptions with a suggested treatment.
- **Who buys.** Owners of bookkeeping firms with 3 to 15 staff, serving 20 to 200 small-business clients each. They buy in the moment a staff bookkeeper resigns, or when month-end close starts eating the second week of every month.
- **Price position.** Mid-market, priced per client file so a firm can pass the cost through. Practice tier: $189 a month for up to 25 client files. One real comparison the buyers make: a part-time bookkeeper costs roughly $2,400 a month.
- **Geography.** United States and Canada at launch. The site serves firms, not their clients, and says so.
- **History and proof.** Founded 2021. 340 firms on the platform as of this brief. The company publishes its measured auto-match rate across all connected accounts, 96.4 percent for the trailing quarter, with the method described on the security page. Two named customer firms agreed to be quoted.
- **Competitors.** The incumbent accounting platforms' built-in bank rules, one venture-backed automation rival, and the status quo: a staff bookkeeper with a spreadsheet. The status quo is the real competitor and the copy treats it that way.

## The references

- Mercury (mercury.com). The founders like the restraint: a banking product that presents itself in plain type and lets the product speak.
- Bench (bench.co). The category reference. The founders like that Bench publishes pricing and talks to small firms in plain words, and dislike the illustration style, which they find aimed at consumers rather than operators.
- Anti-reference: a rival's site with a dark gradient hero, a floating dashboard screenshot at an angle, and the headline promise of a revolution in bookkeeping. The founders would close the tab themselves.

Full worksheets are in [reference-analysis.md](reference-analysis.md).

## Platform and constraints

- **Platform.** Next.js, App Router. The marketing site shares a codebase and a design system with the product's logged-in shell, and the team ships in TypeScript. Chosen in Phase 6 for team and maintenance reasons.
- **Assets.** The product's own design tokens, a wordmark, no photography at all (a deliberate constraint, see the decision log), and export samples from the product with client names replaced.
- **Constraints.** Every performance and accuracy number on the site must be one the company publishes and can defend. No customer logos without written permission; two firms are quoted by name instead. Financial-services adjacency means no earnings claims and no tax advice anywhere in copy.

## Pages and features

| Page | Purpose | Content status |
| --- | --- | --- |
| Home | What it does, shown in a table; how matching works; proof; pricing summary | Written for this project |
| Pricing | Tiers, per-file math worked in the open, terms in plain words | Written for this project |
| How matching works | The matching rules and the exception queue in detail | Planned, summarized on home |
| Security | Data handling, retention, the published match-rate method | Planned |
| Customers | The two named firms, in their words | Planned, one quote used on home |

Features: a working trial signup flow (outside this example's scope), documentation, and a status page. The marketing pages themselves carry no interactive demos; the table on the homepage is the demo.

## Voice

Precise, dry, numerate.

- Approved sentence: "Ledgerline matched 96.4 percent of transactions last quarter. The other 3.6 percent are the job."
- Approved sentence: "Your staff should spend their judgment on the exceptions, not their eyesight on the routine."
- A sentence they would never say: "Supercharge your practice with our game-changing platform."

## Success, first ninety days

- 120 trial signups from firms with 20 or more client files.
- Pricing page to trial-start conversion above 8 percent.
- Fewer than 5 percent of trials citing "did not understand what it does" in the exit survey, the current site's most common answer.

## Identity sentence

Bookkeeping software that behaves like a careful junior accountant: it reconciles the routine, shows its work in tables, and stops where judgment starts.
