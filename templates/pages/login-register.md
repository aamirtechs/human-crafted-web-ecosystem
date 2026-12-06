# Login and register page

## The job

The login and register page gets a returning user back into their account, and a new user into a created account, with the least typing and the clearest recovery route when credentials fail.

Visitor question: "How do I get into my account, and what do I do if my password or email does not work?"

Related patterns: `../../patterns/forms-validation.md` for inline errors and password rules, `../../patterns/empty-states.md` for first sign in with no data yet. Keep login and register as separate modes on one route, or as two routes that share one layout. Do not force a choice before the visitor knows which they need.

## Structure

### 1. Mode heading and switch

Purpose: State plainly whether this screen signs in or creates an account, and make switching cost one click.

What belongs in it: A heading that is a verb phrase: Sign in to Ledgerline, or Create your Ledgerline account. One link to the other mode. No marketing headline, no product pitch above the form.

What can be cut or merged: On a tool where most visitors are returning users, the register link can be a single line under the form. Never hide it entirely because a sales process creates accounts elsewhere.

### 2. Sign in form

Purpose: Accept the credentials the account was created with, and nothing else.

What belongs in it: Email address, password with a show and hide toggle, a Sign in button, and a Forgot password link beside the password field, not buried in a footer. Remember me only if the product has a real session length decision behind it.

What can be cut or merged: Username can be cut when email is the identifier, which is most cases. Asking for both email and username on one form doubles failure with no benefit.

### 3. Register form

Purpose: Collect the minimum needed to create a usable, recoverable account.

What belongs in it: Full name or business name as the product needs it, work email, password with rules stated before typing, and any single field the product cannot function without, such as a business name for invoicing. Terms and privacy acceptance where the law or the product requires it, as an unticked checkbox or a clear statement beside the button.

What can be cut or merged: Job title, company size, phone number, and how did you hear about us do not belong in registration. Collect them later, in context, or not at all. Every extra field costs completed registrations.

### 4. Password rules and strength

Purpose: Prevent a password the system will reject after submission, and avoid rules that produce weak habits.

What belongs in it: Rules written as a short list beside the field, checked live as the visitor types: minimum length, and any other real requirement. A strength indicator only if it reflects those rules. State whether a password manager generated password will be accepted, which means allowing paste.

What can be cut or merged: Cut symbol and number theatre if the system does not require it. A long password the visitor can remember or store beats a short complex one they reset every month. Never block paste in password fields.

### 5. Social and single sign on options

Purpose: Offer a faster route for visitors whose account is tied to an identity provider.

What belongs in it: Buttons for the providers the product actually supports, labelled "Continue with Google" or "Continue with Microsoft", placed above or below the email form with a clear divider. The provider used at registration should be shown on later sign ins where the product can detect it.

What can be cut or merged: Cut social sign in entirely if the audience works in environments that block it, such as many school and council networks. One working email route beats three broken buttons.

### 6. Error and recovery states

Purpose: Turn a failed sign in into a next step instead of a dead end.

What belongs in it: A single error that does not reveal whether the email or the password was wrong, a password reset route that works from the error itself, an account locked message with the wait time and the support route, and a verification pending message for new accounts that need email confirmation. Detail is in `../../patterns/forms-validation.md`.

What can be cut or merged: Nothing here can be cut. Vague errors and missing reset routes are the main support load for most small products, and they are a design problem, not a user problem.

### 7. Email verification

Purpose: Confirm the new account owns the email it registered with, without trapping the user outside the product.

What belongs in it: A screen that names the address the email was sent to, a resend button with a stated wait between resends, a change email option, and what the user can do before verifying, if anything.

What can be cut or merged: If the product does not verify email, cut this section and say why in the decision log. Do not add verification as a ritual if no feature depends on a confirmed address.

### 8. Context and return destination

Purpose: Send the signed in user back to what they came for.

What belongs in it: Preservation of the destination the visitor was heading to, such as a specific invoice or settings page, with a safe fallback to the dashboard in `dashboard.md`. A short note on register when the visitor arrived from an invitation, naming who invited them and to what.

What can be cut or merged: Never redirect a newly registered user to a marketing page. The next step is the product's first useful action, named on the confirmation state.

### 9. Help and trust footer

Purpose: Give a stuck visitor a human route and state how credentials are handled.

What belongs in it: Support email or help centre link, a link to the privacy policy, and one factual line on security practice if the product holds sensitive data, such as financial records. No badge walls.

What can be cut or merged: Keep this to two or three lines. A long trust section on a login page reads as protesting too much and pushes the form down the screen.

## Example content

Business: Ledgerline, a SaaS invoicing tool for freelancers and small firms. Prices in US dollars where shown.

### Sign in

Heading: Sign in to Ledgerline

Field: Work email. Example entered value: priya@northfieldstudio.com

Field: Password. Link beside label: Forgot your password?

Button: Sign in

Below the form: New to Ledgerline? Create an account. Your first invoice is free to send. Plans start at $12.00 per month after that.

Divider: or

Buttons: Continue with Google. Continue with Microsoft.

