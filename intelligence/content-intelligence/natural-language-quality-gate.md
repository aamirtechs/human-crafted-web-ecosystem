# The natural-language quality gate

The quality gate is the last check copy passes before publication. It is a set of mechanical and judgment checks with pass and fail criteria, not a style opinion. A page either passes the gate or returns to draft. The gate exists because the failures it catches are the ones writers stop seeing in their own text: repeated phrases, claims with nothing under them, headings that could sit on any site in the category.

The gate is run as part of the content workflow in [the content intelligence module](README.md) and its results are recorded with the checks in [the content quality QA module](../../qa/content-quality/README.md). It complements the banned-phrase scan in `scripts/check_all.py`, which catches a fixed list automatically. The gate catches patterns, which a fixed list cannot.

## Check 1: repetitive phrases across pages

Repetition inside one site is the clearest sign of copy written to fill space. A phrase the business would say once, at the counter, appears on six pages because it was written once and pasted.

**Method.** Extract every phrase of four or more consecutive words from the site's body copy, excluding navigation labels, footer text, addresses, and legal lines. Count occurrences across pages. Then read each repeated phrase in context.

**Thresholds.**

- A four-plus-word phrase appearing on three or more pages fails, unless it is a factual statement that must stay identical: opening hours, a delivery policy, an allergen warning. Factual repeats are recorded as approved repeats in the project notes.
- A distinctive phrase (a slogan-like line, a metaphor, a turn of phrase) appearing on two or more pages fails. Distinctive language works once. Twice is a habit, three times is a template.
- The same sentence opening ("We are proud to", "Here at", the business name followed by a verb) starting more than two paragraphs across the site fails.

**Worked example.** A bakery site draft used "baked fresh every morning in our family ovens" on the homepage, the bread page, the wholesale page, and the about page. Four pages: fail. The fix kept the line on the bread page, where it sits beside the bake times that prove it, and replaced it elsewhere with the specific fact each page actually needed: the wholesale page got the delivery schedule, the about page got the year the ovens were installed.

## Check 2: exaggerated marketing claims

A claim is a statement a visitor is asked to believe. The gate's rule: a superlative or guarantee either carries its evidence on the page or comes out.

**Claim patterns that fail without proof on the page:**

- "the best" applied to the business, its products, or its service, in any form ("best bakery in town", "our best-selling" is exempt because sales are countable, and the count or the till record is the proof)
- "number one" or "#1" without naming the ranking, who published it, and when
- "world-class", "world renowned", "industry-leading", "award-winning" without the award named
- "guaranteed results", "guaranteed satisfaction", or any guarantee of an outcome the business does not control
- "everyone loves", "customers always", "nobody does it like" and other claims about all customers or all competitors
- Percentages and savings ("save 50 percent", "twice as fast") without the baseline named
- "trusted by thousands", "loved by many" and other crowd claims without a number and a source

**What counts as proof.** A named award with its year. A review count with the platform named. A sales figure from the business's own records, stated as a figure. A certification with the certifying body named. Proof sits on the same page as the claim, in the same section where possible.

**Pass and fail.** One unproven superlative or guarantee anywhere on a page fails the page. The fix is one of three: add the proof, narrow the claim to what is provable ("our most ordered loaf" with the order count), or delete the claim. Rewriting a superlative into a vaguer superlative ("truly exceptional") is not a fix; vague claims are checked under the same rule, because the visitor is still being asked to believe something with nothing under it.

## Check 3: generic headings

A heading fails if it could be pasted onto a competitor's page without anyone noticing. The gate keeps a list of failing patterns. Each pattern below is shown with the kind of rewrite that passes: a heading carrying a fact, a name, a number, or the section's actual subject.

| Failing pattern | Why it fails | Passing rewrite |
| --- | --- | --- |
| "Welcome to our website" | Greets the visitor with the fact that they are on a website | The business's actual offer: "Bread, cakes, and Saturday loaves" |
| "Quality you can trust" | An unproven claim doing the work of a heading | "The starter is eleven years old" |
| "Solutions for your needs" | Names no product, no need, no customer | "Wholesale bread for cafes: six accounts, daily delivery" |
| "Our services" as a page H1 | A filing label, not a subject | "Repairs, servicing, and parts" or the page's main service named |
| "Why choose us" | Every site in the category asks it; the answer is the page, not the heading | "Two mechanics, both factory trained" |
| "What we do" | The visitor came to find out; the heading must start telling them | "We rebuild diesel injectors" |
| "Get in touch" as the only contact heading | Hides the channels | "Call, visit, or send the form" |
| "Our commitment to excellence" | Commitment and excellence are both unmeasured | "Every repair leaves with a 12 month parts warranty" |
| A heading that is only the business name, repeated as H1 on inner pages | Wastes the one heading that states the page's subject | The page subject, with the business name in the title tag instead |

