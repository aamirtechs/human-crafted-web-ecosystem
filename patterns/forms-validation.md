# Forms and validation

## Purpose

A form is a conversation where the visitor does most of the talking and the site does most of the work. This pattern covers how forms are structured, labelled, validated, and submitted so a person can complete a task on the first attempt, recover from a mistake without retyping correct work, and know at every moment whether the form is waiting, working, or done. It is the pattern behind the login, register, and checkout pages in `../templates/pages/`.

## Use it when

- The visitor must supply structured information the site cannot know in advance: name, address, payment details, account credentials, a delivery instruction.
- The task has a clear completion state: account created, order placed, message sent, appointment booked.
- Errors are possible and recoverable, and the cost of a wrong submission is real: a failed payment, a parcel sent to the wrong address, a locked account.
- The form has more than one field, or one field with a format the visitor can plausibly get wrong, such as a card number or a date.

## Do not use it when

- The action needs no information beyond intent. Use a button, not a form. "Download the price list" is one click, not a name and email gate unless the business case for the gate is written down.
- The information already exists in the account or the browser. Prefill it and let the visitor correct it, instead of asking again.
- A choice can be made by selection rather than typing. Ten or fewer known options belong in radio buttons or a select, not a free text field that then needs validation.
- The form is a search box. Search tolerates any input, submits on Enter, and never shows a validation error. See the navigation and search patterns for that behaviour.
- You are collecting data with no stated use. Every field must map to a fulfilment, legal, or contact need. Optional fields that serve no need get cut, not marked optional.

## Anatomy

In order, top to bottom:

1. **Form heading.** One line that names the task in the visitor's words: "Create your account", "Delivery details", "Pay by card". Not "Form" and not a marketing headline.
2. **Intro line, optional.** One sentence only if the visitor needs context before starting: what the information is for, how long it takes, what happens next. Omit it when the heading is enough.
3. **Error summary.** Absent on first load. Appears after a failed submit, at the top of the form, listing every error with a link to its field. See Behavior specification.
4. **Field groups.** Related fields grouped in a `fieldset` with a visible `legend` where the group needs a name: "Delivery address", "Payment". Single fields that need no group sit outside a fieldset.
5. **Field.** Each field is, in order: label, hint if needed, input, error message slot. The error slot is empty and takes no vertical space until an error exists, or reserves a fixed 20 px line so the layout does not jump.
6. **Label.** Visible text above the input, left aligned, always present. Never placeholder text standing in for a label.
7. **Hint.** Short text between label and input that prevents an error before it happens: format, example, or constraint. Example: "16 digits, no spaces needed."
8. **Input.** Sized to its expected content. A postcode field is short, an email field is wide. Width is a hint about the answer, so do not make every input full width by habit.
9. **Error message.** Text below the input, in the error colour, linked to the input with `aria-describedby`. States what is wrong and how to fix it. See the copy table below.
10. **Primary submit button.** One button, verb led, naming the outcome: "Create account", "Pay 48.50", "Place order". Never "Submit" and never "Click here".
11. **Secondary action.** A text link, visually quieter: "Already have an account? Sign in", "Continue as guest". Placed after the primary button in reading order.
12. **Privacy or terms line.** Placed directly next to the action it governs, in plain words, with the policy linked. Not a pre-ticked checkbox for consent that requires an active choice.

## Behavior specification

### Field order and layout

- Order fields by what the visitor knows first and what the business needs first, in that combined order: name, then contact, then address, then payment. Never order by database column.
- One column by default. Two fields may share a row only when they are read as one unit: first and last name, day and month and year, card number and expiry never share a row with the security code on a narrow screen.
- Tab order follows visual order exactly. Do not use positive `tabindex` values to reorder it.
- Required fields: mark the form "Fields marked * are required" at the top, and mark each required label with `*`. If most fields are required, mark the optional ones "(optional)" instead. Pick one convention per form.
- Disable nothing on load. A disabled submit button with no explanation is a dead end. The button stays enabled so a click can trigger validation and show the visitor what is missing.

### Input behaviour

