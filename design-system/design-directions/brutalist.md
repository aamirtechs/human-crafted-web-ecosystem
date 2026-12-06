# Brutalist

**Character:** The building with its structure left visible: raw materials, exposed joints, and content in the order it matters rather than the order it flatters.

## Typography tendencies

- A plain grotesque or the mono face leads, set big and tight. System font stacks are a legitimate choice in this direction and sometimes the honest one: the site is saying the words matter more than the dressing.
- Headlines take the full width and are not afraid of length. A headline that wraps to three lines at display size is acceptable here and almost nowhere else.
- Links look like links: underlined, and the classic link blue is a defensible color decision when it is made deliberately and recorded.
- Mono carries labels, timestamps, prices, and metadata, the way stamps and form fields carry them on paper.
- Hierarchy is blunt: very large, or text size. The middle sizes get little use.

## Color tendencies

- A white or raw light-gray ground, black text, and one loud color used flat and at full strength. The loud color is chosen in token generation from the brand; it is never pastel and never a gradient.
- Color blocking is structural: a whole section takes the loud color with black or white text set directly on it, the way a painted sign works.
- Semantic colors keep their system meanings. Brutalism is not an excuse to make error states decorative.

## Layout signature

- Exposed structure: visible borders around every block, so the page's construction is legible at a glance. Sections stack full-width like floors.
- Density is high and margins are small. Content earns its space; air is not spent on mood.
- Order follows importance and chronology, not symmetry. A long unbroken list of dated entries is a signature composition here.
- Tables, lists, and plain text blocks carry pages that other directions would give to heroes. The hero, when one exists, is a headline and a border.
- Asymmetry comes from content lengths, not from art direction. Nothing is rotated, cropped at an angle, or overlapped for effect.

## Imagery treatment

- Unretouched photography, screenshots, scans, and documents, shown at natural aspect ratios. The screenshot of the actual product, the scan of the actual flyer.
- No overlays, no duotones, no artful crops. If an image needs treatment to work, a different image is needed.
- Images are captioned with what they are, plainly. "Screenshot, March build" is a complete caption in this direction.
- Decorative imagery is refused. Every image is evidence.

## Component character

- Radius posture: `none`, everywhere, no exceptions for friendliness.
- Buttons are bordered boxes with hard offset shadows (a solid shadow displaced down and right, built from the shadow tokens with the blur removed) or plain filled rectangles. They look pressable because they look physical.
- Form controls keep their borders heavy and their labels above the field, like a paper form. See [`../components/forms.md`](../components/forms.md) for the states, which apply in full: brutalist styling never removes a focus state or a label.
- Cards are boxes with borders, stacked. Nothing floats; shadows, where used, are the hard offset kind only.
- The default-looking is made deliberate by consistency: every control on the site shares the same border weight, the same shadow offset, the same label treatment.

## Motion character

- None, or instant. Hover states swap background and text color. Nothing slides, fades, or eases.
- A blinking cursor or a marquee is permitted exactly once on a site, as a signature, and only where it does not carry information a visitor needs.
- Reduced-motion behavior is the default behavior.

## Best-fit categories

- [Personal brands](../../categories/personal-brand.md) with a genuine point of view, [portfolios](../../categories/portfolio.md) for designers and developers who want the work unmediated, [agencies](../../categories/agency.md) positioning as the blunt alternative, [technology](../../categories/technology.md) aimed at developers, and [blogs](../../categories/blog-editorial.md) that are really archives of dated entries.

## Failure mode

Ugly as a costume. Random clashing colors, type at unreadable sizes, misaligned blocks, and actual brokenness (overlapping text, dead controls, horizontal scroll) presented as style. Real brutalism is disciplined: the borders align, the spacing is consistent, the content is complete. The tell is whether the rawness survives contact with a long page of real content. A second, serious failure is accessibility neglect: tiny targets, low-contrast loud colors, focus states removed for looking too designed. The component specs and contrast rules apply in this direction exactly as in every other; rawness is a styling decision, not an exemption.

## Pairing notes

- **Contrasts with** [luxury editorial](luxury-editorial.md): exposure against ceremony. Choosing between them is choosing what the brand believes polish means.
- **Combines with** [Swiss typography](swiss-typography.md): Swiss grid discipline underneath brutalist directness. The standard combination for technical products that want credibility with engineers.
- **Combines with** [expressive contemporary](expressive-contemporary.md) in small doses: expressive color confidence on a brutalist structure, for studios and events. Watch the motion rules; brutalist wins.
