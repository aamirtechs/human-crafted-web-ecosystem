# Error states

## Purpose

An error state tells the user that something they asked for did not happen, why, and what they can do about it. Its job is to keep the user in control: preserve their input, name the problem in their language, and offer the next step that has a real chance of working. This file covers error presentation inside interfaces. Standalone error pages (404, 500, maintenance) are specified in [templates/pages/error.md](../templates/pages/error.md).

## Use it when

- A form field fails validation or a submission is rejected.
- A request fails: network down, server error, timeout, expired session.
- An action partially succeeds and the user must know which part did not.
- The device is offline and the interface must say what still works and what is queued.

## Do not use it when

- Nothing is wrong yet. Do not show error styling preemptively on untouched fields; see [forms-validation](forms-validation.md) for validation timing.
- The state is empty rather than broken. Zero results is [empty-states](empty-states.md), not an error.
- The problem is a routine state change the user caused, such as a filter matching nothing or a password that is weak but acceptable. Warnings and errors are different severities; do not spend the error treatment on a warning.
- A confirmation would prevent the error entirely. Destructive actions get confirmed first per [confirmation-states](confirmation-states.md) instead of erroring afterward.

## Anatomy

1. **Summary.** One sentence stating what did not happen: "Your payment was not taken", not "Error 402".
2. **Cause, in user terms.** The reason, translated: card expired, file too large, connection lost. Server codes and stack traces never appear; a reference code may appear at the end for support ("Reference: PAY-8841").
3. **Recovery action.** The specific next step: fix this field, retry, reconnect, contact support. One primary action, at most one alternative.
4. **Preserved work.** The user's input, uploads, and selections remain exactly as they were. This is part of the anatomy, not a courtesy.
5. **Location.** The message sits where the problem is: at the field, at the form top as a summary, or as a banner for page-level failures.

## Behavior specification

### Inline field errors

- Validate on blur for fields the user has finished with, and on submit for the whole form. Never error on a field while the user is still typing in it for the first time.
- The message sits directly under the field, in text, linked with `aria-describedby`, and the field gets `aria-invalid="true"`. Color is an addition, never the only signal; add an icon or the word itself carries the meaning.
- Message format: what is wrong plus the correct shape. Examples:
  - "Enter a postcode, for example SW1A 1AA" rather than "Invalid input".
  - "This password is 6 characters. It needs at least 10." rather than "Password too weak".
  - "Card number is incomplete. It should be 16 digits." rather than "Payment failed".
- Once shown, an error clears in real time as the user fixes the field: revalidate on input, remove the message the moment the value passes. Do not make the user submit again to learn they fixed it.
- Character-level problems (a date in the wrong format) keep the user's text in place. Never clear a field because its content was wrong; the user needs it visible to correct it.

### Form-level errors

- On submit with errors, a summary appears at the top of the form: "There are 3 problems with this form" followed by a list. Each item is a link to its field: "Email address: enter an address that includes @" .
- Focus moves to the summary (it carries `tabindex="-1"`), so screen reader and keyboard users land on the list, then follow links to each field. This is the one case in this pattern where focus moves on error, because the user asked for a verdict on the whole form.
- The summary and the inline messages say the same thing in the same words. Two differently worded versions of one error make users hunt for a second problem that does not exist.
- If the server rejects the whole submission (duplicate account, payment declined), the message appears at the top of the form, focus moves to it, and every field keeps its value. Example: "This email address already has an account. Sign in instead, or use a different address." with links for both paths.

### Page-level and region errors

- When a region fails to load, the region shows its own error with a Retry button: "Invoices could not be loaded. Check your connection, then try again. [Retry]". The rest of the page keeps working.
- Retry re-runs only the failed request, shows the [loading state](loading-states.md) in that region, and on success replaces the error with content without a page reload.
- Automatic retries: for idempotent reads, retry once silently after 2 seconds, then show the error. Never loop retries in the background while showing an error; the user decides.
- Whole-page failure on first load (the app cannot start) follows [templates/pages/error.md](../templates/pages/error.md), not this pattern.

### Action errors and partial success

- An action that fails (delete, send, publish) reports in place, near the control or as a dismissible notice: "Message not sent. You are offline. It is saved in Drafts." plus the action that resolves it.
- Partial success names both halves with counts: "18 of 20 files uploaded. 2 failed: budget.xlsx (too large, maximum 25 MB), notes.txt (unsupported type). [Retry the 2 failed files]". Never round a partial success up to "Upload complete".
- Errors that the user cannot fix (a server fault) say so and take the blame: "Something went wrong on our side. Your work is saved. Try again in a few minutes." Do not offer a retry button that the user must spam; one retry, then support contact details.

