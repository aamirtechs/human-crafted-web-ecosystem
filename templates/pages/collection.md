# Collection page

## The job

The collection page helps a shopper compare the products in one defined group and choose one to open, with price, availability, and the group's organising idea clear before the first product.

Visitor question: "What is in this group, what does each option cost, and which one is right for me?"

A note on terms, because this repository uses both words precisely. A collection page is an ecommerce page: a curated or rule-based group of products for sale, with prices, stock states, and a route to buy. It is not a category page. A category page (see `category.md` in this folder) is a taxonomy landing page for content or services: it explains a topic and lists articles, guides, or services, and nothing on it is added to a basket. Platforms blur this line. Shopify calls product groups collections, WordPress shops often call them categories. Follow the function, not the platform's label: if it sells products, build it with this template.

## Structure

### 1. Collection header

Purpose: Answers "What group is this, and who is it for?"

What belongs in it: The collection name, a two or three sentence description stating the organising rule (origin, method, season, use case) and who the group suits, plus the product count. State the rule honestly: "chosen by our roaster" and "everything under 15 pounds" are both legitimate rules, but they are different promises.

What can be cut or merged: The description can shrink to one sentence on rule-based collections the shopper already understands (a sale collection, a new arrivals collection). It cannot be cut on curated collections. Curation with no stated reason is just a list.

### 2. Filter and sort controls

Purpose: Answers "How do I narrow this to the options I would actually buy?"

What belongs in it: Filters built from the attributes shoppers use to decide in this category of product: for coffee, origin, roast level, and format (whole bean or ground). Sort options with plain names: price low to high, price high to low, newest, best selling. Show the result count after every change. Full behaviour, including empty states and filter persistence, lives in `../../patterns/filtering-sorting.md`.

What can be cut or merged: Collections under twelve products need no filters. Sort alone is enough, and on under eight products even sort can go. Controls that manage four products advertise a small range in the worst way.

### 3. Product grid

Purpose: Answers "What are my options, and what does each one cost?"

What belongs in it: One card per product, where card means a genuinely parallel item, one of the few places cards are correct. Each card carries: a photograph of the actual product, the product name, the two or three attributes that decide the purchase in this group, the price with its unit basis (per bag, per 250 g, per item), the stock state when it is anything other than in stock, and a quick view or quick add only where the product has no options to choose. Ratings appear only if the shop shows them everywhere, with counts.

What can be cut or merged: Quick add can be cut when every product has options (grind, size) that must be chosen on the product page anyway. Badges can be cut to one per product. A card carrying four badges is carrying none.

### 4. Buying guidance

Purpose: Answers "I like this group but I cannot tell the options apart."

What belongs in it: A short comparison aid specific to this collection: three or four sentences or a small table contrasting the options by the attribute shoppers hesitate over. Placed after the first row of products or below the grid, written by someone who knows the products. Links into the relevant guide or category page where depth exists.

What can be cut or merged: Cut on collections where the products differ obviously (different objects, not different grades of one object). Never replace it with a generic paragraph about the brand. Guidance that fits every collection fits none.

### 5. Collection notes

Purpose: Answers "Is there anything about this group I should know before ordering?"

What belongs in it: The practical facts attached to this group: seasonality and when it leaves, restock pattern, roast or dispatch days, subscription availability, any limit per customer. Dated where the fact can change.

What can be cut or merged: Merge into the header description on small shops with one dispatch pattern for everything. Keep separate the moment one collection behaves differently from the rest of the shop.

### 6. Route onward

Purpose: Answers "This group is not quite right. Where else should I look?"

What belongs in it: Links to the two or three neighbouring collections with a line on how they differ, and a route to the full range. Written as directions, not as a second grid of everything the shop sells.

What can be cut or merged: Never cut. A shopper who picked the wrong collection is one good link away from the right one, and one dead end away from leaving.

## Example content

Business: Ember & Oak, a specialty coffee roastery in Sheffield roasting in small batches and selling beans online and by subscription. The same business appears in `category.md`, where its brewing guides library shows the non-commerce side of the site.

### Collection header

Collection: Single origin coffees
Headline: "Single origin coffees, roasted this month in Sheffield"

Description: "Nine coffees, each from one farm or one washing station, roasted light enough that the differences between them survive the roast. Chosen for filter brewing first. Every coffee here is in the roastery now: when a lot runs out, it leaves this page until the next harvest, and we say so on the product page rather than substituting silently."

Count line: "9 coffees. Roasted on Tuesdays and Fridays. Orders placed by 2 pm ship the same roast day."

### Filters and sort, as labelled

Filter by: Origin (Ethiopia 3, Colombia 2, Kenya 2, Brazil 1, Guatemala 1). Roast level (Light 5, Medium 4). Format (Whole bean, Ground for filter, Ground for espresso).
Sort: "Our order" (default), Price low to high, Price high to low, Newest.

### Product grid entries

**Product 1**
Name: "Guji Highlands, Ethiopia"
Deciding attributes: "Tasting notes: apricot, bergamot, honey. Process: washed. Altitude: 2,100 metres."
Price: "13.50 pounds per 250 g bag"
Stock state: "Roasted Friday 4 December. 34 bags in stock."
Badge: "New lot, arrived November 2026"

**Product 2**
Name: "La Esperanza, Colombia"
Deciding attributes: "Tasting notes: red plum, panela, cocoa. Process: washed. Altitude: 1,750 metres."
Price: "12.00 pounds per 250 g bag"
Stock state: "In stock."
Badge: "Also available on subscription"

