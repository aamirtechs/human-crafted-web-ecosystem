# Loading states

## Purpose

Loading states cover the gap between a request and its result. Their job is to tell the user three things: something is happening, roughly how long it might take, and whether the screen they are looking at is still trustworthy. A good loading state prevents duplicate submissions, stops users abandoning a process that was nearly done, and keeps the layout stable so the arriving content does not shove the page around.

## Use it when

- Content or an action result takes longer than 300 ms to arrive.
- A route change, search, filter, or save fetches data the current screen does not have.
- An upload or export has a measurable total, so real progress exists.
- An action can be applied optimistically because its failure is rare and reversible, such as liking, saving, or reordering.

## Do not use it when

- The result is reliably under 300 ms. Show nothing; a flashing spinner for fast actions reads as a glitch.
- The wait is caused by the interface itself, for example a 600 ms artificial delay added to make a skeleton "feel designed". Remove the delay, not the symptom.
- Progress is unknowable and the task is long (server-side video rendering, report generation). Use a background task with a completion notice instead of holding the user on a spinner. See the behavior rules below.
- A full skeleton would hide content that is already on screen and still valid. Keep the old content and mark it as updating instead.

## Anatomy

1. **Placeholder or busy indicator.** Skeleton block, spinner, or progress bar, chosen by the rules below.
2. **Label.** Text that names what is loading: "Loading invoices", "Uploading 3 files". A bare spinner with no label is only acceptable inside a button.
3. **Preserved layout.** The space the content will occupy, reserved at its final size so arrival causes no shift.
4. **Stale content treatment.** Where old results stay visible during a refetch, they stay at full opacity with a small busy indicator near the control that triggered the refetch, not dimmed under a page overlay.
5. **Escape hatch.** For waits over 10 seconds, a way out: cancel the upload, or text that says the user can leave and will be notified.

## Behavior specification

### Choosing the indicator

- **Under 300 ms:** show nothing. Delay every indicator by 300 ms from the request start. Most requests on a warm connection finish inside this window and the user never sees a loading state at all.
- **300 ms to 2 seconds:** a spinner or a busy button state is enough for actions. For content regions, go straight to a skeleton if the layout is known.
- **Over 2 seconds, layout known:** skeleton. The skeleton mirrors the real layout: same number of rows, same image aspect ratios, same headline and body line counts within one line.
- **Determinate work (uploads, exports, multi-file operations):** a progress bar or percentage from the first byte. Progress must be real, computed from bytes or items completed. A bar that animates to 90 percent and waits is a lie the user learns to distrust.
- **Over 10 seconds:** add elapsed context or an escape hatch. For an upload: "Still uploading. Large files on slow connections can take a few minutes." For a backgroundable task: "This report takes about 2 minutes. We will email you when it is ready." with a button to leave.

### Skeletons

- The skeleton appears after the 300 ms delay and stays for a minimum of 500 ms once shown, so it does not flash for a single frame when the response lands just after the threshold.
- Skeleton blocks are static or use one slow opacity pulse (opacity 1 to 0.5, 1200 ms, ease-in-out, repeating). No shimmer sweep across the whole page; one pulsing region is enough to signal life, and the pulse is removed under reduced motion.
- When content arrives, it replaces the skeleton in place, all at once per region. Do not fade items in one by one with staggered delays; the user asked for the data, not a reveal.
- A skeleton never shows fake text. Gray bars only. Fake headlines inside a skeleton teach users to read placeholder content as real content.

### Spinners

- One spinner per view. A list where every row spins is noise; put the spinner on the region or the button that caused the work.
- Spinner size matches its container: 16 to 20 px inside buttons, 24 to 32 px for a region, never a 64 px spinner centered on an otherwise empty app screen.
- Buttons that trigger the work keep their width, show the spinner plus a present-tense verb ("Saving", "Sending"), and ignore further clicks until the request settles.

### Optimistic UI

- Apply the change immediately for actions that are fast, reversible, and fail rarely: like, save, bookmark, reorder, toggle. The rules for the control itself live in [micro-interactions](micro-interactions.md).
- Keep a copy of the prior state until the request resolves. On failure, restore the prior state, and say so in place: "Could not save. Your change was undone." with a Retry action. Silent rollback is worse than no optimism, because the user acts on a state that no longer exists.
- Never optimistic: payments, sends that cannot be unsent, deletions without an undo window, and anything involving money movement or another person's notifications. Wait for the server, show the busy state.
- If optimistic actions queue (offline, rapid toggling), coalesce them and send the final state. The interface shows the final state throughout.