Error state, shown above the form: We could not sign you in with that email and password. Check both and try again, or reset your password. If you signed up with Google, use Continue with Google above.

Locked state: This account is locked after 5 failed attempts. Try again in 30 minutes, or reset your password to sign in now. Still stuck? Email support@ledgerline.example from the account email.

### Register

Heading: Create your Ledgerline account

Subline: Set up takes about 2 minutes. You can send your first invoice today, and you do not need a card to start the 14 day trial.

Field: Your full name. Helper: This appears as the sender on invoice emails until you change it in Settings.

Field: Business name. Helper: This appears at the top of your invoices. Example: Northfield Studio LLC.

Field: Work email. Helper: We send your sign in confirmations and payment notices here.

Field: Password. Rules listed beside the field:

- At least 12 characters
- Not a password you use on another important account, if you can avoid it
- Paste is allowed. Password managers work here.

Live check example: 12 characters: met. One more rule to meet is shown only while a rule is actually unmet.

Checkbox, unticked: Email me product updates and invoicing tips, about once a month.

Statement beside button: By creating an account you agree to the Terms of Service and Privacy Policy, linked here in full.

Button: Create account and start trial

Under the button: 14 day trial on the Studio plan. No card required. After the trial, $19.00 per month, or stay on the free plan with 3 active clients.

### Password reset flow copy

Heading: Reset your password

Body: Enter the email you use for Ledgerline. If an account matches, we will send a reset link within a few minutes. The link works for 60 minutes and can be used once.

Button: Send reset link

Confirmation: If an account uses that email, a reset link is on its way. Check spam if you do not see it in 10 minutes. The link expires at 4:42 PM your local time.

### Verification state

Heading: Confirm your email to finish

Body: We sent a confirmation link to priya@northfieldstudio.com. Open it to activate Northfield Studio LLC and go to your dashboard. You can explore Ledgerline before confirming, but you cannot send an invoice to a client until the address is confirmed.

Buttons: Resend confirmation email (available again in 60 seconds). Change email address.

Invitation variant: Maya Chen invited you to join Northfield Studio LLC on Ledgerline as an Accountant. Create your account to accept. You will see only that business after you sign in.

## Responsive behavior

- Form width: The form column stays narrow on desktop, about 400 to 440 px, centred or left aligned in a split layout. On mobile it is full width with 20 to 24 px side padding. Never stretch fields to a full desktop viewport.
- Split layouts: If the desktop design uses a two column layout with product information on one side, that side is hidden or reduced to the heading and one line on mobile. The form always comes first in reading and tab order.
- Show password toggle: At least 44 px target, labelled Show or Hide in text, not an eye icon alone. It must not submit the form when tapped.
- Social buttons: Full width and stacked on mobile, in the same order as desktop, above the email form if they are the main route for this audience, below it if they are not.
- Error summary: Appears at the top of the form and receives focus on submit. On mobile it must not push the failing field so far down that the connection between error and field is lost. Repeat the message inline at the field as well.
- Keyboard and autofill: Email fields use the email input type, password fields use current password or new password correctly, so password managers and mobile autofill offer the right credential. Test this on a real phone, not only in a desktop browser.

## Platform notes

- Hosted SaaS and custom builds on Next.js, Nuxt, or similar: The team owns this page and also owns session handling, reset tokens, and lockout policy. Those are security decisions, not copy decisions, and need an owner named in the project notes. See `../../platforms/nextjs/README.md` and `../../platforms/nuxt/README.md`.
- WordPress: Login and registration may come from WordPress itself, WooCommerce, or a membership plugin, and each has a different form and reset flow. Decide which system owns the account before designing, or users end up with two passwords. See `../../platforms/wordpress/README.md`.
- Shopify: Customer accounts are Shopify's system. The store controls the invitation and activation emails within limits, not the core sign in mechanics. New customer accounts and classic accounts behave differently, so write copy for the one the store actually uses. See `../../platforms/shopify/README.md`.
- Webflow, Framer, Wix, and Squarespace: Membership and user account features are platform features with fixed flows. Design the surrounding pages and the email wording where editable, and test the reset flow as a user, because that is where these systems most often confuse people. See `../../platforms/webflow/README.md`, `../../platforms/framer/README.md`, `../../platforms/wix/README.md`, and `../../platforms/squarespace/README.md`.
- Astro and plain HTML sites: A static site has no accounts of its own. Login belongs to the connected service, such as a booking or billing provider, and the page should hand off to it clearly rather than imitate a sign in form. See `../../platforms/astro/README.md` and `../../platforms/vanilla/README.md`.

## Failure mode

The generic version splits the screen with a gradient panel and a smiling stock photograph, hides Forgot password in small grey text, states password rules only after the first failed submit, and gives the error "Invalid credentials" with no next step. Registration asks for a phone number, company size, and a marketing consent bundled into the terms checkbox. It looks finished and it fails real people daily.

The fix is to treat this page as a recovery system with a form attached. Rules before typing. Reset one click from the error. One honest error message that protects the account without blaming the user. The minimum fields to create the account, and everything else asked later, in the product, when the reason for asking is obvious to the person answering.
