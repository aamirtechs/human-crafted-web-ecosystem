# Search results page

## The job

The search results page shows a visitor whether the site contains what they typed, in an order that puts the best match first, with enough context per result to choose without opening every link.

Visitor question: "Did I find it, and which of these is the one I want?"

## Structure

### 1. The query, restated and editable

Purpose: Confirm what was searched and let the visitor correct it in place, since a large share of second searches are typo fixes.

Belongs: The search field with the query still in it, the results count, and the time or scope if the site is large enough for that to matter. Follow the interface patterns in `../../patterns/search-interface.md`.

Cut or merge: Never clear the field. On a small site, the count can sit in the same line as the field label; it does not need its own banner.

### 2. Filters and sorting, only where they change outcomes

Purpose: Narrow a large result set by the distinctions visitors actually make: content type, price, date, availability.

Belongs: Filters drawn from real metadata the site maintains. A sort control when order is genuinely ambiguous, with "best match" as the honest default label for relevance sorting.

Cut or merge: Cut any filter with fewer than two meaningful values, and any filter the content is not reliably tagged for. A category filter that misses half the products teaches visitors to ignore all filters.

### 3. The result list

Purpose: Present each match so it can be judged from the list alone.

Belongs: Per result: a title that matches the destination page's heading, a snippet showing the matched words in context, the content type, and the facts that decide clicks in this category (price and stock for products, date for articles, format for documents). Highlight matched terms sparingly, in bold, never in a colored background.

Cut or merge: Cut thumbnails for text content where the image carries no information. Keep them for products and portfolios, where the image is often the deciding fact.

### 4. Pagination or loading

Purpose: Let the visitor reach the full set without losing their place or their filters.

Belongs: Numbered pagination for reference and support content, where a result may be cited or returned to. Load-more is acceptable for product browsing. Either way, filters and sort survive moving between pages.

Cut or merge: Infinite scroll is the wrong default here. It breaks the back button, hides the footer, and makes result number 14 impossible to find again.

### 5. The zero-results state

Purpose: Recover a failed search instead of ending the visit. Treat this state as a page in its own right, designed with the same care as the results list. See `../../patterns/empty-states.md`.

Belongs: A plain statement that nothing matched, the likely reasons (spelling, too many words, a term the site does not use), the closest matches or most searched topics, and a contact route for cases where a human can find it.

Cut or merge: Never show only the sentence "No results found" with a blank page below it. Also never silently substitute different results and present them as matches; label suggestions as suggestions.

### 6. Search logging note (internal, not visible)

Purpose: Record queries, especially zero-result queries, so content gaps surface as data rather than opinion.

Belongs: In the implementation, not the design: query text, result count, and which result was clicked, reviewed monthly by whoever owns the content.

Cut or merge: Do not log personal data typed into search by mistake (emails, order numbers) without a retention rule. Filter and purge on a schedule.

## Example content

Business: Crewlist, a small SaaS tool that handles shift scheduling and time-off requests for trade and service businesses with 5 to 60 staff.

### Query: "swap shift"

> Search: [swap shift]  9 results
>
> Sort: Best match | Filter: Help guides (6) . Product pages (2) . Changelog (1)
>
> **How to swap a shift with a coworker**
> Help guide . Updated September 2026
> Either person can start a **swap**. Open the **shift**, choose Request **swap**, and pick who you are asking. The manager approves the **swap** only after the second person accepts, so nobody is scheduled without agreeing.
>
> **Swap rules a manager can set**
> Help guide . Updated August 2026
> Admins can require that a **swap** keeps the same role, block **swaps** inside 24 hours of a **shift**, and decide whether overtime limits apply before or after the **swap** is approved.
>
> **Crewlist plans and pricing**
> Product page
> Every plan includes shift **swaps**, time-off requests, and schedule publishing. Starter is $29 per month for up to 15 staff. Standard is $59 per month for up to 40 staff.

### Query: "export payroll csv"

> Search: [export payroll csv]  4 results
>
> **Export hours to payroll**
> Help guide . Updated October 2026
> Crewlist **exports** approved hours as a **CSV** file formatted for Gusto, QuickBooks Payroll, and ADP. Go to Reports, then Payroll **export**, choose the pay period, and download. Totals are rounded per shift using the rounding rule in your settings.
>
> **Why a payroll export total differs from the schedule**
> Help guide . Updated June 2026
> The **export** uses approved hours, not scheduled hours. If a shift was edited after approval, the **CSV** reflects the approved version until a manager re-approves it.