### Timeouts and failure

- Client-side timeouts: 15 seconds for ordinary reads, 30 seconds for writes, stated per product in one place. On timeout, the loading state ends and becomes an error state per [error-states](error-states.md), with a Retry action. A spinner that never ends is the worst state in this pattern.
- Partial failure in a multi-region page resolves per region: loaded regions show content, failed regions show their own inline error with Retry. Do not fail the whole page for one failed widget.

### Keyboard and focus

- Focus does not move when a loading state starts or ends. If the user triggered a search from an input, they stay in the input while results load.
- A region that is loading gets `aria-busy="true"` until its content lands, then `aria-busy` is removed. This tells assistive technology to wait rather than announce a half-built tree.
- Completion of a background region is announced with `aria-live="polite"` only when the user is not looking at it (for example, results for a search they submitted). Do not announce every region on a dashboard that loads six widgets.
- If loading replaces the whole page (initial app load), the skeleton container carries `role="status"` with the label "Loading" so the wait itself is announced once.
- Cancel controls are ordinary buttons in the tab order, reachable and labeled with what they cancel: "Cancel upload".

### Route changes

- Client-side route changes keep the current screen visible until the new route's critical data is ready or 300 ms passes, whichever comes first. A white flash between pages is a defect, not a transition.
- If the new route takes over 300 ms, show its skeleton under the persistent app chrome (header, navigation). The chrome never unmounts or skeletons; it is the anchor that tells the user they are in the same product.
- Scroll position on a back navigation is restored with the content, not after it. Content arriving under a restored scroll position must not push the restored position down; reserve list heights as specified in the performance notes.

### Pagination, infinite scroll, and streaming

- "Load more" buttons show the busy button state while fetching, then append. The button keeps its label plus a spinner; it does not become a full-width skeleton.
- Infinite scroll fetches when the user is 5 items or 800 px from the end, whichever the product measures consistently, and shows a small footer spinner. It never auto-loads more than 3 batches without a user gesture; after that, show "Load more". Endless auto-loading removes the footer and any sense of progress from reach.
- The end of a list is a state, stated plainly: "End of results" or nothing at all if the count was already shown. It is never a spinner that stops.
- Streamed results (search as you type, AI responses, live feeds) render incrementally as they arrive, each item final once rendered. Items never reorder themselves after rendering; if ranking changes, it applies to the next query, not under the user's eyes.

### Perceived performance budgets

- Time to first feedback for any user action: under 100 ms, including the pressed state from [micro-interactions](micro-interactions.md).
- Time to meaningful content on a repeat navigation: under 1 second on a warm cache. If the data cannot meet this, the skeleton must appear at 300 ms and the product should cache the previous result and show it as stale-updating instead.
- A loading state that resolves in under 500 ms after appearing is a flicker risk on the next visit: cache that response path or prefetch it, rather than tuning the indicator.
- Prefetch on intent (hover over a link for 200 ms, a route entering the viewport) is permitted for reads only, never for writes, and must respect data-saving settings (`Save-Data` header) by not prefetching at all.

### Skeleton fidelity rules

- Match the real content's shape, not its exact text lengths: headline bars at 60 to 90 percent of the container width, body bars at full width with the last line at 40 to 70 percent, because real text rarely ends flush.
- A list skeleton shows the number of items that fit one viewport, not a fixed 10. On a tall screen, 10 bars that end halfway down look like a bug.
- Image placeholders hold the real aspect ratio of the images they stand in for. A gallery that loads as squares and lands as portraits shifts everything below it, every time.

## States

| State | Treatment | Entered when |
| --- | --- | --- |
| Idle | Normal content or controls | No request in flight |
| Pending (hidden) | Nothing shown yet | Request started, under 300 ms elapsed |
| Busy (action) | Button spinner plus verb, clicks ignored | Action request passes 300 ms |
| Skeleton | Layout-matched gray blocks, one pulse | Content request passes 300 ms, layout known |
| Progress | Bar or percentage with counts, for example "3 of 8 files" | Determinate work in flight |
| Optimistic | Final state shown, request unconfirmed | Optimistic action taken |
| Optimistic failed | Prior state restored, inline message plus Retry | Optimistic request rejects |
| Stale updating | Old content visible, small indicator at trigger | Refetch with content already present |
| Timed out | Error state with Retry | Timeout threshold reached |
| Backgrounded | User free to leave, completion notice promised | Long task moved off screen |

