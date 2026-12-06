# Blog listing page

## The job

The blog listing page helps a returning or arriving reader find one article worth reading in the next thirty seconds, based on topic, date, and a headline that states its point.

Visitor question: "Is there anything here about my problem, and is it current?"

This page is a category in action. When a reader filters or follows a topic, they land on the taxonomy landing page described in `category.md` in this folder, which explains the topic and then lists its articles. The blog listing is the unfiltered parent: every article, newest first, with routes into the categories. Keep the two pages distinct. The listing is an index. The category page is an argument about why the topic matters.

## Structure

### 1. Page header

Purpose: Answers "Whose writing is this, and what is it about?"

What belongs in it: The publication name, a one-line statement of what the blog covers and who writes it, and the posting rhythm if there is one worth claiming. No hero image. The newest article is more interesting than any banner.

What can be cut or merged: On sites where the blog is the whole site, this header merges with the site header and the statement moves to the about page. Never claim a rhythm ("new posts every Tuesday") that the archive contradicts.

### 2. Featured article

Purpose: Answers "If I read one thing, which should it be?"

What belongs in it: One article, chosen by the editor, not by the sort order. It carries a label that says why it is featured: most read, editor's choice, or the start of a series. Full excerpt, author, date, reading time, and category.

What can be cut or merged: Cut the featured slot if the blog publishes less than once a month. A featured article from eight months ago advertises neglect.

### 3. Category navigation

Purpose: Answers "Where is the writing on my topic?"

What belongs in it: Every category with its article count, ordered by reader demand, linking to the category pages (see `category.md`). Four to seven categories is the workable range. More than that means the taxonomy has not been edited.

What can be cut or merged: On a single-topic blog, replace categories with a short list of the five most read articles. Do not keep a category with one article in it. Merge it or write the second article first.

### 4. Article index

Purpose: Answers "What is new, and what have I missed?"

What belongs in it: Articles newest first, each with a headline that states the article's point, a one or two sentence excerpt written for that article (never the first lines of the body text), the author, the date, the reading time, and the category. Images are optional per entry and should be used only when the image carries information, such as a chart or a photograph of the thing discussed.

What can be cut or merged: Excerpts can be cut on very technical blogs where headlines carry enough. Dates cannot be cut. An undated index hides a dead blog and readers can tell.

### 5. Archive and search route

Purpose: Answers "How do I find the article I half remember?"

What belongs in it: A search field scoped to the blog, and an archive grouped by year once the blog passes fifty articles. See `../../patterns/filtering-sorting.md` for search result behaviour.

What can be cut or merged: Below fifty articles, cut the archive. Search plus categories covers the need.

### 6. Subscription offer

Purpose: Answers "How do I get the next one without checking back?"

What belongs in it: One offer, placed after the index, not in a popup. State what subscribers receive, how often, and the current subscriber count if it is a number worth stating. One email field, one button.

What can be cut or merged: If there is no newsletter and no feed discipline, cut this section and link the RSS feed in the footer instead. Do not collect addresses for a newsletter that does not exist.

## Example content

Business: RouteStack, a B2B logistics software company in Leeds selling route planning and proof-of-delivery software to regional carriers with 10 to 120 vehicles. The blog is called The Dispatch Notes, written by its support and product staff.

### Page header

Headline: "The Dispatch Notes"

Standfirst: "Writing on route planning, driver retention, and delivery costs, by the RouteStack support and product teams. Most of what we publish starts as a question a carrier asked us on the phone. Two new articles a month, most months."

### Featured article

Label: "Most read in 2026"
Title: "What a missed delivery actually costs a 40-vehicle carrier"
Excerpt: "We costed a failed first delivery three ways using one carrier's February data: redelivery mileage, depot handling, and the refund calls. The total was 11.40 pounds per failed stop, and two thirds of it was not the mileage."
Author: Priya Shah, Head of Support. Date: 4 November 2026. Reading time: 9 minutes. Category: Delivery costs.

### Category navigation

Delivery costs (14 articles). Route planning (18 articles). Drivers and retention (11 articles). Proof of delivery (9 articles). Regulation and compliance (7 articles). Product updates (12 articles).

### Article index entries

**Entry 1**
Title: "Fuel surcharge clauses: what to check before you sign the 2027 contract"
Excerpt: "Three of the standard surcharge tables penalise carriers whose routes are mostly urban. Here is the arithmetic to run on your own October invoices before you agree to any of them."
Author: Tom Ellery, Product Manager. Date: 18 November 2026. Reading time: 7 minutes. Category: Delivery costs.

**Entry 2**
Title: "We planned the same 62 stops in four tools. Here is where the routes differed."
Excerpt: "Same depot, same vehicles, same Tuesday. The tools agreed on 51 stops and disagreed on 11, and the disagreements clustered on one industrial estate with two entrances."
Author: Priya Shah, Head of Support. Date: 5 November 2026. Reading time: 11 minutes. Category: Route planning.

