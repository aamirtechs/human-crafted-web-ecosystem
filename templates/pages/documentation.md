# Documentation page

## The job

A documentation page teaches a reader to complete one task or understand one reference topic, and lets them verify they did it correctly without leaving the page to guess.

Visitor question: "How do I do this exact thing, in order, and how will I know it worked?"

Related patterns: `../../patterns/forms-validation.md` for documenting error messages, `../../patterns/empty-states.md` for documenting first run states. The dashboard in `dashboard.md` should link here for guidance, and this page should link back to the product action it describes.

## Structure

### 1. Title, scope, and audience

Purpose: Tell the reader in two lines whether this page covers their problem.

What belongs in it: A task based title in verb form for guides, or a noun title for reference, a one or two sentence scope statement, and who the page is for if permissions or plan level matter. State plan and role limits at the top, not in a footnote after six steps.

What can be cut or merged: Do not add a general introduction to the whole product. Each page stands alone, because most readers arrive from search or an in product link, not from the documentation homepage.

### 2. Prerequisites and what you need

Purpose: Prevent the reader starting a task they cannot finish.

What belongs in it: Account role needed, plan level, anything to have ready before step 1, such as a CSV file in a named format or a verified email address, and the time the task usually takes if it is genuinely predictable.

What can be cut or merged: If there are no prerequisites beyond being signed in, cut the section. A prerequisites box that says "You will need an account" on every page teaches readers to skip the box that later matters.

### 3. Steps or procedure

Purpose: Carry the reader through the task in the order the product requires.

What belongs in it: Numbered steps, one action per step, with the exact label of the button or menu the reader clicks, the location of that control, and any value to enter given as a realistic example. Screenshots or diagrams only where location is hard to describe in words, with alt text that repeats the instruction.

What can be cut or merged: Merge steps that always happen together and have no decision between them. Never merge a step that changes money, permissions, or sent email with the step before it. Those actions need their own line and their own warning.

### 4. Example

Purpose: Show the finished or filled in result so the reader can compare theirs.

What belongs in it: A complete worked example with real looking data: a filled form, a sample file, a request and response, or a before and after. Use the same fictional business throughout a guide set so readers can follow data across pages.

What can be cut or merged: A short task with an obvious result can use a single screenshot or result line instead of a full example. A reference page cannot cut its examples. Reference without examples is a list of names.

### 5. Reference material

Purpose: Give the exact values, fields, codes, or options the task depends on, in a table the reader can scan.

What belongs in it: Field or parameter name, type or format, required or optional, default if any, and a plain description. For APIs: method, path, authentication, request fields, response fields, status codes, and rate limits. For product guides: status meanings, file format rules, and limit values.

What can be cut or merged: Reference tables can be collapsed on a short guide page, but they must be present and linkable. Do not scatter field definitions through prose paragraphs where they cannot be found on a second visit.

### 6. Errors and troubleshooting

Purpose: Cover the failures this specific task actually produces.

What belongs in it: The error message as the product shows it, what it means, and the fix, in that order. Two to five real errors per page, taken from support tickets or testing, not invented generic warnings. Link to `../../patterns/forms-validation.md` style wording when documenting form errors.

What can be cut or merged: Cut any error that cannot occur on this task. A general troubleshooting list copied onto every page helps on none of them.

### 7. Limits, edge cases, and what does not work

Purpose: State the boundaries before the reader discovers them with real data.

What belongs in it: Numeric limits with both numbers, unsupported cases stated plainly, and behaviour at the boundary: what happens at 51 clients on a 50 client plan, or with a file one row over the import limit.

What can be cut or merged: This section can be short, three to five lines, but it cannot be cut from import, API, billing, or permissions documentation. Those are the pages where limits cause data loss or failed payments.

### 8. Next steps and related pages

Purpose: Send the reader to the logical following task, not to a generic index.

What belongs in it: Two to four links, each with a line saying what that page does and when to use it. Include the in product link that returns the reader to the screen the guide describes.

