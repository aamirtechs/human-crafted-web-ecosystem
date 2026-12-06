# Product detail page

## The job

The product detail page turns a specific item a visitor is already considering into a decision they can act on without leaving to ask a basic question elsewhere.

Visitor question: "Is this exact boot, in my size and width, the right one for my work, what will it cost me in total, and when will it reach me?"

Related patterns: `../../patterns/forms-validation.md` for variant and quantity errors, `../../patterns/empty-states.md` for sold out states. Platform constraints are summarised in `../../platforms/` and not repeated here. For an online store, the feature-level build standard for this page is `../../commerce/product-page-blueprint.md`; this template gives the structure, the blueprint grades every feature on it.

## Structure

### 1. Breadcrumb and product identity

Purpose: Place the item inside the catalogue so the visitor can go back one level without using the browser back button.

What belongs in it: Category path, brand or line name, and the full product name with model number. Example shape: Boots / Safety toe / Ridgeline 8-inch Comp Toe.

What can be cut or merged: On a store with fewer than 30 products, drop the middle category level. Never drop the product name into the gallery area only. Search engines and screen readers need it as the page heading.

### 2. Gallery

Purpose: Let the visitor inspect the item as closely as they would on a shop counter.

What belongs in it: Front, side, sole, and detail views at a consistent aspect ratio, one worn or in use photograph, alt text that names the view, and a zoom or enlarged view on selection. Show the colour actually selected, and change the main image when the colour changes.

What can be cut or merged: Video, 360 degree views, and user photo carousels are optional on smaller sites. The four core views are not optional for footwear, tools, or furniture, where fit and construction are the purchase.

### 3. Buy column: price, variants, and actions

Purpose: Carry the whole transaction decision in one sticky column on desktop.

What belongs in it: Current price, comparison price only if it was genuinely charged before, tax note, size selector, width selector, colour selector, quantity, stock status per variant, Add to cart, and Buy now if the platform supports it honestly. Put delivery estimate and returns terms directly under the actions, not in a tab below.

What can be cut or merged: Buy now can be cut if most orders contain more than one item, as it trains visitors to bypass the cart for single items the store does not want to ship alone. Quantity can be cut for one of a kind or made to order pieces.

### 4. Fit and sizing guidance

Purpose: Prevent the most common return reason before the order is placed.

What belongs in it: A sizing table in real units, a note on how this model runs compared to a standard fit, width guidance, and what to do between sizes. Link to a fuller sizing guide if one exists, but keep the decision critical facts on this page.

What can be cut or merged: On one size products this section is cut entirely. On apparel and footwear it should never be merged into a generic accordion at the bottom where nobody finds it before ordering.

### 5. Description and construction

Purpose: Explain what the item is made of, how it is built, and where its limits are.

What belongs in it: Two to four short paragraphs in the maker's voice, then a specification list: materials, weight per unit, safety ratings with the standard named, country of manufacture, care instructions. State limits plainly, for example not rated for electrical hazard work.

What can be cut or merged: Brand history does not belong here. Keep it on the about page. Long marketing copy can be cut to the construction facts without losing sales.

### 6. Delivery, returns, and warranty

Purpose: Answer the cost and risk questions that stop checkout.

What belongs in it: Dispatch time, delivery options with prices or a postcode based estimate, free delivery threshold, returns window, who pays return postage, and warranty length with what it covers. Use the store's actual terms, not a summary that sounds better than the policy page.

What can be cut or merged: If delivery is flat rate nationwide, this can be three lines. Never cut the returns window or the warranty limit to save space.

### 7. Reviews and field reports

Purpose: Provide evidence from people doing similar work, sorted so the useful ones surface first.

What belongs in it: Overall rating with the count, distribution, reviews that name a trade, a fit verdict, and how long the reviewer has owned the item. Mark verified purchases. Allow sorting by most helpful and by fit.

What can be cut or merged: On a new store with fewer than ten reviews for the item, show a short note and link to company level reviews instead of an empty star widget. Never invent reviews to fill the section.

### 8. Related items and spares

Purpose: Offer the items that complete or maintain this purchase, not a generic carousel.

What belongs in it: Laces, care products, insoles, and the next model up or down with the difference stated in one line. Four items maximum.

What can be cut or merged: Cut entirely on a focused single product site. Merge into the buy column as a single add on checkbox when there is one obvious spare, such as replacement laces.

### 9. States: sold out, low stock, and variant errors

Purpose: Keep the page useful when the exact item wanted is not available.

What belongs in it: Sold out variant shown as unavailable in the selector, not hidden. A notify me field with a clear expectation, a low stock count only when it is real inventory data, and an inline error when Add to cart is pressed with no size selected. See `../../patterns/forms-validation.md`.

What can be cut or merged: Nothing here is decorative. If a state cannot happen on this platform, note why in the project decision log instead of designing it anyway.

## Example content

Business: Hartline Supply, workwear and boots store, Columbus, Ohio. Prices in US dollars.

### Identity and buy column

Breadcrumb: Boots / Safety toe / Ridgeline

Heading: Ridgeline 8-inch Composite Toe Boot

Subline: Style HL-8841. Built for warehouse and light construction. Not rated for electrical hazard work.

Price: $164.00

Tax note: Ohio sales tax calculated at checkout. Tax exempt orders: upload your certificate in your account before ordering.

Colour: Brown oiled leather (also available: Black full grain)

