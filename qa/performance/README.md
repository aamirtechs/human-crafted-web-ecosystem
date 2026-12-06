# Performance QA

Performance is measured, not estimated. The tool is Lighthouse, run against the staging build (or the production build on the staging URL, never against a local dev server with its unminified assets and debug tooling). This document sets the budgets, the adjustments by site category, the fix order when a budget fails, and the record format. It extends the performance section of [qa/technical-checklist.md](../technical-checklist.md) with a full procedure; the checklist items remain the summary that appears in the QA record's counts.

Budgets are defaults. A project may tighten any budget in its decision log. It may loosen one only with a written reason recorded there, following the rule in `qa/technical-checklist.md`, and the loosened budget is then the one the project is judged against. A budget discovered to be inconvenient during Phase 12 is not loosened during Phase 12.

## Core Web Vitals targets

Measured at the 75th percentile where field data exists, and as lab targets on launch, since a new site has no field data yet. The thresholds are Google's published "good" boundaries, and this repo treats "good" as the pass line, not as an aspiration:

| Metric | Pass | Needs work (conditional) | Fail |
| --- | --- | --- | --- |
| Largest Contentful Paint (LCP) | 2.5 s or under | over 2.5 s, up to 4.0 s | over 4.0 s |
| Interaction to Next Paint (INP) | 200 ms or under | over 200 ms, up to 500 ms | over 500 ms |
| Cumulative Layout Shift (CLS) | 0.1 or under | over 0.1, up to 0.25 | over 0.25 |

How the bands are applied:

- **Pass band on all three metrics: the page passes.**
- **Conditional on any metric: the page does not pass yet.** The cause is found and fixed in Phase 13 and the page is re-measured. Conditional results are recorded with their numbers; they are not rounded into passes.
- **Fail on any metric: the page fails**, and the fix order below is worked before anything cosmetic is touched.

INP is a field metric by nature; Lighthouse lab runs report Total Blocking Time (TBT) as its lab proxy. In lab, treat TBT of 200 ms or under as the corresponding pass line, and record both the lab TBT and, after launch, the field INP when it becomes available. CLS in the lab is measured on load only; layout shift that happens on scroll or interaction (late-loading embeds, injected banners) is checked by loading the page, scrolling the full length slowly, and interacting with the primary controls while watching for movement, and is recorded as a manual CLS note.

## How Lighthouse is run

Consistency matters more than any single score, because Lighthouse results vary between runs.

1. Run against the staging URL in an up-to-date Chrome, using the Lighthouse CLI (`lighthouse <url>` from the `lighthouse` npm package) or the DevTools panel. Use the mobile emulation and the default throttling for the primary verdict: most visitors are on phones and mid-range connections, and a desktop score hides their experience.
2. Test the homepage, the heaviest page type (the one with the most media or the most scripting), and one page from each remaining page type. Page types share templates, so a template-level problem appears on every instance; finding it on one instance is enough to fail the type.
3. Run each page three times and record the median run's numbers. A single run is an anecdote. If the three runs disagree wildly (LCP spread over 1 s), the staging environment is unstable; fix that first and say so in the record.
4. Record the category scores as well as the vitals: Performance, Accessibility (a cross-check on [qa/accessibility/README.md](../accessibility/README.md), not a substitute for it), Best Practices, and SEO. This repo's floor for the non-performance categories on launch pages is 90. A category below 90 is investigated and the finding recorded, even when the vitals pass.
5. Record the lab conditions with the results: tool version, device emulation, throttling, date, and URL tested. Numbers without conditions cannot be compared later.

## Page weight and asset budgets

Vitals measure outcomes; budgets constrain inputs, and inputs are what a builder controls directly.

| Budget | Default limit |
| --- | --- |
| Total page weight, homepage, first load | 2 MB or under, all assets included |
| Total page weight, interior pages | 1.5 MB or under |
| Hero or LCP image | 200 KB or under at its served size |
| Any single image | 300 KB or under, unless it is a deliberate full-screen feature image with a recorded reason |
| JavaScript, compressed, per page | 300 KB or under |
| Web fonts, total per page | 100 KB or under, at most two families, limited weights, `font-display: swap` |
| Third-party scripts | Each one listed in the QA record with its purpose; no render-blocking third party that is not essential at launch |

Images are served at the sizes they display at, in WebP or AVIF where the platform supports them, with width and height declared so layout does not shift. Asset preparation follows [intelligence/asset-intelligence/README.md](../../intelligence/asset-intelligence/README.md); performance QA verifies the result on the rendered pages rather than trusting the asset folder.

## Budget adjustments by category

Categories differ in what visitors come for, and the budgets bend where the content genuinely earns it. The adjustments below are the allowed range; anything beyond them needs the decision-log reason described above.

**Media-heavy portfolio or photography site.** The images are the product, and visitors arrive expecting to look at them.