- Set `type`, `inputmode`, and `autocomplete` on every field. Email gets `type="email"`, `autocomplete="email"`. One time codes get `inputmode="numeric"` and `autocomplete="one-time-code"`. Telephone gets `type="tel"`. Card numbers get `inputmode="numeric"` and `autocomplete="cc-number"`.
- Format on the visitor's terms. Accept spaces and hyphens in card and phone numbers and strip them on submit. Never reject input for formatting you could normalise yourself.
- Do not mask or block pasting in any field, including password and email confirmation. Blocking paste breaks password managers and creates mismatches it claims to prevent.
- Password fields include a show and hide toggle button with a text label, placed inside or directly after the field. New password fields state the actual rule in the hint before typing starts, for example "At least 10 characters. Longer phrases work well."
- Character counters appear only where a hard limit exists, show remaining count from 20 characters before the limit, and announce the limit when it is reached. They are not decoration for open text areas.

### Validation timing

This timing is fixed. Do not improvise per field.

- **Never on keystroke.** Typing, deleting, and pausing must never produce an error message. A visitor mid word is not wrong yet.
- **On blur, only for a field the visitor has completed and left, and only if the value is non-empty and fails a format check.** Blur validation is for single field formats: email shape, card number checksum, date in the past where a future date is required. It does not fire when the visitor tabs through an empty optional field.
- **On submit, for everything.** Required field checks, cross field checks (end date before start date, password and confirmation match), and server side checks all run at submit. Submit is the moment the full error set is computed.
- **After the first failed submit, revalidate a corrected field on blur and clear its error as soon as it passes.** Do not make the visitor submit again just to learn that one field is now right. Do not revalidate on keystroke even in this state.
- **Server errors follow the same placement rules as client errors.** A server rejection ("This email is already registered") is attached to its field, listed in the summary, and announced the same way. If the server error has no field, such as a payment declined by the bank, it goes in the summary only, at the top, with the next action stated.
- Client validation never replaces server validation. The server checks everything again and returns field level errors in the same format.

### Error message copy

Write the problem and the fix. Name the field. Never blame the visitor, never use "Invalid", never use a code.

| Situation | Write this | Not this |
| --- | --- | --- |
| Email empty at submit | "Enter your email address." | "This field is required." |
| Email malformed | "Enter an email address in the format name@example.com." | "Invalid email." |
| Password too short | "Password is too short. Use at least 10 characters." | "Weak password." |
| Passwords differ | "Passwords do not match. Retype the same password in both fields." | "Mismatch." |
| Card number fails checksum | "Check the card number. One or more digits look wrong." | "Invalid card." |
| Card expired | "This card has expired. Use a card with a future expiry date." | "Invalid date." |
| Date of birth in future | "Enter a date of birth in the past." | "Invalid input." |
| Phone too short | "Enter the full phone number, including the area code." | "Invalid phone number." |
| Email already registered | "This email is already registered. Sign in, or use a different email." | "Error 409." |
| File too large | "This file is 8 MB. Choose a file under 5 MB." | "Upload failed." |

### Error summary and submission

- On failed submit: insert the summary at the top of the form, move keyboard and screen reader focus to it, and keep the visitor's entered values intact in every field.
- Summary heading: "There is a problem" followed by a count for longer forms, for example "There are 3 problems with this form". Each item is a link whose text is the full error message. Activating the link moves focus to the field.
- Summary style: left border or background in the error colour, 4.5 to 1 contrast for its text, never colour alone. Include a short text label so the meaning survives in grayscale.
- On submit click: change the button label to a working state ("Placing order..."), set `aria-disabled` handling through the native `disabled` attribute after the click has registered, and prevent a second submission. Keep the rest of the form readable, not greyed into illegibility.
- Submissions that take longer than 1000 ms show a progress indication near the button. Submissions must not time out silently. At 30 seconds, stop, restore the button, and show a summary error that says what to do: "We could not reach the payment service. Check your connection and try again. You have not been charged."
- Success is a new state, not a toast that vanishes. Navigate to a confirmation view or replace the form with a confirmation panel that states what happened, the reference number if one exists, and the next step. Announce it with a heading that receives focus.
- Never clear a form after a failed submit. Never show a success message for a submission the server has not confirmed.

