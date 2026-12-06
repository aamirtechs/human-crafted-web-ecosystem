# The conversion audit

The conversion audit checks a store against the four commerce standards in this repository: the [product page blueprint](../../commerce/product-page-blueprint.md), [listing and search](../../commerce/listing-and-search.md), [cart and checkout](../../commerce/cart-and-checkout.md), and [optimization](../../commerce/optimization.md). It runs at Phase 12 alongside the other QA engines, on the staging build, and its findings are graded with the same severity scale as every other finding in this system: [qa/scoring-rubric.md](../scoring-rubric.md).

The audit is a checklist worked by a human with the store open, not a tool run. Automated evidence supports it: the funnel instrumentation and performance measurements from [commerce/optimization.md](../../commerce/optimization.md), and the performance results from [qa/performance/README.md](../performance/README.md). But the audit's questions are judgement questions (is this stock state true, is this total visible early enough, does this filter dead-end), and they are answered by using the store the way a customer does: on a phone and a desktop, as a guest and signed in, with real products, real variants, and a real payment method in test mode, through to a completed order.

## The precedence rule

Conversion findings never outrank accessibility or honesty findings. A change that would lift conversion by misleading customers, or by making the store harder for disabled customers to use, is not a finding with a severity; it is a rejected idea, recorded as rejected. Where an audit item and an accessibility item conflict in a proposed fix, accessibility wins and the conversion problem is solved another way. The audit also never recommends testing a dishonest variant: the experimentation rules in [commerce/optimization.md](../../commerce/optimization.md) bind the audit's recommendations.

## How severity is graded here

The general definitions are in [qa/scoring-rubric.md](../scoring-rubric.md). Applied to commerce:

- **Critical** is for dishonesty and breakage: fabricated claims and states, and any defect that stops an order completing. A fabricated countdown that restarts, a stock message that is not the stock position, reviews presented as verified that are not, a fee revealed only at payment, a checkout error that discards the customer's entries. These are evidence-test and functionality failures, and they block delivery with no waiver for the honesty failures.
- **Major** is for friction and doubt that measurably cost orders without lying to anyone: information the customer needs that is absent or late (no delivery estimate on the product page, the total hidden until the final step), forced account creation before checkout, a filter combination that returns a dead end, delivery charges first revealed at checkout.
- **Minor** is for weaknesses that erode confidence or speed without blocking a decision: a missing per-variant gallery image in a category where the variant difference is subtle, a sort order missing a useful option, a confirmation email that is complete but hard to scan.

Grades are starting points, adjusted by category and placement the way the rubric describes: the same defect on the store's best-selling product is graded harder than on a long-tail product, and a defect in the primary journey is graded harder than the same defect in an account page.

## Audit: storefront availability

Checked first, logged out, before any page audit. A store a visitor cannot reach has no other scores.

| Check | Severity |
| --- | --- |
| The shop, category, and product pages render the catalog to a logged-out visitor: no coming soon mode, maintenance mode, or platform placeholder in front of them (WooCommerce enables store coming soon mode by default on new installs) | Critical |
| The site title and tagline are the business's own, not the platform defaults | Major |
| A test order can be placed end to end by a guest | Critical if it cannot |

## Audit: product page

Against [commerce/product-page-blueprint.md](../../commerce/product-page-blueprint.md). Audited on the store's best-selling product, one product with many variants, one product with low stock, and one out-of-stock product.

| Check | Severity |
| --- | --- |
| Price is present, current, and the variant's own price updates when the variant changes | Critical if wrong, Major if late |
| Delivery estimate appears on the product page as a date or window, before the cart | Major |
| Stock state is the true stock state, in the blueprint's vocabulary (in stock, low, backorder with date, out of stock with notify) | Critical if fabricated |
| Countdowns, offer deadlines, and viewer or scarcity claims correspond to real deadlines and real stock | Critical if fabricated |
| Gallery covers every variant, and selecting a variant shows that variant | Minor to Major by category (Major where variants differ visibly, such as colour or finish; Minor where the difference is a size) |
| Specifications are complete and factual for the category (dimensions, materials, compatibility, warranty as the category requires) | Major |
| Reviews shown are real, carry a distribution including critical reviews, and any verified mark is earned | Critical if fabricated |
| Returns position is stated or one click away from the buy column, including who pays return postage | Major |
| The buy action is reachable on mobile without scrolling back up, and the buy column is sticky or equivalent on desktop | Major |
| Cross-sell and recommendations do not displace decision information or appear before it | Minor |

## Audit: listing and search

Against [commerce/listing-and-search.md](../../commerce/listing-and-search.md). Audited on the largest category, one filtered view, and three searches: a product name, a category term, and a term with no results.

