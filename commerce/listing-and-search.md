# Listing and search standards

Category pages, collection pages, and search results are one system with three entrances. They share the same filters, the same sorting, and the same product card, so a shopper who learns one has learned all three. This document turns the listing principles in [the ecommerce category playbook](../categories/ecommerce.md) into build standards for that system. The templates it governs are the [category page template](../templates/pages/category.md) and the [search results template](../templates/pages/search-results.md).

Every feature is graded **Mandatory**, **Recommended**, or **Situational** (required when the named situation applies), as in [the product page blueprint](product-page-blueprint.md). Where a standard rests on research, it cites [the conversion evidence file](conversion-evidence.md) instead of asserting a number.

## Filters and facets

Filters are built from how shoppers in the category actually choose, which the category research in the project brief establishes. A filter list copied from the product database's field names is a defect: the database's fields are the starting point, the shopper's decisions are the standard.

| Feature | Grade | Standard |
| --- | --- | --- |
| Decision-based facets | Mandatory | Each category carries the facets its shoppers choose by: size, fit, material, use, price, and the category's own decision attributes (compatibility, capacity, rating where reviews are real). A facet nobody chooses by is removed, however easy it was to add. |
| Result counts | Mandatory | Every facet value shows the count of products it would return, and counts update as other filters are applied. A shopper must never have to click to learn a value leads nowhere. |
| Applied filter chips | Mandatory | Applied filters appear as visible, individually removable chips above the results, with a clear-all that is labeled as such. Removing a chip updates results and counts immediately. |
| Zero-result prevention | Mandatory | A facet combination that returns nothing is prevented where the counts make it predictable (the value is shown with its zero count and disabled, or the combination is not offered). Dead ends are designed out before they are apologized for. |
| Zero-result state | Mandatory when a zero result is still reachable (a typed search, an edited URL, a bookmarked filter set) | The state names what produced no results, suggests the nearest useful change (the single filter whose removal returns the most results, stated with its count), and offers the closest matching products below. A bare "no products found" with a link home is prohibited. |
| Filter state in the URL | Mandatory | The full filter, sort, and page state is in the URL, updated as the shopper works. A filtered view can be copied, shared, bookmarked, and returned to with the back button, landing on the same state and scroll position the shopper left. |
| Filter persistence | Recommended | Within a shopping session, moving from a category into a product and back returns to the filtered list, not the unfiltered category. |
| Mobile filters | Mandatory | On mobile, filters live behind a clearly labeled control showing the active filter count, open as a full panel with counts and chips, and apply without losing the shopper's place in the results. The pattern must not reset scroll to the top on every change. |
| Price filtering | Mandatory where price ranges decide purchases | A range control with the category's real minimum and maximum, plus typed inputs. Preset bands are allowed only when they match how the category is priced. |
| Availability filter | Recommended | Shoppers can restrict to in-stock items. Out of stock products are never silently mixed into results presented as available. |

## Sorting

| Feature | Grade | Standard |
| --- | --- | --- |
| Default sort | Mandatory | Each category has a deliberate default, chosen and recorded: usually the shop's best converting order for that category (a merchandised order backed by sales, or popularity by real sales over a stated period). The default is never the database's insertion order presented as a decision. |
| Price sorts | Mandatory | Price low to high and high to low, sorting on the price the shopper pays for the default variant, with variant-priced products handled consistently and never sorted on a price no variant costs. |
| Popularity sort | Recommended | Present where the shop can compute it from real sales. The label says what it is ("Best selling") only when the data behind it is sales. |
| Newest sort | Situational: categories with seasonal or rotating stock | Present where newness is a real shopping criterion in the category. |
| Rating sort | Situational: categories with substantial real review coverage | Present only where enough products carry enough reviews for the order to mean something. |
| Visible state | Mandatory | The active sort is visible at the control and in the URL (per the filter URL rule). Changing sort keeps filters and returns the shopper to the first page of the new order. |
| Stable order | Mandatory | Products do not change position between pages of the same result set during a session. A shopper paging back must find the product where they left it. |

## Product cards

The card is the same component on category pages, collections, search results, recommendations, and recently viewed. Consistency is the feature: the same information in the same position on every card, so a grid can be scanned at speed.

| Element | Grade | Standard |
| --- | --- | --- |
| Image | Mandatory | The product's clean shot (per the gallery standard in [the product page blueprint](product-page-blueprint.md)), in the catalogue's one ratio for this view, with alt text naming the product and variant shown. |
| Name | Mandatory | Brand and product name as on the product page. The whole card's name links to the product; the card never carries a second, different name. |
| Price | Mandatory | The selling price, visible without a click, in the same position on every card. Where variant prices differ, the card shows the starting price labeled as such ("from"), and the label is part of the price, not a footnote. |
| Variant hints | Mandatory when variants exist | The number or nature of variants in one short line or swatch row ("4 colours", size range). Swatches carry text equivalents. A shopper must be able to tell from the card whether their size or colour exists in the range, and where stock per variant decides, the card does not promise a variant that is out of stock without saying so on the product page at the latest. |
| Stock state | Mandatory | In stock, low stock, backorder, or out of stock, in text, in the same position on every card, matching the product page exactly. Out of stock products shown in results are labeled and never styled as available. |
| Rating | Situational: the product has real reviews | Average and count, only from this product's own reviews. A product with no reviews shows no rating element, not an empty star row. |
| Factual line | Recommended | One short factual line in a fixed position (material, origin, capacity, lead time) drawn from the specification data. This is the ledger rhythm from the category playbook: the same kind of fact, in the same place, on every card. |
| Quick actions | Situational: repeat-purchase and grocery-style categories where the product needs no decision | Add to cart from the card is allowed only where variant choice is unnecessary or fully resolvable on the card. Everywhere else the card's job is to take the shopper to the product page, and a card-level buy that skips a required variant decision is a defect. |
| Sale presentation | Situational: a genuine reduction, per the honesty rules in the product page blueprint | The reduced price and the real compare-at price, with the saving labeled in text, not by color alone. |

