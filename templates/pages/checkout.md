# Checkout page

## The job

Checkout collects delivery and payment details in the fewest honest steps and completes the order without introducing a new cost, condition, or doubt at the last moment.

Visitor question: "What do you need from me, what will I be charged in total, and how do I know the order went through?"

Related patterns: `../../patterns/forms-validation.md` for field errors, `../../patterns/empty-states.md` for an expired or empty session. This is the page where platform control matters most. Read the relevant module in `../../platforms/` before scoping design time.

## Structure

### 1. Header, progress, and reassurance

Purpose: Show where the visitor is in a short process and that the rest of the site has deliberately fallen away.

What belongs in it: Store name or logo linked to the cart, not the homepage, a step indicator only if there is more than one step, and a help contact. Remove main navigation, promotional banners, and search.

What can be cut or merged: On a single page checkout, cut the step indicator. It describes a process that is visible on one screen. Never cut the route back to the cart.

### 2. Contact details

Purpose: Give the store a way to confirm the order and reach the buyer about delivery problems.

What belongs in it: Email address first, phone number where delivery or age checks need it, and a clear statement of what each will be used for. If an account exists for that email, offer sign in inline without losing entered data.

What can be cut or merged: Do not ask for a phone number if nothing in fulfilment uses it. Marketing consent is a separate, unticked choice, never bundled into the contact step.

### 3. Delivery address

Purpose: Capture an address the carrier can actually deliver to.

What belongs in it: Full name, company if relevant, address line 1, address line 2 as optional and labelled as such, city, state or county, postcode, and country when the store ships internationally. Address lookup is a helper, not a replacement for manual entry. Validation follows `../../patterns/forms-validation.md`.

What can be cut or merged: Company can be cut for purely consumer stores. Address line 2 must stay, but it must be labelled optional so visitors do not invent content for it.

### 4. Delivery method

Purpose: Let the visitor choose between speed and cost with a real arrival window for each option.

What belongs in it: Each method with its price, its dispatch cut off, and its delivery window in dates where the platform can calculate them. Show the default as the cheapest suitable option, not the fastest, unless the visitor chose otherwise in the cart.

What can be cut or merged: If there is one method, show it as information and cut the choice. Do not present a radio group with one option.

### 5. Billing address

Purpose: Match the address the payment provider checks, without retyping when it is the same as delivery.

What belongs in it: A default "Same as delivery address" option, and the full address form appearing only when "Use a different billing address" is selected.

What can be cut or merged: Nothing about this choice should be hidden. A collapsed form that the visitor does not know exists causes failed payments they cannot diagnose.

### 6. Payment

Purpose: Take payment with the least data exposure and the clearest failure handling.

What belongs in it: Card fields hosted or framed by the payment provider, wallet options where the store supports them, the amount to be charged shown on or beside the pay button, and a plain note on who processes the payment. Never build a page that handles raw card numbers outside the provider's fields.

What can be cut or merged: Offer one card route well before adding three alternative payment brands. Each extra method is a support and reconciliation cost, not just a button.

### 7. Order review and summary

Purpose: Give the visitor a final check of items, address, delivery method, and total before money moves.

What belongs in it: Line items with variants and quantities, delivery address and method with edit links back to those steps, subtotal, discount, delivery, tax, and total in the currency charged. Terms acceptance only where the product genuinely requires it, such as subscriptions or made to order work.

What can be cut or merged: On a single page checkout the summary is the review. Do not add a separate review step that repeats the same screen and adds a click without adding a check.

### 8. Place order action and processing state

Purpose: Complete the purchase once, clearly.

What belongs in it: A pay button that states the total, a disabled processing state after one click so the order cannot be submitted twice, and text that tells the visitor not to close the window during processing if the provider needs that time.

What can be cut or merged: Never cut the total from the button area to save space. "Pay $205.11" prevents more disputes than any reassurance badge.

### 9. Confirmation

Purpose: Prove the order exists and tell the buyer what happens next.

What belongs in it: Order number, the email the confirmation was sent to, items and total as charged, delivery method and window, and what happens next with times: dispatch email, tracking, and who to contact with the order number. This is part of checkout structure, not a separate thank you page afterthought.

What can be cut or merged: Account creation can be offered here, after the order, using the details already entered. Do not gate the order behind account creation at any earlier point.

### 10. States: payment failure, stock loss, and session expiry

Purpose: Recover the order when something goes wrong at the last step.

What belongs in it: Payment declined message from the provider translated into plain language, with the card not charged statement where true, and the field or step to fix highlighted. A stock loss notice naming the item that sold out while checking out, with the revised total. A session expired state that restores the cart where possible instead of presenting an empty checkout. See `../../patterns/empty-states.md`.

What can be cut or merged: None of these states can be cut. They are rare per order and decisive per customer. Design them with the same care as the payment form itself.

## Example content

Business: Hartline Supply, workwear and boots store, Columbus, Ohio. Prices in US dollars.

### Checkout header and contact

Heading: Checkout

Help line: Stuck or ordering for a crew? Call (614) 555-0148, Monday to Friday, 8:00 AM to 6:00 PM Eastern.

Section: Contact

Field: Email address. Helper: We send your order confirmation and tracking here.

Field: Mobile phone (optional). Helper: Only used if the carrier cannot find your address.

Checkbox, unticked: Email me the Hartline trade offers list, about twice a month. Unsubscribe in one click.

### Delivery address

Section: Delivery address

