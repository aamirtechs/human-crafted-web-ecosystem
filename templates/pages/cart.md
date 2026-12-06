# Cart page

## The job

The cart page confirms exactly what the visitor is about to pay for, at what total, so they can correct mistakes here instead of abandoning at checkout.

Visitor question: "Have I got the right items, sizes, and quantities, and what is the full amount I will pay including delivery and tax?"

Related patterns: `../../patterns/empty-states.md` for the empty cart, `../../patterns/forms-validation.md` for quantity and discount code errors. Platform control of this page varies a lot. See `../../platforms/` before designing anything custom.

## Structure

### 1. Heading and item count

Purpose: Confirm the visitor is in the cart and state how much is in it.

What belongs in it: The word Cart or Basket, matching the term used in the header, plus the item count. A short note if any item has a dispatch delay.

What can be cut or merged: Do not add a marketing headline above the cart. On a single product store the count can sit in the heading itself, for example Cart (1 item).

### 2. Line items

Purpose: Let the visitor verify and edit every item before paying.

What belongs in it: Thumbnail linked to the product, full product name, variant in plain language (size, width, colour), SKU, unit price, quantity control, line total, remove control, and stock or delay note for that line. Each line must be understandable without opening the product page again.

What can be cut or merged: SKU can be hidden on small consumer stores but should stay on trade or repeat order stores where customers reorder by code. Save for later can be cut if the account wishlist already does that job.

### 3. Quantity and removal behaviour

Purpose: Make edits safe and reversible.

What belongs in it: Plus and minus controls with the number editable directly, an update that happens without a full page reload where the platform allows it, a remove action that names the item, and a short undo or a confirmation only when removal is hard to reverse. Setting quantity to zero should ask, not silently delete.

What can be cut or merged: Never cut the remove control into an icon only button with no accessible label. Bulk edit tools belong only on trade carts with ten or more lines.

### 4. Order summary

Purpose: Show the money honestly before checkout.

What belongs in it: Subtotal, discount with the code named, delivery estimate or the selected delivery method, tax estimate with the basis stated, and total. If delivery and tax are only estimates, say what will confirm them, usually the address at checkout.

What can be cut or merged: Tax can be merged into one line on stores that sell in one state or country only. The total can never be merged away or shown only at checkout.

### 5. Discount code

Purpose: Apply a valid code and explain an invalid one without ending the session.

What belongs in it: One field, an Apply button, the applied code shown with its value and a remove option, and an error that says why the code failed: expired, minimum spend not met, or not valid for items in the cart. Validation rules are covered in `../../patterns/forms-validation.md`.

What can be cut or merged: If the store never runs codes, cut the field entirely. An empty code field invites visitors to leave and search for a code they may never find.

### 6. Delivery information preview

Purpose: Remove the most common reason for checkout abandonment: surprise delivery cost.

What belongs in it: Free delivery threshold with the amount remaining if the cart is below it, standard delivery price, and the earliest realistic delivery window based on dispatch time, not just carrier transit time.

What can be cut or merged: A full delivery calculator belongs in the cart only when delivery varies sharply by postcode or weight. Otherwise a clear price and window is enough, with exact options at checkout.

### 7. Checkout action and alternatives

Purpose: Move the visitor to checkout while keeping a clear path back to shopping.

What belongs in it: One primary Checkout button, a Continue shopping link that returns to the last category where possible, and accepted payment marks below the button as information, not as competing buttons. Express payment options, if offered, sit in a separate labelled group.

What can be cut or merged: Do not show three equal weight payment buttons plus checkout. One primary action wins. Guest checkout availability should be stated here if an account prompt waits at checkout.

### 8. Trust and help at the point of hesitation

Purpose: Answer the last risk questions without a sales pitch.

What belongs in it: Returns window in one line, warranty line where relevant, and a real contact route for order questions: phone number with hours, or email with a stated reply time.

What can be cut or merged: Logo strips, press mentions, and testimonial carousels do not belong on the cart. Cut them. One line each for returns and help is enough.

### 9. Cross sell, used sparingly

Purpose: Offer items that are genuinely bought with what is already in the cart.

What belongs in it: At most three low cost add ons related to a line item, each with price and a one click add that does not reload the decision away. Example: laces for boots already in the cart.

What can be cut or merged: Cut this section entirely if the store cannot relate it to cart contents. A generic bestsellers row on the cart is a distraction at the highest intent moment on the site.

### 10. States: empty, stock problems, and price changes

Purpose: Keep the cart truthful between the visit and the return visit.

What belongs in it: Empty cart message with a link to the main categories and any recently viewed items. Out of stock line kept visible but not payable, with a remove and notify option. Low stock warning on the affected line only. A clear notice if a price changed since the item was added, showing old and new price.

What can be cut or merged: Recently viewed can be cut on small stores. The price change and stock notices can never be cut. Hiding them and correcting the total silently destroys trust. Empty state language follows `../../patterns/empty-states.md`.

## Example content

Business: Hartline Supply, workwear and boots store, Columbus, Ohio. Prices in US dollars.

### Cart with two items

Heading: Your cart (3 items)

Line 1:

