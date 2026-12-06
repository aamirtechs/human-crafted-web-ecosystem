# Conversion evidence: the research base

Every build rule in this module traces to a finding recorded here. Each finding states its source, its date or refresh note, and what it means for the build. Nothing in this file is stated more strongly than its source states it, and approximate figures are marked as approximate.

The sources are the Baymard Institute (large-scale ecommerce usability testing and survey research), the Nielsen Norman Group (ecommerce user research), Deloitte's "Milliseconds make Millions" study (2020, produced with Google data), and the Google and SOASTA mobile benchmark analysis (2017). Where a finding is a research theme rather than a measured figure, it is labeled a theme.

## 1. Abandonment and checkout

**The average cart abandonment rate is about 70 percent.**
Source: Baymard Institute, a running meta-analysis of published cart abandonment studies, updated as new studies appear.
What this means for the build: abandonment is the normal outcome, not an anomaly. The design job is to remove the specific, known causes below, not to decorate the funnel. A store's own measured rate, once it has traffic, replaces this figure for all decisions.

**Why shoppers abandon: the stated reasons, in rank order.**
Source: Baymard Institute abandonment survey, refreshed periodically. Shares are approximate, and respondents could be describing their most recent abandonment rather than every one.

| Stated reason | Approximate share |
| --- | --- |
| Extra costs (shipping, tax, fees) too high | about 48 percent |
| The site required creating an account | about 24 percent |
| Delivery was too slow | about 22 percent |
| A long or complicated checkout process | about 18 percent |
| They did not trust the site with card information | about 17 percent |
| The site did not let them calculate the total order cost up front | about 16 percent |

What this means for the build: the top of the list is dominated by cost surprises and forced commitments, not by price itself. The rules that follow from this table are the spine of [cart-and-checkout.md](cart-and-checkout.md): show the full cost as early as it can be calculated, offer guest checkout, state delivery times as dates, and keep the checkout short. Note that the first and last reasons are the same failure seen from two sides: the total was not knowable when the shopper needed to know it.

**A better checkout design alone is worth a large conversion gain.**
Source: Baymard Institute, large-scale checkout usability testing. Baymard's published estimate is that the average ecommerce site can gain about 35 percent in conversion rate from a better checkout design alone. Their testing also finds that the average checkout presents roughly twice as many form elements as needed, and that most sites can cut checkout fields substantially.
What this means for the build: checkout work is not polish; on Baymard's estimate it is the highest-value design work on the site. The field count of a checkout is a design decision with a measured cost, and every field must justify itself against the payment and legal requirements, as the playbook already demands. Treat the 35 percent figure as Baymard's estimate for an average site, not as a promise for any individual store.

## 2. Product pages

**Shoppers need several image types, including the product in use and at scale.**
Source: Baymard Institute product page research (theme, not a single figure). Across its product page testing, Baymard finds that shoppers look for more than the standard pack shot: the product in use, the product at a scale they can judge, and detail views. A gallery of near-identical studio angles does not answer the questions shoppers bring to it.
What this means for the build: the blueprint in [product-page-blueprint.md](product-page-blueprint.md) specifies the image set by question answered (what it is, how big it is, how it is made, how it is used), not by count. This agrees with the playbook's photography rule; the research is why the rule exists.

**Missing shipping and returns information on the product page loses the sale at the product page.**
Source: Baymard Institute product page research (theme). Shoppers who cannot find delivery cost, delivery time, and returns terms while deciding leave to find them, and many do not come back. The information exists somewhere on most sites; the failure is that it is not on the page where the decision is made.
What this means for the build: delivery estimate, delivery cost or its honest range, and the returns headline sit in the buy column of the product page, not only on a policy page. The playbook states this as a rule; Baymard's testing is the evidence under it.

**A product page must answer availability, total price, and delivery before it persuades.**
Source: Nielsen Norman Group ecommerce research (theme). NN/g's product page research puts the factual questions first: is it available, what does it cost in total, and when does it arrive. Persuasion copy that delays those answers works against the decision.
What this means for the build: the buy column order in the blueprint is fixed by this finding. Price, variant availability, and delivery come before story, however good the story is.

