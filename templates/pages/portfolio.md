# Portfolio page

## The job

The portfolio page proves a studio can do the work it claims to do by showing finished projects a prospective client can judge in under two minutes.

Visitor question: "Have you made something like what I need, and was it any good?"

This page is an index, not a gallery dump. It sits one level above the individual case study (see `case-study.md` in this folder). The portfolio sorts and frames the work. The case study tells one story in full. If a project has no story worth telling, it belongs here as a short entry and nowhere else.

## Structure

### 1. Page header

Purpose: Answers "Whose work is this, and what kind of work is it?" in one screen, without a sales pitch.

What belongs in it: The studio name or a plain page title, a one-line statement of the work shown (disciplines, sectors, or both), and the count of projects below. A date range helps: work from 2022 to 2026 reads differently from work with no dates at all.

What can be cut or merged: On a studio site where the homepage already introduces the practice, this header shrinks to a title and one line. Never add a hero image here. The first project is the visual.

### 2. Filter and sort controls

Purpose: Answers "Can I see only the work relevant to me?"

What belongs in it: Filters by the two dimensions clients actually think in: type of work (brand identity, website, packaging) and sector (food and drink, professional services, retail). One filter set, not three. Sort by newest first by default. See `../../patterns/filtering-sorting.md` for control behavior, result counts, and empty states.

What can be cut or merged: Studios with fewer than eight projects should cut filters entirely and group projects under two or three plain headings instead. Filters on six items signal a bigger practice than the one that exists.

### 3. Project index

Purpose: Answers "What did you make, for whom, and what changed because of it?"

What belongs in it: One entry per project. Each entry carries a lead image, the client name, the project title, the year, the disciplines delivered, and one result line with a source. Vary entry size deliberately: the two strongest projects get large entries, the rest get standard entries. Uniform grids hide the studio's own judgment about its best work.

What can be cut or merged: Nothing. This is the page. If entries feel thin, the fix is fewer projects with more per entry, not more projects.

### 4. Capability strip

Purpose: Answers "Do you offer the specific service I am buying, or only adjacent ones?"

What belongs in it: A short text list of services with the number of projects behind each, linking back into the filtered index. Plain text, no icons, no cards. This strip exists for buyers who arrived from a search for one service.

What can be cut or merged: Merge into the footer of the index on small sites. Cut it if the studio offers only one service.

### 5. Selected client list

Purpose: Answers "Who else has trusted you?"

What belongs in it: Client names as text in two or three columns, ordered by recognition, not alphabetically. Include small and local names alongside known ones. A list of only famous names invites doubt.

What can be cut or merged: Cut if the project index already names every client. Never render this as a wall of grey logos. Names in the site typeface carry more identity than shrunken logo files.

### 6. Next step

Purpose: Answers "What do I do if I like what I saw?"

What belongs in it: One action, stated with its real terms: what a first conversation covers, how long it takes, and what it costs (nothing, for most studios). Link to the contact page. No form on this page.

What can be cut or merged: Never cut. A portfolio with no next step is a museum.

## Example content

Business: Studio Meridian, a brand and web design studio in Bristol with six staff, founded in 2018.

### Page header

Headline: "Brand and web design, 2022 to 2026"

Standfirst: "Fourteen projects below. Most are for food, drink, and professional services firms in the South West. Two are for clients we have worked with for more than five years."

### Project index entries

**Large entry 1**
Image: The new Hartley & Vine storefront signage photographed at opening, March 2025.
Client: Hartley & Vine, wine merchants, Bath
Title: "A 140-year-old wine merchant gets a label system its staff can run"
Year: 2025
Disciplines: Brand identity, packaging, website
Result: "Online orders rose from 11 percent to 26 percent of revenue in the nine months after launch. Source: client sales report, shared January 2026."

**Large entry 2**
Image: The Fernbrook Dental website on a phone, held in the practice reception.
Client: Fernbrook Dental, Bristol
Title: "Private bookings without the phone queue"
Year: 2024
Disciplines: Website, booking flow, photography direction
Result: "Online bookings reached 340 in the first full month, against a target of 200 set by the practice. Source: practice manager, February 2025 review."

**Standard entry**
Client: Cobb & Rye Bakery, Stroud
Title: "Packaging that survives a market stall in February"
Year: 2024
Disciplines: Packaging, signage
Result: "Wholesale accounts grew from 6 to 14 in one year. Source: client, October 2025."

