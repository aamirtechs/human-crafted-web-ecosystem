# Confirmation states

## Purpose

Confirmation states close the loop on an action: they prove the thing happened, and for destructive actions they make sure the user meant it before it happens. The pattern has two halves with opposite timing. Success feedback comes after the action and should be as light as the action allows. Destructive confirmation comes before the action and should be exactly as heavy as the damage would be.

## Use it when

- An action completes somewhere the user cannot see: a background save, a message sent to another person, a setting applied to a whole account.
- An action is destructive, irreversible, or expensive to reverse: delete, publish, send, charge, remove a member.
- An action can be undone for a short window and the user needs to know the window exists.
- A multi-step process finishes and the user needs a record: an order number, a reference, a receipt link.

## Do not use it when

- The result is already visible on screen. Saving a title inline, toggling a setting, liking a post: the changed interface is the confirmation. Adding a toast on top is noise. See [micro-interactions](micro-interactions.md).
- The action is trivially reversible and low stakes (unsubscribing from a list with a one-click resubscribe, archiving one item). Undo alone, with no dialog, is the right weight.
- A dialog would appear so often that users confirm on reflex. If a confirmation fires more than a few times per session, the design is wrong: make the action reversible instead.
- The confirmation would ask about something the user cannot judge, such as "Are you sure you want to enable TLS 1.3?" Present the consequence in plain terms or do not ask.

## Anatomy

### Success feedback

1. **Signal.** The lightest channel that reaches the user: inline state change first, then a notice (toast), then a confirmation view, in that order of preference.
2. **Statement.** What happened, naming the object: "Invoice INV-1042 sent to Priya Shah", not "Success".
3. **Next step or record.** Where relevant: "View invoice", a reference number, or what happens next and when.

### Destructive confirmation

1. **Title.** The action and the object, as a statement or plain question: "Delete 3 photos?" not "Are you sure?".
2. **Consequence.** What will be lost, who is affected, and whether it can be undone, in one or two sentences with real counts and names.
3. **Confirm button.** The verb, in the destructive color: "Delete photos". Never "Yes", "OK", or "Confirm".
4. **Cancel button.** "Cancel" or "Keep photos". Cancel is the default focus and the safe choice.
5. **Typed confirmation (highest tier only).** An input requiring the object's name or the word DELETE, used only for irreversible, high-blast-radius actions such as deleting a workspace or a production database.

## Behavior specification

### Choosing the weight of success feedback

- **Tier 0, no message.** The result is visible in place: inline edit saved (with a small "Saved" indicator that fades), item moved, toggle applied. Nothing else appears.
- **Tier 1, notice.** The result is off-screen or in another person's hands. A toast appears near the top or bottom of the viewport, states the result, and expires after 5 seconds, or 8 seconds if it contains an action such as Undo or View. Example: "Email sent to 14 subscribers. [Undo]".
- **Tier 2, confirmation view.** Money, legal weight, or a reference the user will need later: orders, payments, submissions, bookings. This is a page or panel, not a toast, and it does not expire. It carries the reference number, the summary of what was bought or sent, and the next step. The page templates for this are [templates/pages/thank-you.md](../templates/pages/thank-you.md) and the checkout flow; this pattern governs the content rules.

### Success copy rules

- Name the object and the outcome: "Appointment booked for Tuesday 14 May at 10:30" beats "Booking successful".
- State quantities from the actual result, not the request: if 18 of 20 invitations sent, the notice says so and points to the 2 failures, following the partial success rule in [error-states](error-states.md).
- No exclamation marks, no "Great news", no congratulations for routine work. The user sent an invoice; they did not win anything.
- If a follow-on process exists, say when it lands: "Your report is being generated. We will email it to you, usually within 10 minutes."

### Undo windows

- Undo is the default recovery for deletions and sends in list and content products. The notice that reports the action carries the Undo button.
- Window length: 5 seconds for a single low-stakes item (one archived email, one removed photo). 10 seconds for sends (email, message, post) because the user often spots the wrong recipient after sending. 30 seconds where the product already uses a delayed-send model, stated in settings as a real number, not "a few seconds".
- During the window, the action is held or soft-deleted server-side. Undo restores the exact prior state: position in the list, read status, attachments. An undo that restores a draft but loses the recipient list is not an undo.
- When the window closes, the action commits and the notice expires. If the user navigates away during the window, the commit still happens on schedule; the window is time-based, not page-based.
- Items deleted through a dialog with a typed confirmation do not get an undo window; the weight was spent up front. Pick one mechanism per action, never both.
- Trash and recycle patterns are the long-form alternative: deletion moves items to a trash view with a stated retention (for example 30 days), and the notice says "Moved to Trash. Items are deleted permanently after 30 days. [Undo]".

