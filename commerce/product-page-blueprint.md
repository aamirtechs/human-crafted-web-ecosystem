# Product page blueprint

The product page is the decision page. This blueprint turns the principles in [the ecommerce category playbook](../categories/ecommerce.md) into a feature-level build standard: what the page must contain, in what order, and how each feature behaves. It is the reference for the [product detail page template](../templates/pages/product-detail.md), and any template that departs from a Mandatory item here needs a recorded reason in the project decision log.

Every feature is graded:

- **Mandatory.** Required on every product page this system ships.
- **Recommended.** Expected unless the project records why it does not apply.
- **Situational.** Required when the named situation applies, and omitted when it does not.

Where a standard rests on research rather than convention, it cites [the conversion evidence file](conversion-evidence.md). No statistic appears in this blueprint without that file behind it.

One rule governs everything below: the page may only state what is true. No fake scarcity, no countdowns that restart, no invented reviews, no stock states the warehouse does not support. This is the evidence test from the anti-slop standard applied to commerce, and it has no exceptions for offers. See [the commerce module index](README.md) for how the blueprints fit together.

## The buy column

On desktop the buy column sits right of the gallery and stays sticky while the gallery and the long content scroll. On mobile it follows the gallery, and the sticky buy bar (below) carries the action. The contents, in this order:

| Item | Grade | Standard |
| --- | --- | --- |
| Product title | Mandatory | The product name as a shopper would search for it: brand, product type, and the defining attribute. No marketing adjectives in the title itself. |
| Rating summary | Mandatory when reviews exist | Average, star display, and the review count as a number, linked to the reviews section. A page with no reviews shows no rating summary at all, and says so plainly in the reviews section. |
| Price | Mandatory | The selling price, set larger than any other number in the column, with total-cost framing: taxes included or named, and the delivery cost or its starting point stated here, not saved for checkout. See Price presentation below. |
| Variant selector | Mandatory when variants exist | See Variant behavior below. |
| Stock state | Mandatory | One of the four true states: in stock, low stock with the real count or threshold the shop is willing to publish, backorder with the expected date, or out of stock with a notify option. Never a generic green dot. |
| Delivery estimate | Mandatory | A date or date range, computed from the real dispatch and carrier rules for the shopper's region where known. See Delivery and returns below. |
| Buy actions | Mandatory | Add to cart as the primary action. Buy now is Recommended where the platform supports a shortened path. One primary action only: the two never compete at equal weight. |
| Trust and returns line | Mandatory | One line under the buy actions: the returns window and who pays return postage, in plain words, linked to the full policy. Example shape: "Free returns within 30 days." Only if both halves are true. |
| Payment options | Mandatory | The payment methods accepted, shown as names or marks the shopper recognizes. Installment framing follows the rules in Price presentation. |
| Key facts line | Recommended | Two or three decision facts the comparer needs without scrolling: material, size or capacity, warranty. Drawn from the specification table, never new claims. |

### Variant behavior

| Behavior | Grade | Standard |
| --- | --- | --- |
| Price updates | Mandatory | Selecting a variant updates the price immediately, including any per-variant price difference, stated as a difference where the platform shows one base price. |
| Gallery updates | Mandatory | Selecting a variant shows that variant's gallery (see the gallery standard). A color change that leaves the previous color on screen is a defect. |
| Stock updates | Mandatory | Stock state is per variant. An out of stock variant is visible, labeled, and not selectable as if available; hiding it entirely is allowed only when the shop never sells it in that variant. |
| URL updates | Recommended | The selected variant is reflected in the URL so a shopper can share or return to the exact variant. |
| Incomplete selection | Mandatory | If a shopper tries to buy without choosing a required option, the page names the missing option at the control itself and moves focus to it. No generic error banner at the top of the page. |
| Size guidance | Situational: apparel, footwear, and sized goods | A size guide link beside the selector, and fit data from reviews surfaced here when it exists ("runs small" as a measured summary, not a slogan). |

