# Design synthesis

Synthesis is where reference analysis becomes a design position. [Reference intelligence](../reference-intelligence/README.md) observes. Synthesis decides: what this project will learn from each reference, what it will refuse, and how the learned parts combine into a design that belongs to none of them.

## The mapping table

Every synthesis is built on one table. One row per reference, three columns, no exceptions:

| Reference | What to learn | What to leave behind |
|---|---|---|
| | | |

- **What to learn** names mechanisms, not aesthetics. "The product index used as the homepage hero" can be learned. "The elegant vibe" cannot; send it back to analysis until it resolves into mechanisms.
- **What to leave behind** is mandatory. A reference with nothing in this column has not been analyzed, it has been admired. Every strong site does things that are wrong for this project: wrong scale, wrong business model, wrong audience, wrong budget. Name them.
- Each row cites the reference's intelligence report. A learn item that is not in a report does not enter the table.

## Selection rules

1. **One primary teacher per dimension.** For each design dimension (typography, navigation, color, hero composition, imagery, motion, product presentation, and the rest of the report dimensions), exactly one reference is the primary teacher. The mapping table's learn column, read across all rows, must assign every dimension once. If two references both claim typography, the synthesis is undecided, and undecided synthesis produces blended, average design.
2. **Never two.** Secondary influence is recorded as a note, never as a co-teacher. The moment two sites teach the same dimension, the design starts averaging them, and averaging is the mechanism that produces generic work.
3. **A dimension may be taught by no reference.** When none of the references handles a dimension well, the table says "no teacher: decide from the brand." That row is the project's opportunity; it is where the gap lives (see below).
4. **The anti-reference teaches by negation only.** Its entries appear exclusively in the leave-behind column, for every row's benefit. Nothing is learned from it directly.
5. **Every learn item must survive the brand test.** State the mechanism in one sentence without naming the reference. If the sentence only makes sense for that reference's business, the item belongs to that business and moves to leave-behind.

## The combination method

With the table complete, combine in this order:

1. **Fix the convergences.** Decisions several references share are category expectations. Adopt them unless the brief gives a reason not to, and record any refusal. Visitors judge a site against its category before they judge it on its own terms.
2. **Decide each divergence on purpose.** Where the primary teachers disagree, the disagreement is a fork the project must take deliberately. Divergences usually map onto something real in the brand (day versus night, cheap versus dear, broad versus deep). Find that mapping; it is the design's argument.
3. **Claim the gap.** Name what none of the references do that this brand could own: a fact, a ritual, a schedule, a material, a local habit. The gap becomes at least one layout signature in the direction statement. A synthesis with no gap produces a competent collage. A synthesis with a gap produces a site.
4. **Write the combination as the site's structure.** Section order, hero choice, and navigation come out of steps 1 to 3, in that order. If the structure could be described without mentioning the brand, return to step 3.

## Anti-copy guardrails

- **Structure may be learned; expression must be original.** You may learn that an index makes a better hero than a banner. You may not reproduce the reference's index: its typography, its spacing, its wording, its order of items. Structure is an idea. Expression is the work.
- **The swap test.** Take the draft design, swap in the primary teacher's name, logo, and photography. If the result looks like that reference's site with new pictures, the expression was copied. Redesign the expression; the structure may stay. This test is run again in [`qa/originality/`](../../qa/originality/README.md) before launch.
- **No surface borrowing.** Colors, typefaces, and image treatments are never copied as values. They are re-derived from the brand's world, informed by what the analysis measured (a ratio, a proportion, a restriction on where the accent may appear). Borrowing a measured relationship is learning. Borrowing a hex value is copying.
- **Distance check.** Before the brief is approved, list the three most recognizable features of each reference's homepage. The new design may share at most one with any single reference, and that one must be a convergence (a category expectation), not a signature.

## Output: the synthesis brief

The synthesis produces one document, the synthesis brief, containing:

- The mapping table, complete
- The convergences adopted and any refused, with reasons
- The divergences and the decision taken on each
- The gap, stated as the thing this brand will own
- The dimension assignments (primary teacher per dimension, or "no teacher")
- The distance check result

The brief feeds two things directly: [creative direction](../../core/creative-direction.md), which turns it into the direction statement and the identity record, and [token generation](../../design-system/token-generation/README.md), which derives the palette, type, and spacing values from the brief's measured relationships. The brief is filed in [project memory](../../core/project-memory.md) at launch, as approved, including its avoid lists. Use the [synthesis worksheet](synthesis-worksheet.md) to build one.