### Destructive confirmation: when each tier applies

- **No dialog, undo only:** single item, restorable, no other person affected. Archive, delete one draft, remove one photo from an album.
- **Dialog, one click:** irreversible or affects others. Deleting a shared folder, removing a team member, publishing a draft, cancelling a paid subscription. The dialog states the consequence and the effective date: "Cancelling stops billing today. Your team keeps access until 3 June, the end of the paid period."
- **Dialog with typed confirmation:** irreversible and wide: deleting a workspace, a store, an account, a database. The user types the resource name. The confirm button stays disabled until the input matches exactly.
- **Never confirm twice.** No "Are you sure?" after "Are you really sure?". Stacked dialogs teach reflex clicking and add nothing.

### Dialog behavior

- The dialog names the objects with counts and, for small sets, names: "Delete 'Q3 budget.xlsx' and 'notes.txt'?" For large sets, the count plus the category: "Delete 214 photos?".
- The consequence line covers permanence and side effects: "This cannot be undone. Anyone you shared these photos with will lose access." If a soft-delete or trash exists, say where the items go instead.
- Confirm executes immediately on click, the dialog closes, and the result follows the success rules above (usually a notice with Undo if the product soft-deletes, or plain removal if the deletion is final).
- If the deletion fails partway, report partial results per [error-states](error-states.md); never show the success notice for a half-finished delete.

### Keyboard and focus

