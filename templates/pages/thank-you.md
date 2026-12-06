# Thank you page

The thank you page is the confirmation shown after a conversion: a purchase, a signup, or a form submission. The three cases share a structure but differ in what the visitor needs confirmed, and the examples below mark the differences.

## The job

The thank you page confirms that the specific thing the visitor just did actually worked, and tells them what happens next and when.

Visitor question: "Did that go through, and what happens now?"

## Structure

### 1. The confirmation, specific and immediate

Purpose: Remove doubt in the first line. "Thank you" alone does not confirm anything; the confirmation must name the action and its identifying detail.

Belongs: A heading that states the completed action, plus the reference the visitor will need later: order number, appointment time, account email, or submission reference.

Cut or merge: Never use a generic success heading with a checkmark icon as the whole message. If the page can be reached without completing the action (a direct visit, a refresh of a shared link), it should say what it is for rather than pretend a conversion happened.

### 2. What happens next, with times

Purpose: Replace waiting anxiety with a schedule. This is the section visitors screenshot and the one support quotes back.

Belongs: The next two or three steps in order, each with a timeframe and who acts: "We review every request by hand. You will hear from us by phone within one business day." Include what the visitor will receive, where, and from which sender or number, so a real message is not mistaken for spam.

Cut or merge: Merge steps that happen at the same time. Cut any step that is purely internal and changes nothing for the visitor.

### 3. What to do if something is wrong

Purpose: Give a correction route while the visitor is still on the site and still has their details in front of them.

Belongs: How to change or cancel, a contact route staffed by a person, and the detail to quote (the same reference from section 1). For purchases: what to do if no confirmation email arrives. For signups: how to recover access. For forms: how to add information they forgot.

Cut or merge: Keep this even when changes are rare. Removing it does not reduce changes; it moves them to frustrated emails a week later.

### 4. Useful next actions, in the visitor's interest first

Purpose: Offer the one or two things that genuinely help now: saving the reference, adding an appointment to a calendar, reading preparation instructions, setting a password.

Belongs: Actions tied to the conversion just completed. Preparation and what-to-expect content belongs here for services. For purchases, delivery tracking and care or setup guides belong here.

Cut or merge: One helpful action beats four offers. This is not a second sales page. Cross-selling, review requests, referral prompts, and newsletter signups all wait for a later email, when the visitor has received what they paid for.

### 5. What this page must not do

Purpose: Protect the moment. The visitor has just trusted the business with money, data, or time.

Belongs: As design rules, not visible copy: no popup, no exit survey, no unrelated promotion, no autoplaying media, no requirement to create an account to see the confirmation details.

Cut or merge: Nothing here is optional. If a stakeholder asks for a promotional block on this page, the answer is to put it in the confirmation email instead, below the essential information.

### 6. The matching confirmation email

Purpose: The page disappears when the tab closes. The email is the durable copy of the same facts.

Belongs: The same reference, the same next steps, the same contact route, in the same words where possible. If the page and the email disagree, visitors believe the email and lose trust in both.

Cut or merge: The email is not optional for purchases and bookings. For a simple newsletter signup, the page plus a welcome email with an unsubscribe link is the complete pair.

## Example content

Business: Lakeside Dental Practice, a two-dentist practice in Burlington, Vermont. The main example is a new patient appointment request, the practice's most common form submission. Shorter variants for the other conversion types follow.

### Appointment request confirmation

> ## Request received, Maya. We will call to confirm your appointment.
>
> Reference: NP-2481
>
> You asked for: New patient exam and cleaning, Tuesday November 10 at 9:30 a.m., with Dr. Patel.
>
> **What happens next**
>
> 1. We check Dr. Patel's schedule and your insurance details. Requests are reviewed by our front desk, not by a computer.
> 2. We call (802) 555-0163 is the number we call from. Expect the call within one business day, usually the same morning for requests sent before noon. If we cannot reach you, we leave a message and send one email from appointments@lakesidedental.example.
> 3. Once confirmed, we send a text reminder two days before the appointment and a short health history form to complete before you arrive. It takes about six minutes.
>
> **Need to change something?**
>
> Call us at (802) 555-0163, Monday to Thursday, 8 a.m. to 5 p.m., and quote reference NP-2481. If the time you asked for is taken, we will offer the two closest alternatives on the call rather than booking you into a time you did not choose.
>
> **Before your visit**
>
> Bring your insurance card and a list of current medications. Arrive 10 minutes early for your first visit. Parking is behind the building, off Pine Street, and the entrance there is step-free.
>
> No confirmation call within one business day? Check that the phone number on your request was correct, then call us. Do not submit the form again; a second request creates a duplicate record and slows the confirmation down.

Note on the example: the name used above is illustrative of personalization from the submitted form. The page greets the visitor with the detail they supplied, states clearly that a request is not yet a confirmed booking, and names the exact number the call will come from. That last detail prevents the most common failure in this flow, the practice's call being ignored as an unknown number.

### Purchase variant, for the practice's online shop

> ## Order confirmed. Order 1187.
>
> A receipt is on its way to your email. Your electric toothbrush and replacement heads ship from our Burlington office on the next business day and should arrive in 3 to 5 business days. Tracking appears in the receipt email once the package is scanned. Wrong address? Call (802) 555-0163 today, before it ships, and we will correct it at no cost.