**Standard entry**
Client: Albright Solicitors, Cheltenham
Title: "A website that says what a fixed fee covers"
Year: 2023
Disciplines: Website, copywriting
Result: "Enquiries through the site doubled after the fee pages replaced a PDF price list. Source: client marketing report, 2024."

**Standard entry**
Client: Studio Meridian (own project)
Title: "Our own site, rebuilt in nine days between client work"
Year: 2026
Disciplines: Website, art direction
Result: Included to show current thinking, not past client constraints. Labelled as an own project, not disguised as client work.

**Standard entry**
Client: Marlowe Books, Bristol
Title: "A bookshop site that sells the staff picks, not just the stock"
Year: 2026
Disciplines: Website, art direction
Result: "Staff picks page accounts for 38 percent of online sales since the March 2026 relaunch. Source: client till and site report, November 2026."

**Standard entry**
Client: The Bristol Bike Project
Title: "Workshop bookings that show real remaining places"
Year: 2023
Disciplines: Website, booking flow
Result: "No-show rate for repair workshops fell from 1 in 4 to 1 in 9 after places were shown live instead of confirmed by email. Source: project annual report, 2024."

### Capability strip

"Brand identity: 9 projects. Websites: 11 projects. Packaging: 5 projects. Art direction: 7 projects. If you need only one of these, say so in your first message. Half of our projects start as one service and stay that way."

### Selected client list

Hartley & Vine. Fernbrook Dental. Cobb & Rye Bakery. Albright Solicitors. The Bristol Bike Project. Marlowe Books. Priory Farm Shop. Westonbirt Catering Co.

### Next step

Headline: "Thirty minutes on the phone before anyone writes a proposal"

Body: "Tell us what you are making and when it has to ship. We will say plainly whether we are the right studio, and if we are not, we will name two studios that are. No charge, no follow-up sequence."

Button: "Book an introductory call"

## Responsive behavior

- Page header: The standfirst drops below the title at all widths. Nothing changes except measure: keep the line length between 45 and 75 characters on desktop, full width minus margins on mobile.
- Filter controls: On desktop, one horizontal row with counts. Below 720 px, filters move into a single disclosure panel labelled "Filter by work type" with the active filter shown in the label. Never leave a wrapping row of pill buttons as the mobile pattern.
- Project index: Large entries use a 7/5 split on desktop, image left, text right. On mobile every entry stacks, image first at a fixed 4:3 crop, then client, title, result. The size distinction between large and standard entries disappears on mobile, which is acceptable: the order still puts the strongest work first.
- Capability strip: Four columns on desktop become a single stacked list on mobile, each line keeping its project count.
- Client list: Three columns become two below 720 px. Names never shrink below body size to fit.
- Next step: Button becomes full width below 480 px. The thirty-minute promise stays in the headline at every width. Do not truncate it.

## Platform notes

- WordPress: Build the index as a custom post type with taxonomies for discipline and sector, and generate filter counts from the query, not by hand. See `../../platforms/wordpress/README.md`.
- Webflow and Framer: Collection lists handle the index well. Watch the filter state: both need a small script or a third-party tool for combined filters, and the empty state must be designed, not defaulted. See `../../platforms/webflow/README.md` and `../../platforms/framer/README.md`.
- Next.js and Astro: Pre-render every project entry and apply filters client-side only after the full list is in the HTML, so the page works with JavaScript off. See `../../platforms/nextjs/README.md` and `../../platforms/astro/README.md`.
- Squarespace and Wix: Portfolio sections impose their own grid. Accept the grid and spend the effort on entry order and result lines instead of fighting the layout. See `../../platforms/squarespace/README.md` and `../../platforms/wix/README.md`.

## Failure mode

The usual failure is the identical card grid: twelve projects, same image size, same two-line description, titles like "Brand refresh for a local business" that name neither the business nor the change. It fails the swap test in `../../core/anti-ai-slop.md`. Replace the client's logo and nothing on the page needs to change.

The concrete fix has three parts. First, cut the index to the projects the studio would defend in a room, usually eight to fourteen, and delete the rest without regret. Second, write every title as client name plus a specific outcome or constraint, as in the examples above. Third, break the grid: two large entries chosen by the studio, the rest standard. The variation is the evidence that a person ranked this work.
