# Optimization: performance and experimentation

A store is optimized in two senses that are often confused. The first is speed: the store loads fast enough that slowness stops costing orders. The second is learning: after launch, the store improves by testing changes against evidence instead of by opinion. This document covers both. The first half extends the performance budgets in [qa/performance/README.md](../qa/performance/README.md) for commerce pages. The second half sets the rules for experimentation that the honesty standards in this module can live with.

The findings behind both halves are collected in [conversion-evidence.md](conversion-evidence.md): the speed research from Deloitte and Google, and the checkout and abandonment research from Baymard. This document states the standards; the evidence file carries the numbers and their sources.

## Part 1: Performance optimization for commerce

The general budgets in [qa/performance/README.md](../qa/performance/README.md) apply to stores unchanged: the Core Web Vitals pass lines, the page weight budgets, the method of running Lighthouse and recording conditions. Commerce pages add the following, because store pages have failure modes generic pages do not.

### The product image is the LCP element

On most product pages, the largest contentful paint is the main product image. It is therefore treated as the most performance-critical asset on the site.

- The main product image is served in WebP or AVIF where the platform supports them, at the sizes it actually displays at, with a responsive source set. A 2400-pixel original served into a 700-pixel slot is the most common single cause of a failed product-page LCP.
- The main image is prioritised: it is discoverable in the initial HTML (not injected by a script after load), and it carries the platform's priority or preload mechanism. Below-fold images and gallery images beyond the first are lazy loaded.
- The gallery's first image is the LCP candidate. Variant images are loaded when the variant is selected, not all up front: a product with six colours does not ship six galleries on page load.
- Image dimensions are declared so the gallery does not shift layout as images arrive. On a product page, layout shift in the buy column reads as instability in the price itself, and CLS failures concentrate exactly there.

### Gallery weight discipline

- A gallery is budgeted as a set, not per image: the first image meets the LCP image budget in [qa/performance/README.md](../qa/performance/README.md); the full gallery, loaded progressively, stays within the page weight budget. Zoom views load on demand, at inspection size, when the customer zooms, not on page load for every visitor.
- Video on a product page never autoplays with sound, is poster-framed with the still image, and loads its source on interaction or when scrolled into view on a connection that can afford it. A product video that delays the buy column has its priorities backwards.
- 360 views, configurators, and augmented reality are loaded on explicit customer request only. They are inspection tools for the few, not a load tax on the many.

### Third-party script audit

Stores accumulate third parties faster than any other site type: chat widgets, review platforms, popup and exit-intent tools, personalization engines, recommendation services, analytics tags, advertising pixels, loyalty programmes. Each one is audited at launch and at every performance review, and each one pays rent in one of two currencies: measurable contribution to orders, or it is removed.

- Every third-party script on the store is listed in the QA record with its owner, its purpose, and its weight and main-thread cost as measured. A script nobody can name the owner of is removed on the spot.
- Chat widgets load after the page is interactive, and their launcher never covers the buy button, the filters, or the checkout button on mobile. A chat tool that costs more orders through obstruction and delay than it saves through answers fails the audit.
- Review platforms load their widgets where the reviews are, not on every page. A review badge script on the homepage that delays the hero to display stars for products not on the page is rent without benefit.
- Popup and personalization tools are held to the same timing rule as everything else: nothing third-party blocks first paint or the buy column. A popup that fires on entry also answers to the honesty and interaction standards, not only to performance.
- Tag managers do not exempt tags from the audit. The container is audited by listing what is inside it.

### Platform store bloat

On platform stores, bloat arrives as apps and plugins rather than scripts the builder wrote, and it is audited the same way, in the platform's own terms.

- **Shopify:** every installed app is listed with its purpose and its storefront cost. Apps that inject scripts into the theme are the usual source of product-page weight and layout shift; an app whose feature is unused, or used by a page type that does not need it loading everywhere, is removed or scoped. The platform specifics are in [platforms/shopify/README.md](../platforms/shopify/README.md).
- **WooCommerce:** every plugin is listed the same way. Plugins that enqueue their assets on every page regardless of need are the usual source of checkout slowness; asset loading is scoped to the pages that use the feature where the plugin allows it, and plugins kept for one feature on one page are candidates for replacement by that feature alone. The platform specifics are in [platforms/wordpress/README.md](../platforms/wordpress/README.md).
- On both platforms: an app or plugin installed for a campaign, a season, or an experiment that has ended is removed at the end of it. The audit question is never "might this be useful one day" but "what is this earning this month".

### Commerce budgets summary