### Decision summary

For implementers, the whole pattern as a decision chain:

1. Will it finish in under 300 ms, most of the time? Show nothing.
2. Is it an action on a control the user just pressed? Busy button state: spinner plus verb, clicks locked.
3. Is the amount of work measurable? Real progress: bar, percentage, and counts.
4. Is the layout of the result known? Skeleton, after 300 ms, minimum display 500 ms.
5. Is content already on screen? Keep it, mark the region as updating, small indicator at the trigger.
6. Can the action be applied safely before the server answers? Optimistic, with stored prior state and a spoken failure path.
7. Will it take over 10 seconds? Add context and an escape: cancel, or background it with a promised notification.
8. Has it passed the timeout (15 s reads, 30 s writes)? Stop loading and hand over to [error-states](error-states.md) with a Retry.

### What to write on loading states

- Labels name the object and use the present tense: "Loading invoices", "Saving your draft", "Uploading 3 files".
- Progress text gives the count and the total wherever the total exists: "3 of 8 files", "Page 2 of 5".
- Long-wait text gives a reason or a time, not an apology loop: "Still working. Reports with over a year of data usually take about a minute." One update is enough; do not rotate through cheerful messages.
- Never write "Please wait" alone. It asks for patience without giving the information that makes patience possible.

## Accessibility requirements

- Every spinner has a text equivalent: visually hidden text "Loading" inside the button or region, or an adjacent label. A spinning graphic with no name announces nothing.
- Use `role="status"` or `aria-live="polite"` for loading completion messages. Never `role="alert"` for loading; a wait is not an emergency.
- Skeleton containers are hidden from assistive technology with `aria-hidden="true"` while the region carries `aria-busy`. Screen reader users should hear "Loading invoices", not a tour of empty divs.
- Progress bars use `role="progressbar"` with `aria-valuenow`, `aria-valuemin`, and `aria-valuemax`, and the visible label matches: "Uploading photos, 62 percent".
- Reduced motion: skeleton pulses and spinner rotation stop. A spinner under reduced motion becomes a static icon plus its text label; the label carries the information the rotation carried. See [motion](motion.md).
- Loading indicators meet the 3 to 1 contrast minimum for non-text elements against their background.

### Testing loading states

- Test at the boundaries, not the averages: responses engineered to land at 250 ms, 350 ms, 2 seconds, and past the timeout. The thresholds in this pattern are where the defects live.
- Test the failure of every optimistic action at least once per release cycle. Rollback code rots quietly because the happy path never touches it.
- Test with a keyboard and screen reader through a full load cycle: the busy state is set, the completion is announced once, and focus never moves.
- Test on a slow device with a large list: skeleton fidelity and layout shift are measured there, not on the development machine. Record the layout shift score for the heaviest list view and keep it under 0.1.

## Performance notes

- Reserve final layout dimensions for every loading region (aspect ratio boxes for media, fixed row heights for lists). Cumulative layout shift from content arrival is the most common performance defect in this pattern.
- Skeletons are plain styled boxes. Do not load images, fonts, or a skeleton library to draw gray rectangles.
- Cancel in-flight requests when the user changes the query, route, or filter. Responses that arrive after a newer request must be discarded by sequence, not rendered over fresher state.
- Optimistic updates must not trigger a full refetch of the list they modified. Patch the local item; refetch on the next natural navigation.
- Do not run the pulse animation on large skeleton areas with `box-shadow` or gradients; opacity on a composited layer is the cheap version.

## The anti-pattern

The slop version is a full-screen branded spinner that appears for every action, including ones that take 80 ms, paired with a fake progress bar that eases to 90 percent and parks there. It fails because it trains the user to distrust every indicator on the site: fast actions flicker, slow actions lie about their progress, and the parked bar converts a 20 second server problem into the feeling that the site is broken. The honest version shows nothing for fast work, a labeled skeleton for real waits, true numbers for measurable work, and an error with a retry when the wait runs out.
