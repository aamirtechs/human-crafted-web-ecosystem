# Content checklist

Review of the words on the finished site, done by reading them, ideally aloud. Run this in Phase 12 on the real copy in the real layouts, not on a draft document. Aligned with the content failure modes in `core/anti-ai-slop.md`; items here are the checkable form of those failures.

Record results in the project QA record (`qa-record.md`). Quote the offending line against any Fail. A Fail that says "some headlines feel generic" without the headline quoted was not reviewed.

## Headline specificity

- [ ] Every headline on every launch page contains at least one of: a fact, a promise, a number, a name, or a point of view.
- [ ] The homepage headline names the business, its place, its product, or its difference. It cannot be moved to a competitor's homepage without editing.
- [ ] No headline says what every business in the category says. Test: search the headline phrase; if competitors use near-identical words, rewrite it.
- [ ] Subheadings add information. None merely restates the heading above it in softer words.
- [ ] Section headings describe what is in the section, in the brand's words, not in category jargon ("Our process" fails where "How we dispatch your truck" passes).
- [ ] Error pages, empty states, and confirmation pages have real copy written for this business, not platform defaults left untouched where the platform allows changing them.

## Banned phrases and filler

- [ ] Zero occurrences of the banned list from `core/anti-ai-slop.md`: elevate, empower, leverage, unlock, seamless, cutting-edge, revolutionize, "in today's fast-paced world", "welcome to our website", "quality you can trust", "solutions for your needs". `scripts/check_all.py` scans for these; the reviewer also reads the copy once through for phrases that do the same job with different words.
- [ ] No em dashes in the copy, unless the brand voice in the intake explicitly calls for them and the decision log records it.
- [ ] No sentence exists only to fill space. Read each paragraph and ask what the visitor learns; a paragraph that teaches nothing is deleted, not softened.
- [ ] No doubled claims: the same promise stated twice in adjacent sections with different wording counts as filler in both places. Keep the stronger one.
- [ ] Calls to action name the action and, where it helps, the outcome. "Submit" and "Click here" fail.

## Voice consistency

- [ ] The voice matches the intake: a visitor reading the About page and the checkout page would say they came from the same business.
- [ ] Person and address are consistent (we/you, formal/familiar) across all pages, including form labels and error messages.
- [ ] Terminology is consistent: the same service, product, or role has one name across the site. Make a list of key terms and check each page against it.
- [ ] Sentence rhythm varies. Read a full page aloud; stretches of same-length, same-shape sentences get rewritten.
- [ ] Humor, slang, and technical terms, where used, are the ones this business would use with a customer, at the frequency it would use them.
- [ ] Microcopy is written, not defaulted: button labels, field hints, validation messages, and footer lines all sound like the brand.

## Proof and sourcing

- [ ] Every statistic on the site has a source the client can produce on request, recorded in the project folder next to the copy it supports.
- [ ] Every testimonial names a real person, and where possible their role, company, or place. Anonymous praise ("Great service! - Happy Customer") is removed.
- [ ] Awards, certifications, and memberships shown are current and verifiable, with dates where the claim depends on them.
- [ ] Client and partner logos shown are ones the business actually works with, with permission where the platform or the relationship requires it.
- [ ] Numbers are as precise as the source allows. A rounded number presented as exact, or an exact number with no source, both fail.
- [ ] Prices, opening hours, addresses, and phone numbers match the client's current real values, checked against a source the client provided, not copied from an old site without asking.

## Rhythm and readability

- [ ] Paragraphs are short enough to scan on a phone. Any paragraph over five lines at mobile width is split or cut.
- [ ] Lists are used where items are genuinely parallel, and prose where they are not. No list of three items where one item is a full sentence and the others are fragments.
- [ ] Each page can be understood by reading only its headings in order. The heading sequence tells the page's story.
- [ ] Jargon is defined or removed on first use for the audience named in the intake.
- [ ] The longest real content fits the design: names, addresses, product titles, and menu items at their real lengths, not trimmed to make the layout behave (see `docs/troubleshooting.md` on demo content lengths).

## Final read

- [ ] One full read-aloud pass of the homepage and the highest-traffic page, start to finish, with no stops. Anything that made you stumble, cringe, or reread is rewritten and read again.