Fields: Full name, Company (optional), Street address, Apartment, suite, or unit (optional), City, State (dropdown, Ohio preselected from the cart estimate), ZIP code, Country: United States.

Error example: ZIP code: Enter a 5 digit ZIP code, for example 43215. Your address has not been saved yet.

Address lookup helper: Start typing your street address to choose from matches, or enter it in full below.

### Delivery method

Section: Delivery method

Option 1, selected: Standard, free. Dispatch today if you order by 3:00 PM Eastern. Delivery Thursday December 10 to Monday December 14.

Option 2: Expedited, $19.95. Order by 3:00 PM Eastern for delivery Thursday December 10.

Option 3: Collect from Columbus store, free. Ready after 2:00 PM today. Bring photo ID and order number HL-2026-1847.

Note: The Ridgeline boot in US 10 Wide is in stock at Columbus. Store collection holds it until close of business tomorrow.

### Payment and summary

Section: Payment

Note: Card payments are processed by Stripe. Hartline Supply does not store your full card number.

Fields: Card number, Expiry (MM / YY), Security code (CVC), Name on card.

Order summary:

- Ridgeline 8-inch Composite Toe Boot, Brown, US 10 Wide, quantity 1: $164.00
- Merino Blend Work Socks, 3 pairs, Charcoal Large, quantity 2: $48.00
- Subtotal: $212.00
- Discount CREW10: minus $21.20
- Delivery, Standard: Free
- Ohio sales tax: $14.31
- Total to pay: $205.11

Pay button: Pay $205.11

Under the button: By paying you agree to our delivery and returns terms. 60 day returns, return postage free on footwear.

### Payment failure state

Heading inside payment section: Your card was declined

Body: Your bank declined this card and no payment was taken. Check the card number and expiry, or use a different card. If the bank blocked the payment as unusual, approving it with them and trying again usually clears it.

Action: Try a different card. Secondary link: Return to cart. Your items and delivery choice are saved.

### Confirmation

Heading: Order confirmed. Thank you, Daniel.

Body: Order HL-2026-1847. We sent your confirmation to daniel.ortiz@example.com. If it is not there in 10 minutes, check spam, then call us with your order number.

What happens next: We pick and pack today. You get a dispatch email with tracking when the carrier collects, expected this evening. Standard delivery: Thursday December 10 to Monday December 14.

## Responsive behavior

- Order of sections on mobile: Contact, delivery address, delivery method, payment, then summary in full before the pay button. A compact total stays visible in the header area, but it never replaces the full summary before payment.
- Summary: On desktop it sits in a sticky right column. On mobile it becomes a collapsible block labelled "Order summary, total $205.11" that expands to every line. The visitor must be able to open it without losing entered form data.
- Form fields: One column on mobile, labels above fields, never placeholder text as the only label. Postcode and expiry fields stay short in width even on a full width screen, signalling the expected length.
- Delivery methods: Stack as full width selectable rows on mobile, price and date window on separate lines so neither is truncated.
- Pay button: Full width on mobile, at least 52 px tall, and reachable without scrolling past the summary. Do not fix it to the bottom over the payment fields. It hides errors the visitor needs to see.
- Error handling: On submit with errors, move focus to a summary of the errors at the top of the form, name each field, and keep all entered values. This matters more on mobile, where the failing field may be three screens away.

## Platform notes

Who controls checkout is the single most important scoping fact on this page.

- Shopify: Shopify controls checkout. The store team controls the cart, the product pages, and the order status page content within limits, plus checkout branding and fields through Shopify settings and, on higher plans, checkout extensibility. Do not design a custom checkout layout for a Shopify store and present it as buildable. See `../../platforms/shopify/README.md`.
- WooCommerce on WordPress: The team controls checkout blocks or shortcodes, field order, and much of the layout, and is also responsible for testing payment gateways, tax, and email receipts end to end. That control is real work, not a bonus. See `../../platforms/wordpress/README.md`.
- Wix and Squarespace: Checkout is hosted by the platform. You choose settings, delivery methods, and tax rules. The page structure in this template becomes a settings checklist, not a design brief. See `../../platforms/wix/README.md` and `../../platforms/squarespace/README.md`.
- Webflow and Framer: Commerce checkout is platform provided and limited. Confirm the payment providers and field set available before writing copy that mentions them. See `../../platforms/webflow/README.md` and `../../platforms/framer/README.md`.
- Next.js, Astro, and Nuxt: The team usually integrates a provider such as Stripe Checkout (hosted) or Stripe Elements (embedded). Hosted is less design control and far less payment compliance burden. Make that choice explicitly in the decision log. See `../../platforms/nextjs/README.md`, `../../platforms/astro/README.md`, and `../../platforms/nuxt/README.md`.
- Plain HTML, CSS, and JS: There is no safe hand built checkout. Use a hosted payment page or payment link from the provider and design the pages before and after it. See `../../platforms/vanilla/README.md`.

## Failure mode

Generic checkout output adds steps, badges, and reassurance copy while hiding the total, inventing delivery dates the warehouse cannot meet, and writing error messages like "Something went wrong" for a declined card. It also designs a beautiful custom checkout for a platform whose checkout cannot be customised, wasting the whole design phase.

The fix starts with control: state in the project notes who owns this page on the chosen platform, then design only inside that boundary. Inside it, be exact. Total on the pay button. Delivery windows the operation can hit. Decline messages that say no money was taken and what to do next. Confirmation that gives an order number and a next step with a time attached.
