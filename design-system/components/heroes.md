# Heroes

## Purpose

The hero is the top of the homepage (and, in reduced form, of landing and category pages). It has three jobs, in this order: say what this is, establish the site's identity, and offer the primary action. It is the most imitated and least examined element in web design. The centered headline over a gradient with two buttons and a floating product screenshot is one legitimate structure among nine, and it is chosen by default so often that choosing it deliberately now requires a reason.

Every hero decision is traced to the reference synthesis (Phase 3) and the direction statement (Phase 4). The decision log records which structure was chosen, from which reference or brand fact, and which structures were rejected.

## Shared anatomy

Whatever the structure, a hero contains most of:

- **The claim.** A headline stating a fact, a promise, a name, or a point of view specific to this business. It is written from the intake facts, not from a category template.
- **Supporting line.** One sentence that sharpens the claim: who it is for, since when, at what scale, in what place.
- **Primary action.** One button or link. A secondary action exists only when there are two genuinely different visitor intents (buy versus book a consultation), not to fill a row.
- **Evidence.** Something real within or directly below the hero: the product, the place, the work, the numbers, the index of what is offered. A hero with no evidence is an assertion.
- **The fold line.** What shows before scrolling is composed, not accidental: the next section's heading or first element should peek on common viewport heights, signaling the page continues.

## The nine structures

### 1. Editorial split

Text on one side, image or media on the other, in an asymmetric split (7/5 or 8/4; 50/50 only when symmetry is the point). The text side carries kicker, claim, support, and action; the media side carries one strong image with provenance.

- **Use when:** the business has both a story and a face: a maker, a place, a flagship product. The default recommendation for most service and craft businesses.
- **Watch for:** the split becoming the site's only move. Alternate direction at most twice per page (see `content-sections.md`), and vary the media treatment.

### 2. Full-bleed image

One photograph fills the hero; the claim sits on it or in a solid panel at its edge. The image is the business's real place, product, or work, shot or chosen for this position.

- **Use when:** the visual reality is the argument: a hotel's view, a restaurant's room, a landscape a tour sells.
- **Watch for:** text legibility. Text sits on a solid panel or a part of the image with verified contrast, never on a hopeful darkening gradient over an unpredictable photograph. Stock scenery that could be any business in the category fails the swap test on sight.

### 3. Typographic poster

No image. The claim is set very large in the display face, with the supporting line and action composed around it, using the type scale's top end and the project's full typographic character (condensed, italic, mixed case, oversized numerals).

- **Use when:** the brand's voice is its asset: publishers, studios, consultancies, events, a business whose name and claim are strong enough to carry a page.
- **Watch for:** it exposes weak copy mercilessly. If the claim is generic, the poster advertises the genericness at 90 px. Write the headline first; if it does not hold up large, choose another structure.

### 4. Product stage

The product itself, large and centered or offset, on a plain or lightly treated ground, with the claim and action beside or below it. Pricing or a key specification may appear in the hero when price is the visitor's first question.

- **Use when:** one product or a flagship item is the business: a single SKU brand, a book, a machine, an app with a physical or clearly renderable form.
- **Watch for:** the floating-screenshot cliché. A device frame tilted in space over a gradient is the SaaS template's signature. Stage the product straight, at a believable angle, with a shadow that obeys the shadow tokens, or show it in use.

### 5. Search-led

A search field is the hero's main element, with the claim reduced to a line above it and popular or suggested searches below. The page's job is lookup, and the hero says so.

- **Use when:** the visitor arrives with a specific item in mind: directories, marketplaces, parts catalogs, property and job listings, documentation.
- **Watch for:** the search must actually work well, with useful suggestions and a results page that honors the promise. A decorative search box over a weak search is worse than none. Placeholder text inside the field gives a real example query, not "Search...".

### 6. Story-led

The hero opens a narrative: a dated entry, a first-person line, a scene ("At 5 AM the ovens come on"), with media that continues the story below the fold. The primary action may be reading on rather than buying.

- **Use when:** the business's history or process is the differentiator: heritage brands, makers, farms, family businesses, nonprofits with a founding story.
- **Watch for:** the story must be true and specific. Manufactured heritage is fake specificity, a content failure under `core/anti-ai-slop.md`. Dates, names, and places, or choose a different structure.

### 7. Index-led

