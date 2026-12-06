# Content quality QA

The natural-language quality gate defined in [intelligence/content-intelligence/natural-language-quality-gate.md](../../intelligence/content-intelligence/natural-language-quality-gate.md) is the standard for copy quality in this system: it names the failure patterns (repetitive phrases, inflated claims, generic headings, punctuation habits that mark machine-written text), the scoring method, and the per-page verdicts. This document defines how that gate is run as a QA step in Phase 12: which pages get a full pass, which get sampled, how the gate's scores are applied, and what blocks release. It works alongside [qa/content-checklist.md](../content-checklist.md), which covers specificity, voice, and proof by reading. Where the two overlap, the gate's written criteria win on language patterns and the checklist wins on facts and sourcing.

Copy is checked in the real layouts on the staging build, not in a document. A headline that reads well in a draft and turns generic next to the real photograph, or doubles a claim made by the section above it, is only visible in place.

## Which pages get which pass

### Full pass

A full pass means every visible string on the page goes through the gate: headings, body copy, buttons, navigation labels, form labels and instructions, error messages, empty states, confirmation messages, captions, footer lines, and metadata (page title and description). Full passes are mandatory for:

- The homepage.
- Every page on the primary journey (landing page, main offer page, product or service detail, booking or checkout steps, contact).
- The pages that together account for roughly 80 percent of the site's sessions, taken from the client's analytics on the previous site, or from the intake's ranking of page importance for a new site. In practice this is usually five to ten pages.
- Every page whose copy was substantially rewritten during the build, wherever it sits in the traffic ranking.
- Error and confirmation pages, because they are the pages most often left with platform defaults and the ones visitors read most carefully.

### Sampled pass

All remaining pages are sampled:

- At least one page of every page type (each product layout variant, each article layout, each location page pattern) gets a full pass, since templates repeat their language faults across every instance.
- Beyond that, one page in five of the remaining pages, chosen by the reviewer after the build is complete, not chosen by the copywriter in advance. A sample chosen in advance gets polished; a sample chosen late tells the truth about the whole set.
- On sampled pages, headings, first paragraphs, calls to action, and any microcopy (labels, errors, confirmations) get the full gate treatment. Body text is read for the gate's hard-fail patterns only.

If a sampled page fails, the sample doubles for that page type. If a second failure appears in the doubled sample, every page of that type gets a full pass. Sampling is a way to allocate attention, not a way to let a systematic problem through.

## How the gate is run

1. **Assemble the copy inventory.** Extract the visible strings per page from the staging build (the gate document describes the extraction order: by page, then by position on the page, so repetition across sections is visible). Metadata and microcopy are included as separate groups so they are not skipped because they are short.
2. **Run the automated scan.** `python3 scripts/check_all.py` catches the mechanical layer: banned phrases from [core/anti-ai-slop.md](../../core/anti-ai-slop.md), em dashes, placeholder text. The gate's own repetition checks (the same phrase or sentence shape recurring across pages, identical heading constructions across a page set) run at this step where the gate defines them as countable.
3. **Run the judgment pass.** A reviewer who did not write the copy applies the gate's criteria page by page: claim inflation, generic headings, throat-clearing openings, punctuation patterns, rhythm. The read-aloud method from `qa/content-checklist.md` is the working technique: copy that embarrasses the reader aloud fails the gate's naturalness criteria by definition.
4. **Judge and record.** Each fully passed page receives a verdict per gate check; sampled pages receive verdicts on the elements checked. Verdicts are recorded per page in the format below, with the offending lines quoted for every failure. A failure with no quoted lines behind it was not reviewed.

## Verdicts and thresholds

The gate scores each of its checks per page as Pass, Warning, or Fail, and the page's gate result is its worst check result; there is no averaging away a failure. QA applies these release thresholds to the gate's results:

- **All checks Pass: the page passes.**
- **Any check at Warning, none at Fail: Conditional.** The page does not pass yet. Each warning is either fixed and re-run, or recorded with the reviewer's name and reasoning. A warning may not be waved through on the argument that it is minor.
- **Any check at Fail: the page fails.** Where the failing pattern is structural (the same generic heading shape across a page set, claims woven through the copy), the page goes back for rewriting, not editing. Line edits do not fix structure.
- **Hard-fail items are Fails by definition.** The gate's hard-fail list: a banned phrase, placeholder or lorem text, a claim the client cannot substantiate, a headline interchangeable with a competitor's, em dashes where the brand voice does not call for them. One hard fail fails the page however clean the rest is.

Site-level rule: the site passes content quality when every full-pass page passes and the sampled set passes under the sampling rules above. One failed full-pass page on the primary journey blocks release for the whole site, because that is the copy visitors actually read.

## What blocks release

Any of the following, found on any launch page, blocks delivery until fixed and re-checked:

- A banned phrase or an em dash violation (the automated layer; zero tolerance, matching [qa/anti-slop-checklist.md](../anti-slop-checklist.md)).
- A filler headline on the homepage or any primary-journey page. This is an identity failure under the anti-slop standard and blocks under its rules, not just this document's.
- An unsubstantiated claim: a statistic, award, testimonial, or capability statement with no source the client can produce. Fix by sourcing it or deleting it; softening the wording of an invented claim is not a fix.
- Placeholder realism anywhere, including sample data, footer legal lines, and form placeholder attributes.
- A full-pass page still failing any gate check after one Phase 13 fix round. At that point the page's copy is reassigned or rewritten from the intake facts, and the decision is recorded.
- Microcopy defaults left in place on the primary journey: platform error messages, default empty states, and default confirmation text that the platform allows changing. Visitors meet the business in these strings.

Non-blocking but recorded: warnings on non-journey pages, each recorded with the reviewer's reasoning, voice drift between sections that stays within the gate's tolerance, and rhythm findings the reviewer judges acceptable for the audience. Recorded means written in the record with the reviewer's name; it does not mean waived, and the same no-waiver rule from [qa/README.md](../README.md) applies to everything in the blocking list.

## Record format

Append to the project's `qa-record.md`:

```markdown
## Content quality (natural-language gate)
- Date:
- Reviewer: (must not be the copywriter)
- Gate version applied: intelligence/content-intelligence/natural-language-quality-gate.md
- Automated scan: check_all.py Pass / Fail (details)

| Page | Pass type | Score | Hard fails | Verdict | Notes |
| --- | --- | --- | --- | --- | --- |
| home | full | 91 | 0 | Pass | one deduction: repeated heading shape in sections 3 and 5, accepted |
| services/dispatch | full | 78 | 0 | Conditional | throat-clearing opening, doubled claim in sections 2 and 4; to Phase 13 |
| product (sample of 12) | sampled | n/a | 1 | Fail | banned phrase in a description; sample doubled per rule |

- Sampled page types and sample size:
- Sample expansions triggered: (list, or "none")
- Blocking items open: (list, or "none")
- Verdict for content quality: Passed / Not passed
```

Re-runs are appended, with the new verdicts next to the old ones. The history shows whether fixes actually cleared the check or just moved the problem.
