# Modals

## Purpose

A modal interrupts the current task to present a decision or a piece of information the user must deal with before continuing. Interruption is expensive, so the bar is high: confirmations of destructive actions, short focused tasks that would lose context if they navigated away (a quick edit, a payment step), and information the user explicitly requested in place. Anything else belongs on a page.

## Anatomy

- **Overlay.** A scrim over the page, `neutral-950` at 50 to 60 percent opacity. The page behind is visible but inert.
- **Dialog surface.** `surface` fill, `radius-md` (or `radius-lg` in soft systems), `shadow-lg`.
- **Heading.** States the decision or the content: "Delete this listing?", "Payment details". Never "Are you sure?".
- **Body.** The facts needed to decide, including consequences stated plainly ("This removes the listing and its 14 photos. You cannot undo it.").
- **Actions.** Primary and secondary buttons per `buttons.md`. The destructive action names the destruction ("Delete listing"), never "Yes".
- **Close control.** An icon button at top right with the accessible name "Close", plus Escape. A modal that can only be closed by answering it is a trap and is reserved for genuinely blocking system states.

## Variants

- **Confirmation.** Small, one decision, two actions. The default modal and the most common legitimate use.
- **Task dialog.** A short form or flow (edit address, invite a member). Keeps the form rules from `forms.md`; if the form needs grouping or multiple steps, it needs a page instead.
- **Media / detail viewer.** Image, document, or record detail requested from a list. Navigation between items (previous, next) belongs in this variant.
- **Alert.** System information requiring acknowledgment (session expiring, unsaved changes). One action, or two when a real choice exists ("Save and leave", "Leave without saving").

## States

- **Open:** focus moves into the dialog, to the heading or the first focusable element (for confirmations of destructive actions, focus starts on the safe action, not the destructive one).
- **Loading:** content area shows a loading state if the dialog's content is fetched; the dialog frame and heading appear immediately so the user knows what is loading.
- **Error:** a failed action inside the modal reports inside the modal (form-level error pattern), never by closing it or by toast alone.
- **Closing:** returns focus to the element that opened it. This is the most commonly skipped requirement and the most noticeable to keyboard users.
- **Stacked:** modals do not stack. If a flow seems to need a second modal, the first one was the wrong container.

## Spacing and token usage

- Widths: confirmation 28rem, task dialog 32rem, detail viewer up to `container-narrow`. A modal wider than that is a page pretending.
- Padding: `space-6` desktop, `space-5` mobile. Heading to body `space-3`; body to actions `space-6`.
- Actions right-aligned in a row (primary rightmost) on desktop; stacked full-width on small screens with the primary first.
- On small screens a task dialog may go full-screen; a confirmation stays a centered sheet or a bottom sheet. Pick one mobile behavior per project.
- Z-index: overlay at `z-overlay`, dialog at `z-modal`, toasts above both at `z-toast`.

## Accessibility requirements

- Use the native `<dialog>` element with `showModal()` where the platform allows, or a vetted equivalent: `role="dialog"`, `aria-modal="true"`, labelled by its heading.
- Focus is trapped inside while open. Tab cannot reach the page behind.
- Escape closes, except in the rare blocking alert where the decision is mandatory; that exception is documented in the project decision log when used.
- Background content is inert to assistive technology, not merely dimmed.
- The open and close are announced naturally by focus movement; do not add live-region chatter on top.

## Anti-patterns

- **The welcome modal.** A newsletter signup, discount offer, or cookie wall appearing on arrival, before the visitor has seen anything. It announces that the site values its funnel over the visitor's task.
- **Modal as page.** Long content, grouped forms, or multi-step flows stuffed into a dialog because routing felt like work.
- **"Are you sure?" with Yes and No.** The heading must carry the actual question and the buttons the actual answers.
- **Closing on overlay click for destructive confirmations.** A stray click must not silently discard a decision in progress. Confirmation dialogs close via their controls only.
- **Entrance choreography.** Slides, bounces, and zooms on a decision dialog. A fade at `duration-fast` is the ceiling; reduced-motion users get none.
- **A modal that opens another modal** to show an error. Errors render in place.