- Product: Ridgeline 8-inch Composite Toe Boot
- Variant: Brown oiled leather, US 10, Wide (EE)
- SKU: HL-8841-BRN-100EE
- Unit price: $164.00
- Quantity: 1
- Line total: $164.00
- Note: In stock. Dispatches today if you order by 3:00 PM Eastern.

Line 2:

- Product: Merino Blend Work Socks, 3 pairs
- Variant: Charcoal, Large (US shoe 9 to 12)
- SKU: HL-2210-CHR-L
- Unit price: $24.00
- Quantity: 2
- Line total: $48.00
- Note: In stock.

Controls per line: Remove Ridgeline boot, Remove work socks. Quantity fields labelled by product name for screen readers.

### Order summary

Subtotal: $212.00

Discount: CREW10, 10 percent off workwear, minus $21.20

Delivery: Free. Standard 3 to 5 business days. Your order is over the $99.00 free delivery threshold.

Estimated Ohio sales tax (7.5 percent, Franklin County): $14.31

Total: $205.11

Note under total: Tax is estimated from your saved address. The final tax is calculated at checkout from the delivery address.

Primary button: Go to checkout

Secondary link: Continue shopping in Boots

Help line: Questions about sizing or an order? Call (614) 555-0148, Monday to Friday, 8:00 AM to 6:00 PM Eastern.

Returns line: 60 day returns. Return postage is free on footwear.

Add on shown because boots are in the cart: Cedar shoe trees, $18.00, Add button. Text: Keeps the Ridgeline toe box shape while the leather dries.

### Discount code states

Applied: Code CREW10 applied. $21.20 taken off the subtotal.

Error, expired: This code ended on November 30. It has not been applied. Your total has not changed.

Error, minimum not met: Code BOOTPAIR takes $20.00 off when you spend $250.00 or more before tax. Your subtotal is $212.00, so the code does not apply yet.

### Empty cart

Heading: Your cart is empty

Body: You have not added anything yet. Most orders start with boots or hi-vis for a new start on site.

Links: Shop safety toe boots. Shop work socks and insoles. View your recently viewed items: Ridgeline 8-inch Composite Toe Boot, $164.00.

### Stock problem state

Notice on line 1: Only 1 pair left in US 10 Wide. You had 2 in your cart, so we have set the quantity to 1. The second pair can be ordered for delivery in 7 to 10 business days if you call us.

Notice, price change: The price of Merino Blend Work Socks changed from $22.00 to $24.00 on December 1. Your cart shows the current price.

## Responsive behavior

- Line items: Table like rows on desktop become stacked cards on mobile, with thumbnail, name, and variant first, then quantity and line total on one row. The remove control stays visible without opening a menu.
- Order summary: Sticky in a right column on desktop. On mobile it sits after the line items and before the checkout button, and a compact total with the checkout button sticks to the bottom only while the full summary is out of view.
- Quantity controls: At least 44 px touch targets. The number stays centred and readable at 200 percent zoom. Controls must not shift the row height when a quantity changes.
- Discount field: Full width on mobile with Apply beside or below it, never a small link. The applied code and its remove option remain visible after the page updates.
- Cross sell: Three across on desktop, horizontal scroll row on mobile, placed after the checkout action on mobile so it never pushes payment out of the first viewport.
- Long product names: Wrap to two lines, then truncate with the variant still fully visible. The variant, not the marketing part of the name, is what the visitor is checking.

## Platform notes

Who controls what matters most on this page.

- Shopify: The cart is a theme template, usually a page or a drawer, and the store team controls it. Checkout is separate and Shopify controls it. Cart notes, discount behaviour, and line item properties are theme and app decisions. See `../../platforms/shopify/README.md`.
- WooCommerce on WordPress: The cart is a shortcode or block the team controls, and totals depend on tax and shipping plugins. Test the cart with the actual tax rules live, not with a flat rate stand in. See `../../platforms/wordpress/README.md`.
- Webflow, Framer, Wix, and Squarespace: The cart is largely the platform's component. You can style it and write around it, but quantity behaviour, discount rules, and drawer versus page are platform decisions. Confirm them before designing a custom layout. See `../../platforms/webflow/README.md`, `../../platforms/framer/README.md`, `../../platforms/wix/README.md`, and `../../platforms/squarespace/README.md`.
- Next.js, Astro, and Nuxt: The team owns the cart state, so the team also owns the hard parts: price change notices, stock revalidation, and persistence between visits. Budget time for those states, not just the happy path. See `../../platforms/nextjs/README.md`, `../../platforms/astro/README.md`, and `../../platforms/nuxt/README.md`.
- Plain HTML, CSS, and JS: A static cart is a display, not a system of record. Do not present totals as final if a server has not calculated tax and delivery. See `../../platforms/vanilla/README.md`.

## Failure mode

The generic cart is a silent table with a subtotal, a surprise waiting at checkout, and a bestsellers row doing the talking. Prices change without a note, out of stock items vanish, the discount field gives a red error that explains nothing, and delivery cost appears for the first time after the visitor has entered their address.

The fix is to make the cart a confirmation, not a holding pen. Every line names its variant in full. Every total shows its parts. Every change since the item was added is announced on the line it affects. Delivery cost and the free delivery position appear here, in plain figures, before checkout asks for anything.