### Zero-results state: query "gantt"

> Search: [gantt]  0 results
>
> ## Nothing on the site matches "gantt"
>
> Crewlist does not have a Gantt chart view, which is probably why this came up empty. Schedules are shown as a week grid and a day list.
>
> Closest matches:
>
> - **The week view: reading the schedule grid**. Help guide
> - **Print a schedule for the break room**. Help guide
>
> Looking for something else? Try fewer words, or check a spelling. If you were told Crewlist could do this, tell us where you read it at support@crewlist.example and we will either point you to the right page or correct the claim.

### Zero-results state: query with a typo, "shedule"

> Search: [shedule]  0 results for "shedule"
>
> Did you mean **schedule**? [See 23 results for "schedule"]
>
> We do not correct searches automatically, because in a scheduling tool the wrong correction can hide the page you wanted. One click gets you there.

### Ranking and snippet rules

- Relevance first: an exact match in a page title outranks a passing mention in body text. If your engine cannot weight fields, fix titles before tuning anything else.
- Recency is a tiebreaker, not the ranking. A 2026 changelog entry should not outrank the help guide that answers the query.
- Snippets are written around the match. Show the sentence containing the query term, with a few words either side, not the page's opening paragraph by default.
- Label every result with its type. Visitors use type to judge trust: a help guide, a product page, and a marketing page making the same claim carry different weight.
- Exclude the pages search should never return: thank you pages, checkout and account screens, legal drafts, and other search results pages.
- Test with the vocabulary visitors use, not the vocabulary the product team uses. If customers search "roster" and the product says "schedule," both words need to reach the same guide, through titles, headings, or search synonyms set deliberately.

### A note on site search versus no site search

Not every site needs search. Under roughly thirty pages, a clear navigation and a good index page usually serve visitors better, and an underpowered search box only adds a new way to fail. Add search when the content volume, or the visitor's vocabulary problem (they know the symptom, not your product name), makes browsing the slower route. The zero-results log then tells you whether you judged that correctly.

## Responsive behavior

- Query field: Full width at the top of the page on mobile, sticky only if the site header is not already sticky. Two sticky bars eat the results area on a short screen.
- Filters: On desktop, a left rail or a row above results. On mobile, filters move into a single disclosure panel labelled with the active filter count, for example "Filters (2)". Applied filters also appear as removable chips above the list, so the current state is visible without opening the panel.
- Result list: Snippets shorten on mobile but never to the point where the matched term disappears. If the match is not visible in the snippet, the result looks random and will not be tapped.
- Product results: A two-column grid on desktop may become one column on mobile when price and stock lines matter. Do not compress four product cards across a 360 px screen.
- Pagination: Numbered links need 44 px tap targets. On mobile show previous, next, and the current position ("Page 2 of 6") rather than ten page numbers.
- Zero results: Suggestions stack as a simple list. This state often arrives when the visitor is already frustrated; keep it short, plain, and free of promotional banners.

## Platform notes

- WordPress: The default search template in most themes is weak: no counts, thin snippets, posts and pages mixed without labels. Budget real time to rebuild it, and consider a search plugin only after checking what data it sends off site. See `../../platforms/wordpress/`.
- Shopify: Search is built in and covers products, pages, and articles, with predictive search in most themes. Product availability in results is handled for you; snippet quality is not. See `../../platforms/shopify/`.
- Webflow and Framer: Webflow has native site search with a results page you can style. Framer sites often rely on a search component with limited filtering, so keep the content taxonomy simple. See `../../platforms/webflow/` and `../../platforms/framer/`.
- Squarespace and Wix: Search exists but control over ranking and snippets is limited. Compensate with strong page titles, since the title does most of the work in these results. See `../../platforms/squarespace/` and `../../platforms/wix/`.
- Next.js, Astro, Nuxt: You are choosing the search engine: a hosted index such as Algolia, a local index such as Pagefind for static sites, or a database query. Decide based on content size and update frequency, and test ranking with real queries before launch. See `../../platforms/nextjs/`, `../../platforms/astro/`, and `../../platforms/nuxt/`.

## Failure mode

The generic version ranks results by date because that was the default, shows the first 160 characters of every page as the snippet whether or not the query appears in them, and ends a failed search with a blank page and one apologetic sentence. Visitors conclude the site does not have the thing, even when it does, three results down.

The fix: test the page with ten real queries from support tickets and sales calls, including one typo and one term the site does not use. Fix titles and snippets until the right page wins for each query. Then read the zero-result log every month and write the pages it asks for.