### Signup variant, patient portal

> ## Your portal account is ready.
>
> You signed up with the email you just verified. Sign in to see upcoming appointments, pay a balance, and message the front desk. Messages sent through the portal are read during office hours and answered within one business day. If you forget your password, use the reset link on the sign-in page; we cannot see or recover your password for you.

### Confirmation states and measurement

This page works closely with the confirmation states covered in `../../patterns/confirmation-states.md` where that pattern file is present in the project, and with the checkout and form patterns that lead into it. Keep the wording consistent across all three surfaces: the inline success message, this page, and the email.

Measure the page by what it prevents and what it completes:

- Confirmation-checking contacts ("did my order go through?") in the seven days after launch, compared with the seven days before.
- Correction calls made on the same day as the conversion, when fixing an address or a time is still cheap, rather than a week later.
- Completion of the one useful next action, such as the health history form or the calendar add, without a reminder.
- Duplicate submissions. A clear page cuts them, because visitors stop resubmitting forms they were not sure had worked.

Do not measure this page by time on page. A visitor who reads the confirmation, saves the reference, and leaves in twenty seconds is the success case.

### Variants worth planning separately

- **Download or lead magnet:** Confirm the file, give the download again on the page (email delivery fails often enough that the page copy may be the only copy), and state the file format and size.
- **Quote or estimate request:** The next step is a person reviewing the request. State the review time, what the quote will include, and how long the price holds once sent.
- **Donation:** State the amount and frequency exactly as charged, give the tax receipt route, and make changing or stopping a recurring donation as visible as the confirmation itself.
- **Event registration:** The ticket or registration reference, the date and time with the time zone written out, the venue or joining link, and the refund or transfer deadline.

## Responsive behavior

- Confirmation heading: The reference number stays on its own line on mobile and remains selectable text, so the visitor can copy it into notes or a message. Never render a reference as an image.
- Next steps: A numbered list at every width. On desktop, do not convert the steps into a three-card row; cards imply the steps are parallel options, and these are a sequence.
- Contact route: The phone number is a tap-to-call link on mobile, with the office hours beside it, not on a separate line below the fold.
- Calendar and save actions: Buttons stack full width on mobile, primary action first. The add-to-calendar action matters more on the phone the visitor is holding than on desktop.
- Length: This page should fit in one or two mobile viewports. If the preparation content is long, link to it rather than printing it all here; the confirmation itself stays short.
- Email parity: The confirmation email follows the same order as the page (confirmation, next steps, help route), so a visitor reading both recognizes the second as a copy, not a new message to decode.

## Platform notes

- Shopify: The order status page is the thank you page, and Shopify controls most of it. Customize the additional scripts and settings that are offered, keep the order number prominent, and put preparation or setup content in the confirmation email where you control the full text. See `../../platforms/shopify/`.
- WordPress: Form plugins usually offer a redirect to a thank you page or an inline success message. Choose the redirect for anything with a reference number or next steps; inline messages are fine only for a newsletter field. Confirm the form plugin and the page agree on the reference format. See `../../platforms/wordpress/`.
- Webflow and Framer: Form success states are easy to style and easy to leave generic. Replace the default success text, and use a dedicated confirmation page for bookings or payments so the URL can carry the reference. See `../../platforms/webflow/` and `../../platforms/framer/`.
- Squarespace and Wix: Both allow a confirmation message and a redirect after form submission. Wix Stores and Squarespace Commerce send their own order confirmations; review them, because the default wording rarely matches the site's voice. See `../../platforms/squarespace/` and `../../platforms/wix/`.
- Next.js, Astro, Nuxt: Guard the route. A thank you page that renders full confirmation copy for anyone with the URL invites confusion and, for orders, leaks structure. Show specifics only with a valid reference or session, and mark the page noindex so it does not surface in search results. See `../../platforms/nextjs/`, `../../platforms/astro/`, and `../../platforms/nuxt/`.

### Personalization, with restraint

Use the details the visitor just supplied: their name, the item or service, the chosen date, the reference. That is what makes the confirmation feel like a receipt rather than a landing page. Observe three limits:

- Show only details the visitor needs to verify. A confirmation page is not the place to echo a full address, a full payment summary, or health details back onto a screen that may be shared.
- If personalization data is missing (a refreshed page, an expired session), fall back to a plain confirmation with the contact route intact. Never show an empty greeting or another visitor's details.
- Keep the tone level. A confirmed dentist appointment and a paid invoice do not need exclamation marks; a first order from a small shop can carry a little warmth, in the business's own words, in one line at most.

## Failure mode

The generic version says thanks in large type, shows a green checkmark, and then immediately asks for more: a review, a referral, a follow, a newsletter signup, and a related product. The visitor still does not know whether the payment went through, when anything will happen, or who to call. Support then gets the "just checking" emails this page existed to prevent.

The fix: answer the only two questions the visitor has, with a reference and a timeframe, and stop. Measure success by the drop in confirmation-checking contacts after the page is rewritten. That number, not clicks on the cross-sell, is what this page is for.
