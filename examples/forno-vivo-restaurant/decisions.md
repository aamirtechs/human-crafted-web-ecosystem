# Decision log: Forno Vivo

## Identity sentence

A corner bakery and trattoria that treats the day's bread like a front page: baked at dawn, listed by name, gone by close.

## Direction

Editorial. The site is set like a small daily paper: masthead, dateline, lead story, columns, rules instead of boxes. Chosen because the synthesis found the gap neither reference occupies: the daily bake treated as news. The direction also fits the owners' constraint. A paper metaphor survives being edited twice a year by non-specialists, because its rules are typographic, not visual effects.

## Layout signatures

1. **The bake list as hero.** The homepage opens with the dateline and today's breads, set as a ruled index with prices, beside one close photograph. Not a banner image with a headline pasted over it.
2. **Hairlines instead of cards.** Sections are separated by rules and column structure. Nothing on the site sits in a rounded box.
3. **One photographic pause.** A single full-bleed section for the dining room at night, borrowed from Via Carota, placed between the day's facts and the visit details.

## Type pairing

- **Display: Fraunces** (72pt optical sizing, soft serif). It has the warmth of a book face and enough character to carry a masthead.
- **Text and utility: Libre Franklin.** A grotesque in the Franklin Gothic line, which is the historical voice of American newspaper headlines and labels. The pairing is a contrast of era and job: the serif tells the story, the grotesque files the facts (hours, prices, labels).
- Scale ratio 1.25 from a 17px base. Measure capped near 62 characters for story text.

## Palette

From the bakery's physical world: flour, ink, oven brick.

- Flour white `#FAF6ED` is the page. Ink black `#1B1712` is the text and the masthead.
- Brick red `#B23A2E` is the only accent. It appears on the dateline stamp, the reservation button, and the sold-out mark. Nowhere else. If red spreads, it stops meaning "act now" and "gone".
- Warm grey `#6E6455` for secondary text, hairline `#D9CFBD` for rules.

## Tokens

Frozen in [tokens.css](tokens.css) at Phase 5. Radius is 0 for layout and 2px for form inputs only. Shadows are not used; paper does not cast shadows in this metaphor, rules do the separating.

## Platform

Vanilla HTML, CSS, JavaScript. Recorded in the brief: the owners rejected a CMS, the menu changes twice a year, and the site must print cleanly. The JavaScript earns its place three times: it sets the real dateline, it highlights today's line in the bake schedule, and it runs the mobile menu and the preorder form's validation states.

## Rejected, with reasons

- **Dark, moody full-site design** (the Via Carota pull). Rejected: bread is a morning purchase and the homepage's first job is factual. Mood is confined to one section.
- **Online ordering at launch.** Rejected by the owners' operations, not by design: the bakery cannot staff a second queue. The site says so plainly and gives the phone number.
- **A three-card "our story / our bread / our room" row.** Rejected under the anti-slop standard: the three items are not parallel, and the story deserves full width at reading measure.
- **A serif from the Didone family for elegance.** Rejected: it reads as fashion, not food, and its thin strokes fail at label sizes.