Size (US men's): 7, 8, 8.5, 9, 9.5, 10, 10.5, 11, 12, 13, 14

Width: Medium (D), Wide (EE)

Stock note for size 10, Wide: In stock. 14 pairs at the Columbus warehouse.

Helper text under size: This model runs a half size long. If you wear a 10 in most work boots, start with a 9.5.

Primary button: Add to cart

Secondary link: Check stock at the Columbus store

Under the buttons: Order by 3:00 PM Eastern for dispatch today. Free delivery on orders over $99.00. 60 day returns, return postage free on footwear.

### Fit section

Heading: Fit notes from the shop floor

Body: The Ridgeline has a roomy toe box and a firm heel counter. Most customers who measure between sizes take the smaller size in Medium and the larger size in Wide if they wear thick work socks. Sizes 7 to 14, half sizes 8.5 to 11.5.

Table rows:

- US 9: foot length 10.7 inches, best for sock weight medium to heavy
- US 10: foot length 11.0 inches, best for sock weight medium to heavy
- US 11: foot length 11.3 inches, best for sock weight medium

Link: Full sizing guide and printable foot measure

### Description and specifications

Heading: What it is made of

Body: Upper in 2.0 mm oiled full grain leather from a Gold rated tannery. Composite toe weighs about 40 percent less than the steel toe version and does not set off most site metal detectors. The midsole is a single density polyurethane poured directly onto the upper, so there is no glue line to separate in wet conditions.

Specifications:

- Safety standard: ASTM F2413-18, composite toe, slip resistant outsole
- Weight: 1 lb 11 oz per boot, size 10 Medium
- Shaft height: 8 inches
- Water resistance: waterproof membrane, seams not sealed above the ankle gusset
- Made in: Vietnam, finished and inspected in Columbus, Ohio
- Care: brush clean, air dry away from direct heat, condition every 60 to 90 days

### Delivery and warranty block

Delivery: Standard 3 to 5 business days, $8.95. Expedited 2 business days, $19.95. Free standard delivery over $99.00.

Returns: 60 days, worn indoors or on site for fit testing is fine. Boots worn for a full shift can still be returned if the fit is wrong, and we will say so before you order rather than after.

Warranty: 12 months against defects in materials and workmanship. Worn tread and cut leather are not covered.

### Review excerpt

Rating: 4.6 from 212 verified orders

Review: "Third pair in four years. I am on concrete 10 hours a day in a distribution centre. The toe box is the reason I keep buying them. First pair lasted 14 months before the sole wore smooth." Marcus T., warehouse lead, size 11 Wide, owned 14 months.

Fit verdict summary: 68 percent say true to size after the half size note, 21 percent say runs long, 11 percent say runs short.

## Responsive behavior

- Gallery and buy column: Two columns on desktop, gallery left at a 7 to 5 split, buy column sticky. On mobile the gallery comes first as a swipeable set with dots and a counter, then price and selectors. Never place the price below the description on mobile.
- Variant selectors: Size buttons wrap to two or three rows on mobile and stay at least 44 px tall. Do not convert sizes to a dropdown on mobile to save space. A dropdown hides stock states and slows selection.
- Sticky action: On mobile a bottom bar with price and Add to cart appears after the main buy column scrolls out of view. It must not cover the delivery note or the footer, and it disappears when the keyboard is open for the notify me field.
- Sizing table: Scrolls horizontally inside its container on narrow screens, with the US size column fixed. Do not shrink the type below 14 px to force a fit.
- Reviews: Summary and fit verdict stay visible. Individual reviews stack full width, and the sort control moves above the list.
- Related items: Four across on desktop, two across on tablet, one row that scrolls horizontally on mobile with the next item partly visible as an affordance.

## Platform notes

- Shopify: Variants, inventory, and the buy buttons come from the product template and theme settings. Metafields carry the fit note and specifications. See `../../platforms/shopify/README.md`.
- WooCommerce on WordPress: Variable products handle size and width, but stock per variation and the sticky buy column depend on the theme. Check the child theme before promising either. See `../../platforms/wordpress/README.md`.
- Webflow and Framer: Commerce variants are more limited. A store with width and half sizes may outgrow the built in product form and need a different platform decision early. See `../../platforms/webflow/README.md` and `../../platforms/framer/README.md`.
- Squarespace and Wix: Variant limits and the lack of per variant delivery notes shape how much of the buy column can be built. Confirm limits before writing copy that promises them. See `../../platforms/squarespace/README.md` and `../../platforms/wix/README.md`.
- Next.js, Astro, and Nuxt: The page is only as good as the inventory data behind it. Build the sold out and low stock states against the real feed, not a static flag. See `../../platforms/nextjs/README.md`, `../../platforms/astro/README.md`, and `../../platforms/nuxt/README.md`.
- Plain HTML, CSS, and JS: Works for a catalogue that takes orders by phone or form. Do not fake a live stock count on a static page. See `../../platforms/vanilla/README.md`.

## Failure mode

This page turns generic when the gallery is stock photography, the description could describe any boot, and the buy column hides the facts that decide the order: fit direction, stock by size, delivery cost, and the returns limit. The visitor leaves to search for those answers and buys from the result that provides them.

The fix is specificity at the point of decision. Name the standard the toe is tested to. Say how this model runs compared to a normal fit. Show stock for the selected size only, from real inventory. Put the delivery price and returns window under the button, in the same type size as other body text, not in a footnote. If a sentence on the page could be pasted onto a competitor's boot without changing a word, rewrite it or cut it.