## The gallery standard

The gallery is the online substitute for handling the product. The image set, in this order:

| Image | Grade | Standard |
| --- | --- | --- |
| Clean product shot | Mandatory | The product alone on the shop's standard background, the whole product in frame, true color. This is the first image and the card image everywhere the product appears. |
| In-use shot | Mandatory where the product has a use context | The product doing its job, in a real setting, at real scale. |
| Scale reference | Mandatory for anything whose size is a purchase factor | The product beside a person, a hand, or a familiar object. Dimensions in the specification table do not replace this; shoppers judge size from pictures first. |
| Detail close-up | Mandatory | The material, mechanism, stitching, port, or finish a shopper would inspect in a shop. At least one; two or three for products whose price rests on construction. |
| Packaging | Situational: giftable goods, fragile goods, goods whose unboxing answers a question (what is in the box) | Shows what arrives, including included accessories laid out. |
| Video | Situational: products that move, fold, open, are worn, or make a sound | Short, muted-capable, with controls, showing the motion or fit. Never autoplay with sound. Never the only place a fact appears. |

Behavior:

| Behavior | Grade | Standard |
| --- | --- | --- |
| Zoom and inspection | Mandatory | Click or tap to inspect at a resolution that shows texture. Pinch and keyboard-operable zoom on mobile and desktop. The zoomed view is the same image, larger, never a different render. |
| Per-variant galleries | Mandatory when variants differ visually | Each variant carries its own set. Shared detail shots may repeat; the clean shot and in-use shot may not. |
| Thumbnails and position | Mandatory | Thumbnails or an equivalent position indicator, with the current image identifiable without color alone. |
| Alt text | Mandatory | Each image describes the product, the variant, and what the image shows (front, in use, detail of the clasp). "Image 3" is not alt text. See the accessibility section below. |
| Consistency | Mandatory | One background treatment, one lighting logic, one ratio across the catalogue, per the asset rules in [asset intelligence](../intelligence/asset-intelligence/README.md). |

## Price presentation

| Rule | Grade | Standard |
| --- | --- | --- |
| Total-cost framing | Mandatory | The shopper can learn the full cost from this page: price, whether tax is included, and delivery cost or the threshold for free delivery. A price that grows at checkout for reasons knowable here is a defect. The evidence on surprise costs is in [the conversion evidence file](conversion-evidence.md). |
| Compare-at price | Situational: a genuine reduction | Shown only when the higher price was the real selling price for a real period, or is a verifiable manufacturer price the shop names as such. The saving may be stated as an amount or a percentage, computed from those two real numbers. A compare-at price that exists only to be crossed out is prohibited. |
| Per-unit pricing | Situational: goods sold by weight, volume, length, or in multipacks | Price per unit beside the pack price, in the unit the category shops in, so multipacks and sizes can be compared without arithmetic. |
| Installment framing | Situational: installment payment is offered | The installment amount, the number of payments, and the total payable, with the provider named. "From" pricing that hides the total is prohibited. Installments never replace the full price; they sit under it. |
| Price changes by variant | Mandatory when variant prices differ | The price shown is always the price of the selected variant. No page state may show one variant with another variant's price. |
| Currency and locale | Mandatory | One currency per view, formatted for the shopper's locale, with the currency unambiguous on any page a foreign shopper can reach. |

## Delivery and returns on the page

Delivery and returns are decision content, not policy-page content. The policy pages carry the full terms; the product page carries the answers.