**Pass and fail.** Any H1 matching a failing pattern fails the page. Two or more section headings matching patterns fail the page. A heading the reviewer cannot classify is read against the competitor test: paste it onto a rival's site; if it fits, it fails.

## Check 4: unnecessary punctuation

Punctuation is tone at the smallest scale. Excited punctuation on a calm business reads as desperation, and decorative punctuation is one of the most reliable machine-writing tells.

**Rules.**

- **Exclamation marks.** At most one per page, and only in a genuinely exclamatory context: a celebration announcement, a child's party page. Zero is the expected count on service, product, and policy pages. An exclamation mark in an error message, a price, or a form label fails the page outright.
- **Em dashes.** An em dash used as a pause or an aside is banned in this system's copy. The mark of the failure is a sentence where a dash does the work a period should: two thoughts joined by a dash become two sentences, or a comma if the join is real. (This rule is stated in words because the gate document itself follows it.)
- **Ellipses.** An ellipsis is allowed in quoted speech and nowhere else. Trailing off in headings, buttons, or product text ("Fresh bread, daily...") fails.
- **Capitalization.** All-caps words are for acronyms and labels of three words or fewer. A full sentence in caps fails. Capitalizing ordinary nouns for importance ("Our Bakers use Quality Ingredients") fails.
- **Question marks.** One per heading at most, and a heading that asks a question must be followed by text that answers it directly.

## Check 5: filler intensifiers and brochure phrases

Intensifiers promise emphasis and deliver none. The gate flags the following words and phrases wherever they appear in body copy. A flagged item is not automatically a failure; it is a mandatory review point, and the reviewer either finds the fact the word was standing in for or deletes the word.

**Filler intensifiers:** very, truly, really, incredibly, extremely, absolutely, perfectly, completely, totally, just (as a softener), simply (as a softener).

**Suspect phrases, reviewed on sight:** elevate your, empower, leverage, unlock the, seamless, cutting-edge, state-of-the-art, revolutionize, game-changer, next-level, in today's fast-paced world, welcome to our website, quality you can trust, solutions for your needs, your one-stop shop, we pride ourselves on, look no further, dream come true, take your business to the next level.

**Banned outright in delivered copy:** welcome to our website, quality you can trust, solutions for your needs, in today's fast-paced world. These four have no factual rewrite because they contain no information to rescue. They are deleted, and the sentence is rebuilt from a fact or removed.

**Worked example.** Draft: "We pride ourselves on our truly exceptional cakes, crafted to take your celebration to the next level." Three flags. The facts underneath, once asked for: the bakery makes about 40 celebration cakes a month, orders need two weeks, and the chocolate cake uses a specific couverture. Rewrite: "About 40 celebration cakes a month leave this kitchen. Order two weeks ahead. The chocolate cake is made with 70 percent couverture, not compound." Longer, and every word of it earns its place.

## Scoring

Each check is scored per page. The page's gate result is its worst check result; there is no averaging away a failure.

| Check | Pass | Warning (fix before shipping if the page is high-traffic) | Fail |
| --- | --- | --- | --- |
| Repetitive phrases | No phrase over threshold | One borderline factual repeat, recorded | Any distinctive phrase repeated, or a phrase on 3+ pages unrecorded |
| Claims | Every superlative and guarantee proven on the page | One vague claim ("exceptional") with a fix scheduled | Any unproven superlative, guarantee, or crowd claim |
| Generic headings | No heading matches a failing pattern | One section heading borderline | Any H1 matching a pattern, or 2+ section headings matching |
| Punctuation | Within all limits | One exclamation over the page budget | Exclamation in an error, price, or label; an em dash used as a pause; a sentence in caps |
| Intensifiers and phrases | No flags, or every flag resolved to a fact | Up to two flags resolved by deletion | Any banned phrase present; three or more unresolved flags |

**Site result.** A site passes the gate when every page passes or carries warnings only, and every warning has a named fix and a date in the project notes. One failing page blocks the launch of the pages that link to it, because visitors will reach it.

## How the gate is run in QA

1. The writer self-runs the gate at the end of drafting, using this document, and attaches the scored table to the draft.
2. The QA pass re-runs the gate independently, as part of the checks recorded in [the content quality QA module](../../qa/content-quality/README.md). The QA reviewer does not accept the writer's table; repetition counts and claim checks are redone, because both are easy to undercount in your own text.
3. Failures return to the writer with the failing check and the failing text quoted. Fixes are re-gated, not spot-checked: a page that failed on claims gets its full claim check again after the rewrite, since rewrites introduce new claims.
4. The final scored tables are stored with the project's QA records. When copy is edited later, the edited pages are re-gated before the edit ships. Small edits are how banned phrases creep back in.