| Check | Severity |
| --- | --- |
| Every filter combination either returns products or a guided recovery (nearest matches, the filter to relax, a way to ask); no dead end exists | Major |
| Filter counts are true and update with the selection | Major if wrong |
| Product cards show price, availability, and variant hints without a click | Major |
| Sorting includes price and popularity or best-selling, and does what it says | Minor, Major if a sort lies |
| Search matches product names, categories, and the terms customers actually use, and tolerates misspellings | Major |
| A zero-results search offers suggestions, similar products, and a contact route, never a blank apology | Major |
| Filtered URLs do not generate thin duplicate pages at scale (checked against the SEO position in [categories/ecommerce.md](../../categories/ecommerce.md)) | Minor |
| Filters, sorting, and variant controls are real form controls, keyboard operable, with changes announced | Graded under accessibility, and it outranks this table |

## Audit: cart

Against [commerce/cart-and-checkout.md](../../commerce/cart-and-checkout.md).

| Check | Severity |
| --- | --- |
| Cart persists across sessions for signed-in customers and across visits on one device for guests | Major |
| A restored cart with a changed price or availability states the change on the line | Major |
| Quantity and variant can be edited in the cart; removal names the item and is reversible | Major |
| Delivery options appear in the cart with real prices and dates, not first at checkout | Major |
| The full total, including taxes where the market expects it, is visible in the cart; estimates are labelled with their basis | Major |
| Free-shipping indicator, if present, uses a real fixed threshold that does not move | Critical if the threshold moves or is invented |
| Discount code errors say why the code failed | Minor |
| No pre-ticked add-on, warranty, donation, or consent anywhere in the cart | Critical |

## Audit: checkout

Against [commerce/cart-and-checkout.md](../../commerce/cart-and-checkout.md). Audited as a guest and as a signed-in customer, including one deliberately failed payment and one deliberately wrong address.

| Check | Severity |
| --- | --- |
| Guest checkout is offered by default and presented plainly, not disguised or demoted | Major |
| Account creation is not required before payment; the offer appears after purchase | Major |
| Every field is needed by the order; no field exists for the CRM's benefit alone | Major per field group, Minor for a single stray field |
| Total cost is visible from the first step and updates live as delivery or address changes | Major; Critical if a charge appears for the first time at the payment step |
| Errors are inline, in the field, in words, with the fix; a failed submission keeps every entry | Critical if data is discarded; Major if errors are vague or colour-only |
| Address validation suggests and allows override; it does not hard-reject unusual valid addresses | Major |
| Payment methods include the wallets and local methods of the store's market; express wallet payment is offered where supported | Major |
| Marketing consent is separate and unticked | Critical if pre-ticked or bundled |
| Navigation, banners, and search are absent; the route back to the cart works and loses nothing | Minor, Major if the cart route loses entries |

## Audit: confirmation and post-purchase

Against [commerce/cart-and-checkout.md](../../commerce/cart-and-checkout.md) and [templates/pages/thank-you.md](../../templates/pages/thank-you.md).

| Check | Severity |
| --- | --- |
| Confirmation page and email both carry the full order: lines, variants, total and its parts, delivery method, and the delivery estimate as dates | Major |
| What happens next is stated in order with timeframes, including where tracking appears | Major |
| The support and change-or-cancel route for this order is present, with the order number to quote | Major |
| The account offer appears here, pre-filled from the order, below the order facts | Minor |
| Reorder from the order record takes one action for a returning customer | Minor |
| The confirmation email is complete in itself, not a pointer to sign in | Major |

## Audit: performance and experimentation readiness

Against [commerce/optimization.md](../../commerce/optimization.md) and [qa/performance/README.md](../performance/README.md).

| Check | Severity |
| --- | --- |
| Product pages meet the performance budgets with the main product image as the LCP element | Graded under performance QA |
| Gallery loads progressively; zoom, video, and 360 load on demand | Major |
| Every third-party script and every platform app or plugin is listed with owner, purpose, and measured cost | Major |
| Checkout carries no third-party script beyond payment, address, and required fraud tooling | Major |
| Funnel instrumentation records the nine events and reconciles with real order counts | Major |
| The experiment backlog exists, defects are fixed rather than queued as tests, and past results including losses are in the decision log | Minor at launch, Major at the first post-launch audit |

## The audit record

One record per audit, stored in the project folder with the other QA records. It contains:

- Store, platform, auditor, and date; the products, categories, and searches used; the devices and accounts (guest, signed-in) used.
- The result per section above: pass, or the findings with their severities and the page or product where each was found.
- For every Critical and Major finding, the fix or the recorded waiver path the rubric allows. Honesty findings have no waiver path; the record states the fix.
- The performance numbers relied on, with their conditions, cross-referenced to the performance QA record rather than copied.
- The verdict: Passed or Not passed, following the rule in [qa/README.md](../README.md) that a store with an open Critical finding has not passed, whatever its other scores say.

The audit is re-run after any change to the product page template, the listing system, the cart, or the checkout, and on the store's normal QA cycle after launch, because platform updates and app changes move these pages without asking.
