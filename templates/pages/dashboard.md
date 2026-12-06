# Dashboard page

## The job

The dashboard gives a signed in user the current state of their account and the next action that matters, in one screen they can read in under a minute.

Visitor question: "What needs my attention today, what changed since I last looked, and where do I start?"

Related templates: `login-register.md` for how the user got here, `documentation.md` for help content the dashboard links to instead of repeating. Related patterns: `../../patterns/empty-states.md` for a new account with no data, `../../patterns/forms-validation.md` for inline actions such as inviting a team member.

## Structure

### 1. Header and account context

Purpose: Confirm which account, business, and plan the user is looking at.

What belongs in it: Product name, business switcher if the user belongs to more than one business, global search if the product has enough records to need it, notifications indicator, and the user menu with Settings, Billing, and Sign out. The business name in use must be visible without opening a menu.

What can be cut or merged: Search can be cut on a product with fewer than three record types. The business switcher can be cut for single business accounts, but the business name still shows in the header or page heading.

### 2. Page heading and primary action

Purpose: Name the screen and put the main creation action where every user learns to find it.

What belongs in it: A plain heading, Overview or Dashboard, the date or period in view, and the primary action button for the product, for example New invoice. One primary action only. Secondary creation actions sit in a menu attached to it or in their own sections.

What can be cut or merged: Do not add a personalised greeting as the heading. "Good morning, Priya" tells the user nothing about the state of their account. A greeting can exist as small text, never as the largest type on the screen.

### 3. Attention list

Purpose: Surface the items that need a decision, in priority order, before any summary numbers.

What belongs in it: Overdue invoices, failed payments, expiring trials, incomplete setup steps, and team invitations waiting. Each item names the record, the amount or date at stake, and a direct action. Cap the list at five visible items with a link to the full list.

What can be cut or merged: If nothing needs attention, show that as a short confirmed state, not an empty box. See `../../patterns/empty-states.md`. Never fill a quiet day with low value suggestions to make the section look busy.

### 4. Summary figures for the period

Purpose: Give the headline numbers the user checks daily, with the period and comparison stated.

What belongs in it: Three to five figures maximum, each with a label, the period, and a comparison that has a basis: this month against last month, or against the same period last year. Every figure links to the report or list it came from.

What can be cut or merged: Cut any figure the user cannot act on or drill into. A figure with no source list behind it is decoration. Charts belong here only if the user compares periods as part of their normal work.

### 5. Recent activity

Purpose: Show what changed recently, by whom, so a small team can coordinate without asking each other.

What belongs in it: A chronological list with actor, action, record, and time: invoice sent, payment recorded, client added, team member invited. Ten items, with a link to the full activity log if the product keeps one.

What can be cut or merged: On a single user account, recent activity and the main record list may be the same thing. Merge them rather than showing the same invoices twice in two sections.

### 6. Main record list or work area

Purpose: Give direct access to the records the user works in every day.

What belongs in it: The product's core list in its most useful default order, usually most recent or most urgent first, with status shown in text as well as colour, and row level actions. Include a clear route to the full list with filters.

What can be cut or merged: Show five to ten rows. A dashboard is a starting point, not the full register. If the product has one record type only, this section can be the whole centre of the page.

### 7. Setup and completion state

Purpose: Guide a new account to first value, then get out of the way.

What belongs in it: A short checklist of the steps that remain, each linking to the place it is completed: add business details, connect a bank or payment method, create a first client, send a first invoice. Progress stated as steps done, for example 3 of 5.

What can be cut or merged: Remove the section permanently once setup is complete. A checklist that stays at 100 percent for a year trains users to ignore that part of the screen.

### 8. Plan, usage, and billing strip

Purpose: Warn about limits before they block work, not after.

What belongs in it: Current plan, the usage figure closest to its limit with both numbers stated, renewal or trial end date, and a link to billing. Show this only when something is near a limit, ending, or failed. Otherwise a single quiet line in settings is enough.

What can be cut or merged: Do not give billing a permanent large panel on the dashboard of a paid up account. It earns space when the trial has 4 days left or the card on file has failed, not before.

### 9. Help and next learning

Purpose: Offer one relevant guide based on what the account has not done yet.

What belongs in it: One or two links to documentation, chosen by account state: a user who has not set up recurring invoices sees that guide, not a general help index. Link out to `documentation.md` style pages rather than embedding long help text.

What can be cut or merged: Cut generic tip carousels and product news from the dashboard. News belongs in a changelog the user can open on purpose.

## Example content

Business: Ledgerline, a SaaS invoicing tool. Account: Northfield Studio LLC, signed in user Priya Nair, Studio plan.

### Header and heading

Header: Ledgerline. Business: Northfield Studio LLC (switch business). Search invoices, clients, and payments. Notifications: 2 unread. Menu: Priya Nair.

Heading: Overview

Subline: Tuesday, December 8, 2026. Period shown: December 1 to 8, compared with November 1 to 8.

Primary button: New invoice

Secondary actions menu: New client, Record a payment, New recurring schedule

### Attention list

Heading: Needs attention (3)

Item 1: Invoice 1042 to Harbor Dental Group is 12 days overdue. $2,850.00. Last reminder sent November 30. Actions: Send reminder, View invoice.