### Keyboard and focus

- Every field, toggle, and button is reachable with Tab and Shift plus Tab in visual order. No keyboard traps anywhere in a form.
- Enter in a single line field submits the form, except in a text area, where Enter adds a line and Ctrl plus Enter submits if that shortcut is documented next to the field.
- Space and Enter activate buttons and the password visibility toggle. Radio buttons are selected with the arrow keys inside their group, one Tab stop per group. Checkboxes toggle with Space.
- On failed submit, focus moves once, to the error summary container, which has `tabindex="-1"`. From there Tab moves to the first summary link. This is the one planned focus move on submit.
- On success navigation, focus moves to the confirmation heading with `tabindex="-1"`.
- Focus indicator: a visible outline of at least 2 px with at least 3 to 1 contrast against adjacent colours, never removed, never replaced with a colour change alone on the input border.
- Error fields keep a visible focus style that is distinct from the error style, so a focused field in error shows both states at once.

## States

| State | Appearance | Behaviour |
| --- | --- | --- |
| Default | Labels, hints, empty error slots | Fully editable, submit enabled |
| Focused | 2 px or thicker focus outline on the field | Hint remains visible, no validation fires |
| Filled | Entered value in the text colour at full contrast | Value preserved across validation and failed submits |
| Hint shown | Hint text above the input at secondary contrast, still 4.5 to 1 for essential format hints | Read by screen readers through `aria-describedby` |
| Error, per field | Error text below the input, error icon or text marker, input border in the error colour | `aria-invalid="true"`, error text linked by `aria-describedby` |
| Error summary present | Summary panel at the top with linked messages | Holds focus on arrival after a failed submit |
| Corrected | Error text and `aria-invalid` removed | Cleared on blur revalidation after the first submit attempt |
| Submitting | Button label shows the working verb, button disabled after click | Duplicate submits blocked, form values locked from editing |
| Submit failed, server | Summary plus field errors where a field is responsible | Same focus and announcement behaviour as client errors |
| Success | Confirmation view replaces the form | Heading receives focus, reference and next step stated |
| Read only, prefilled | Value shown as text with an Edit link where change is allowed | Used for confirmed details in a later checkout step |

## Accessibility requirements

- Every input has a programmatically associated label: `for` and `id` for standard fields, `aria-labelledby` only where a visible label genuinely cannot be the element itself. Placeholder text is never the label and never carries instructions the visitor needs after typing starts.
- Group related fields with `fieldset` and `legend`. The legend is the group question for radio and checkbox groups: "How should we contact you?"
- Set `aria-invalid="true"` only while the field is in error, and remove it when corrected. Connect hint and error text with `aria-describedby`, listing both ids while both exist.
- Announce the failed submit through focus on the summary, not through a live region firing at the same time. Two announcements at once garble both. Per field errors are read when the visitor reaches the field.
- Autocomplete attributes are an accessibility requirement, not a convenience. They let assistive technology and browsers supply names, addresses, and card details accurately. See the field list in Behavior specification.
- Touch and pointer targets: inputs at least 44 px tall, checkboxes and radio buttons with a hit area of at least 44 by 44 px including their label text. Clicking the label selects the control.
- Error meaning never depends on colour alone. Pair the colour with text and position: the message sits directly under its field and repeats the field name where the summary lists it.
- Text contrast: labels, hints that carry format rules, error text, and button text all meet 4.5 to 1 against their background. Placeholder text that looks like entered text is banned for the same reason: it fails contrast and confuses state.
- Reduced motion: form feedback uses no animation longer than a 150 ms fade for the summary appearing. Under `prefers-reduced-motion`, the summary appears with no transition and focus movement is instant, which it is by default.
- Zoom and reflow: the form works at 200 percent zoom and at a 320 px wide viewport with no horizontal scrolling and no field hidden behind a sticky footer or banner.

## Performance notes

