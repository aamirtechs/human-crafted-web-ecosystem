# Forms

## Purpose

A form collects information the site genuinely needs, at the moment it needs it. Every field is a small tax on the visitor. The design job is to make the tax legible, fair, and short. Forms are where generic templates fail hardest, because a real form is shaped by a real process: what the business checks, in what order, and what happens when the answer is wrong.

## Anatomy

- **Label.** Visible, above the field, permanently. Placeholder text is not a label.
- **Field.** Input, select, textarea, checkbox, or radio group, sized to the expected answer: a postal code field is short, a name field is not.
- **Hint.** Optional, below the label, stating format or reason ("We send the invoice here"). Hints appear before the user types, not after an error.
- **Error message.** Below the field, in `danger` text, stating what is wrong and how to fix it, linked to the field with `aria-describedby`.
- **Required indication.** Mark required fields, or mark optional ones when they are the minority. Pick one convention per project. An asterisk with a legend ("Fields marked * are required") is the minimum.

## Variants

- **Single-column stacked.** The default. One question per row, label above.
- **Inline pairs.** Only for fields that form one mental unit: first and last name, start and end date, city and postal code. Never two unrelated fields sharing a row to save space.
- **Grouped sections.** Long forms split into named groups with headings ("Delivery", "Payment"), each group a `fieldset` with a `legend`. Groups follow the order the business processes them.
- **Multi-step.** Only when the form is genuinely long and the steps are genuinely sequential (checkout, application, booking). Show progress as named steps, not a percentage bar. Each step must be completable and revisable.
- **Compact / toolbar form.** Search and filter forms: label may be visually hidden (never absent), fields at small button height, submit often implicit on Enter.

## States

Per field, and the form as a whole:

- **Default:** `border` hairline, `surface` fill, `radius-sm` or the project posture.
- **Hover:** border darkens to `border-strong`. Nothing else moves.
- **Focus:** `shadow-focus` ring plus border in `action`. Focus is the strongest visual state a field gets.
- **Filled:** no visual change required. A field does not celebrate being filled.
- **Disabled:** `surface-sunken` fill, `text-muted` label, `aria-disabled` semantics via the native `disabled` attribute.
- **Error:** border in `danger` base, error message below, icon optional. The error persists until the field validates, and validation happens on blur and on submit, not on every keystroke.
- **Success:** used sparingly, only where confirmation matters (a password strength result, a verified code). A checkmark on every valid field is noise.
- **Submitting:** submit button enters its loading state (see `buttons.md`); fields are not disabled wholesale unless resubmission would corrupt data.
- **Form-level error:** when submission fails server-side, a summary box at the top in `danger` bg lists the problems with anchor links to each field, and focus moves to the summary. Field-level messages appear at the same time. Never report a server failure only in a toast.

## Spacing and token usage

- Label to field: `space-2`. Field to hint or error: `space-1` to `space-2`. Field group to field group: `space-5`. Group heading to first field: `space-3`.
- Field height matches the default button height (2.75rem) so mixed rows align.
- Form container is the `prose` or `narrow` container. A checkout form stretched across the `wide` container is a layout failure, not a style.
- Error summary uses `danger` bg, `danger` border, `danger` text, `radius-md`, padding `space-4`.

## Accessibility requirements

- Every field has a programmatic label (`label for` or `aria-labelledby`). Placeholder never substitutes.
- Errors are associated with `aria-describedby` and announced; required state is in the accessible name or description, not conveyed by color or asterisk position alone.
- Radio and checkbox groups use `fieldset` and `legend`.
- Autocomplete attributes on every field the browser can know: name, email, address, payment. This is a conversion feature, not a courtesy.
- Focus order follows visual order. On a failed submit, focus goes to the error summary, then the user can jump to fields.
- Do not disable paste in password or code fields. Do not use `type="number"` for phone numbers, codes, or card numbers; use `inputmode` with `type="text"` or `tel`.

## Anti-patterns

- **Floating labels** that shrink and hover. They fail with autofill, with long translations, and with users who look back at a filled form and cannot tell which field is which. Labels above fields, always.
- **Placeholder-as-label.** Disappears on typing, fails contrast, and is the single most recognizable template shortcut.
- **Asking for data the business does not use.** Phone number on a newsletter signup. Company size on a contact form. Every unjustified field costs completions.
- **One giant form with no grouping** because the template had one. Group by the process, not by the database table.
- **Error messages that blame or joke.** "Oops! Something went wrong" says nothing. State the field, the problem, and the fix.
- **A reset button.** Nobody has wanted one since 1998. Its presence marks the form as generated from a checklist.
- **Confirm-email and confirm-password fields.** Solve the actual problem (a show-password toggle, a verification step) instead of taxing every user for a typo risk.
