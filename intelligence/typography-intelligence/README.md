# Typography intelligence

Type is the fastest way a reference site tells you what it thinks it is. A law firm set in a letterspaced grotesque and a law firm set in an old-style serif are making different claims before a single word is read. This module covers how to identify the typography a reference actually uses, record it in a form a new project can learn from, and transfer the lesson without transferring the typeface choice itself.

Typography findings feed the reference report in [reference intelligence](../reference-intelligence/README.md) and the pairing decisions recorded in [design-system/font-pairings.md](../../design-system/font-pairings.md).

## Identification workflow

Work through the methods in order. Stop at the first method that gives you a confirmed answer, and record which method confirmed it. A typeface identified by eye from a screenshot is a hypothesis. A typeface read from computed styles is a fact.

### 1. Inspect computed styles

When the reference is a live website, this is the reliable route.

1. Open the page in a browser and inspect a headline, a body paragraph, a caption, and a button or label. Small text and UI text are often a different face from the display face, and the difference is the finding.
2. Read the computed `font-family` stack for each element. The first named family is the intent. Note the whole stack anyway: fallback choices reveal whether the site was built carefully or by default.
3. Record the computed `font-weight`, `font-size`, `line-height`, and `letter-spacing` for each element, plus the `font-variation-settings` if the face is variable. Optical size and width axes change a face's personality as much as the family name does.
4. Check the loaded font files in the network panel. File names confirm families and expose weights actually served, which sometimes differ from what the CSS asks for. A site requesting 700 and rendering 400 through synthesis is worth noting under weaknesses in the reference report.

### 2. Read the font loading service

The loader usually names the families even when the CSS is minified or the inspection is awkward.

- **Google Fonts:** the stylesheet request lists families and weights in plain text in the page source or the network panel. A `css2` request is a complete typography manifest for the site.
- **Adobe Fonts:** the kit stylesheet is loaded from `use.typekit.net`. Kit contents are not public, but the kit CSS served to the browser lists the family names it delivers.
- **Self-hosted:** font file URLs and `@font-face` declarations name the files. File names like `GT-America-Standard-Regular.woff2` are the answer. File names like `font1.woff2` mean the foundry name must come from the `@font-face` family label, which the designer chose and may have renamed.
- **Font identification services:** WhatTheFont and similar tools accept an uploaded screenshot sample. Use them as a lead, then verify against letterforms before recording anything.

### 3. Screenshot letterform cues