**Entry 3**
Title: "Why drivers leave in week three, from 214 exit calls"
Excerpt: "Pay was the stated reason in 31 percent of calls. The reason given second, unprompted, in 58 percent was the same: routes that changed after the shift had started. Notes from our onboarding team's call log, 2024 to 2026."
Author: Marcus Webb, Onboarding Lead. Date: 21 October 2026. Reading time: 8 minutes. Category: Drivers and retention.

**Entry 4**
Title: "Photograph the gate, not the door: a small proof-of-delivery change that cut disputes"
Excerpt: "One carrier changed a single instruction to drivers in August. Disputed deliveries fell from 19 a month to 7 by October. The instruction is in the second paragraph."
Author: Priya Shah, Head of Support. Date: 7 October 2026. Reading time: 5 minutes. Category: Proof of delivery.

**Entry 5**
Title: "The 2027 clean air zone changes, explained for carriers under 3.5 tonnes"
Excerpt: "Most of the coverage is written for large fleets. This piece covers only what changes for vans and small rigids, city by city, with the registration deadlines in one table."
Author: Tom Ellery, Product Manager. Date: 23 September 2026. Reading time: 10 minutes. Category: Regulation and compliance.

**Entry 6**
Title: "Product update, October 2026: offline proof of delivery is now standard"
Excerpt: "Drivers can now capture signatures and photographs with no signal and sync on return. This post covers what changed, what did not, and the one setting dispatchers should check before Monday."
Author: RouteStack product team. Date: 16 September 2026. Reading time: 4 minutes. Category: Product updates.

### Archive note, as published

"Looking for something older? The full archive runs back to January 2023, grouped by year. Articles from 2023 and 2024 describe earlier versions of our software, so check the date before following setup steps. Anything that has changed materially since is marked as updated at the top of the article."

### Subscription offer

Headline: "Two articles a month, by email, nothing else"

Body: "The Dispatch Notes by email, on the first and third Thursday. 3,180 subscribers, most of them dispatchers and owners at carriers under 120 vehicles. No product announcements in the email. Those live on the product updates page."

Button: "Subscribe to The Dispatch Notes"

### Pagination note, as published

"Page 1 of 6. Newest first. The Dispatch Notes has published 71 articles since January 2023. Older pages are not lesser pages: the archive keeps its order by date, and the most read article on the site sits on page 3."

A listing that hides its total size makes a new reader guess whether the blog is a going concern or a six-post experiment from one spring. State the count and the start date. Both are facts a reader uses.

## Responsive behavior

- Page header: Title and standfirst stack at every width. On mobile the standfirst shortens only if the author wrote a short version. Do not let CSS truncation cut it mid-sentence.
- Featured article: Side-by-side with its image on desktop where an image exists, stacked on mobile with the label and title before the excerpt. The label must stay attached to the title at every width, or the featured claim looks arbitrary.
- Category navigation: A horizontal list on desktop becomes a two-column list below 720 px, counts included. Do not convert categories into a horizontal scrolling chip row that hides half the taxonomy off screen.
- Article index: Entries are a single column at every width on this design. On desktop the date and reading time sit in a left rail. Below 720 px they move into one metadata line under the headline. Excerpts keep their full written length on mobile. Shortening excerpts by viewport hides the article's actual point.
- Subscription offer: Field and button sit inline on desktop. Below 480 px they stack, button full width, subscriber count still visible above the field.

## Platform notes

- WordPress: This is the posts page or a category-aware archive template. Turn off auto-generated excerpts and require a hand-written excerpt field before publishing. See `../../platforms/wordpress/README.md`.
- Shopify: The built-in blog handles a simple listing, but multiple blogs split the archive and confuse category counts. Keep one blog and use tags as categories if Shopify is the platform. See `../../platforms/shopify/README.md`.
- Webflow and Framer: Collection lists make the index easy and the featured slot a manual toggle on the article record. Set the toggle in the CMS, not by duplicating the article. See `../../platforms/webflow/README.md` and `../../platforms/framer/README.md`.
- Next.js, Astro, and Nuxt: Content collections give full control of excerpts, dates, and reading time. Compute reading time at build time from word count, and store the excerpt as a required field. See `../../platforms/nextjs/README.md`, `../../platforms/astro/README.md`, and `../../platforms/nuxt/README.md`.
- Squarespace and Wix: Both provide a competent listing. The work is editorial: write real excerpts and keep the category count honest, because the platforms will happily show empty categories. See `../../platforms/squarespace/README.md` and `../../platforms/wix/README.md`.

## Failure mode

The common failure is a grid of identical cards, each with a decorative stock image, a headline like "5 tips for better logistics", and an excerpt that is the article's first sentence cut off at twenty words. Nothing on the page tells the reader who wrote it, when, or why this article over the one below it. It could belong to any company in any sector.

The fix is editorial, not visual. Write headlines that state the article's finding, as the examples above do. Write every excerpt by hand, after the article is finished, in one or two sentences that give away the best fact. Show the author and date on every entry. A listing page built from real headlines and real excerpts does not need a redesign to stop looking generic. It needs an editor.