| Item | Grade | Standard |
| --- | --- | --- |
| Delivery estimate | Mandatory | A date or a date range ("arrives Thu 12 to Fri 13 Feb"), computed from dispatch time plus carrier time for the destination where known, and stated as the standard method's estimate. Where the destination is unknown, the estimate is given for the shop's home market with the basis stated. |
| Dispatch cutoff | Mandatory when same-day or next-day dispatch is offered | The cutoff time with its timezone ("order by 2 pm CET for dispatch today"), shown only on days and for products where it is true. |
| Delivery options summary | Recommended | The methods that change the date or the price (standard, express, collection) named with their prices, here or one click away without leaving the buying decision. |
| Returns line | Mandatory | The returns window and the process in one line, linked to the full policy: window in days, who pays return postage, and how a return starts. Example shape: "30 days to return, free return label, refunds in 5 working days." Every clause must be the shop's real practice. |
| Gift information | Situational: giftable goods and the gift season the shop trades in | Gift options that exist (message, wrapping, receipt without prices) and the last order date for delivery by the relevant holiday, when the shop publishes one and can meet it. |

## Specifications

| Rule | Grade | Standard |
| --- | --- | --- |
| Complete table | Mandatory | A tabular specification covering every attribute a comparer in the category uses to decide: dimensions, weight, materials with percentages, capacity, power or performance figures, care, warranty, country of origin. If the shop sells it, the table states it. |
| Copyable text | Mandatory | Specifications are real text a shopper can select, copy, and search within. Specifications locked inside an image are a defect. |
| Both unit systems | Situational: markets that shop in both, or imported goods | Dimensions and weights in metric and imperial, one as primary for the locale, the other in parentheses. Never a converted value rounded into a different product. |
| Compatibility | Situational: parts, accessories, consumables, anything that fits something else | Compatibility named by the exact models, versions, or standards the product fits, and, where a checker exists on the site, a link to it from this table. "Fits most" is not a compatibility statement. |
| Honest gaps | Mandatory | An attribute the shop does not know is left out or marked as not specified. It is never filled with the category's typical value. |
| Downloads | Recommended where they exist | Manuals, size charts, and care documents linked from the table in accessible formats, named by what they are. |

## Reviews and questions

Reviews are the strongest proof on the page, and the section most often faked. The standard below assumes reviews are collected from verified orders wherever the platform allows it. The evidence on review display is in [the conversion evidence file](conversion-evidence.md).

| Feature | Grade | Standard |
| --- | --- | --- |
| Distribution shown | Mandatory when reviews exist | The count at each star level, not only the average. A distribution with no low ratings, on a product with many reviews, reads as curated and must in fact be uncurated to be shown. |
| Verified purchase mark | Mandatory where the platform records it | Reviews from confirmed orders are marked as such, and the mark means the order exists in the shop's records. |
| Review content | Mandatory | Reviews show text, the variant bought where relevant, and the date. Star-only reviews are counted in the average and shown as such, not padded with invented text. |
| Fit and sizing data | Situational: apparel and footwear | The aggregated fit signal (for example the share reporting true to size, runs small, runs large) shown as data near the reviews summary and near the size selector. |
| Review photos | Recommended | Customer photos accepted and shown with the review, moderated for content only, never for sentiment. |
| Helpful votes | Recommended | Readers can mark a review helpful; reviews sort by helpfulness as an option, with newest and lowest-rated sorts also available. A shop may not offer only the sort that flatters it. |
| Negative reviews | Mandatory | Published on the same terms as positive ones. Removing a review is allowed for abuse, private data, or irrelevance to the product, and the moderation rule is stated on the page or the policy it links to. |
| No reviews yet | Mandatory | The page says so plainly ("No reviews yet") and offers the route to leave the first one after purchase. No placeholder stars, no borrowed ratings from another variant or marketplace, no rating summary in the buy column or in structured data. |
| Questions and answers | Recommended | Shoppers can ask a product question on the page. Answered questions are published. Unanswered questions are routed to the shop with an owner and a response target, and a question the shop cannot answer is answered by saying so, not deleted. |

## Recommendations

