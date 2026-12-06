# Visual checklist

Human review of the finished pages, done by looking at them. Work through this in Phase 12 with the site open at desktop, tablet, and mobile widths, and the reference analyses from Phase 3 beside you. Every item is something you can verify with your eyes; if you cannot see it, zoom, resize, or open the page on a real phone until you can.

Record results in the project QA record (`qa-record.md`, copied from `qa/anti-slop-checklist.md`) with page names noted against any Fail.

## Hierarchy

- [ ] On each page, your eye lands on one element first, and it is the element the page is about.
- [ ] Scrolling any page, the order your eye moves matches the order of importance: offer, proof, detail, action.
- [ ] Headings get smaller and quieter as you descend the page. No body text is larger or bolder than the heading above it.
- [ ] The primary button is the highest-contrast element in its section. Secondary actions are visibly secondary.
- [ ] No two adjacent sections have the same visual weight. One is always the quieter one.
- [ ] Whitespace groups related items and separates unrelated ones. You can tell which caption belongs to which image without reading either.

## Typography

- [ ] At most two type families are in use, and you can say what each one is for (display, text, data).
- [ ] Heading sizes follow one visible scale. No heading size appears that is not in the project's type scale.
- [ ] Body text sits between roughly 45 and 75 characters per line at desktop width. Lines are neither wall-to-wall nor newspaper-narrow.
- [ ] Line height is visibly comfortable: body text lines have clear air between them, headlines are tighter than body text.
- [ ] Letter spacing is deliberate: headlines are not loose, small caps and labels are not cramped.
- [ ] Italics, bold, and caps each appear for a reason you can name. No paragraph mixes more than two emphasis styles.
- [ ] Numbers in prices, tables, and stats align cleanly and do not jump around between rows.
- [ ] Text never renders in a fallback font flash that changes layout after load, on a cold visit.

## Color

- [ ] The palette on screen matches the project token file. Sample three elements with a color picker if unsure; drift is a Fail.
- [ ] The accent color appears sparingly. If it is on every section, button, icon, and link at once, it accents nothing and fails.
- [ ] Neutrals are tinted toward the brand's world (warm, cool, industrial), not default gray everywhere.
- [ ] Every text element is readable against its background at a glance, including captions, footnotes, and text over photos.
- [ ] State colors (error, success, warning) are distinct from the brand accent and from each other.
- [ ] No gradient appears that is not listed in the decision log with a meaning.

## Spacing and alignment

- [ ] Vertical gaps between sections follow the spacing scale. No section gap is a one-off value you cannot find in the tokens.
- [ ] Elements that should align do: heading baselines, card edges, form fields, table columns. Misalignment visible at a glance is a Fail.
- [ ] Margins at the page edge are consistent across pages at the same width.
- [ ] Related items sit closer together than unrelated items, everywhere, including inside cards and forms.
- [ ] Nothing touches the edge of its container. Every image, card, and block has visible breathing room on all sides.
- [ ] The spacing rhythm survives the longest real content, not just the average content (see also `qa/technical-checklist.md`).

## Composition

- [ ] Each key page has the layout signatures named in the decision log, and you can point at them.
- [ ] At least one section on the homepage breaks the centered, symmetrical pattern where the content suits it (asymmetric split, offset headline, full-bleed image).
- [ ] Section structures vary across the page: not six grids in a row. Lists, splits, timelines, tables, or full-bleed moments appear where the content calls for them.
- [ ] Images are composed, not pasted: crops follow one logic across the site, and subjects are not awkwardly cut at the same place in every photo.
- [ ] Corner radii match the token scale everywhere. Inputs, cards, images, and buttons each use their assigned radius.
- [ ] Shadows, where used, share one direction and softness. No element casts a shadow that contradicts the others.

## Imagery

- [ ] Every image belongs to this business's world: its place, products, people, or process, or stock chosen for specific real detail.
- [ ] Image treatment is consistent: same crop logic, same color handling, same caption style across the site.
- [ ] No image is visibly stretched, pixelated at its display size, or displayed far above its natural resolution.
- [ ] Portrait, landscape, and detail shots are mixed the way the reference analysis planned, not all one shape by accident.
- [ ] Captions and credits appear where the pattern library specifies them, and are absent where it does not.

## Consistency with the references

- [ ] Open each Phase 3 reference next to the finished page. The new site would sit comfortably in that company without looking like a copy of any one of them.
- [ ] Every item on the synthesis borrow list is either visibly present or was consciously dropped, with the drop noted in the decision log.
- [ ] Nothing from the avoid list appears on the finished site. Check the avoid list item by item, not from memory.
- [ ] The type scale and spacing rhythm feel related to the references' rhythm, even where the specific fonts and colors differ.
- [ ] The identity sentence from Phase 1, read aloud, still describes the site on screen. If the sentence and the screen disagree, one of them is wrong, and it is usually the screen.
