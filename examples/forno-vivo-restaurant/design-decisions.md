# Design decisions: Forno Vivo

The decision record for this project, in the format defined in [../../core/design-decisions.md](../../core/design-decisions.md). The narrative log is [decisions.md](decisions.md); this record is the auditable table the source test samples.

| Decision | Selection | Reason | Source |
| --- | --- | --- | --- |
| Visual direction | Editorial: the site set like a small daily paper (masthead, dateline, lead story, columns, rules instead of boxes) | The synthesis found the gap neither reference occupies: the daily bake treated as news. A paper metaphor also survives being edited twice a year by non-specialists, because its rules are typographic | Synthesis brief; reference analysis of Tartine and Via Carota |
| Typography | Fraunces for display, Libre Franklin for text and utility; ratio 1.25 from a 17px base | The serif tells the story, the grotesque files the facts (hours, prices, labels). Libre Franklin carries the historical voice of American newspaper headlines | Reference analysis (editorial layouts); brand world |
| Color | Flour white #FAF6ED page, ink #1B1712 text, brick red #B23A2E rationed to the dateline stamp, the reservation button, and the sold-out mark | From the bakery's physical world: flour, ink, oven brick. If the red spreads, it stops meaning "act now" and "gone" | Site visit; brand brief |
| Hero composition | The bake list as hero: dateline and today's breads as a ruled index with prices, beside one close photograph | The daily list is the product itself; leading with it tells the story a banner image cannot | Reference B (product storytelling); original direction |
| Layout system | Hairlines instead of cards; one full-bleed photographic pause (the dining room at night) between the day's facts and the visit details | Print register throughout; the single moody section is borrowed, the system around it is not | Original direction; Via Carota (the pause only) |
| Image art direction | Factual morning photography of the day's bread and the room; mood confined to one section. Full document: [art-direction.md](art-direction.md) | Bread is a morning purchase and the homepage's first job is factual | Brand brief; art direction document |
| Component patterns | Square corners everywhere; radius 0 for layout, 2px for form inputs; no shadows | Paper does not cast shadows in this metaphor; rules do the separating | Original direction |
| Motion philosophy | No decorative motion. JavaScript earns its place three times: the real dateline, today's line highlighted in the bake schedule, the mobile menu and preorder form validation states | The site must print cleanly and read like paper; behavior serves facts | Original direction; platform decision in the brief |

## Change notes

- Online ordering was considered and rejected at intake by the owners' operations, not by design: the bakery cannot staff a second queue. The site says so plainly and gives the phone number.
- A dark, moody full-site design (the Via Carota pull) was rejected: mood is confined to the one dining room section.
