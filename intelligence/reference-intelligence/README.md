# Reference intelligence

Reference intelligence turns "sites the client likes" into evidence a design can be built on. It produces one structured design intelligence report per reference site. It observes and measures. It never recommends; recommendations belong to [design synthesis](../design-synthesis/README.md).

This system extends the fifteen-dimension worksheet in [`core/reference-analysis.md`](../../core/reference-analysis.md). That worksheet is the quick instrument. This one is the full protocol, used when a project has budget for real analysis, when references disagree sharply, or when the category is crowded and the differences that matter are small.

## Step 1: Select and intake the references

- Take two to five references from the client, plus one anti-reference: a site in the category the client dislikes, with the reasons recorded. The anti-reference defines the floor.
- For each reference, record in the report header: URL, business, why the client named it, which part they specifically like (a page, a behavior, a feel), and the date of analysis. Sites change; an undated report quietly expires.
- Add at most one reference of your own, chosen to fill a gap the client's set misses (for example, all their picks are desktop showpieces and none handles mobile well). Label it as analyst-added.
- Reject references you cannot actually open and inspect. Work from the live site or from captures the client supplied, and say which. Never analyze a site from reputation.

## Step 2: Capture screenshots

Screenshots are the raw material. Analysis from memory of a site is fiction.

**What to capture, per reference:**

- Homepage, full page and above the fold as separate captures
- One primary conversion page (product, booking, menu, pricing, whichever the business lives on)
- One content page (story, article, about)
- The navigation in its open state, desktop and mobile
- One form or checkout step, if the business transacts online
- Footer, if not included in the full-page capture

**At which widths:** 1440 px (desktop), 768 px (tablet), and 390 px (mobile) for the homepage and the conversion page. Above-the-fold captures at 1440 and 390 for every page. The [screenshot capture tool](../../tools/screenshot-capture/README.md) automates the standard set.

**Annotation rules:**

- Annotate copies, never the only capture.
- Mark: the fold line, the primary action, the largest type on the page, grid edges where visible, and anything that moves.
- Write the annotation as a measurement or a fact ("headline is 64 px, two lines, left aligned"), not an opinion ("nice big headline").

## Step 3: Compare desktop and mobile

For each reference, answer in the report:

- Is the mobile site the desktop site stacked, or a genuinely different composition? Name what changes besides order: type size, imagery, navigation model, which sections disappear.
- Does the primary action survive on mobile, in the same prominence, reachable with a thumb?
- What is lost on mobile, and does the loss look deliberate (a considered cut) or accidental (an overflow, a buried form)?
- Where do the breakpoints fall, and does the layout pass through an awkward in-between state at tablet width?

Record the verdict as one of: composed for mobile, adapted, or merely stacked. Most sites are stacked. A reference that is composed is worth extra attention in synthesis.

## Step 4: Identify typography

- Name the families. Use the page source, computed styles, or a font identification tool; confirm, do not guess from appearance. Record foundry and whether the face is commercial, open source, or system.
- Record roles: display, text, utility. Note where one family does everything and where roles split.
- Measure: body size, headline-to-body ratio, line height per role, letter-spacing habits, weights actually loaded versus weights actually used.
- Characterize the pairing's contrast: era, construction, weight, or none. "None" is a finding; it usually means the site has one good face and no pairing decision.
- Note loading behavior: flash of fallback text, layout shift on swap, number of weights requested. The [reference analyzer tool](../../tools/reference-analyzer/README.md) extracts computed type and color data from a rendered page.

## Step 5: Extract color

- Sample the rendered page, not the stylesheet alone. Record the dominant surface color, the primary text color, the accent, and semantic colors, as hex values.
- Estimate proportions: which color owns roughly 60 percent of a typical viewport, which owns 30, which owns 10. Proportions are the palette; a swatch list without proportions describes every site and none.
- Record where the accent is allowed to appear and where it never does. Restriction is the design decision; the hue is the easy part.
- Record how much color arrives through photography versus through interface elements.
- Check text contrast on the main combinations and note any failures. A reference may be beautiful and still fail; the report says so.

## Step 6: Analyze layout and grid

