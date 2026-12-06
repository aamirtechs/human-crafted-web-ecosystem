# Swiss typography

**Character:** The timetable and the poster: information arranged so exactly that the arrangement itself becomes the aesthetic.

## Typography tendencies

- One grotesque sans does nearly everything. Pairing 4 (Archivo + IBM Plex Mono) in [`../font-pairings.md`](../font-pairings.md) is the natural home; a neutral grotesque from the project's own pairing proposal works if the justification holds.
- Type is the image. Headlines are set at full column width, flush left, ragged right, with tight leading from the `heading` and `display` line-height tokens. Centered text is refused except in isolated labels.
- Hierarchy comes from size, weight, and position on the grid, in that order. Color is not a hierarchy tool in this direction.
- Uppercase labels with the `overline` tracking token mark zones and columns, like the headers on a printed schedule.
- Numbers are tabular everywhere: timetables, prices, statistics, specifications. The mono face carries data, SKUs, and timestamps.

## Color tendencies

- Black, white, and one signal color. Red is the historical choice; the project's signal color is derived from the brand during token generation, then used with Swiss discipline: flat fields, marker bars, the active state, the one number that matters.
- No gradients, no tints used decoratively, no second accent. The signal color appears in small areas at full strength or not at all.
- Backgrounds are white or the lightest neutral step. Dark sections, when they exist, are full black or the deepest neutral, never a moody mid-gray.

## Layout signature

- A visible grid discipline: columns established on the first page and honored on every page after. Elements align across sections, so a rule that starts a table also starts the text block below it.
- Flush-left everything. Indents and hanging punctuation follow the grid, not the eye's improvisation.
- Hairline rules separate zones instead of boxes or background changes. A page reads as one sheet divided by lines.
- White space is measured, not lavish: enough to make the grid legible, never so much that information feels sparse. Density is respectable here.
- Images and diagrams occupy exact grid cells at exact ratios. A photograph that breaks the grid does so full-width, as a document, never as a decorative bleed at an angle.

## Imagery treatment

- Documentary photography: the actual building, machine, team, or place, shot straight. Diagrams, charts, plans, and maps are first-class imagery, set on the grid like text.
- Captions are part of the grid: small, flush left, stating what the image shows and when.
- Illustration, when used, is diagrammatic: lines, arrows, measured drawings. Atmospheric illustration is refused.

## Component character

- Radius posture: `none` or `xs`. Corners are square because the grid is square.
- Buttons are rectangles with text labels, filled with ink or the signal color, no icons unless the icon is a standard symbol (arrow, plus, cross).
- Tables are a first-class component, not an embarrassment: full rules, tabular figures, header rows set in labels. See [`../components/tables.md`](../components/tables.md).
- Cards do not exist. Content blocks are grid cells divided by rules.
- Shadows: none. Elevation is expressed by position and rules, not by floating.

## Motion character

- Minimal. State changes at `duration-fast` (120 ms) or instant. A timetable does not animate.
- The one permitted flourish is the orderly reveal of a chart or diagram, and only when the reveal explains the data's construction.
- Hover states invert or underline. Nothing moves position on hover.

## Best-fit categories

- [Corporate](../../categories/corporate.md), [technology](../../categories/technology.md), [education](../../categories/education.md), [financial services](../../categories/financial-services.md), [web applications](../../categories/web-application.md) with dense interfaces, and [directories and marketplaces](../../categories/directory-marketplace.md) where comparison is the core task.

## Failure mode

The cold spreadsheet: a grid with no hierarchy decisions inside it, every block the same size and weight, the signal color sprayed on every link and heading until it signals nothing. Swiss discipline is a set of decisions about what matters most, expressed in size and position; a grid without those decisions is just a table. The opposite failure is fake Swiss: a misaligned "grid" used as decoration, diagonal elements, type at angles. That is poster cosplay, and it breaks the moment real content arrives in unequal amounts.

## Pairing notes

- **Contrasts with** [luxury editorial](luxury-editorial.md): information against atmosphere, the working document against the printed annual.
- **Combines with** [brutalist](brutalist.md): the two share honesty about structure. Swiss contributes the grid and the discipline; brutalist contributes density and directness. The common pairing for developer tools and technical publications.
- **Combines with** [expressive contemporary](expressive-contemporary.md) when a young brand needs energy but its content is information-dense: Swiss holds the layout, expressive supplies color and scale.
