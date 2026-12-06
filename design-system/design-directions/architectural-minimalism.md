# Architectural minimalism

**Character:** A well-built room: few materials, exact joints, long sightlines, and nothing in it that is only decoration.

## Typography tendencies

- A restrained sans or a quiet serif, chosen from [`../font-pairings.md`](../font-pairings.md) for neutrality rather than personality. The type should feel like signage in a good building: correct, calm, easy to miss.
- Scale ratio stays at the system default of 1.25. Headlines are rarely the largest the scale allows; hierarchy is built from space and weight, not size.
- Generous line height and measure discipline. Text blocks are narrow and given room, the way a single object is given a wall.
- Labels are small, uppercase, tracked, and sparse. A page with twenty labels has twenty too many claims on attention.

## Color tendencies

- A material palette: stone, concrete, timber, plaster, glass. In token terms, the neutral ramp does nearly all the work, warmed or cooled to the project's materials, and the primary is often a deep neutral rather than a hue.
- Color appears in photography and in the product or place itself. The interface stays close to monochrome so the materials carry the color story.
- One accent at most, frequently none beyond the action role. A project that cannot name its accent's single job usually does not need one.

## Layout signature

- Wide margins and long horizontal lines: full-width hairline rules, images aligned like elevation drawings, sections separated by space alone rather than by background changes.
- Few, large grid cells. A row of two or three items where another direction would put four or six, each item given the room of a displayed object.
- Plans, sections, and diagrams are welcome as composition, not just content: a floor plan beside a photograph is this direction's idea of a rich page.
- The first viewport is often mostly empty: a name, one line, one image or none. The confidence is in what is withheld.
- Vertical rhythm is strict. Blocks land on the spacing scale so precisely that the page feels surveyed.

## Imagery treatment

- Photography of space and material: straight-on or measured angles, natural light, no dramatic filters. Interiors, facades, objects on plain grounds.
- People are rare and small in frame. The work, the room, or the object is the subject.
- Images sit at exact ratios in the grid, edges aligned with text edges. A misaligned image edge is this direction's equivalent of a typo.
- Drawings and plans are reproduced at readable size, never shrunk into decoration.

## Component character

- Radius posture: `none` or `xs`. Corners are joints; joints are square.
- Hairline borders, no shadows, anywhere. Elevation does not exist in this direction; things are on the page or they are not on it.
- Buttons are text links or hairline-bordered rectangles with wide padding. The primary action is distinguished by weight and placement, not by fill.
- Specifications live in tables: dimensions, materials, capacities, set out plainly. See [`../components/tables.md`](../components/tables.md).
- Navigation is minimal and quiet, often a single row with wide spacing, and it never competes with the first image.

## Motion character

- The site feels still. Fades at `duration-slow` (320 ms) for image changes are the ceiling of movement.
- No parallax, no reveal animations, no counters. Movement would be noise in a quiet room.
- Hover states are opacity or underline changes at `duration-fast`.

## Best-fit categories

- [Real estate](../../categories/real-estate.md), quiet [hospitality](../../categories/hospitality.md) properties, [luxury](../../categories/luxury.md) with an architectural product, [portfolios](../../categories/portfolio.md) for architects, interior designers, and industrial designers, and [agencies](../../categories/agency.md) that are design studios.

## Failure mode

Empty rather than minimal. Pages with almost nothing on them because the business has almost nothing to say, huge gaps standing in for content, a contact page that is a single email address presented as confidence. Minimalism is the removal of everything except the essential; it requires the essential to exist and be excellent. The second failure is coldness: restraint without material warmth reads as an unfinished wireframe. The warmth has to come from somewhere real: photography of actual materials, a neutral ramp with a deliberate temperature, text written by someone who knows the work.

## Pairing notes

- **Contrasts with** [expressive contemporary](expressive-contemporary.md): silence against volume. A project leans to one; the middle ground between them is usually just a normal website, which is a different and lesser outcome.
- **Combines with** [luxury editorial](luxury-editorial.md): the standard pairing for hotels, galleries, and premium property. Minimalism holds the structure; luxury editorial adds type drama and the full-bleed plate.
- **Combines with** [Swiss typography](swiss-typography.md) for firms whose work is technical as well as spatial: engineering practices, industrial designers. Swiss contributes the data treatment; minimalism keeps the room quiet.
