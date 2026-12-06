# Cart and checkout standards

The cart and checkout are where a store either keeps the promises its product pages made or breaks them at the last step. The evidence in [conversion-evidence.md](conversion-evidence.md) is consistent on this point: most abandonment at this stage is caused by surprises and friction the store introduced, not by the price of the product. These standards remove the surprises and ration the friction.

The page structures live in [templates/pages/cart.md](../templates/pages/cart.md) and [templates/pages/checkout.md](../templates/pages/checkout.md); this document sets the behavioural standards those structures must meet. Platform control over these pages varies more than anywhere else on a store. Read the relevant module before scoping work: [platforms/shopify/README.md](../platforms/shopify/README.md) or [platforms/wordpress/README.md](../platforms/wordpress/README.md).

Features are graded **Mandatory** (the store does not pass the conversion audit in [qa/commerce/README.md](../qa/commerce/README.md) without it), **Recommended** (expected unless the decision log records why not), or **Situational** (correct for some stores and wrong for others; the decision is recorded either way).

## The honesty rules for money

These are not graded. They are conditions of using this system at all, and a violation is an evidence-test failure under the anti-slop standard, graded Critical in the audit.

- **No drip pricing.** Every charge the store controls is visible at the earliest point it can be calculated. A fee that appears for the first time at the payment step is a defect, however legal it is in the store's market.
- **No pre-ticked add-ons.** Gift wrapping, insurance, donations, warranties, and marketing consent start unticked. The customer adds; the store does not add for them.
- **No moving thresholds.** A free-shipping threshold, a discount condition, or a stock figure states one real number and keeps it. A progress bar toward a threshold that quietly rises is fabrication.
- **No disguised requirements.** If guest checkout exists, it is presented as guest checkout. Account creation may be offered, encouraged, and made attractive; it may not be dressed up as a step in buying.

## Cart standards

### Persistence

- **Mandatory:** the cart survives across sessions for signed-in customers, and across devices when the customer signs in on the second device. A customer who builds a cart on a phone on Tuesday and opens the shop on a laptop on Thursday finds the same cart.
- **Mandatory:** for guests, the cart persists across visits on the same device and browser for a period measured in weeks, not hours. A cart that empties overnight treats considered purchases as impulse purchases, and most categories are considered.
- **Mandatory:** when a returning cart contains an item whose price or availability has changed, the change is stated on the line, in words. Silent price changes in a restored cart are drip pricing by another route.

### Editing in the cart

- **Mandatory:** quantity can be changed in the cart with plus and minus controls and direct entry, updating the line total and the order total without a full page reload where the platform allows it.
- **Mandatory:** variant mistakes can be corrected in the cart (size, colour, configuration) without deleting the line and starting again on the product page, where the platform's cart supports it. Where it does not, the line links back to the product page with the variant preselected.
- **Mandatory:** removal names the item, and is reversible: an undo, or a confirmation only when the removal genuinely cannot be undone. Setting quantity to zero asks; it does not silently delete.
- **Recommended:** on trade and repeat-order carts, lines carry the SKU visibly and support bulk quantity editing, because those customers reorder by code and count.

### Delivery and totals in the cart

- **Mandatory:** delivery options appear in the cart with real prices and real dates or date windows, calculated by the store's actual delivery rules. The first time a customer sees a delivery charge must not be the checkout.
- **Mandatory:** the cart shows the full total, including taxes where the market expects tax-inclusive pricing, and including the selected delivery charge. Where a figure is still an estimate (tax confirmed by address, for example), it is labelled an estimate with the basis stated, per the order summary structure in [templates/pages/cart.md](../templates/pages/cart.md).
- **Situational:** a free-shipping progress indicator ("you are 12 away from free delivery") is permitted only when the threshold is real, fixed, and the same for every customer who sees the message. If the threshold varies by region, basket, or promotion in ways the indicator cannot state honestly, the indicator is not used.
- **Recommended:** the cart states the returns position in one line near the total (the period, and who pays return postage), because the cart is where the last doubt forms. The full policy lives on its own page; the cart carries the summary.

### Saved items

- **Recommended:** save-for-later and the wishlist are separate ideas and are not merged. Save-for-later is a cart function: this purchase, postponed. A wishlist is a list function: things under consideration, possibly for someone else. A store that has accounts and considered purchases implements both; a store with neither accounts nor considered purchases may implement neither, with the decision recorded.
- **Situational:** recommendations inside the cart are permitted only when they cannot delay or obscure the path to checkout, never replace a line item's controls, and never appear between the total and the checkout button. On most stores the honest answer is none.

## Checkout standards

### Entry and accounts

- **Mandatory:** guest checkout is offered by default, as the first and plainest option. Signing in is offered to returning customers inline, without discarding anything they have entered.
- **Mandatory:** account creation is offered after purchase, on the confirmation page and in the confirmation email, at the moment its value is obvious: to track this order, to reorder, to manage the address just typed. The offer pre-fills from the order details so accepting it costs one password, not a second form. Account creation is never a tollbooth in front of payment.
- **Mandatory:** the checkout removes the store's main navigation, promotional banners, and search. The header keeps the store name (linked back to the cart, not the homepage) and a help contact. Distraction removal is a courtesy to a customer doing paperwork, and it is also what the completion evidence supports.