| Rule | Grade | Standard |
| --- | --- | --- |
| Placement | Mandatory | Recommendations sit below the decision content: specifications, reviews, and delivery information come first. Nothing is inserted between the gallery and the buy column, or inside the buy column, that is not about this product. |
| Related items | Recommended | Products a comparer genuinely weighs against this one: same category, adjacent use, or the replacement for a discontinued line. Labeled as what they are ("You may also need" only for true complements; "Similar products" for alternatives). |
| Cross-sell relevance | Mandatory when cross-sell is shown | A cross-sell item must work with, fit, or be consumed by this product, named by model where compatibility matters. A cross-sell that does not fit the selected variant is a defect, and the block updates when the variant changes. |
| Complete-the-set honesty | Mandatory | A bundle or set suggestion states the combined price truthfully and never implies a discount that is not in the total. |
| Recently viewed | Situational: considered purchases where the decision takes days | The shopper's own recent products, labeled as such, placed with the recommendations. |

## The sticky mobile buy bar

| Rule | Grade | Standard |
| --- | --- | --- |
| Contents | Mandatory on mobile | The current price (of the selected variant), the variant state in short form, and the buy action. Nothing else competes for the bar. |
| Appearance | Mandatory | The bar appears when the main buy action has scrolled out of view, and only then. It is not a permanent banner competing with the page's own buy column. |
| Content safety | Mandatory | The bar never covers content: page content carries bottom padding equal to the bar, the last element of the page is fully reachable and readable with the bar present, and the bar respects the device safe area. |
| State sync | Mandatory | The bar's price and variant always match the buy column's state, including out of stock, where the bar shows the notify action instead of a buy action that cannot succeed. |
| Desktop | Situational: long product pages | A sticky buy column is the desktop pattern and is Mandatory there. A separate bar on desktop is not required. |

## Structured data

| Rule | Grade | Standard |
| --- | --- | --- |
| Product and Offer markup | Mandatory | Product structured data with the Offer carrying the real price, currency, and availability of the product as shown. The availability value matches the visible stock state, including backorder and out of stock. |
| Review markup | Mandatory when reviews are shown | Aggregate rating markup is emitted only when reviews exist on this page, and its values equal the visible average and count exactly. |
| Exact match rule | Mandatory | Nothing in structured data may claim what the visible page does not: no rating without reviews, no price the shopper cannot pay, no availability the warehouse does not support. A mismatch is treated as a fabricated claim under the evidence test. |
| Validation | Mandatory | Markup is validated before launch and after any template change, and re-checked when the platform changes its output. |

## Accessibility of the buy path

The buy path is the most used interactive path on the site and the one where an accessibility failure costs a customer directly. Detail lives in the platform and QA modules; the product page specifics are:

| Rule | Grade | Standard |
| --- | --- | --- |
| Real controls | Mandatory | Variant selectors, quantity, and buy actions are real form controls with visible labels, not clickable styled elements. Swatches carry text names, not color alone. |
| Keyboard operation | Mandatory | Every step of choosing a variant, setting quantity, and buying is operable by keyboard alone, in a focus order that follows the visual order of the buy column. |
| Announced changes | Mandatory | Price, stock, and delivery changes caused by a variant selection are announced to screen readers. A silent price change after selection is a defect. |
| Error handling | Mandatory | An incomplete or invalid selection produces an error at the control, in text, linked to the control for assistive technology, and focus moves to the first problem. Errors are never carried by color alone. |
| Gallery access | Mandatory | Every gallery image is reachable and describable by keyboard and screen reader, with the alt text standard from the gallery section. Zoom does not trap focus. |
| Stock and sale states | Mandatory | Stock states and sale pricing are conveyed in text, never by color or icon alone. |

## Page assembly order

For the template builder, the page assembles in this order. The order is part of the standard: it is the order of the shopper's questions in [the category playbook](../categories/ecommerce.md).

1. Gallery and buy column, per the sections above.
2. Key facts and the short factual description: what it is, who it is for, what it does, in facts.
3. Delivery and returns in full, where the summary line in the buy column needs more room.
4. Specifications table.
5. Reviews and questions.
6. Recommendations.
7. Recently viewed, where applicable.

Nothing promotional is inserted between items 1 and 4. A page that leads with a brand story and reaches the specifications third has the order wrong, whatever it looks like.