| Budget | Standard |
| --- | --- |
| Product page LCP | The [qa/performance/README.md](../qa/performance/README.md) pass line, with the main product image as the measured element |
| Main product image | LCP image budget from the performance QA budgets, at served size, modern format |
| Gallery | First image prioritised; remainder lazy; zoom and 360 on demand only |
| Checkout pages | The strictest budgets on the site: no third-party script that is not the payment provider, the address service, or fraud protection the payment provider requires |
| Third parties | Every one listed with owner, purpose, and measured cost, or removed |

Checkout deserves its line in the table: it is the page where the customer is doing paperwork with money in hand, and it carries the least decoration and the fewest scripts of any page on the store.

## Part 2: Experimentation after launch

Performance work has a finish line: the budgets are met. Conversion improvement does not, and the temptation it creates is to change things continuously and call the activity optimization. The rules below make post-launch improvement an evidence practice instead of a churn practice. They are also what keeps experimentation honest: a test is a way of finding out, never a way of dressing up a dark pattern as a finding.

### Instrument first

No experiment runs on a store that cannot see its own funnel. Before the first test, the store records, at minimum, these events with the product, category, and price context attached:

1. Product view.
2. Add to cart.
3. Cart view.
4. Checkout started.
5. Delivery information completed.
6. Payment information completed.
7. Purchase, with order value and the items bought.
8. Search submitted, with the query and the result count, including zero results.
9. Filter applied, with the facet and the resulting count.

The funnel these events describe is read by page type and by device, because a checkout problem on mobile and a checkout problem on desktop are different problems with different fixes. Instrumentation is verified against real orders before any result is trusted: if recorded purchases and actual orders disagree, the instrumentation is the bug.

### Form the hypothesis from evidence

Every experiment starts as a written hypothesis with three parts: the observation (what the funnel data, the audit, support tickets, or session evidence shows), the change (the one thing that will differ), and the expected effect (which funnel step moves, and roughly by how much, and why). "The product page could be better" is not a hypothesis. "Buyers on mobile reach the product page and leave without adding to cart at twice the desktop rate since the gallery change; restoring the sticky buy action on mobile will recover part of that gap" is.

Evidence sources, in the order this system trusts them: the store's own funnel numbers; findings from the conversion audit in [qa/commerce/README.md](../qa/commerce/README.md); support and returns records, which name friction in customers' own words; and last, patterns seen on other stores. A pattern copied from another store, however successful there, enters the backlog as a hypothesis with the weakest evidence grade, because their customers, prices, and traffic are not this store's.

### Run the test properly

- **One change per test.** A test that changes the gallery, the price display, and the button text together produces a result nobody can act on. Sequential small tests beat simultaneous large ones for learning, which is the point.
- **Decide the sample before starting.** The traffic needed and the decision threshold (what difference, in the primary metric, will count as a result) are written down before the test starts, from the store's baseline rate and traffic. A store with low traffic needs longer tests and larger expected effects, and sometimes the honest conclusion is that a change cannot be tested at this volume and must be decided on audit evidence and judgement instead, recorded as such.
- **Run to the decision point.** The test runs until the pre-decided sample is reached, covering full weekly cycles so weekday and weekend shoppers are both represented. Checking results daily is fine; stopping early because an early peek looks good, or looks bad, is not. Early results in a running test are mostly noise wearing a costume.
- **Guard the other metrics.** The primary metric (usually completed orders per session, or the funnel step the hypothesis targets) is watched alongside revenue per session, returns rate, and error rates. A change that lifts orders and lifts returns by more is a loss the primary metric alone would call a win.
- **Honesty is not a variable.** Tests may vary layout, order, wording, imagery, and which true information is emphasised. Tests may never vary the truth: no experimental fake scarcity, no test of hidden fees against visible ones, no countdown whose honesty is the treatment. A variant that would fail the evidence test if shipped does not become acceptable because it is temporary.

### Record everything, including the losses

Every experiment, won, lost, or inconclusive, is recorded in the project decision log: the hypothesis, the change, the sample and threshold decided in advance, the result, and the decision taken. Losses are recorded with the same care as wins, because a backlog that only remembers wins will re-run the same losing ideas every year under new names. Inconclusive is a result too, and it usually means the effect, if any, is smaller than the store's traffic can detect, which is itself useful knowledge about where to spend effort.

### The backlog

Experiments wait in a prioritized backlog, ordered by expected value: the size of the funnel leak the hypothesis addresses, multiplied by how much of the traffic passes through it, discounted by the cost of building the change and by the weakness of the evidence behind it. Audit findings that are defects (a broken filter, a missing delivery estimate, a checkout error that discards data) are not backlog items at all: defects are fixed, not tested. The backlog is for genuine questions, and it is reviewed on the same cycle as the performance audit, so the store's speed and the store's learning are maintained together.
