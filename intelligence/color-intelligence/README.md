# Color intelligence

A palette is a set of decisions about a client's world, recorded as hex values. When the decisions are real, the palette is defensible: every color can say where it came from. When they are not, the palette is whatever the tool suggested, and the site looks like everyone else's. This module covers extracting color honestly from references, assigning colors to roles, checking the pairings that carry text, and recognizing the default palettes that fail the originality check on sight.

Palette values land in [design-system/tokens/tokens.json](../../design-system/tokens/tokens.json). The color philosophy field of the project's identity record, scored by the [design originality engine](../design-originality/README.md), is written from the work done here.

## Extracting color from screenshots

Use this when the reference is an image, a screenshot in a brief, or a site you cannot inspect.

1. **Sample deliberately, not densely.** Take point samples from named places: the page background, the headline text, the body text, the primary button, one photograph's dominant area, one photograph's shadow area. Twenty samples with locations recorded beat ten thousand pixels averaged into mud.
2. **Separate interface color from photograph color.** A reference's photographs will dominate any pixel count and tell you about its photography, not its palette. Record the two groups separately. The interface group is the palette. The photograph group is an image treatment finding, and it belongs in the reference report as such.
3. **Cluster the interface samples into roles.** Group samples that sit within a small distance of each other in hue and lightness. Most real sites resolve to five to eight clusters: a background, a text color, one or two brand colors, a muted support tone, and the signal colors (error, success, link). If your clustering produces fifteen roles, you have sampled noise, states, and anti-aliasing. Merge and re-check.
4. **Record the rationing, not just the values.** Note roughly what share of the screen each role occupies. A palette where the accent covers 2 percent of the page is a different design from the same values with the accent at 30 percent. Rationing is the decision. The hex is just its notation.
5. **Check the samples against states.** Hover states, focus rings, disabled buttons, and form errors often use colors the resting page never shows. Sample at least the primary button's hover and one error state before calling the extraction complete.

## Extracting color from CSS and tokens

When code access exists, extraction is reading, not sampling.

- Pull every color value from the stylesheets or the token file: hex, RGB, HSL, and named custom properties. Custom property names are findings in themselves. A site with `--color-rust` and `--color-bone` derived its palette from a world. A site with `--blue-500` derived it from a framework.
- Resolve variables to values and note which value each role actually renders in, including values set by a framework's defaults that the designer may never have consciously chosen.
- Check for values that appear once. A color used exactly once is usually an accident, a leftover, or a state nobody reviewed. Record it as such rather than promoting it to a palette role.
- Where the reference publishes a token file or a brand page, record its stated palette beside the rendered one. Differences between the published palette and the shipped site are a standard weakness finding for the reference report.

## Palette roles

Every project palette is built in these roles. A role may be filled by more than one value (two support tones, for instance), but no value ships without a role.

| Role | Job | Notes |
| --- | --- | --- |
| Paper | The default background the page rests on | Rarely pure white in a considered palette. Its temperature sets the temperature of everything on it. |
| Ink | The default text color | Rarely pure black. Must hold its contrast role against paper at body sizes, not just in the swatch. |
| Dominant | The brand's main color, the largest colored presence | Often a surface color rather than a text color. Chosen from the client's world: premises, product, vehicles, print, packaging. |
| Support | Secondary surfaces, quiet sections, table stripes, muted panels | Carries layout separation so borders and shadows do not have to. Usually a desaturated relative of paper or dominant. |
| Accent | The small, deliberate highlight: links, key actions, prices, the one element per view that earns emphasis | Rationed by rule, and the rule is written down. An accent used everywhere is a second dominant with worse contrast. |
| Signal | Error, success, warning, information | Borrowed conventions are fine here. Visitors should not have to learn that this brand's error color is teal. Signal colors still need contrast checks. |

Record each role with its value, its source ("sampled from the client's 1974 delivery van, photographed on site"), and its rationing rule. A palette without sources is a mood board, and it will not survive the source test in [core/anti-ai-slop.md](../../core/anti-ai-slop.md).

## Harmony models in plain terms

Harmony models describe relationships between hues. They are starting points for a palette derived from a real source, never substitutes for the source.

- **Monochromatic.** One hue, varied in lightness and saturation. Calm and hard to get wrong, easy to get dull. Works when texture, photography, or type carries the interest.
- **Analogous.** Neighboring hues on the wheel, such as rust, ochre, and olive. Feels like a place or a season, because real environments are mostly analogous. The natural model for palettes sampled from physical things.
- **Complementary.** Two hues opposite each other. High energy and high risk: at full saturation both colors shout. The working version keeps one side muted and lets the other speak.
- **Split complementary.** One hue plus the two neighbors of its opposite. Most of the complementary tension with more room to ration.
- **Triadic.** Three hues evenly spaced. The model behind most default palettes and most children's products. Use it only when the brand's world genuinely contains all three hues.
- **Neutral-led.** The palette is mostly paper, ink, and supports, with hue confined to the accent role. The model behind most editorial and architectural sites. Its quality depends entirely on the neutrals being chosen rather than defaulted.

