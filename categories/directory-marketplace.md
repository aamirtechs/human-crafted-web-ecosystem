# Directory and marketplace websites

A directory sells findability and a marketplace sells transactions, but both live on the same asset: a supply of listings good enough that the next visitor finds something worth acting on.

## Who visits and what they came to do

There are always two audiences, and they want opposite things from the same pages.

Searchers arrive with a job in progress: find a plumber available this week in their town, a two bedroom rental under a ceiling price, a used cargo bike in their size, a therapist taking new clients. They want to filter hard, compare a shortlist, and contact or book with confidence. They care about distance, price, availability, and whether the listing is real and current.

Listers arrive to be found and to be chosen. A tradesperson, landlord, seller, or practice owner wants to know: what does it cost me, what enquiries will I get, how do I look next to competitors, and how do I update or remove my listing. Their tolerance for a clunky dashboard is low, because listing is a chore they do between real work.

## Pages and the job of each

**Homepage.** A search led entrance, not a brand statement. Category and location first, popular searches second, a small amount of evidence that the supply is real and recent.

**Category and location index pages.** The SEO and browsing backbone. Each combination that has genuine supply gets a page: service plus town, property type plus neighbourhood. Combinations without supply should not be published as thin pages.

**Search results.** The workhorse. Filters, sorting, result counts that tell the truth, and cards that carry the deciding facts: price, distance, availability, rating with its count, and a photo that is actually of the thing.

**Listing detail page.** The decision page. Full description, photos, price and fees, availability or opening hours, location at the right precision, reviews, credentials, and the contact or booking action. Also the trust page: how long listed, response behaviour, verification status.

**Lister profile page.** For marketplaces where the seller is the product: their other listings, history, reviews across listings, and policies.

**Create and manage listing flow.** Where supply is made or lost. Draft saving, photo upload that forgives bad files, pricing guidance from comparable listings, and a preview that shows exactly what searchers will see.

**Enquiry, booking, and checkout pages.** Short, explicit about fees on both sides, and clear about what happens if the other party does not respond.

## Layout and composition

The layout signature for this category is the **filter rail and honest results column**. A persistent left rail on desktop holds the filters that actually discriminate in this market, with counts beside each option. The results column beside it is a dense, consistent list where every card uses the same field order, so comparison is a vertical scan, not a memory test. On mobile the rail becomes a single filter sheet with an apply button that states the result count before closing.

Maps belong beside results where geography decides, with list and map updating together. Where geography is secondary, a map toggle is enough. Never let the map become the only way to browse.

Listing pages use a two column structure: media and description in the wider column, a sticky summary column with price, availability, key credentials, and the action. Consistency across listings matters more than individual listing flair. Searchers learn the template once and reuse it fifty times.

Empty states are designed, not apologised for: show the nearest real alternatives, state how far the search was widened, and offer an alert for new matches.

## Content, proof, and media

Listings live or die on structured facts, not prose. The fields that decide a click differ by market, but they are always concrete: price with its unit and fees, distance or area, dates available, size, capacity, qualifications, response time. A directory that lets listers publish without the deciding fields will fill with listings nobody can choose between.

Descriptions should be written or edited to a house pattern: what is offered, who it suits, what is included, what is not, practical notes. Free text alone produces three word listings next to essays, and both convert badly.

Proof is verification made visible. Identity checked, licence number shown and checkable, insurance current, address confirmed. Say what each badge means in one sentence, and date it. Reviews are proof only when they are tied to a completed enquiry or transaction, show a count as well as an average, and include recent critical reviews. A 5.0 average from four reviews in 2021 persuades nobody who has used these sites before.

Photography is the highest value content on the page and the most abused. Require real photos of the actual property, item, premises, or work. Ban stock in listing media entirely. Set a minimum count for categories where condition matters, and show the unflattering angles too: the small second bedroom, the scuffed bumper. Buyers trust listings that show flaws.

## Components and functionality

Beyond the standard set:

- Faceted search with counts, saved searches, and new match alerts by email or push.
- Map search with clustering and list synchronisation.
- Listing creation with structured fields, photo handling, duplicate detection, and moderation queues.
- Availability calendars, enquiry routing, and booking or payment with platform fees itemised.
- Messaging between parties that keeps contact details private until the right moment and leaves a record for disputes.
- Review collection tied to transactions, with lister responses.
- Verification workflows: documents, licence checks, address confirmation, with expiry and renewal.
- Reporting, blocking, and dispute tooling, plus lister analytics that show views, enquiries, and conversion honestly.

## Design considerations

Type is utilitarian: a clear sans with strong numerals, because prices, distances, and dates are the content. Tabular figures matter. Color is restrained so that photos and status indicators carry the meaning: available, pending, verified, sold. One accent for actions, semantic colors for states, nothing decorative competing with listing media.

Imagery is user supplied and uneven, so the design system must impose order: fixed aspect ratios, consistent cropping, and graceful handling of the listing with one bad photo. Motion is functional only: filter updates, map movement, saved item feedback.

The characteristic AI slop failure mode is the **startup directory demo**: a smiling hero image, a search bar that searches nothing real, six category tiles with icons, featured listings that are all perfect, and a testimonial from a happy customer. It hides the only hard problems in the category: thin supply, stale listings, and uneven quality. Avoid it by designing with ugly real data from day one: 300 listings in one town and four in the next, expired entries, missing prices. If the design assumes abundance, it will lie to visitors the moment it launches.

## Trust and conversion

Searchers believe verification they can inspect, recent reviews with detail, prices with no surprise fees at the end, and a platform that removes stale listings visibly. They believe a listing updated this week over a prettier one untouched for a year.

Listers believe enquiry volume and quality. Publishing realistic expectations, what similar listings receive per month, converts better than promising exposure. Pricing for listers must state renewal, lead, or commission terms in plain numbers before signup.

Conversion differs by side: for searchers it is a sent enquiry, a booking, or a saved alert. For listers it is a completed, published listing. The drop off point is usually the same: a long creation form with no progress saving, or a paywall revealed only after the listing is written.

What makes people leave: results padded with out of area or unavailable listings, fees appearing at checkout, reviews that read as solicited praise, and contact buttons that lead to a generic form when a phone number was promised.

## SEO and accessibility

This category has the most distinctive SEO of any in this set. Index pages for category plus location combinations are the traffic engine, and they must be generated from real supply, kept fresh, and pruned when supply disappears. Listing pages need structured data appropriate to the vertical, LocalBusiness, Product, RealEstateListing, JobPosting, with prices and availability kept accurate, because stale structured data is worse than none. Faceted URLs need rules: index the combinations people search for, canonicalise or noindex the long tail of filter states, or the crawl budget drowns in duplicates.

Accessibility specifics centre on search and maps. Every map function needs a full list equivalent. Filters must be operable by keyboard with counts announced, sorting must not reset focus, and listing cards must be readable as a simple list by a screen reader, with price and availability in the text, not only in badges or image overlays.
