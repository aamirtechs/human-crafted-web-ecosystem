# Luxury editorial

**Character:** A printed fashion annual that happens to be a website: unhurried, exact, and confident enough to leave most of the page empty.

## Typography tendencies

- High-contrast serif display leads. Pairings 2 (Marcellus + Jost) and 5 (Bodoni Moda + Barlow) in [`../font-pairings.md`](../font-pairings.md) are the natural homes; a project may propose another face in the same class with the same written justification.
- Scale ratio at the top of the system's range, 1.333, so the distance between a headline and body text feels like the distance between a cover line and an article.
- Headlines set large and quiet: sentence case or inscriptional capitals, slight positive tracking on capitals, never bolded into shouting. Italics carry emphasis and asides.
- Uppercase micro labels with wide tracking (the `overline` letter-spacing token) name sections, like running heads in a magazine.
- Numbers in prices and dates set in the text face, tabular, unadorned. Price is information, not decoration.

## Color tendencies

- Near-monochrome: an ink, a paper, and the grays between them, drawn from the project's neutral ramp with a deliberate temperature. Warm paper for hospitality and craft; cooler for jewelry and watchmaking.
- One accent, rationed harder than the system default: a single moment per page, not per viewport, is a legitimate setting for this direction. The accent usually lives in one recurring detail (a rule, a numeral, a seal-like mark) rather than in buttons.
- Color otherwise arrives through photography. If the photography is muted, the site is muted. The UI does not compensate.

## Layout signature

- The full-bleed plate: one large photograph or one large headline occupying the first viewport, with the rest of the page withheld until scroll.
- Asymmetric offsets inside a strict underlying grid: a headline pushed to one column, a caption placed where a second image would go in a lesser design.
- Numbered sections and hairline rules, with the `heavy` border width reserved for the top rule of a major section, like the rule under a masthead.
- Long pages, few of them. Depth on a page is preferred over breadth across pages.

## Imagery treatment

- Photography art-directed and specific: this hotel's actual room at its actual hour, this maker's actual hands. Stock imagery is refused outright in this direction; a generic marble texture is worse than no image.
- Crops behave like magazine plates: full-bleed or exact ratios, never floating thumbnails with rounded corners.
- Captions set like credits, small and factual, naming place or maker where known. An image without a caption is a claim without a source.
- Product imagery isolated on the paper color, shot straight, one object per frame.

## Component character

- Radius posture: `none`. Sharp corners throughout; a rounded corner in this direction reads as a mistake.
- Buttons are mostly text: links with hairline underlines and generous padding. One filled primary action per page at most, in ink, never in the accent.
- Cards barely exist. Where a grid of items is unavoidable, items are separated by hairlines and space, not boxes and shadows.
- Tables set like price lists and wine lists: two columns, dotted or hairline leaders implied by spacing, no header fills.
- Shadows: none. Nothing floats in a printed annual.

## Motion character

- Slow fades at the `duration-slow` token (320 ms) for image changes and section reveals. Nothing slides, bounces, or parallaxes.
- Hover states change underline or opacity, never position.
- The reduced-motion behavior is nearly identical to the default behavior, which is the point.

## Best-fit categories

- [Luxury](../../categories/luxury.md), [fashion](../../categories/fashion.md), [hospitality](../../categories/hospitality.md) at the quiet end, premium [real estate](../../categories/real-estate.md), and [portfolio](../../categories/portfolio.md) work for photographers and stylists.

## Failure mode

Costume luxury. Gold gradients, script fonts, everything centered, laurel graphics, prices hidden behind "enquire", and the word bespoke in every heading. It reads as a wedding invitation template and signals the opposite of confidence: real luxury names its prices, sets them in a table, and lets the photography argue. A second failure is emptiness mistaken for restraint: pages with one image and nine words because the business has nothing to say. This direction amplifies substance; it does not substitute for it.

## Pairing notes

- **Contrasts with** [brutalist](brutalist.md): ceremony against exposure, rationed color against flat directness. A project is one or the other at its core.
- **Combines with** [architectural minimalism](architectural-minimalism.md): the common pairing for hotels, galleries, and premium property. Minimalism supplies the structure and restraint; luxury editorial contributes type drama and the plate composition.
- **Combines with** [contemporary editorial](contemporary-editorial.md) when the brand publishes seriously but sells at a lower price point than this direction implies on its own.