Whichever model a palette follows, the test is the same: can each color say where it came from in the client's world? A harmonious palette with no source fails. A slightly dissonant palette sampled from the client's actual premises passes, and the dissonance usually reads as authenticity.

## Contrast pairing checks

Contrast is checked per pairing, not per color. The pairings that carry text or meaning must meet WCAG ratios:

- **Body text against its background:** 4.5:1 minimum. This includes text on support surfaces and text inside cards, not just ink on paper.
- **Large text (24 px and up, or 19 px bold and up) against its background:** 3:1 minimum.
- **Accents used as link text or as the only indicator of an action:** 4.5:1 against the surface they sit on. An accent that fails as text may still work as a large fill or a border, with its role changed in the record.
- **Signal colors against their surfaces:** 4.5:1 for the text they accompany, and the signal must never be carried by color alone. An error is a message and an icon or label, not just a red border.
- **Placeholder text and disabled states** are exempt from the ratios under WCAG, and are still checked by eye. Exempt is not the same as unreadable on purpose.

Check with a contrast tool against computed values from the built page, not against the token file. Opacity, overlays, and photographs behind text change the real ratio. Text over photography gets checked against the darkest and lightest areas the text actually crosses, and the standard fix is a scrim, a different photograph crop, or moving the text off the image, in that order of preference. The full accessibility procedure is in [qa/accessibility/README.md](../../qa/accessibility/README.md).

## Deriving a dark scheme

A dark scheme is a redesign of the palette's relationships, not an inversion of its values.

1. **Start from roles, not values.** Paper becomes the dark surface, ink becomes the light text, and each role is re-derived in the dark context. Copying light values into dark roles produces the familiar gray-on-gray murk.
2. **Raise lightness in steps.** Dark surfaces usually sit between 8 and 18 percent lightness. Text sits high enough to hold 4.5:1 against them with room to spare, because screens in daylight forgive nothing.
3. **Desaturate the dominant and accent slightly.** Saturated colors vibrate against dark backgrounds. Pull saturation down roughly a fifth from the light scheme's values, then judge by eye at real sizes.
4. **Rebuild the supports.** Support surfaces in a dark scheme are lighter than paper, not darker. Elevation reads as lightness in the dark, the reverse of the light scheme's shadow logic.
5. **Re-run every contrast pairing.** Ratios do not carry over. Neither do photographs: images treated for a light scheme often need a slight brightness reduction so they stop glaring out of a dark page.
6. **Decide whether the brand survives it.** Some palettes are their light: a bakery's cream and butter, a clinic's white. If the dark scheme reads as a different business, ship the light scheme only and record the decision. A dark mode nobody asked the brand about is a second identity, and it goes through the originality record like one.

## Default palettes that read as generic

These palettes fail the originality check regardless of execution, because each one is a tool default or a trend residue that thousands of unrelated businesses already wear. A project whose palette matches one of these patterns scores 3 (same decision) against the generic default under color philosophy, and the corrective procedure applies: change the source or the rationing, not just the hue.

- **Indigo to violet gradient on near-black.** The signature of a generation of AI and SaaS landing pages. It signals "technology product" and nothing about the business. Fails because the gradient is doing the identity work the brand was supposed to do.
- **Slate plus sky blue.** Framework defaults worn as a palette. Competent, calm, and completely unowned. The visitor has seen this exact pairing on a bank, a dentist, and a project management tool this week.
- **Teal and coral.** The startup pairing of the last decade, complementary energy with neither color sourced from anything. It reads as a pitch deck, not a place of business.
- **Purple on white with a pink accent.** Fintech and crypto residue. The colors claim innovation; the claim is the only content.
- **Beige, sage, and terracotta.** The wellness and lifestyle default. Genuinely pleasant, and now so widely used by candle shops, clinics, and coaches that it identifies a category's marketing, not a business.
- **Black, white, and one red accent.** The "timeless minimal" shortcut. It can be right for a specific brand with a real reason for red. As a starting point chosen for safety, it is a refusal to make a decision, and visitors register the absence.
- **Royal blue and gray.** Corporate trust as a reflex. Blue is the most common brand color in business; blue plus gray with no source and no rationing is the sound of a company declining to be recognized.

The pattern in every case is the same: the palette's source is another website or a framework, never the client's world. The fix is never a fresher trend palette. It is going back to the premises, the product, the packaging, the vehicles, the print, and sampling from there.
