# Web applications

A web application is not a website with a login. It is a tool someone uses to do their job, often for hours a day, and it is judged the way any tool is judged: by whether the work gets done faster, with fewer errors, and without fighting the interface.

## Who visits and what they came to do

Nobody visits a web application. They work in it. The user arrives with a task already in mind, usually one they repeat: process the morning queue, reconcile yesterday's invoices, schedule the week's shifts, review the flagged accounts, publish the report the team meeting needs in an hour.

Jobs differ by role, and roles are the real audience segmentation here. An operator wants speed and keyboard flow. A manager wants overview, exceptions, and the ability to drill into one record. An admin wants configuration, permissions, and an audit trail. A occasional user, the client invited to approve one document, the finance lead who logs in twice a month, wants guidance and plain language. Designing one interface that treats all four the same serves none of them.

Time pressure shapes everything. Application users are interrupted, work across tabs, return to half finished tasks, and make expensive mistakes when state is unclear. Their core question is always practical: where am I in this process, what is saved, what happens if I click this.

## Pages and the job of each

Applications have views rather than pages, but each view still has one job.

**Dashboard or home view.** Orientation for a returning user: what needs attention, what changed, what is due. Not a welcome screen. The best home views are work queues in disguise, ordered by urgency, with counts that match the underlying lists exactly.

**List and table views.** Where most work starts. Search, filter, sort, bulk actions, saved views, and export. The job is finding the right records and acting on several at once without losing place.

**Detail and record view.** One customer, order, patient, project, or case, complete: its data, its history, its related records, and the actions allowed on it. This view carries the audit trail.

**Create and edit flows.** Forms and wizards that collect data correctly the first time, with validation at the field, drafts that survive a closed tab, and a clear difference between save, submit, and publish where those differ.

**Workflow and queue views.** Kanban boards, approval inboxes, review queues. Their job is state made visible: what stage, whose turn, how long waiting.

**Settings and administration.** Organisation details, users and roles, integrations, billing, data import and export, and danger zones labelled as such.

## Layout and composition

The layout signature for this category is the **persistent work frame**. A stable left navigation organised by work area, a top bar carrying global search, account, and the actions that apply everywhere, and a content region that never changes its frame between views. Users build spatial memory: approvals are always there, search is always there. Marketing sites can reinvent each page. Applications must not.

Within the frame, density is a feature. Experienced users want more rows, more fields, and less padding than a website would allow, provided alignment and grouping stay disciplined. Use a strict grid for forms, two columns at most, labels above fields, related fields grouped with headings that match the user's mental model, not the database schema.

Detail views commonly use a summary header, a main column for the work, and a side column for metadata, history, and related records. Keep primary actions in one consistent place per view type, and keep destructive actions visually separate and never adjacent to the primary action.

## Content, proof, and media

An application lives or dies on the accuracy of its microcopy and the honesty of its states. Labels must use the user's vocabulary: the term the team uses in the meeting, not the term engineering chose. Buttons state the outcome: "Approve and notify supplier" beats "Submit". Empty states explain why there is nothing and what action creates something. Error messages name the problem, the record affected, and the recovery path, in that order.

Proof, for the evaluator and the buyer, is the product working on real shaped data. A trial that starts with an empty database and a checklist proves nothing. Provide a sample workspace with realistic volume: 240 records, messy names, overdue items, an error or two. Screenshots and videos in marketing must show the current interface with real workflows, not a redesigned concept.

## Components and functionality

Beyond the standard set:

- Authentication with roles and permissions enforced in the interface and the API, session timeouts that warn before work is lost, and single sign on where organisations require it.
- Data tables with sorting, filtering, column choice, saved views, bulk selection, and export that respects current filters.
- Forms with autosave or draft states, inline validation, dependent fields, and undo where the action allows it.
- Global search across record types with permissions respected in results.
- Notifications in product and by email, with per user controls, and an activity log per record.
- Import tools with mapping, preview, error reports by row, and rollback.
- Integrations and an API with keys, webhooks, and a log the admin can inspect.
- Audit trails, data retention controls, and account level export and deletion for compliance.

## Design considerations

Type is a workhorse sans with clear distinction between similar characters, tabular numerals for data, and a compact scale: body text often 13 to 14 pixels on desktop, with headings that organise rather than impress. Color is semantic before it is branded: success, warning, error, and information states must be distinguishable at a glance and never carried by color alone. The brand appears in restrained places: the login screen, the navigation header, the empty states. Inside dense views, neutrality is kindness.

Imagery is almost absent, deliberately. Icons return to their proper job here: a consistent, labelled set for navigation and common actions, always paired with text where the meaning is not universal. Motion confirms state: a row saving, a queue count updating, a panel opening in 150 to 200 milliseconds. Anything slower taxes every repetition, and application actions repeat hundreds of times a day.

The characteristic AI slop failure mode is the **dashboard screenshot as design**: a dark sidebar, four KPI cards with sparklines, a pastel chart, and a table of invented customers, all rounded and glowing, with no workflow behind any of it. It photographs well and collapses on contact with a real task, because nothing in it answers what the user does next. Avoid it by designing from a task script: write the exact steps of the top five jobs, with real data volume, and design each view to shorten those steps. If a KPI card does not change a decision, it does not earn its space.

## Trust and conversion

Users trust an application that never loses their work, never shows another customer's data, and never leaves them unsure whether an action happened. Confirmation states, visible save indicators, and recoverable deletes are trust features, not polish. So is a status page, honest incident communication, and an export that gives the customer their data in a usable format whenever they ask. Lock in through hostage data is recognised and resented.

Conversion in this category is trial to paid and seat expansion, and it turns on time to first result. The evaluator who imports real data and completes one genuine workflow in the first session converts. The one who spends the session configuring settings does not. Pricing pages must state seat rules, limits, and what happens at the limit, in plain terms.

What makes people leave: slow list views, filters that reset, a save that silently fails, permissions that block a legitimate job with no route to request access, and any update that moves familiar controls without warning. Churn in applications is rarely about a missing feature. It is about accumulated friction and one lost piece of work.

## SEO and accessibility

SEO is largely not applicable here, and the playbook should say so plainly. Application views sit behind authentication and should be noindex. Only the marketing site, help centre, and public documentation compete in search, and those follow the rules of their own categories. Spending design effort on search visibility for the product itself is effort taken from the work views.

Accessibility, by contrast, is more demanding than on a website, because use is prolonged and compulsory: employees cannot choose a different tool when this one fails them. Full keyboard operation of tables, queues, and dialogs, visible focus that survives dense layouts, form errors announced and summarised, charts with data table equivalents, and contrast that holds up across a full working day are baseline requirements. Drag and drop interactions, kanban boards especially, need a complete non drag alternative. Respect reduced motion and system font scaling, because power users customise their machines and the application must not break when they do.