- Container width and how it is reached (fixed max, fluid, full bleed).
- Column count where a grid is visible, gutter character (tight, even, wide), and whether sections share one grid or each invents its own.
- Alignment temperament: strict left, centered display, broken or overlapping, mixed with a pattern.
- Density: elements per viewport on the homepage, and whether density is even or deliberately varied.
- The spacing rhythm: measure three section paddings. If they share a base unit, name it. If they do not, say so; improvisation is a finding too.

## Step 7: Break down section by section

For the homepage and the conversion page, list every section in order:

| # | Section | Question it answers | Lead element | Approx. height (vh) |
|---|---|---|---|---|
| 1 | | | | |

Then record: the order questions are answered in, which section carries the primary action, which sections could be deleted without loss, and any section doing two jobs at once. The section map is the single most reusable artifact in the report; synthesis works from it directly.

## Step 8: Analyze navigation

- Primary items, their exact labels, and their order. Labels are content decisions; quote them.
- Depth: how many clicks to the money page, to contact details, to the most buried page you can find.
- What is promoted to a button, what stays a link, and what is missing entirely (no phone number in the header is a decision).
- Current-section indication, sticky behavior, mobile pattern (drawer, full screen, bottom bar), and how depth is handled on mobile.
- Footer navigation: what it repeats, what it adds, where the legal and trust content sits.

## Step 9: Analyze image and illustration style

- Subject rules: product, people, place, process. Staged or found. Faces visible or not.
- Aspect ratios and crop logic per context (hero, card, gallery). Consistent or improvised.
- Color treatment: one grade across the site, per-section treatments, or none detectable.
- The photography-to-illustration-to-graphic ratio, and where each medium is used.
- Captions: present or absent, and whether they carry facts or decoration.
- Stock detection: flag any image you believe is stock, and say why (lighting, models, generic setting). A reference using stock well is different from one using it by default.

## Step 10: Observe animation and interaction

- Inventory what moves: page load, scroll, hover, menu open, form feedback, page transitions. For each, record trigger, duration character (instant, brisk, slow), and whether it explains a state change or decorates.
- Note scroll behavior: parallax, reveal-on-scroll, sticky elements, progress indicators.
- Test the interactions, do not just watch them: keyboard through the menu, submit the form empty, open every accordion. Record anything broken or unreachable. A reference's bugs are data; synthesis needs to know which admired behaviors are actually fragile.
- Record reduced-motion handling: disable motion in the browser and reload. Note what still moves.

## Step 11: Judge strengths and weaknesses

- Three strengths, each stated as a mechanism, not a compliment. "The menu is set as plain text, which makes a daily-changing offer feel honest and costs nothing to update" is a strength. "Great design" is not.
- Three weaknesses, each with its cost to the visitor or the business: the buried phone number, the 9-weight font load, the mobile checkout that hides its total.
- One verdict: what this reference is the best teacher of, in the whole set. Synthesis will use exactly this to assign it a dimension.

## Step 12: Extract reusable characteristics

Close the report with the transferable list:

- Mechanisms that would work for another business in another category (an index used as a hero, a dateline on a daily list).
- Mechanisms that only work for this business (a founder's portrait as the entire brand) and must not be borrowed.
- Numbers worth carrying forward: the type ratio, the spacing base, the accent proportion.

## Output and filing

- One report per reference, written on the [report template](report-template.md), filed in the project folder. A filled example is in [worked-example.md](worked-example.md).
- Reports feed [design synthesis](../design-synthesis/README.md). Synthesis may not cite a claim that is not in a report.
- The full checklist for a completed analysis: captures at three widths, type identified and measured, colors sampled with proportions, grid described, section map complete, navigation quoted, imagery classified, interactions tested by hand, three strengths and three weaknesses, transferable list written. Missing items are marked missing in the report, never silently skipped.

## Analysis checklist

- [ ] Reference intaked with client reasons and analysis date
- [ ] Screenshots captured at 1440, 768, and 390, annotated copies made
- [ ] Desktop and mobile compared, verdict recorded
- [ ] Typography identified, measured, pairing contrast named
- [ ] Colors extracted with proportions and accent rules
- [ ] Layout and grid measured, spacing rhythm named
- [ ] Section-by-section map complete for homepage and conversion page
- [ ] Navigation labels quoted, depth counted
- [ ] Image and illustration style classified, stock flagged
- [ ] Interactions tested by hand, reduced motion checked
- [ ] Three strengths and three weaknesses, stated as mechanisms
- [ ] Reusable characteristics extracted, non-transferable ones marked
