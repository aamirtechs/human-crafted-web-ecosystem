# Evidence tracking: Observed, Inferred, Unknown

A design intelligence report mixes three kinds of statement: things the analyst saw, things the analyst concluded, and things the analyst could not establish. If those three kinds are written in the same tone, the report lies by formatting. Synthesis then builds on conclusions as if they were measurements, and the build inherits the error.

This system gives every significant observation in a report one of three classifications, with the evidence named. It extends the [reference intelligence protocol](README.md) and applies to every report written on the [report template](report-template.md).

## The three classifications

### Observed

The observation was directly visible on the rendered site or verified against a concrete source. An Observed claim always names how it was verified. The accepted verification methods, in order of strength:

1. **Source file.** The stylesheet, template, or settings file itself was read. Available when the analyst has codebase access, or when the file is publicly served and was actually fetched and read.
2. **Computed style.** The value was read from the browser's computed styles panel or extracted by a tool such as the [reference analyzer](../../tools/reference-analyzer/README.md). This is the standard method for typefaces, sizes, colors, and spacing on a live site.
3. **Screenshot.** The fact is visible in a capture taken under the protocol in the [reference intelligence README](README.md): the fold line, the section order, the grid a layout visibly follows, the presence of a sticky header. Screenshots verify composition and content. They do not verify exact values.

A claim verified by a weaker method than it needs drops a class. "Headline is a serif" can be Observed from a screenshot. "Headline is set in a specific named serif at 64 px" cannot; it needs computed style or source.

### Inferred

The observation is a reasonable interpretation of design intent or design effect, drawn from Observed evidence. Inferences are legitimate and necessary: intent is what synthesis learns from. But an inference is always labeled as an interpretation, and it always sits next to the Observed evidence it rests on.

- The inference states the effect or intent in plain words: "the restrained palette makes the firm read as expensive."
- The evidence is cited in the same row: the sampled colors, the type measurements, the section map.
- An inference with no cited evidence is an opinion, and opinions do not enter the report. Rewrite it as a question for the client, or drop it.

### Unknown

The fact cannot be established from the evidence available to the analyst. Unknown is a positive finding, not a gap to be embarrassed about. It is recorded as Unknown, with a note stating what would verify it: codebase access, a license record, a conversation with the original designer, a tool the analyst does not have.

Recording an Unknown protects the project twice. It stops the team from designing around a guessed fact, and it tells the next analyst exactly where to dig.

## The rules

1. **Every significant observation carries a classification and an evidence source.** Significant means anything synthesis might cite: a typeface, a color, a proportion, a layout structure, a behavior, a claimed effect. Decorative remarks in passing do not need tags; load-bearing claims do.
2. **Never invent a precise value.** Exact font families, exact hex values, exact dimensions, exact animation durations, and exact implementation details (framework, plugin, technique) must never be stated as fact when they cannot be verified. If the value matters and cannot be verified, it is Unknown, with the verification path noted. "A high-contrast grotesque, family unverified" is an honest Observed-plus-Unknown. A confident wrong name is worse than no name.
3. **Classification can move in only one direction without new evidence.** New evidence can promote an Unknown to Observed, or confirm an inference. Nothing promotes an inference to Observed except verification. Time passing and repetition do not promote anything: a guess repeated in three meetings is still a guess.
4. **The classification survives quotation.** When synthesis cites a report claim, it cites the classification with it. A claim that loses its tag in transit is treated as unverified by whoever receives it.

## How classifications appear in the report

Two acceptable formats. Pick one per report and use it throughout.

**A classification column.** The typography, color, layout, and interaction tables in the report template gain a final column:

| Observation | Value | Class | Evidence |
|---|---|---|---|
| Display typeface | High-contrast serif, family unverified | Observed (character), Unknown (family) | Computed style returned a generic serif stack behind a webfont that failed to load during capture |
| Accent color | #B4552D, roughly 8 percent of the homepage viewport | Observed | Sampled from rendered captures, three pages |
| Pricing table layout | Two columns, features left, price right | Observed | Screenshot, 1440 px capture |

**An inline tag.** For prose sections (strengths, weaknesses, navigation notes), the tag follows the claim in brackets: "The header stays visible on scroll [Observed: screenshot, mobile capture]. The restraint signals confidence to a first-time visitor [Inferred]."

Mixed classifications in one row are normal and expected, as the typeface row above shows. Split the claim until each part carries an honest class; do not average two parts into one vague claim to avoid the split.

## Worked examples

| Observation | Class | Evidence and reasoning |
|---|---|---|
| Main content uses a two-column grid | Observed | Visible in the 1440 px screenshot; column edges align across four sections, and computed style on the container confirms a two-track grid. |
| The typography communicates luxury | Inferred | Interpretation. Rests on Observed evidence: a high-contrast serif at large sizes, generous line height, wide letter spacing on labels, and a near-monochrome palette. Another analyst could read the same evidence as "formal" or "cold"; the label records that this is a reading, not a measurement. |
| The exact original font family | Unknown | The site serves subsetted webfonts with obfuscated family names, and computed style reports the alias only. Would be verified by the original theme files or the designer's type license records. |
| The hero photograph is a commissioned shoot, not stock | Inferred | The same location and staff appear across the site and the firm's social profiles, and the images share one grade. Not Observed: no license record or photographer credit was available to check. |
| The menu opens in about 300 ms | Unknown | Duration character was recorded as "brisk" from hand testing, per protocol. A millisecond figure would need frame-by-frame capture, which was not performed. The report records "brisk" as Observed and leaves the number Unknown rather than estimating it. |

## How synthesis may use each class

The [design synthesis](../design-synthesis/README.md) engine reads reports under these constraints:

- **Observed** claims may be used as facts: measured, cited, and built on. A type ratio, an accent proportion, a section order.
- **Inferred** claims may be used as direction, never as fact. "The restraint reads as confidence" can justify choosing restraint for a brand that wants confidence. It cannot justify the sentence "restraint increases trust by some amount," and it cannot be quoted in the synthesis brief without its Inferred tag and its underlying evidence.
- **Unknown** items are decided independently at build time. The project makes its own choice from the brand, the brief, and the platform, and records that choice in the decision record as the project's own decision. What the project must never do is reconstruct a guess and treat it as recovered fact: if the reference's font family is Unknown, the project does not pick "the closest match to what it probably was" and call that learning. It picks a typeface for its own reasons, which is what the [anti-slop standard](../../core/anti-ai-slop.md) requires anyway.

## Filing

Classifications live inside the report itself, in the column or tags. There is no separate evidence file. When a later verification resolves an Unknown, the report is updated in place, the classification changes, and the date and method of verification are added to the row. The report's analysis date in the header is then the date of the latest update, so a reader can tell how fresh the evidence is.