What can be cut or merged: Do not end with a list of ten related links. If everything is related, nothing is next. Choose the sequence a new user actually follows.

### 9. Page furniture: navigation, search, and feedback

Purpose: Let the reader find the next page and tell the maintainer this one failed.

What belongs in it: A left navigation ordered by task sequence, not alphabetically for guides, a search that searches documentation only, a last updated date on the page, and a short feedback control: Was this page helpful, with a route to report an error. Version or plan selector only if the product genuinely has versions that differ.

What can be cut or merged: On a small documentation set under 20 pages, a single index page can replace full navigation. Search becomes necessary earlier than most teams expect, usually around 30 pages.

## Example content

Business: Ledgerline, a SaaS invoicing tool for freelancers and small firms.

### Guide page example: Set up a recurring invoice

Title: Set up a recurring invoice

Scope: Use a recurring schedule when a client pays the same amount on a regular cycle, such as a monthly retainer. For amounts that change each month, create invoices manually or duplicate a past invoice instead.

Applies to: Studio and Team plans. Free plan accounts can create 1 recurring schedule. You need the Owner or Admin role. Accountants can view schedules but cannot start or pause them.

Before you start: Create the client first, with the email address invoices should go to. Have the retainer amount and the first invoice date ready.

Steps:

1. Go to Invoices, then choose Recurring schedules at the top of the page.
2. Select New schedule.
3. Choose the client. Example: Harbor Dental Group, billing contact accounts@harbordental.example.
4. Enter the amount as it should appear each cycle. Example: $850.00.
5. Set Frequency to Monthly, and First invoice date to January 15, 2027.
6. Choose what happens on the date: Create as draft, or Create and send. Create as draft is the safer choice for the first two cycles.
7. Add the line item text exactly as the client should read it. Example: Monthly bookkeeping retainer, January 2027. Ledgerline updates the month name automatically if you insert the Billing period field from the Insert menu.
8. Select Save schedule. Ledgerline shows the next three invoice dates before you confirm. Check them, then select Confirm.

Result: The schedule appears in Recurring schedules with status Active. The first invoice will be created as a draft on January 15, 2027 at 8:00 AM in the business time zone, America/New_York for this example.

Example schedule summary:

- Client: Harbor Dental Group
- Amount: $850.00 per month
- Next dates: January 15, February 15, March 15, 2027
- Action on each date: Create as draft
- Ends: Never, until paused. Or set an end date or a number of invoices, such as 12.

### Reference excerpt: Invoice statuses

Table rows:

- Draft: Created, not sent. The client cannot see it. No due date counting yet.
- Sent: Emailed to the client or marked as sent. Payment clock runs from the due date shown on the invoice.
- Viewed: The client opened the invoice link. Viewed does not mean approved or paid.
- Partially paid: A payment smaller than the total was recorded. The balance shows on the invoice and in Outstanding.
- Paid: Payments equal the total. The invoice is closed and cannot be edited. Corrections go in a credit note.
- Overdue: The due date passed with a balance open. Reminders follow the schedule set in Settings, Reminders.
- Void: Cancelled after sending. The record stays for audit, the amount is removed from totals.

### API reference excerpt

Heading: Create an invoice: POST /v1/invoices

Authentication: Bearer token from Settings, API keys. Tokens belong to a business, not a user. Keep tokens out of client side code.

Request fields:

- client_id, string, required. The Ledgerline ID of the client, for example cli_8f42.
- due_in_days, integer, optional, default 30. Allowed range 0 to 90.
- line_items, array, required, at least 1 and at most 100 items. Each item needs description (string) and amount_cents (integer, for example 85000 for $850.00).
- send, boolean, optional, default false. When true, the invoice is emailed on creation.

Response: 201 with the invoice object, including id (for example inv_1049), status, and total_cents. Errors: 400 if a line item amount is missing, 404 if client_id does not exist in this business, 429 if the token passes 300 requests in 5 minutes. The 429 response includes a Retry-After header in seconds.

