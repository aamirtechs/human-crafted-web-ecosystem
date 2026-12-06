# Design decisions: Maison Arlet

The decision record for this project, in the format defined in [../../core/design-decisions.md](../../core/design-decisions.md). The narrative log is [decisions.md](decisions.md); this record is the auditable table the source test samples.

| Decision | Selection | Reason | Source |
| --- | --- | --- | --- |
| Visual direction | Luxury, photographic: the interface withdraws; the garments and the facts about them remain | The client named The Row's temperature; the photography scale comes from Jacquemus; the project's real problem is placing made-to-order information inside a genre built on silence | Client brief; reference analysis of The Row and Jacquemus |
| Typography | Cormorant Garamond, light weights at large sizes, for display and the few body paragraphs (19px, measure near 48 characters); Jost in letterspaced capitals at small sizes for labels, navigation, and prices | The pairing is a contrast of role and era: the letter and the label. Garamond carries the atelier's trade: pattern paper, printed labels, letters | Atelier's own materials; brand brief |
| Color | Ivory #F6F1E7 field, charcoal #26231F text, taupe #8A7A63 in rules, numbers, and small labels only; no bright accent; the buy button is charcoal on ivory, reversing to ivory on charcoal | Taken from the atelier itself: unbleached toile, pattern paper, the charcoal of the cutting table's pressing cloth. Urgency colors would be a lie about how this house sells | Site materials; brand brief |
| Hero composition | Full-bleed daylight photograph of one garment at full length; house name small in the header; one sentence set low on the page; no headline stack, no competing buttons | The garment is the argument. Anything stacked on it argues against it | Jacquemus (photography scale); original composition |
| Layout system | The numbered index: the collection as Nº 01 to Nº 12, each piece full length with name, fabric, and price, on alternating offsets; on the product page, a narrow right column set like correspondence carrying fabric, construction, lead time, fitting, deposit, and one button | Numbering is the house's own logic: twelve pieces, made in order. The letter column is where the silence ends, deliberately, because that is where money is decided | Original direction |
| Image art direction | Full-length daylight photography of the actual garments as they will be worn. Full document: [art-direction.md](art-direction.md) | The house has one photographer and a daylight discipline; the photography is the brand's evidence | Brand brief; art direction document |
| Component patterns | Radius 0 everywhere; no shadows; every growth device the platform offers by default (pop-ups, banners, reviews, recommendations) absent from the theme | The absence is a feature of the direction, recorded so no future editor mistakes it for an oversight | Original direction; platform decision |
| Motion philosophy | One slow fade on image load, and nothing else; the theme honors reduced-motion settings | Movement would compete with garments photographed in stillness | Token record; original direction |

## Change notes

- A campaign film as hero was rejected: it would import another house's spectacle and slow the page that must load a full-length photograph well.
- Hiding the lead time until checkout was rejected on the brief's own evidence: week-one cancellations from clients who did not understand the wait are the house's one real problem. The wait is printed beside the button, in the same size as the price.