**Product 3**
Name: "Nyeri AB, Kenya"
Deciding attributes: "Tasting notes: blackcurrant, grapefruit, brown sugar. Process: washed. Altitude: 1,950 metres."
Price: "14.00 pounds per 250 g bag"
Stock state: "Low stock: 6 bags. Next lot expected with the January shipment, if the harvest clears export on schedule."
Badge: none.

**Product 4**
Name: "Sitio Boa Vista, Brazil"
Deciding attributes: "Tasting notes: hazelnut, milk chocolate, dried fig. Process: natural. Altitude: 1,100 metres."
Price: "11.00 pounds per 250 g bag"
Stock state: "In stock."
Badge: "The one to choose for espresso in this collection"

**Product 5**
Name: "Huila Decaf, Colombia"
Deciding attributes: "Tasting notes: caramel, orange, almond. Process: sugar cane decaf, washed. Altitude: 1,600 metres."
Price: "12.50 pounds per 250 g bag"
Stock state: "In stock."
Badge: "The only decaf in this collection"

**Product 6**
Name: "Yirgacheffe Konga, Ethiopia"
Deciding attributes: "Tasting notes: jasmine, peach, lemon. Process: natural. Altitude: 2,050 metres."
Price: "14.50 pounds per 250 g bag"
Stock state: "In stock. Small lot: 40 kg for the season."
Badge: none.

### Buying guidance

Heading: "Choosing between these nine"

Body: "If you brew filter and want the clearest sense of what single origin means, start with the Guji Highlands. It is the coffee in this group that tastes most obviously of its place. If you drink espresso, take the Sitio Boa Vista: the natural process holds up in milk, and the lighter Ethiopian and Kenyan coffees can taste sharp under espresso pressure. Full method notes for each coffee are in the brewing guides: see the filter and espresso sections of the guides library."

### Collection notes

"Season note, December 2026: the Kenyan lots are the end of the 2026 harvest. When the Nyeri AB sells out, the next Kenyan coffee will be a different station and a different name, listed here in late January at the earliest. Subscriptions that include a Kenyan coffee will pause that slot rather than swap it without asking."

### Route onward

"Prefer a blend that stays consistent across the year: House blends (3 coffees). Shopping for someone else: Gift sets and vouchers (5 products). Want the new lots without choosing: the Roaster's subscription, one bag a month, pause any time."

## Responsive behavior

- Collection header: Name, description, and count stack in that order. On mobile the count line sits directly under the name, before the description, because stock and size of range decide whether a mobile shopper keeps scrolling.
- Filters and sort: On desktop, filters sit in a left rail or a top bar depending on the shop's product template, but the result count stays beside the sort control. Below 720 px, filters move behind a single "Filter" button showing the number of active filters, opening a full-height panel with Apply and Clear actions. Sort stays visible outside the panel at every width.
- Product grid: Three or four columns on desktop become two columns below 720 px, never one. Coffee bags and similar small goods compare better in pairs, and one column doubles the scroll for no gain. Card content keeps its order at every width: image, name, attributes, price, stock state. Price never drops below the fold of the card on mobile.
- Buying guidance: Below 720 px it moves to after the full grid rather than after the first row. Interrupting a two-column mobile grid mid-scroll reads as an error.
- Collection notes: Full width at every width, with the date kept in the first line. Do not place notes in an accordion on mobile. Season and stock facts hidden behind a tap are facts most mobile shoppers will never see.
- Route onward: Three links side by side on desktop stack into a vertical list on mobile, difference lines included.

## Platform notes

- Shopify: This is Shopify's home ground. Collections are native, manual or rule-based, and the work is in the theme: filter behaviour comes from the Search and Discovery app or the theme's faceting, and stock states need deliberate theme work to show per product. See `../../platforms/shopify/README.md`.
- WooCommerce on WordPress: Product categories and attributes do the grouping. Watch the terminology in the admin: WooCommerce calls these categories, but they are collections by function and should be built to this template. See `../../platforms/wordpress/README.md`.
- Webflow and Framer: Ecommerce collections work for small ranges. Filter state and stock display are the limits: expect custom work past a few hundred products. See `../../platforms/webflow/README.md` and `../../platforms/framer/README.md`.
- Next.js, Astro, and Nuxt: Usually a storefront over a commerce backend. Keep collection rules in the backend and render from its data, so the shop team can regroup products without a deploy. See `../../platforms/nextjs/README.md`, `../../platforms/astro/README.md`, and `../../platforms/nuxt/README.md`.
- Squarespace and Wix: Both provide shop categories that function as collections. Filter options are limited, which is acceptable under roughly fifty products per group. Spend the effort on product attributes and stock honesty instead. See `../../platforms/squarespace/README.md` and `../../platforms/wix/README.md`.

## Failure mode

The common failure is a grid of product photographs with names and prices and nothing else: no organising rule, no deciding attributes, no stock state, and a description copied from the shop's about page that mentions the brand's passion and says nothing about this group. Twelve near-identical bags in a row, distinguishable only by opening each one. The shopper opens two, cannot remember which was which, and buys from the roaster whose page did the comparing for them.

The fix is to write the collection like an editor, not a database view. State the rule in the header. Put the two or three deciding attributes on every card, in the same order, so comparison happens on this page instead of across nine open tabs. Show stock and roast dates where freshness is the claim. Add the short guidance block that names a starting product for the two main intents in the group. A collection page is a buying decision made easy. Anything on it that does not help the comparison is decoration, and the removal test in `../../core/anti-ai-slop.md` applies to it.