### Field discipline

- **Mandatory:** the checkout asks only for what the order needs: contact for confirmation and delivery problems, address for delivery and payment verification, payment itself. Every additional field (date of birth, company registration, marketing preferences, a phone number nothing uses) must justify itself against the completion evidence or be removed. A field that exists because the CRM likes it is a tax on every order.
- **Mandatory:** name is captured the way the store's market writes names: a single full-name field where that is the norm, split fields where forms, carriers, or payment providers in that market expect them. The decision follows the market and the providers, not the designer's habit.
- **Recommended:** address entry offers autocomplete or lookup where the market's addressing supports it, always with manual entry beside it. Autocomplete that cannot be overridden is a trap for rural addresses, new developments, and anyone whose address is unusual.
- **Mandatory:** address validation helps rather than interrogates. A likely error (a postcode that does not match the city, a missing house number) is flagged with the probable fix and the option to use the address as entered. A hard rejection of a valid but unusual address loses a real order to protect a database.

### Validation and errors

- **Mandatory:** validation is inline and immediate where the error is knowable immediately (format errors, missing required fields on leaving the field), and the error is stated in the field it belongs to, in words, with the fix: not "invalid input" but "the card number is incomplete; it should have 16 digits". Error text follows the form patterns in the pattern library and the voice rules in [../intelligence/content-intelligence/README.md](../intelligence/content-intelligence/README.md).
- **Mandatory:** errors never discard entered data. A failed payment, a rejected address, an expired session: the customer returns to the checkout with everything they typed intact, and only the field that failed needs attention. A checkout that empties itself on error is graded as broken functionality, not as a conversion weakness.
- **Mandatory:** a summary of errors at the top of the form accompanies the inline messages when a submission fails with more than one error, and focus moves to the first field that needs fixing. Colour alone never carries an error.

### Cost visibility during checkout

- **Mandatory:** the total cost, including delivery and taxes as they become known, is visible from the first checkout step and updates live as delivery method, address, or discounts change. A total that changes without a visible reason is the single most corrosive event in a checkout.
- **Mandatory:** if a charge genuinely cannot be calculated until later information exists, the checkout says so at the start, names the charge, and gives its amount or range before the customer reaches the step that applies it.

### Payment

- **Mandatory:** the store offers the payment methods its market actually uses: the major cards, and the wallets and local methods normal in that market (for example the dominant mobile wallet, cash on delivery where it is a market norm, bank transfer for trade accounts). A checkout offering only cards in a market that pays by wallet is a checkout designed for a different country.
- **Mandatory:** express wallet payment (the device wallet buttons) is offered where the platform supports it, positioned at the start of checkout and on the cart, because it removes the form entirely for customers who use it. It supplements the standard checkout; it never replaces it.
- **Recommended:** payment fields are hosted or tokenised by the payment provider. The store never touches raw card numbers, and the checkout says, in one line, who processes the payment, because the recognised provider's name is part of why customers complete.

### Review step

- **Situational:** a separate review step before payment is proportionate for complex orders: trade orders with many lines, configured products, orders with installation or delivery scheduling, anything where a mistake is expensive to unwind. For a simple consumer order, the order summary visible throughout checkout is the review, and an extra step is friction without benefit. The decision is recorded, and either way the customer can see every line, the delivery choice, and the total before paying.

## Confirmation: page and email

The order is not complete when payment clears. It is complete when the customer believes it is complete, which happens on the confirmation page and is reinforced by the confirmation email. The structure is in [templates/pages/thank-you.md](../templates/pages/thank-you.md); the commerce specifics are these.

- **Mandatory:** the confirmation states the order number, every line ordered with variant and quantity, the total paid and what it included, the delivery method, and the delivery estimate as a date or date window. Not "your order is being processed": the facts of the order.
- **Mandatory:** it states what happens next, in order, with timeframes: when dispatch happens, when tracking becomes available and where, and what the customer will receive at each step and from whom, so a genuine message is not mistaken for spam.
- **Mandatory:** it gives the support route for this order: where to change or cancel while that is still possible, how to reach a human, and the order number to quote.
- **Mandatory:** the account creation offer appears here (and in the email), pre-filled from the order, framed by what it does for this order: track it, reorder it, return it. This is the one place a marketing-adjacent element belongs in the confirmation, and it stays below the order facts.
- **Mandatory:** the confirmation email carries the same facts as the page, in full, because the email is the copy the customer keeps. An email that says only "order confirmed, view details online" fails the customer whose account, if any, they cannot yet sign in to.
- **Recommended:** the confirmation page offers the order's own next actions only: track, reorder the consumable, download the invoice, add the delivery to a calendar. Cross-selling on the confirmation page waits until the customer has evidence the store delivers; the second order is earned by the first delivery, not by an offer on the confirmation screen.
