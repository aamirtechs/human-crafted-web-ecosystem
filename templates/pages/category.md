# Category page

## The job

The category page explains one topic or group well enough that a visitor understands what belongs in it, why it is grouped that way, and which item to open first.

Visitor question: "What is in this group, why is it grouped like this, and where do I start?"

A note on terms, because this repository uses both words precisely. A category page is a taxonomy landing page: it groups content or services by topic (blog categories, service categories, resource categories) and its job is explanation and navigation. A collection page is different: it groups products for sale, and its job is buying. The collection page has its own template in `collection.md` in this folder. If the page has prices, stock states, and a basket, it is a collection, whatever the platform calls it. If it has articles, guides, or services and an editorial introduction, it is a category.

## Structure

### 1. Category header with a real definition

Purpose: Answers "What does this category include, and what does it leave out?"

What belongs in it: The category name, a definition of two to four sentences written for this category, and the count of items in it. The definition states the boundary: what qualifies, what does not, and what sits in the neighbouring category instead. One image only if the category has a visual identity of its own.

What can be cut or merged: Nothing. The definition is the difference between a category page and a filtered list. A category page with no definition is a listing page wearing a heading, and should be built as one (see `blog-listing.md`).

### 2. Start here

Purpose: Answers "I am new to this topic. Which item first?"

What belongs in it: Two to four items chosen by the editor as the entry points, each with a one-line reason: the beginner piece, the most complete piece, the most recent piece. Labelled plainly as recommendations, not disguised as popularity.

What can be cut or merged: Cut on categories with fewer than six items. The full list below is short enough to scan unaided.

### 3. Subdivisions, if the category has them

Purpose: Answers "Is there a narrower group inside this one that matches my need?"

What belongs in it: Subcategories or facets presented as short text blocks with counts and one-line descriptions, in a deliberate order. Each subdivision is itself a small category and follows the same definition rule at shorter length.

What can be cut or merged: Most categories do not need subdivisions. Add them only when the category passes roughly thirty items or when readers demonstrably arrive with two different intents. Cutting a subdivision is always safe. Adding one is a taxonomy decision, not a design decision.

### 4. The item index

Purpose: Answers "Show me everything in this group, in an order that helps me choose."