### Errors for the recurring guide

Error: "This client already has an active schedule for this amount." Meaning: Ledgerline blocks an exact duplicate to prevent double billing. Fix: Open the existing schedule from the link in the error. Pause it first if the new schedule replaces it.

Error: "First invoice date is in the past." Meaning: Schedules cannot create invoices for dates already passed. Fix: Choose today or a future date, and create any missed invoice manually from Invoices, New invoice.

Limit note: A schedule creates at most 1 invoice per date per client. If a client needs two different retainers, create two schedules with different line item text so the client can tell them apart on their statement.

Next steps: Set up payment methods so clients can pay from the invoice. Set reminder timing in Settings, Reminders. Read Invoice statuses if you need to pause or void an invoice after sending.

Page footer: Last updated November 28, 2026. Was this page helpful? Yes, No, Report an error on this page.

## Responsive behavior

- Navigation: The left documentation navigation becomes a collapsible menu above the title on mobile, closed by default, with the current page named on the control. The reader should land on content, not on a full screen list of links.
- Steps: Numbers and step text stay together. Code blocks, tables, and request examples scroll horizontally inside their own container rather than widening the whole page.
- Reference tables: On mobile, tables with more than three columns stack by row, with the field name as a heading for its group. Do not shrink a five column API table to unreadable type.
- Code and examples: Copy button stays reachable, line length is preserved, and long tokens or URLs wrap or scroll without breaking the layout. Test with the longest real field name in the reference, not a short stand in.
- Search: On mobile search sits in the documentation header and stays available while scrolling, because a reader who realises they are on the wrong page needs it immediately.
- Screenshots: Shrink proportionally and remain legible at phone width, or are replaced by a cropped detail view. A desktop screenshot reduced until its labels cannot be read is worse than no screenshot.
- Feedback and last updated: Stay at the foot of the content on every size. Do not hide the report an error route on mobile. Mobile readers find errors too.

## Platform notes

- Dedicated documentation tools and static generators: Often the right choice for API reference and versioned guides. The page template stays the same, the tool supplies navigation, search, and code display. Choose the tool for its table and code handling, not its homepage.
- Next.js, Astro, and Nuxt: All three build fast documentation sites from Markdown or MDX. Astro suits content heavy docs with little application logic. Next.js and Nuxt suit docs that share authentication or components with the product. See `../../platforms/nextjs/README.md`, `../../platforms/astro/README.md`, and `../../platforms/nuxt/README.md`.
- WordPress: A knowledge base plugin or a custom post type can work for product guides, but check search quality and code block display before committing an API reference to it. See `../../platforms/wordpress/README.md`.
- Webflow, Framer, Wix, and Squarespace: Workable for a small set of getting started guides with light reference needs. Long tables, version selectors, and searchable API reference usually outgrow them. See `../../platforms/webflow/README.md`, `../../platforms/framer/README.md`, `../../platforms/wix/README.md`, and `../../platforms/squarespace/README.md`.
- Shopify: Merchant help content usually lives on the main store site or a help centre app, not inside the shop theme. Keep product care guides and software documentation as separate sets with separate search. See `../../platforms/shopify/README.md`.
- Plain HTML, CSS, and JS: Fine for a small, stable guide set. Add search and navigation generation early if the set will grow, or the 40th page becomes a manual linking exercise. See `../../platforms/vanilla/README.md`.

## Failure mode

Generic documentation restates the interface: "Click New schedule to create a new schedule." It uses invented data like Client A and $100, skips prerequisites and limits, lists no real errors, and ends with links to everything. The reader follows it faithfully, hits the duplicate schedule block or the plan limit, and files a support ticket the page should have prevented.

The fix is to write from a completed task, not from the menu structure. Do the task in the product, record the exact labels, the real example data, the confirmation screen, and the two errors you actually triggered. State the plan limit at the top and the boundary behaviour at the bottom. If a page has no example, no error, and no limit, it is not finished, however tidy it looks.
