# Empty states

## Purpose

An empty state is what a screen shows when there is nothing to list, plot, or search yet. It has two jobs: explain why the space is empty, and give the user the one action that fills it. Handled well, it is the best onboarding surface a product has, because it appears exactly when the user is deciding whether the product is worth setting up.

## Use it when

- A collection, list, dashboard, or inbox genuinely contains zero items.
- A search or filter combination matches nothing.
- A feature depends on a connection or setup step that has not happened yet.
- The user has cleared everything out: read all messages, completed all tasks, archived all items.

## Do not use it when

- Data is still loading. That is [loading-states](loading-states.md). An empty message flashed during a fetch teaches users the product lost their data.
- The request failed. That is [error-states](error-states.md). "No results" for a network failure is a lie, and users act on it.
- The user lacks permission to see the items. Say that instead: who to ask, and what access is needed. An empty state implies the items do not exist.
- The emptiness is permanent by design (a report type this plan does not include). That is a feature explanation or an upgrade prompt, not an empty state, and it should be designed as one.

## Anatomy

1. **Explanation.** One sentence naming what is missing and why, in the user's terms: "No invoices yet", not "No data found".
2. **Next action.** One primary button that creates, imports, or connects the thing. Label it with the verb and the object: "Create your first invoice".
3. **Secondary path.** At most one alternative: import, view a sample, read a short guide. Two alternatives maximum on the whole state.
4. **Illustration or icon.** Optional, small, and specific to the object (an invoice, a folder, a photo). Omit it if it would be a generic mascot. Text alone is a complete empty state.
5. **Sample or demo content.** Optional, clearly labeled as sample, removable in one click. Never mixed silently into real data.

## Behavior specification

### The three kinds, and how they differ

**First-run (nothing created yet).** This is a setup moment, so the primary action is creation and the copy can teach: what the object is, in one line, if the product's audience may not know. Example for a small invoicing tool:

> **No invoices yet**
> Invoices you create appear here, with their payment status.
> [Create your first invoice]  or [Import from a spreadsheet]

**No results (search or filter matched nothing).** The user's own input caused this, so the state names the input back and offers the widest sensible reset. Example for a document search:

> **No documents match "q3 kontrct"**
> Check the spelling, or try fewer words.
> [Clear search]  [Show all documents]

Rules for no-results states:

- Echo the query or the active filters verbatim. "No results" without the query forces the user to scroll up and check what they typed.
- If filters are active, list them as removable chips inside the empty state, and provide "Clear all filters" when two or more are set.
- Suggest the most likely fix first. For search, spelling and fewer terms. For filters, removing the most restrictive one, if the product can tell which that is.
- Never suggest creating content in a no-results state. The user was looking for something that should already exist; offering "Create new" answers a question they did not ask.

**Cleared out (the user finished everything).** This is a success state wearing an empty state's clothes, and the copy should say so. Example for a support inbox:

> **Inbox zero**
> Every conversation is answered or assigned. New messages will appear here.

Rules for cleared-out states:

- No primary creation button. There is nothing to create. A button here trains users to ignore empty-state buttons everywhere.
- State what happens next automatically (new items arrive, the next digest runs Monday) so the user knows the screen is live, not stuck.
- Keep it quiet. No confetti, no streak counters, no "You are on fire". Acknowledge and get out of the way.

### Setup-blocked states

When the emptiness is caused by a missing connection or step, the state names the step and links to it directly. Example for an analytics dashboard:

> **No data yet**
> Connect your store to start collecting sales data. This takes about 2 minutes.
> [Connect a store]

- Show progress if setup has several steps and some are done: "Step 2 of 3: connect a store".
- If setup is done but data has not arrived, say when it will: "Your store is connected. The first sales data usually appears within an hour." This is a waiting state, not an empty one, and it should not offer the connect button again.

### Transitions

- The empty state appears only after loading resolves with zero items. It never renders during the fetch.
- When the user creates the first item from the empty state, the state is replaced by the list containing that item, with no page reload and no success banner. The item appearing is the confirmation.
- When the last item is deleted or archived and the list becomes empty, the empty state returns. If the deletion has an undo window, the empty state waits until the window closes or shows beneath the undo notice. See [confirmation-states](confirmation-states.md).
- Search empty states update as the user edits the query, debounced by 300 ms, matching the search pattern's timing.

### Keyboard and focus