### Offline

- Detect offline through the browser online and offline events plus failed requests, not events alone; a connected-but-broken network reports online.
- On going offline, show a persistent, non-modal banner: "You are offline. Changes are saved on this device and will sync when you reconnect." It stays until reconnection; it is not a toast that expires.
- Queue writes where the product supports it, and mark queued items visibly ("Waiting to sync") in lists. Items that cannot be queued disable their actions with a reason, not a silent no-op.
- On reconnect, sync automatically, remove the banner, and confirm briefly: "Back online. 3 changes synced." If sync fails for an item, that item gets its own inline error; the banner does not return for one item.

### Timing

- Errors appear as soon as they are known. No artificial delay, no waiting for an animation.
- Transient notices for action errors stay until dismissed or until the underlying state changes. They do not auto-expire after 5 seconds; a user who looked away keeps the information. This differs from success confirmations, which may expire: see [confirmation-states](confirmation-states.md).
- Session expiry mid-task: preserve the form contents, show "Your session ended. Sign in to continue; your work on this page is saved." and return the user to the same form after sign-in, contents intact.

### Keyboard and focus

- Submit errors: focus moves to the error summary at the top of the form, as specified above. Field links in the summary move focus to the field itself, not just scroll to it.
- Inline errors on blur do not move focus. The user is already moving where they chose; the message waits under the field and is announced through the field's description.
- Region and action errors do not steal focus. The notice is announced via a live region; the user's place in a list or editor is preserved.
- Dialog-level errors (an error inside a modal) keep focus inside the modal, on the summary if the modal is a form, per the modal rules.
- Escape never dismisses an error. Dismiss buttons exist only on notices for completed actions, and they are real buttons with the name "Dismiss".

### The error copy formula

Every error message in this system is built from the same three parts, in this order:

1. **What happened**, in the user's terms and past tense: "Your file was not uploaded."
2. **Why**, only if the user can act on it or it changes what they do next: "It is 48 MB, and the limit is 25 MB."
3. **What to do**, as one concrete action: "Choose a smaller file, or split it into two parts."

If part 2 is unknown, say what is known instead of inventing a cause: "Your file was not uploaded. Something went wrong on our side." If part 3 is "contact support", give the reference code and the contact route in the same message, so the user copies one block, not three.

Voice rules: no blame ("you entered the wrong format" becomes "This format is not accepted"), no jargon (HTTP codes, exception names, and internal service names never appear), no humor, and no apology stacking. One "sorry" is the maximum, and most field errors need none.

### Error catalog: worked examples

| Situation | Message | Recovery offered |
| --- | --- | --- |
| Duplicate account | "This email address already has an account." | Sign in link, or use a different address |
| Payment declined, generic | "Your card was declined. No payment was taken." | Try a different card |
| Payment declined, expired card | "This card expired in March 2026. No payment was taken." | Add a current card |
| File too large | "budget.xlsx is 48 MB. The limit is 25 MB, so it was not uploaded." | Choose a smaller file |
| Wrong file type | "notes.txt is not a supported type. Upload PDF, DOCX, or XLSX." | Choose another file |
| Network lost mid-save | "Changes could not be saved. You are offline; your text is still on this page." | Reconnect; auto-retry on reconnect |
| Server fault | "Something went wrong on our side. Your work is saved." | Try again in a few minutes, support link with reference |
| Permission denied | "You can view this project but not delete it. Ask the project owner for editor access." | Names the owner where the product knows them |
| Rate limited | "Too many attempts. Wait 10 minutes before trying again." | States the exact wait; no vague "later" |
| Session expired | "Your session ended after 30 minutes away. Sign in to continue; this form is filled in as you left it." | Sign in and return to the same form |

Two of these carry a rule worth naming. Payment errors always state whether money moved ("No payment was taken"), because that is the question the user actually has. Rate-limit errors always state the wait in numbers, because "try again later" sends users into a retry loop that extends the limit.

### Severity: error, warning, and notice