**Shoppers compare across tabs, so specifications must be complete and copyable.**
Source: Nielsen Norman Group ecommerce research (theme). Comparison shoppers keep several product pages open at once and move facts between them. Incomplete specifications, or specifications locked inside images, break the comparison and the incomplete product loses by default.
What this means for the build: specifications are real text, complete against the category's decision attributes, in the same structure on every product, so two tabs can be compared line by line. The playbook's specification rules (dimensions, materials with percentages, compatibility named by model) are the standard this finding points at.

## 3. Listing and search

**Filters that return dead ends, or hide their applied state, make shoppers abandon the category.**
Source: Baymard Institute listing and filtering research (theme). In Baymard's testing, shoppers who hit an empty result set from a filter combination, or who cannot see which filters they have applied, treat the category as broken or exhausted and leave it, even when the shop stocks what they wanted.
What this means for the build: filters show counts, incompatible combinations are prevented or answered with a useful empty state, and applied filters are always visible and removable. The full rules are in [listing-and-search.md](listing-and-search.md).

**On-site search that cannot handle typos, synonyms, or product-type queries fails a large share of real queries.**
Source: Baymard Institute search research (theme). Real shopper queries contain misspellings, the shopper's word for the product rather than the catalogue's word, and product-type descriptions ("waterproof boots") rather than product names. Search engines that match only exact catalogue terms return empty or irrelevant results for queries a human clerk would understand instantly.
What this means for the build: search is tested against a written set of real query types before launch (misspelled, synonym, product-type, and feature queries), and a no-results page is a designed page with suggestions and a way to ask, never a dead end. Shoppers who search are the highest-intent visitors on the site, as the playbook notes; failing them is the most expensive search failure there is.

## 4. Speed

**A 0.1 second mobile speed improvement was associated with about an 8.4 percent rise in retail conversion.**
Source: Deloitte, "Milliseconds make Millions" (2020), analyzing mobile site data provided with Google. The figure is the retail result from that study; other sectors in the same study differed.
What this means for the build: speed work is conversion work with a published evidence base, and mobile speed specifically, because that is what the study measured. The figure dates from 2020 and describes the sites in the study; it justifies the budgets in [optimization.md](optimization.md), it is not a forecast for a given store.

**Bounce probability climbs steeply as mobile load time passes one second.**
Source: Google and SOASTA mobile benchmark analysis (2017). The probability of a mobile visitor bouncing rises about 32 percent as page load goes from 1 to 3 seconds, and about 90 percent as it goes from 1 to 5 seconds.
What this means for the build: the first seconds are where the visitors are lost, so the performance budgets in [../qa/performance/README.md](../qa/performance/README.md) are conversion requirements, not engineering hygiene. These benchmarks date from 2017 and describe the mobile web of that period; the direction has not reversed in any later published benchmark, but the exact percentages should be re-verified before they are quoted to a client.

## 5. Trust and proof

**About 17 percent of abandoning shoppers said they did not trust the site with their card information.**
Source: Baymard Institute abandonment survey (same survey as section 1, refreshed periodically; share approximate).
What this means for the build: payment trust is established by recognizable payment providers, honest company identity (a real name and address, as the playbook requires), and a checkout that looks maintained and behaves predictably. Trust badges as decoration are not a substitute for any of that, and this module does not prescribe them.

**Proof works when it is specific, and shoppers discount proof that reads as manufactured.**
Source: stated here as the joint position of the playbook's review rules and the research themes above rather than as a measured figure. Reviews with a real distribution, specifics in the text, verified purchase marks, and recent dates are the playbook standard; the product page research in section 2 explains the mechanism, which is that shoppers are verifying a decision, and verification material that cannot itself be verified fails at its job.
What this means for the build: the blueprint requires review distributions and specifics, forbids review summaries with no text behind them, and treats any invented proof as a fabricated claim under the honesty rule in [README.md](README.md).

## Re-verification rule

Every figure in this file is re-checked against its source at the start of a store project, before it is used to set a budget, choose a design, or brief a client. Sources move: Baymard refreshes its datasets, and benchmark studies are superseded. A figure that cannot be re-verified, or whose source can no longer be found, is downgraded in place: it may still be used as a direction ("checkout friction is the largest controllable loss") but it is never quoted to a client as a fact, and it is marked in this file at the next maintenance pass. The module's rules are written to survive their figures: if every percentage here changed tomorrow, the build rules would stand, because each one also serves the shopper's decision directly.
