# Commerce: the conversion system

The category playbook in [categories/ecommerce.md](../categories/ecommerce.md) states the principles of a good store: merchandise the homepage, print prices everywhere, answer the decision questions on the product page, never surprise the buyer at checkout. This module is the evidence layer underneath those principles. It records what large-scale usability research and published benchmark studies actually found, turns the findings into build rules for the product page, the listing and search pages, the cart and checkout, and the optimization pass, and defines the audit that checks a finished store against them.

The module is platform agnostic. A store built on [Shopify](../platforms/shopify/README.md), on [WordPress with WooCommerce](../platforms/wordpress/README.md), or on any other module in `platforms/` follows the same conversion rules, because the findings are about shoppers, not software. Platform modules decide how a rule is implemented; this module decides that it is implemented.

## The files

| File | What it holds |
| --- | --- |
| [conversion-evidence.md](conversion-evidence.md) | The research base: every finding this module relies on, with its source, its date, and what it means for the build |
| [product-page-blueprint.md](product-page-blueprint.md) | The product page as a decision instrument: section order, required facts, image set, variant and stock behavior, proof placement |
| [listing-and-search.md](listing-and-search.md) | Category pages, filters, sorting, product cards, and on-site search that survives real queries |
| [cart-and-checkout.md](cart-and-checkout.md) | Cart behavior, cost transparency, and a checkout built from the abandonment evidence |
| [optimization.md](optimization.md) | The measurement and improvement loop: speed budgets, funnel instrumentation, and test discipline |
| [qa/commerce/README.md](../qa/commerce/README.md) | The conversion audit: the Phase 12 check that grades a finished store against this module |

## How it plugs into the workflow

- **Phase 8 (develop pages and components).** The page inventory for a store takes its product, listing, search, cart, and checkout entries from the blueprints in this module. A store page is not invented per project; it starts from the blueprint and adapts to the project's direction and category.
- **Phase 11 (optimize).** The optimization pass in [optimization.md](optimization.md) runs here: speed against the budgets, funnel instrumentation in place, and the known friction points from the evidence base checked before the gate.
- **Phase 12 (run quality checks).** The conversion audit in [qa/commerce/](../qa/commerce/README.md) runs alongside the anti-slop gate. A store can pass the ten tests and still leak orders through a checkout the evidence says is broken; the audit exists so that cannot happen unnoticed.

## Evidence discipline

Three rules govern every claim in this module:

1. **Rules cite findings.** Every build rule in the blueprints traces to a finding in [conversion-evidence.md](conversion-evidence.md). A rule with no finding behind it is a preference, and it is labeled as one or removed.
2. **Findings are dated.** Each finding carries its source and the year of the study or the refresh cycle of the dataset. Figures that date quickly, especially speed benchmarks and abandonment shares, are marked as such.
3. **Figures are re-verified at project start.** Before a store project quotes a number to a client or designs against a threshold, the figure is checked against its source. A figure that cannot be re-verified is used as a direction, never quoted as a fact. The full rule is stated at the end of [conversion-evidence.md](conversion-evidence.md).

## The honesty rule

This module exists to raise conversion, and it has one rule that overrides every conversion technique in it: **no dark patterns.**

Fake scarcity ("only 2 left" on stock that never runs out), fake countdowns that restart, pre-ticked add-ons and insurance, drip pricing that reveals the real total late, and confirm-shaming copy are not techniques in this system. They are fabricated claims and hidden costs, which makes them evidence test failures under [core/anti-ai-slop.md](../core/anti-ai-slop.md), however well they convert in a short test. The research base supports the honesty rule on its own terms: the single largest stated reason shoppers abandon a purchase is costs they did not see coming. A store in this system earns conversion by removing friction and doubt, and it keeps the second order, which the playbook notes is worth more than the first.

## Relationship to the playbook

The playbook says what a good store is. This module says how we know, page by page, and how a finished store is audited against the knowing. Where the two appear to conflict, the playbook's honesty and specificity rules win: evidence is used to serve the shopper's decision, never to pressure it.