The hero is the catalog itself: a list or grid of what is currently offered (this week's roasts, available rooms, open roles, current stock) with prices or key facts, no banner image. The business treats its offer as its identity.

- **Use when:** the offer changes often and repeat visitors come to check it: roasters, bakeries, venues, galleries, job boards, seasonal retail.
- **Watch for:** the index needs real data discipline. A stale index hero is worse than a static one, so this structure requires an owner and an update habit, recorded at handover.

### 8. Video-led

A moving image carries the hero: a process, a place, a product in use. The claim and action sit in a fixed position over or beside it, and a poster frame stands in when video cannot play.

- **Use when:** motion genuinely demonstrates the value: a machine working, a technique, a space you move through. The video is shot for this purpose, muted, short, and looped cleanly.
- **Watch for:** autoplay rules, data weight, and `prefers-reduced-motion` (those users get the poster frame). A slow ambient video of nothing in particular is decoration with a bandwidth cost, and it fails the removal test.

### 9. Conversion form-led

The form is in the hero: a booking widget, a quote request, a reservation check, a signup. Claim and supporting line are compressed to make room, and the form follows `forms.md` in full.

- **Use when:** the visit has one transactional purpose and the business is known or the traffic is campaign-driven: appointment booking, reservations, quote-led trades, event registration.
- **Watch for:** the form asks only what the first step needs. A nine-field quote form in a hero converts worse than a three-field one with an honest promise of what happens next ("We reply within one working day with a fixed price").

## Variants and page types

- **Interior hero (page header).** A reduced band for inner pages: the page title, one supporting line, breadcrumbs where depth warrants. No image by default, no action unless the page has one job. Height is a fraction of the homepage hero; inner pages are for doing, not for staging.
- **Landing page hero.** Any of the nine structures, chosen by campaign intent, with the header reduced per `headers.md` minimal variant. The hero and the ad or link that sent the visitor must make the same promise in the same words.
- **Product and category heroes.** Product stage or index-led treatments at smaller scale, with the facts (price, availability) the visitor came for.

## States

Heroes are largely static, but three state concerns apply:

- **Loading:** media loads with its space reserved (aspect ratio boxes) so the claim never jumps. The headline and action render before the image; a hero that waits for a photograph to show its text has its priorities backwards. Use `font-display: swap` so the claim is readable in the fallback face.
- **Form states:** form-led heroes inherit every state from `forms.md`, including inline errors. An error in a hero form appears in the hero, not in a banner elsewhere.
- **Reduced motion:** video-led heroes show the poster; any animated element follows the motion tokens and their reduced-motion rule.

## Spacing and token usage

- Hero vertical padding: `section-lg` at the top for text-led structures on desktop, less where media defines the height. The hero is the one place `section-lg` is expected rather than exceptional.
- Headline size: `display` for typographic poster and story-led; `h1` for the rest. Two sizes on one site, chosen by structure, not by page importance mood.
- Claim measure: headlines are set to a measure of roughly 12 to 20 words per line grouping; in practice, compose the headline block at 20 to 30 characters per line for poster treatments and up to 60 for splits. The supporting line obeys the prose measure.
- The gap between claim, support, and action: `space-4` and `space-6` respectively. The action group is the last element and gets the most air above it.
- Full-bleed and video heroes: the container gutter still applies to the text block. Text touching the viewport edge is a defect, not a style.

## Accessibility requirements

- Exactly one `h1` per page, and it is the hero's claim (or the page title on interior pages). The kicker is not a heading.
- Text over media: contrast verified against the actual image area behind the text, at AA minimum, in the shipped crop for each breakpoint. If it cannot be verified, the text moves onto a solid panel.
- Video: no audio autoplay (muted only), pauseable where it does not loop under 5 seconds, poster frame with alt-appropriate treatment, and content available with video blocked entirely.
- The primary action is reachable by keyboard in the order it appears visually, and its focus ring is visible over imagery (the two-part `shadow-focus` token exists for this case).
- Search-led and form-led heroes follow the labeling and error rules of `forms.md`; a hero is not an exemption.

## Anti-patterns

- **The default hero.** Centered claim, gradient wash, two buttons, floating dashboard screenshot, chosen without a reference or a reason. It is the average of a million landing pages and it converts a specific business into an anonymous one.
- **A headline that fits any business.** "Solutions that grow with you." Swap the logo and nothing changes: fail, per the swap test. The claim names the trade, the place, the product, or the promise.
- **Two competing primary actions** ("Start free trial" and "Book a demo" at equal weight). The visitor's intent may fork; the hero's emphasis may not.
- **A hero taller than the content deserves,** pushing every real fact below a long scroll because full-viewport heroes are fashionable. Height follows content; 100vh is a decision, not a default.
- **Carousel heroes.** Three claims rotating on a timer, each seen by a fraction of visitors, none of them chosen. Pick the claim the business most needs to make.
- **Badge rows and star ratings pasted under the action** ("Rated 4.9, trusted by 10,000+") with no source. Evidence is real or absent.
- **The scroll indicator.** A bouncing chevron or mouse icon begging the visitor to scroll. If the composition is right, the peeking next section does this job.