- **Error:** the requested thing did not happen. Red treatment, blocks progress until addressed. Everything above is an error.
- **Warning:** the thing happened, or will happen, with a consequence the user should know: "This post will be visible to anyone on the internet." Warning color, does not block, appears before the action where possible.
- **Notice:** information with no problem attached: a changed policy, a renamed feature. Neutral treatment. Notices never borrow error styling to get attention; the one time a real error needs to stand out, it must not look like the last five notices.

## States

| State | Presentation | Focus behavior |
| --- | --- | --- |
| Field invalid | Message under field, `aria-invalid`, error border plus text | Stays on the field |
| Form rejected (client) | Summary with linked list at form top, inline messages match | Moves to summary |
| Form rejected (server) | Single message at form top, values preserved | Moves to message |
| Region failed | Inline block in the region with Retry | Unchanged |
| Action failed | Notice near control or in notice area, no expiry | Unchanged |
| Partial success | Counts for both halves, per-item reasons, targeted retry | Unchanged |
| Offline | Persistent banner, queued items marked | Unchanged |
| Session expired | Message plus sign-in path, work preserved | Moves to message on submit |
| Recovered | Error replaced by content or a brief "Back online" confirmation | Unchanged |

### Multiple errors and error priority

- When several things fail at once, present them in the order the user can fix them: form order top to bottom, or the failed item order in a batch. Never alphabetical, never server-response order.
- Cap the form summary at the full list; do not truncate to "and 7 more". A user fixing fields one by one re-submits and watches the count fall; a truncated list hides how much work remains.
- One root cause gets one message. If a lost connection fails six regions, the offline banner carries it and the regions show their content as stale, not six identical error blocks.
- After a fix and resubmit, only the remaining errors appear. A summary that repeats already-fixed errors destroys trust in the summary itself.

### Errors in destructive and payment flows

- A failed deletion reports as an action error with the item still present in the list. The item must not disappear visually and then fail silently in the background; that is data loss theater.
- A payment whose final state is unknown (timeout after submission, connection lost) is its own state, distinct from declined: "We could not confirm whether your payment went through. Check your email or bank before paying again. Reference: PAY-8841." Never invite an immediate second payment.
- Where the product can check the outcome, the message offers the check: "Check payment status" re-queries the server and resolves the state one way or the other.

## Accessibility requirements

- Field errors are programmatically tied to their field with `aria-describedby`, and the field carries `aria-invalid="true"` only while invalid. Screen readers must hear the message when the field receives focus.
- The form error summary uses `role="alert"` or receives focus on appearance. Use one mechanism, not both: this pattern moves focus to the summary, so the summary does not also need `role="alert"`.
- `role="alert"` limits: it interrupts whatever is being read, fires only when the node is inserted or changed, and is unreliable when the same message repeats. Reserve it for errors that need immediate attention outside a form submit (a failed payment in a background tab region, a lost connection during an exam). Routine validation never uses it.
- Live region announcements for action and region errors use `aria-live="polite"`; `assertive` is reserved for the offline transition during unsaved work and for session expiry.
- Error text meets body-text contrast (4.5 to 1). Error red on a pink background wash frequently fails this; check the pair, not the hue.
- Errors are never conveyed by color, icon, or position alone. The words carry the information.
- Reduced motion: errors do not shake, flash, or slide in. The field shake animation is banned in this system: it communicates nothing, it can trigger vestibular discomfort, and under `prefers-reduced-motion` it must be removed anyway. Errors appear, statically. See [motion](motion.md).

## Performance notes

- Error rendering is plain DOM text. Do not load a toast framework or an icon set to say a field is wrong.
- Retry buttons must debounce: disable during the retry, restore after. A user double-clicking Retry should produce one request.
- Offline queuing stores writes locally (IndexedDB or equivalent); cap the queue and say so if the cap is hit. An unbounded queue on a shared device is a data problem, not a feature.
- Validation that needs the server (username availability) debounces at 300 to 500 ms and caches the last checked value; it never blocks typing.

## The anti-pattern

The slop version is a red toast in the corner saying "An error occurred. Please try again later." It fails on every axis this pattern exists for. It does not say what failed, so the user cannot tell whether the payment went through. It expires in five seconds, so looking away loses it. "Try again later" offers an action that will hit the same wall, and the form underneath has been cleared, so retrying means retyping everything. Worst is the generic version's cousin, the single line "Invalid input" repeated under six fields, which turns error correction into a guessing game. A real error message is a sentence a support agent would say on the phone: what happened, why, and the next step that works.