When there is no code access at all (a screenshot in a brief, a printed piece, a competitor's app), identify by construction, in this order:

1. **The lowercase a.** Double-storey or single-storey. This one letter splits most text faces into families of intent.
2. **The lowercase g.** Single-storey suggests a geometric or humanist sans. Double-storey suggests an old-style or transitional serif, or a grotesque that wants to feel bookish.
3. **The capital R leg and the capital Q tail.** Foundries sign their work here. A straight leg and a curved leg are different centuries of thinking.
4. **Terminals and apertures.** Sheared terminals, open apertures, and a low x-height point one way; ball terminals and a tall x-height point another.
5. **The figures.** Lining or old-style, tabular or proportional. A reference that sets prices in old-style figures is telling you something about its stance toward commerce.

Record screenshot identifications as unconfirmed, with the cues you used. Two candidate families with the deciding cue noted is an honest record. One confident wrong name is not.

## What to record from a reference

For each reference, record the full type system, not just the headline face:

- **Families and roles.** Display, text, and utility (mono or condensed) faces, each with the elements it sets.
- **Weights actually used.** Per role. A face with nine weights where the site uses two is a different system from a face with two weights where the site uses both.
- **The type scale.** The sizes in use, reduced to a ratio. Divide each step by the one below it. Common findings: 1.25 (major third), 1.333 (perfect fourth), 1.5 (perfect fifth), or an irregular scale built by eye, which is itself a finding worth recording.
- **Line height.** Per role, as a ratio of font size. Display type at 1.0 to 1.1 and text at 1.5 to 1.7 is a common editorial pattern. Text under 1.4 on a reference usually shows up later as a readability weakness.
- **Measure.** The body text line length in characters. Count characters in a full line of body copy, three lines, and average them. 45 to 75 characters is the comfortable band. Record the actual number; a reference running 95-character lines is making a density choice you may or may not want.
- **Case and tracking habits.** Uppercase labels with positive tracking, sentence-case headlines, italic use, underline policy. These habits carry as much personality as the family choice.
- **Where the system breaks.** Every real site has a page where the type system falls apart: a form, a legal page, a third-party widget. Record the break. It is usually the most useful line in the record, because it shows what the system could not survive.

Recordings go into the reference report using the template in [reference intelligence](../reference-intelligence/report-template.md).

## Classifying type personality

Name the personality in terms of construction and stance, not adjectives about mood. The working classification:

| Personality | Construction cues | Stance it produces |
| --- | --- | --- |
| Editorial serif | High stroke contrast, bracketed serifs, old-style figures available | Print authority, patience, a publication rather than a product |
| Transitional serif | Moderate contrast, vertical stress, sturdy serifs | Institutional reliability, the voice of record |
| Grotesque | Low contrast, closed apertures, even color | Neutrality as a position, engineering honesty |
| Neo-grotesque | Grotesque construction refined for screens, wider apertures | Corporate calm, the default of serious software |
| Geometric sans | Circular o, single-storey a, even strokes | Optimism, simplicity, sometimes naivety |
| Humanist sans | Calligraphic stress, open apertures, varied widths | Warmth with competence, public-service clarity |
| Slab | Heavy unbracketed serifs, low contrast | Candor, physical work, Americana |
| Mono-led | Monospaced face used beyond code and data | Technical confidence, specification culture |
| Display-led | A face with a strong silhouette used at large sizes only | Personality carried by headlines, restraint everywhere else |

A reference usually has one primary personality and one supporting one. Record both. "Editorial serif display over a neo-grotesque text face" is a complete classification. "Elegant and modern" is not a classification at all.

## Pairing rules

These rules govern pairings chosen for new projects. The tested pairings themselves are catalogued in [design-system/font-pairings.md](../../design-system/font-pairings.md).

1. **Pair on contrast, agree on era or on intent.** The two faces must differ in construction (serif against sans, high contrast against low) and share either a period of origin or a job they are doing. Two faces that differ in nothing are a redundancy. Two faces that share nothing are an argument.
2. **One face leads.** The display face sets headlines and nothing else until the system is proven on real content. The text face carries body, UI, forms, and tables. Equal billing produces two sites fighting on one page.
3. **Match x-heights at text sizes.** When the faces must sit on the same line or in adjacent elements, choose a text face whose x-height sits close to the display face's, or adjust sizes until they do. Mismatched x-heights make a pairing look accidental at small sizes no matter how good it looks in a specimen.
4. **Load the minimum weights.** Each role gets the weights it demonstrably needs, usually two or three per face. Every additional weight is page weight and layout shift risk.
5. **A third voice comes from utility, not display.** Data, labels, prices, and code get a mono or a condensed cut, never a second display face. Two display faces on one site is two logos on one site.
6. **Test the pairing on the client's real words.** Set the client's longest product name, their prices, and their ugliest necessary sentence (the delivery disclaimer usually qualifies) in the pairing before committing. Pairings fail on real content, not on specimens.

## What transfers, and what must change

From a reference, transfer the system, not the faces.

**Transfers freely:**

- The scale ratio and the spacing rhythm it creates.
- Line height and measure decisions, adjusted for the new faces' x-heights.
- The role structure: which elements get a display voice, which get utility treatment.
- Case and tracking habits, where they suit the new brand.
- The lesson of where the reference's system broke, applied as a requirement in the new project (forms and legal pages get type decisions on day one, not as leftovers).

**Must change for originality:**

- The display face itself, when the reference is a direct competitor or a site the client named as "like this." Same classification, different foundry and different silhouette. An editorial serif brief has dozens of legitimate answers; choosing the reference's exact one is copying with extra steps.
- The pairing combination, when a previous project in the archive already used it. This is scored under typography personality in the [design originality engine](../design-originality/README.md), and a pairing repeated inside 24 months scores as the same decision.
- The setting habits, when they are the reference's signature. If the reference is known for letterspaced uppercase headlines over everything, and the new project does the same in the same face class, the sites will be read as related no matter what else changes.

The token-level expression of a project's type decisions lives in [design-system/tokens/tokens.json](../../design-system/tokens/tokens.json), where the scale, line heights, and family stacks are recorded as values the build actually uses.

## Licensing

Identifying a typeface and being allowed to use it are separate questions. Commercial faces need licenses that cover web use, and the license terms (pageview bands, domain counts, app embedding) belong in the project's asset register. Font licensing, attribution, and the register itself are covered in [asset intelligence](../asset-intelligence/README.md). Do not commit a project to a commercial face until the license cost and terms are in the register and the client has seen them.