- When a view resolves to an empty state after a user action (clearing filters, submitting a search), focus stays where it was: in the search field, or on the filter control. Do not move focus to the empty state's heading.
- On first load of a page whose main content is an empty state, the heading of the empty state is the page's `h1` or is reachable in the normal heading order. It is not a separate focus stop.
- The primary action is a real button in the tab order, positioned where the list would start, so keyboard users meet it in reading order.
- Removable filter chips are buttons with names like "Remove filter: Status is Open". Enter or Space removes the filter; focus moves to the next chip, or back to the "Clear all filters" button if the last chip was removed.
- The empty state container is not a live region. Its appearance after a search is announced through the results count mechanism in the search pattern ("0 results for q3 kontrct"), not by announcing the whole block.

### More worked examples

First-run, photo backup product:

> **No photos backed up yet**
> Photos you add are stored privately and available on all your devices.
> [Add photos]  or [Turn on automatic backup]

First-run, team chat product, for a channel the user just created:

> **This is the start of #deliveries**
> Post the first update so the team knows what this channel is for. You can pin it later.
> [Write the first message]

No results, storefront filter combination:

> **Nothing matches these filters**
> Size 11, waterproof, under 8,000 rupees is a combination we do not currently stock.
> [Remove the price filter]  [Clear all filters]

The storefront example does one extra thing worth copying: it says "currently", which separates "we do not have it now" from "it does not exist", and it suggests removing the filter most likely to be flexible.

Cleared out, task list at the end of a day:

> **All done for today**
> Tasks scheduled for tomorrow appear here in the morning.

### Empty states in tables, dashboards, and widgets

- A table with zero rows keeps its header row and column structure, with the empty message in a single row spanning all columns. Removing the headers makes the screen unreadable as a table and hides what the columns would have been.
- A dashboard with one empty widget shows the empty state inside that widget only, at widget size: one line and one small action ("Connect a store"), not the full-page treatment shrunk down.
- A dashboard where every widget is empty is a first-run screen, not six empty widgets. Replace the grid with the setup flow described above.
- Charts with no data show the axes and the empty message where the data would be. A chart outline teaches the user what shape the data will take; a blank box does not.
- Numbers that are zero are data, not emptiness. "0 orders today" on a working store is a fact to display as a number. The empty state is for "no store connected", where the number does not exist yet.

### What the empty state must never contain

- A stock illustration of a mascot shrugging, a magnifying glass the size of the viewport, or any image that would work unchanged on a competitor's product.
- Marketing copy for other features, upgrade banners, or a newsletter signup. The user is trying to start one thing; selling a second thing here reads as a ransom note.
- A list of everything the feature could do someday. One explanation, one action.
- The words "Oops" or "Uh oh". Nothing went wrong; the space is empty, and pretending it is an accident undermines the states where something genuinely did go wrong.

## States

| State | Trigger | Primary action offered |
| --- | --- | --- |
| First-run | Account or collection has never had an item | Create, import, or connect |
| No results: search | Query matches nothing | Clear search, adjust terms |
| No results: filters | Filter combination matches nothing | Remove filters |
| Cleared out | User processed or removed the last item | None |
| Setup-blocked | Required connection or step missing | Complete the named step |
| Waiting for data | Setup done, first data not yet arrived | None; states the expected time |
| Permission-hidden | Items exist but are not visible to this user | Names who grants access (not a true empty state; included to prevent misuse) |

## Accessibility requirements

- The explanation is plain text in the reading order, not text baked into an illustration. Decorative illustrations carry `alt=""` or `aria-hidden="true"`.
- Contrast rules apply to empty-state text exactly as to body text. Gray-on-gray "nothing here" copy at 12 px is the most common accessibility failure in this pattern.
- The results count for search ("0 results") is announced with `aria-live="polite"` by the search region. The empty state itself does not use `role="alert"`; an empty result is expected information, not an interruption.
- Buttons keep descriptive names out of context: "Create your first invoice", not "Get started", because screen reader users navigating by button list hear names without surrounding copy.
- Reduced motion: empty states are static by default. Any entrance animation follows [motion](motion.md) and is removed under `prefers-reduced-motion`.

## Performance notes

- An empty state is a few lines of text and one button. It must render in the same payload as the list view; do not lazy-load a heavy illustration component for a screen whose whole point is that nothing is there.
- Illustrations, if used, are one small SVG or a compressed image under 30 KB. Never a looping animation file.
- Do not run extra queries to decorate the state (counts of other collections, suggested items from other users). One zero-result query is enough.
- Sample data, when offered, loads on click, not speculatively.

## The anti-pattern

The slop version is a cute mascot, a headline like "It's a bit lonely in here", and a single button labeled "Get started" that opens a generic signup-style modal. It fails because it tells the user nothing: not what belongs here, not why it is missing, not what the button does. The user has to guess whether their data was deleted, their filter is wrong, or the product is broken, and each guess costs trust. The second failure is using the same empty state for a failed request, which converts a recoverable error into apparent data loss. Name the thing, name the reason, name the action, or leave the space honestly blank with one clear sentence.