- Opening a destructive dialog moves focus into it, to the Cancel button by default. The safe action gets focus, never the destructive one.
- Typed-confirmation dialogs focus the input instead, since typing is the task; the confirm button remains disabled until the match, which is the safety mechanism there.
- Escape closes the dialog with no action taken, always. Enter never triggers the destructive button while focus is on Cancel; buttons activate only by their own focus and Space or Enter, per platform convention.
- Closing the dialog returns focus to the control that opened it, or to the list position the deleted item occupied (the next item, or the list container if it was the last).
- Success toasts do not receive focus and do not move it. Their actions (Undo, View) are reachable by keyboard through a documented shortcut or by tabbing to the notice region; if the toast can expire before a keyboard user reaches it, the same action must exist somewhere permanent (the item in Trash, the Sent folder's unsend record). A keyboard user must never lose Undo to a timer.
- Dialogs trap focus while open and are labeled by their title with `aria-labelledby`; the consequence text is the dialog's `aria-describedby`.

### Worked examples

Delete one draft (no dialog, undo only):

> Notice: "Draft deleted. [Undo]" (5 seconds)

The draft was never sent and nobody else can see it. A dialog here would be pure friction.

Remove a team member (dialog, one click):

> **Remove Ayesha Khan from the workspace?**
> She will lose access to all 12 projects immediately. Her past work stays, credited to her name. This cannot be undone from here; an admin can invite her again.
> [Cancel]  [Remove Ayesha Khan]

Delete a store (typed confirmation):

> **Delete the store "Multan Traders"?**
> This permanently deletes 1,240 products, 8,300 orders, and all customer records. It cannot be undone. Type the store name to continue.
> [Store name input]  [Cancel]  [Delete store] (disabled until the input matches)

Order confirmation (Tier 2 record):

> **Order confirmed. Order number PK-2026-8841**
> 2 items, total Rs. 6,450, paid by card ending 4417. Delivery to Shah Rukn-e-Alam Colony, Multan, expected Thursday 11 December. A receipt was emailed to you. [Track delivery] [Download invoice]

Note what each example carries that the slop version drops: names, counts, dates, permanence, and the one next action. Those specifics are the confirmation; the word "success" appears in none of them.

### Confirmation fatigue: managing the budget

- Count confirmations per session in review. A flow that asks for confirmation more than three times in a normal session is redesigned, not reworded: usually by making actions reversible, batching items into one action, or remembering a choice ("Do not ask again for files from this folder", offered only for low-stakes actions).
- Never offer "do not ask again" on tier-two and tier-three destructive actions. The setting itself becomes the vulnerability.
- Batch confirmations: deleting 40 selected photos is one dialog with the count 40, not 40 dialogs. Selection interfaces exist precisely so confirmation can be spent once.
- A confirmation the user has seen and accepted for a specific object does not repeat for the same object in the same session unless the stakes changed (the file was shared with more people, the audience grew).

### Receipts and records

- Anything involving money, a booking, or a legal submission produces a record outside the interface as well: an email or a downloadable receipt. The in-app confirmation view links to it.
- Reference numbers are shown once, in full, in a copyable field, not split across lines or hidden behind a "details" toggle. Users screenshot these screens; design for the screenshot.
- If the confirmation view is reachable later (order history, submissions list), say where: "You can find this any time under Orders." If it is not reachable later, say that instead, plainly.

## States

| State | Where it applies | Behavior |
| --- | --- | --- |
| Unconfirmed | Destructive action requested | Dialog open, nothing changed yet |
| Confirmed, pending | After confirm click, request in flight | Dialog shows busy state, buttons disabled |
| Succeeded (silent) | Visible in-place results | No message; interface shows the result |
| Succeeded (notice) | Off-screen results | Toast, 5 seconds, 8 with an action |
| Succeeded (record) | Orders, payments, submissions | Confirmation view with reference, no expiry |
| Undo available | Soft-deleted or delayed action | Notice with Undo, window per action type |
| Undo used | User clicked Undo in window | Prior state restored exactly, notice confirms "Restored" |
| Committed | Window closed or hard delete done | Action final; notice expires |
| Failed | Action did not complete | Error state per [error-states](error-states.md) |

### Timing summary

| Element | Value |
| --- | --- |
| Notice without an action | Expires after 5 s |
| Notice with Undo or View | Expires after 8 s |
| Undo window, single low-stakes item | 5 s |
| Undo window, sends (email, message, post) | 10 s |
| Undo window, delayed-send products | 30 s, stated as a number in settings |
| Trash retention, where a trash exists | 30 days, stated in the notice |
| Confirmation view (orders, payments) | Never expires |

The notice lifetime and the undo window are the same clock, stated once. A notice that vanishes at 5 seconds while the undo window runs to 10 leaves an action with no visible way to invoke it.

### Success feedback for background completion

- Work that finishes after the user has moved on (exports, renders, imports) notifies once, in the product's notification surface, not as a toast stacked on whatever the user is doing now: "Your export is ready. [Download]".
- If the user is still on the originating screen when it finishes, update that screen in place and skip the notification. Both is noise.
- Failed background work follows [error-states](error-states.md), with the retry offered in the same notification.

## Accessibility requirements

- Success notices use `aria-live="polite"` (`role="status"`). They are inserted once, with the full sentence, so screen readers announce the result including the object name.
- Nothing in routine success feedback uses `role="alert"`. A sent email is not an emergency. Reserve assertive announcements for failures that need immediate action, covered in [error-states](error-states.md).
- The Undo action's accessible name includes the object: "Undo delete of Q3 budget.xlsx", because the notice may be one of several.
- Destructive dialogs use `role="alertdialog"` with `aria-labelledby` and `aria-describedby`, focus management as specified above, and a visible focus ring on the default Cancel button.
- The destructive button's color is an addition, not the only signal: its label carries the verb. Contrast for both buttons meets the text minimum of 4.5 to 1, including the destructive red, which commonly fails on white at small sizes if chosen by eye.
- Reduced motion: notices appear and disappear without sliding or fading under `prefers-reduced-motion`; dialogs appear instantly. The expiry timers do not change. See [motion](motion.md).

## Performance notes

- Notices are one small DOM node, created and removed. Do not mount a notification system with subscriptions and queues for a pattern that needs one toast at a time; if several fire, replace or stack a maximum of two and summarize the rest ("3 more changes saved").
- Undo requires the prior state or a soft-delete flag, not a full copy of the dataset. Keep the snapshot scoped to the affected items.
- The confirmation view for orders is a normal page render; do not hold the checkout spinner spinning while analytics and tag scripts fire. Show the confirmation when the order is confirmed by the server, not when third-party scripts finish.
- Delayed send and soft delete add one timer and one flag per item. Products that cannot afford the server-side hold should not promise an undo window they cannot honor.

## The anti-pattern

There are two slop versions, one at each end. The first is the dialog that says "Are you sure?" with buttons "Yes" and "No" for deleting one draft: it names nothing, warns of nothing, and appears so often that the user develops a double-click reflex, which then carries straight through the one dialog that mattered, the workspace deletion. The second is the celebration toast: "Success! Your changes have been saved successfully!" with a check mark animation, fired for every save including the autosaves the user never asked about. It fails because confirmation is information, and information repeated without variation becomes invisible. Match the weight to the stakes: silence for visible results, one factual sentence for invisible ones, a real dialog only where the damage is real.