- Validate on the client with plain functions that run in under 16 ms for the whole form. Validation must never wait on a network call per field. The one exception is a uniqueness check such as email availability, which is advisory only, debounced to 500 ms after blur, and never blocks typing or submit.
- Do not load a form framework for a form with under 30 fields. Native inputs, native validation attributes for hints to the browser, and a small script for the summary and timing rules cover this pattern.
- Keep layout shift at zero on error display. Reserve the error slot height or place messages so surrounding content does not move by more than the message itself appearing in its own space. A submit button that jumps when an error appears gets misclicked.
- Autofill and password manager compatibility is a performance feature for the visitor. Test with a real password manager before shipping. Fields that fight autofill measurably increase completion time and abandonment.
- Defer non essential scripts, such as analytics and chat widgets, until after the form is interactive. A chat bubble that loads over the submit button on mobile is a defect, not a marketing choice.
- Address lookup, if offered, is progressive enhancement. The manual address fields work with the lookup script blocked, slow, or failed.

## Long forms and step structure

- A form longer than about 12 fields, or one with distinct jobs (delivery, then payment, then review), is split into steps on separate pages or clearly separated views. Each step is its own form with its own heading, summary, and validation pass.
- Show progress honestly: "Step 2 of 3: Payment", with the step names listed where space allows. A progress indicator that hides the number of remaining steps is decoration.
- Validate a step fully when the visitor tries to leave it forward. Never validate step three's fields from step one.
- Back navigation never validates and never discards. A visitor going back to fix an address keeps every payment field they already entered, subject to the payment provider's own security rules for card data.
- A review step, where offered, shows values as text with an Edit link per group. Activating Edit returns to that step with values intact, and saving returns to the review.
- Do not split a short form to look thorough. A five field contact form in three steps is friction theatre.

## Field specifics worth fixing in writing

### Dates

- Prefer three short fields (day, month, year) or one field with a stated format and an example, over a calendar picker for dates the visitor knows by heart: date of birth, card expiry. A picker is for dates chosen relative to today, such as an appointment.
- Accept the stated format and common variants. If the hint says DD/MM/YYYY, accept a single digit day and normalise it.
- Error copy names the actual fault: "Enter a real date. February has 29 days in 2028, and this date uses 30." Generic date errors send the visitor hunting through three fields.

### Addresses

- Country comes early in an address group, because it changes what the other fields mean: postcode format, state or province, address line order.
- Changing the country after other fields are filled keeps the values and revalidates the format dependent ones at submit, with errors that name the new expectation.
- Address line two is optional and labelled as such. It is never the field where an error about the town hides.

### Amounts and quantities

- Numeric fields state the unit in the label or beside the field: "Amount (in pounds)", "Quantity (max 10 per order)".
- Range errors state the allowed range and the entered value: "Enter a quantity between 1 and 10. You entered 14."
- Never silently clamp an out of range value to the nearest allowed one. The visitor ordered 14, and quietly changing it to 10 creates a wrong order that looks right.

### File uploads

- State the accepted types and the maximum size in the hint, before the visitor chooses a file: "PDF or JPG, up to 5 MB."
- Validate type and size on selection, with the error copy from the table in Behavior specification, and show the chosen file name with a Remove option.
- Upload progress is shown per file as a percentage or a bar with `role="progressbar"`. A failed upload keeps the rest of the form intact and offers a retry for that file only.

## The anti-pattern

The generic version is a centred card on a gradient, placeholder text instead of labels, grey on grey hint text, and a submit button labelled "Submit". Typing triggers a red border on the third character because the email is "invalid" while it is still being written. On submit, one toast in the corner says "Invalid input" for two seconds and disappears, the form clears, and the one field that was wrong is marked only by colour. Password paste is blocked, the confirmation field demands the visitor type an email address they could have pasted, and the error that finally matters, the server saying the account already exists, arrives as "Error 409".

It fails for mechanical reasons, not taste. The visitor gets feedback at the wrong time (during typing), in the wrong place (a corner toast, not the field), with no fix stated, and loses work they had already done correctly. Every rule in this file exists because that version measurably loses completions: label first, validate on blur and on submit, write the fix in the message, keep the entered values, and put the summary where focus already goes.

Related: `./tabs.md` and `./accordions.md` for splitting a long form into sections without hiding validation errors, `../templates/pages/product-detail.md` for the quantity and options form on a product page.