What belongs in it: Every item in the category. Order by usefulness for content categories (editor's order, or newest within a pinned top group) and state the order on the page. Each item: title, one-line description written for that item, and the metadata the reader needs to choose (date and reading time for articles, scope and price indication for services, format and length for resources). See `../../patterns/filtering-sorting.md` for sort and filter behaviour on large categories.

What can be cut or merged: Filters can be cut below thirty items. Pagination can be replaced by a full list below fifty items. The per-item descriptions cannot be cut: a list of bare titles forces the reader to open every item to judge it.

### 5. Category context

Purpose: Answers "How does this topic connect to the rest of the site, and who is behind it?"

What belongs in it: Two or three links to adjacent categories with a line on how they differ, plus the person or team responsible for this area if one exists, with a route to contact them or see their other work. For service categories, this is where the delivery facts sit: who does the work, typical duration, starting price.

What can be cut or merged: On a blog, the responsible person merges into the listing footer. On a service category, the delivery facts cannot be cut. They are why a buyer trusts the category enough to open an item.

### 6. Updates route

Purpose: Answers "How do I hear about new items in this category only?"

What belongs in it: A category-level subscription or feed link, clearly scoped: this topic only, not the whole site's newsletter. State the frequency honestly based on the last twelve months of additions.

What can be cut or merged: Cut if the category gains items less than twice a year. An update promise the archive contradicts damages the categories that do publish.

## Example content

Business: Ember & Oak, a specialty coffee roastery in Sheffield roasting in small batches and selling beans online and by subscription. The category shown is from its brewing guides library, a resource section that supports the shop without being part of it. For the shop side of the same business, see the collection example in `collection.md`.

### Category header

Category: Brewing guides
Headline: "Brewing guides for people who own a scale and use it"

Definition: "Fourteen guides on making coffee at home, written by the two people who roast for Ember & Oak. This category covers extraction: grind, water, ratio, and time, for filter and espresso. It does not cover choosing or maintaining equipment. That is the Equipment category, and it is written by the technician who services our roaster, not by us."

Count line: "14 guides. 2 added in 2026."

### Start here

"If you read three, read these.
1. The 1 to 16 starting point, and when to leave it: the ratio guide every other guide assumes you have read.
2. Your coffee tastes sour and your coffee tastes bitter are different problems: the fastest diagnosis we know, in that order.
3. Water from a Sheffield tap: what our local water does to extraction, with the numbers from our own supply."

### Item index (selection, in editor's order)

**Guide 1**
Title: "The 1 to 16 starting point, and when to leave it"
Description: "Why we start every new coffee at 60 grams per litre, and the three coffees in our current range that break the rule."
Metadata: Guide. 8 minutes. Updated October 2026.

**Guide 2**
Title: "Grind size by result, not by number"
Description: "Grinder dials are not comparable between brands. This guide maps the taste in the cup back to the adjustment to make, whichever grinder you own."
Metadata: Guide. 6 minutes. Published March 2026.

**Guide 3**
Title: "Resting coffee: why we print the roast date and what to do with it"
Description: "Our beans ship 2 to 4 days after roasting. This guide covers the two weeks after that, day by day, for filter and for espresso."
Metadata: Guide. 5 minutes. Updated August 2026.

**Guide 4**
Title: "Freezing beans without ruining them"
Description: "Portion first, freeze once, never refreeze. The method our head roaster uses at home, including the one mistake that cost us a bag of Guji in testing."
Metadata: Guide. 7 minutes. Published January 2026.

### Subdivisions, as published

"Inside brewing guides: Filter brewing (6 guides, for V60, Chemex, and batch brewers). Espresso (5 guides, written for home machines with a portafilter, not commercial setups). Coffee storage and freshness (3 guides, including the resting and freezing guides above).

If your problem is the machine rather than the method, none of these will fix it. Start with the Equipment category instead."

### Item index note, as published

"Order on this page is the order we suggest reading in, not the order the guides were written. Dates and update dates are shown on every guide so you can judge whether a method predates the current range of coffees. Two guides from 2023 were retired in September 2026 when the coffees they referenced left the range. Their URLs now point to the ratio guide, with a note saying why."

### Category context

"Adjacent categories: Equipment (9 guides, by Dan Whitaker, our technician). The roastery journal (22 posts, notes from the roast floor, less instructional than these guides).

These guides are written and tested by Ruth Calloway, Head Roaster, and Ben Osei, Roaster. Every method here is tested on the coffees we currently sell before it is published. If a guide and your taste disagree, write to us. Three guides in this category exist because a customer did."

### Updates route

"New brewing guides by email, roughly one a month, four in the last six months. Guides only. Shop offers go to a different list, and we do not mix them."

Button: "Get new brewing guides"

### Service category variant, in brief

The same structure serves a service category with two changes. The item index lists services instead of guides, and each item carries scope and a starting price rather than a reading time. The definition matters more, not less: "Website services" is not a definition, while "Websites for firms of 5 to 40 staff, built on WordPress, excluding ecommerce builds over 100 products, which sit in the Online shops category" is one a buyer can act on.

The start-here section becomes "Most firms start with one of these two", and the updates route is usually cut, because service categories change by decision, not by publication rhythm.

## Responsive behavior

- Category header: The definition runs full measure on desktop and must not be shortened on mobile. Below 720 px the count line moves directly under the category name, above the definition, because mobile readers decide whether to stay based on size first.
- Start here: Three entries in a row on desktop become a stacked numbered list on mobile, numbers kept. The numbers carry the recommended order and must survive the breakpoint.
- Subdivisions: Text blocks in two columns on desktop stack into one column on mobile, each keeping its count and one-line description. Never convert subdivisions into a dropdown. Choosing a subdivision is the page's main navigation act.
- Item index: On desktop, metadata sits in a right-hand rail per item. Below 720 px it collapses into one line under the description. Item descriptions stay at full length at every width.
- Category context: Adjacent category links stack vertically on mobile with their difference lines intact. The responsible-person block stays on this page at every width. Do not move it behind a tab.
- Updates route: Field and button stack below 480 px, button full width, the frequency statement above the field.

## Platform notes

- WordPress: Category archives ship with a description field most themes ignore. Build the template to render the definition, the start-here list (a curated field, not a query), and the index in that order. See `../../platforms/wordpress/README.md`.
- Shopify: Shopify collections are product groups, which makes them collection pages under this repository's terms, not category pages. A true category page on Shopify is usually a page template linking several collections, with the definition written by hand. See `../../platforms/shopify/README.md` and `collection.md`.
- Webflow and Framer: Taxonomy pages need a collection for the category itself, separate from the items collection, so the definition and start-here choices are editable content rather than template text. See `../../platforms/webflow/README.md` and `../../platforms/framer/README.md`.
- Next.js, Astro, and Nuxt: Generate one static page per category from the content collection, and fail the build if a category has items but no definition. The rule is cheap to enforce in code and expensive to enforce by memory. See `../../platforms/nextjs/README.md`, `../../platforms/astro/README.md`, and `../../platforms/nuxt/README.md`.
- Squarespace and Wix: Both support category-style pages with limited template control. Put the definition in the first text block and the start-here list second, before any automatic item grid the platform inserts. See `../../platforms/squarespace/README.md` and `../../platforms/wix/README.md`.

## Failure mode

The category page usually fails by being an accident of the CMS: an auto-generated archive with the category name as a heading, forty bare titles sorted by date, and a sidebar of every other category on the site. No definition, no order, no reason the group exists. Search engines index it, visitors land on it, and it answers none of their questions, so they leave and judge the whole site by it.

The fix is to treat the category as a written page that happens to contain a list. Write the definition with its boundary stated, including what the category excludes and where that material lives instead. Choose the start-here items by hand. Write a one-line description for every item. If the site has categories nobody can write a definition for, that is the taxonomy telling you those categories should not exist. Merge them and redirect the URLs.