Item 2: Card payment for Invoice 1039 failed on December 5. Client: Bluefin Yoga, $420.00. The client has been emailed a new payment link. Action: View payment.

Item 3: Your trial of automatic reminders ends in 4 days, on December 12. Turn it on for 9 active clients or let it end. Actions: Review reminders, Dismiss.

Quiet state alternative: Nothing needs attention today. All 14 open invoices are within terms, and the last payment cleared on December 7.

### Summary figures

- Invoiced this month: $8,430.00. Up from $6,910.00 in the same period last month.
- Paid this month: $5,160.00 from 11 payments. Latest: $640.00 from Keller Landscaping, December 7.
- Outstanding: $4,120.00 across 6 invoices. $2,850.00 of it is overdue.
- Average time to payment: 13 days for invoices paid in the last 90 days.

Each figure links to its list: Invoices filtered by this month, Payments, Outstanding invoices.

### Recent activity

- December 8, 9:14 AM: You sent Invoice 1048 to Keller Landscaping, $640.00.
- December 7, 4:02 PM: Payment recorded for Invoice 1036, $640.00, bank transfer, recorded by Priya Nair.
- December 7, 11:20 AM: Maya Chen accepted the invitation to Northfield Studio LLC as Accountant.
- December 6, 2:45 PM: Recurring schedule for Harbor Dental Group paused by Priya Nair. Next invoice was due December 15.

### Main record list: open invoices

Columns: Invoice, Client, Issued, Due, Amount, Status

Rows:

- 1048, Keller Landscaping, December 8, January 7, $640.00, Sent
- 1046, Northfield Co-op, December 3, January 2, $1,275.00, Sent
- 1042, Harbor Dental Group, November 14, November 26, $2,850.00, Overdue by 12 days
- 1041, Bluefin Yoga, November 28, December 12, $420.00, Payment failed, new link sent

Link: View all invoices (14 open, 86 paid this year)

### Setup state, for a new account variant

Heading: Finish setting up Ledgerline (3 of 5 done)

Done: Business details added. First client created.

To do: Add your bank details so clients can pay by transfer. Send your first invoice. Invite your accountant (optional).

### Plan strip, shown because a limit is near

Text: Studio plan: 38 of 50 active clients used. Trial of automatic reminders ends December 12. Next subscription payment: $19.00 on January 3, 2027, to the card ending 4412. Link: Billing and plan.

## Responsive behavior

- Priority order on mobile: Heading and primary action, attention list, summary figures, main record list, recent activity, plan strip. Attention always outranks summary numbers on a small screen, because it is the reason most users open the app.
- Summary figures: Four across on wide desktop, two by two on tablet, stacked or a two column grid on mobile with label and figure kept together. Never shrink figures into a horizontal scroll row that hides the fourth number.
- Record list: The table becomes a list of rows on mobile, keeping invoice number, client, amount, and status, and moving issued and due dates into a second line. Status stays as text, not colour alone.
- Primary action: Stays in the heading area on mobile and can repeat as a full width button after the attention list. It must not become a floating button that covers row actions or the bottom of the list.
- Header: Search collapses behind a search control on mobile. The business switcher stays visible as text with a chevron, because acting in the wrong business is a costly error.
- Activity list: Times shorten on mobile, for example Dec 8, 9:14 AM, but actor and record names are never truncated before the action verb is readable.

## Platform notes

- Custom builds on Next.js or Nuxt: The team owns the dashboard entirely, including which queries run on load. Keep the first screen to the attention list and summary figures, and load activity after, so the page is useful on a slow connection. See `../../platforms/nextjs/README.md` and `../../platforms/nuxt/README.md`.
- WordPress: Many account dashboards are plugin screens, such as WooCommerce My Account or a membership plugin. The team often controls navigation and styling but not the underlying record lists. Audit what the plugin actually provides before designing sections it cannot fill. See `../../platforms/wordpress/README.md`.
- Shopify: The merchant admin is Shopify's dashboard, not yours. This template applies to customer account pages and to apps built for the admin, both of which have platform rules on layout and components. See `../../platforms/shopify/README.md`.
- Webflow, Framer, Wix, and Squarespace: Member dashboards are limited platform features. If the product needs a real attention list and usage limits, that is usually a sign the project needs an application platform, not a site builder with members bolted on. See `../../platforms/webflow/README.md`, `../../platforms/framer/README.md`, `../../platforms/wix/README.md`, and `../../platforms/squarespace/README.md`.
- Astro and plain HTML: A static front end can present a dashboard only when an API behind it supplies account data. Design the loading, empty, and error states for that API as part of this page, not as later work. See `../../platforms/astro/README.md` and `../../platforms/vanilla/README.md`.

## Failure mode

The generic dashboard is a grid of identical cards with big numbers, small labels, a chart nobody asked for, and a greeting as the heading. Every number lacks a period and a comparison. Overdue work sits below a revenue chart. The new user and the three year user see the same screen, including a setup checklist one of them finished years ago.

The fix is ordering by consequence. What will cost money or a client relationship goes first, with the record named and the action attached. Numbers carry their period and their source list. Sections appear and disappear with account state: setup for the new, limits for the nearly full, silence for the paid up and current. If a card can be deleted and no daily decision changes, delete it.