- Homepage weight may rise to 5 MB, provided the LCP image itself still meets its 200 KB served budget (a fast first impression, then progressive richness below the fold and on interaction).
- LCP pass line stays 2.5 s. A portfolio does not get a slower first paint; it gets heavier pages below the fold. Lazy loading below the fold is mandatory, not optional, at this weight.
- Gallery pages may carry more total weight, loaded progressively as the visitor scrolls or pages, never all up front.
- CLS and INP lines do not move. Heavy is allowed; janky is not.

**SaaS marketing site.** The page's job is a fast, credible read and a click.

- Tighten: homepage weight 1.5 MB or under, LCP 2.0 s target, JavaScript 200 KB or under per page. Marketing pages accumulate analytics, chat, and embed scripts; every third party is justified in the record or removed.
- Animation libraries and video heroes are charged against the budget at full weight. A video hero that breaks the LCP line is replaced with a poster image and a click-to-play, not negotiated with.
- INP matters most here: interactive demos, pricing toggles, and calculators on the page must respond within the 200 ms line on a mid-range phone.

**Ecommerce.** Product and category pages are the money pages and are measured as their own type.

- Product page LCP is the product image: it meets the 200 KB served budget at desktop size and less on mobile, with a correctly sized variant per breakpoint (see [qa/responsive-testing/README.md](../responsive-testing/README.md)).
- Category and listing pages: image weight is budgeted per visible row, not per page, because the full catalog rendered at once is the usual failure. Pagination or lazy loading keeps first load inside the interior-page budget.
- Checkout steps get the strictest reading: any third-party script on checkout is listed, justified, and its removal cost known.

**Local business and services site.** Mostly text, images of the place and the work, a map, and a call button.

- The default budgets apply unchanged, and a site in this category that misses them has no content excuse: the fix order below will find the cause, usually an unoptimized hero photo or a map embed loading eagerly.
- Map and social embeds load on interaction or on scroll into view, never at first paint.

## What to fix first when a budget fails

Work in this order. It is ordered by typical impact per hour of effort, and by the rule that you fix causes before symptoms:

1. **The LCP element.** Identify it in the Lighthouse report. Nine times in ten it is an image or a headline waiting on a font. Serve the image at its display size in a modern format, declare its dimensions, load it eagerly with high priority, and stop lazy-loading the one image the page is waiting for. If text is the LCP element, fix font loading (subset, preload the one weight used above the fold, `font-display: swap`) before touching anything else.
2. **Render-blocking resources.** Stylesheets and scripts that delay first paint: defer or async what is not needed for the first viewport, inline the critical CSS where the platform supports it, remove what is not needed at all.
3. **Image weight across the page.** Recompress, resize to display dimensions, convert formats. Sort images by served size and fix from the largest down; the top three usually hold most of the weight.
4. **Unused and heavy JavaScript.** Framework payload shipped to pages that use a fraction of it, libraries loaded for one widget, duplicate libraries. Remove, split by page or route where the platform supports it, or replace the heavy dependency with the small one that does the same job.
5. **Layout shift sources.** Missing image dimensions, late-injected banners and embeds without reserved space, web fonts swapping without size adjustment. Reserve the space; CLS fixes are almost always space reservations.
6. **Third parties.** Chat widgets, analytics stacks, social embeds, A/B tools. Each surviving one is essential, loaded late or on interaction, and recorded. Removing one third party often fixes more than an afternoon of micro-optimization.
7. **Server and platform response.** Only now look at time to first byte: caching settings, the platform's performance features, image CDN configuration. A slow server under an optimized page is a platform problem (see [platforms/validation/README.md](../../platforms/validation/README.md)); an unoptimized page on a fast server is a build problem, and the order above keeps the two from being confused.

Re-measure after each step, not after all of them. The record should show which step moved which number, because that knowledge is the project's performance memory for the next site.

## Recording results

Append to the project's `qa-record.md`:

```markdown
## Performance run
- Date:
- Tool: Lighthouse (version), mobile emulation, default throttling
- Environment: staging URL, build or commit

| Page | LCP | INP (lab TBT) | CLS | Perf score | Weight | Verdict |
| --- | --- | --- | --- | --- | --- | --- |
| home | 1.9 s | 120 ms | 0.02 | 94 | 1.4 MB | Pass |
| product | 3.1 s | 180 ms | 0.05 | 81 | 2.6 MB | Conditional: LCP image oversized, to Phase 13 |

- Category scores below 90: (page, category, finding) or "none"
- Budgets applied: defaults / adjusted per category (name it) / loosened with decision-log reason (quote it)
- Third-party scripts on launch pages: (name, purpose) per page, or "none"
- Manual CLS note (scroll and interaction check): Pass / Fail (details)
- Verdict for performance: Passed / Not passed
```

Numbers recorded are the median of three runs. The run files themselves (Lighthouse reports in HTML or JSON) are saved in the project's `qa/` folder next to the record, so a later reviewer can see the full opportunity list behind any number.