## Pagination and loading

| Practice | Grade | Standard |
| --- | --- | --- |
| Numbered pagination or load-more with position | Mandatory | The shopper can always tell how many products exist, how many they have seen, and how to reach a specific part of the set. Numbered pages satisfy this directly; load-more satisfies it only with a visible count ("Showing 48 of 132") and a reached-end state. |
| Endless scroll alone | Prohibited as the only mechanism | Endless scroll with no position, no count, and no stable URLs fails the shopper who leaves for a product and returns, the shopper who wants the footer, and the shopper who wants to share a place in the list. The evidence is summarized in [the conversion evidence file](conversion-evidence.md). |
| URL per page or state | Mandatory | Page number or the equivalent loaded state is in the URL (per the filter URL rule), so returning, sharing, and the back button restore the position. |
| Result count | Mandatory | The total count for the current filter set is shown at the top of the results and updates with filters. |
| Performance | Mandatory | Loading the next set does not reflow the products already on screen, shift the shopper's scroll position, or reload applied filter state. Images below the fold lazy-load; the first row does not. |

## Search

Shoppers who search arrive with the strongest intent on the site. Search is a first class page type, and its results page is the listing system with a query attached, not a separate weaker page.

| Feature | Grade | Standard |
| --- | --- | --- |
| Typo tolerance | Mandatory | Common misspellings, missing spaces, and plural and singular variants return the products a correct spelling returns. Where the correction changes the meaning, the page states what it searched for and offers the literal query. |
| Synonyms | Mandatory | The category's synonym set (the words shoppers use for what the shop calls something else: brand nicknames, generic names for branded goods, local terms) is maintained as data and searched. Synonym additions come from the site's own zero-result search log. |
| Attribute and product-type queries | Mandatory | Queries naming a type, an attribute, or a constraint ("waterproof boots size 9", "merino jumper") are parsed against the catalogue's facets and return the filtered set, with the parsed constraints shown as the same removable chips the filter panel produces. |
| Suggestions while typing | Mandatory | Suggestions appear as the shopper types: product matches with thumbnail and price, category matches, and popular real queries from the site's own search history. A suggestion leads to the same results the submitted query would. No promoted suggestion appears without the labeling rule below. |
| Same system results | Mandatory | Search results use the identical filters, sorting, cards, counts, and pagination as category pages, scoped to the result set. A shopper can filter search results exactly as they filter a category. |
| No-results handling | Mandatory | A query with no results gets the zero-result treatment from the filter standard, plus: spelling suggestions, the nearest category or attribute matches, a small set of popular products clearly labeled as alternatives rather than results, and a way to ask the shop (a contact route that carries the query with it). The query is logged for the synonym and range reviews. |
| Search prominence | Mandatory | The search control is reachable from every page, labeled, and operable by keyboard, with results announced to screen readers. |
| Query privacy in suggestions | Mandatory | Suggestions are built from aggregate data. One shopper's queries never surface to another shopper. |

## Merchandising honesty

Listing pages are where quiet manipulation is easiest and most corrosive, because the shopper cannot see the ordering logic. The rules:

| Rule | Grade | Standard |
| --- | --- | --- |
| Labeled promotion | Mandatory | Any placement that is paid, sponsored, or promoted beyond the stated sort order is labeled on the card or the block as sponsored or promoted. Unlabeled paid placement is prohibited, in grids, in search results, and in suggestions. |
| Truthful bestseller claims | Mandatory | "Best seller", "Most popular", and similar labels are computed from the shop's actual sales over a stated period, and the computation exists in the shop's records. A hand-picked product is labeled as the shop's pick ("Our pick"), which is an honest label, never dressed as a sales fact. |
| Honest default order | Mandatory | The default sort (above) is what its label says. A merchandised default is labeled as featured or presented without a false label such as "Best selling". |
| Stock-driven claims | Mandatory | Scarcity and popularity signals on cards ("Only 2 left", "Selling fast") follow the same truth rules as the product page: real counts, real sales velocity, or the claim is not made. |
| Price integrity in lists | Mandatory | The price on the card is the price on the product page for the same variant state. A list price that rises on arrival at the product page is a defect treated as a fabricated claim. |

## Consistency checks

Before a listing system ships, verify against this document:

1. Pick any three categories and one search query. Filters, sort options, card layout, and pagination behave identically across all four.
2. Apply two filters, copy the URL, open it in a fresh session. The same state loads.
3. Force a zero result by filters and by search. Both states offer a named nearest change with a count, and neither is a dead end.
4. Compare ten cards against their product pages. Price, stock state, and rating match exactly on all ten.
5. Find the promoted placement. It is labeled, or there is none.
