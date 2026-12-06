# Decision log: Maison Arlet

## Identity sentence

A Paris atelier that makes twelve garments a season, each cut for one woman, photographed the way it will actually be worn: in daylight, at full length, without decoration.

## Direction

Luxury, photographic. The interface withdraws; the garments and the facts about them remain. Chosen from the synthesis: the client named The Row's temperature, the photography scale comes from Jacquemus, and the project's real design problem is placing made-to-order information inside a genre built on silence.

## Layout signatures

1. **Full-bleed daylight photograph, one line of type.** The homepage opens with a single garment photographed full length, the house name small in the header, and one sentence set low on the page. No headline stack, no buttons competing with the image.
2. **The numbered index.** The collection is presented as Nº 01 to Nº 12, each piece with a full-length image, its name, its fabric, and its price, on alternating offsets so the index reads as a sequence, not a grid of tiles. Numbering is the house's own logic: twelve pieces, made in order.
3. **The letter column.** On the product page, a narrow right column set like correspondence: fabric, construction, lead time stated in weeks, the fitting, the deposit, and one button. This is where the silence ends, deliberately, because this is where money is decided.

## Type pairing

- **Display: Cormorant Garamond**, light weights, large sizes. A Garamond carries the atelier's trade: pattern paper, printed labels, letters. It is set big and rarely, so its delicacy reads as confidence rather than fragility.
- **Utility: Jost**, in letterspaced capitals at small sizes, for labels, navigation, and prices. A geometric sans with a 1920s Paris poster lineage, quiet enough to file facts under the serif's voice. The pairing is contrast of role and era: the letter and the label.
- Body text is Cormorant at 19px for the few paragraphs the site allows itself. Measure is short, near 48 characters; luxury copy on this site is rationed by design.

## Palette

Warm ivory and charcoal, taken from the atelier itself: unbleached toile, pattern paper, and the charcoal of the cutting table's wool pressing cloth.

- Ivory `#F6F1E7` is the field. Charcoal `#26231F` is the text.
- Taupe `#8A7A63` appears in rules, numbers, and small labels only. It is the pencil line on the pattern paper.
- There is no bright accent. The buy button is charcoal on ivory, reversing to ivory on charcoal. Urgency colors would be a lie about how this house sells.

## Tokens

Frozen in [tokens.css](tokens.css) at Phase 5. Radius is 0 everywhere. Shadows are not used. Motion tokens allow one slow fade on image load and nothing else; the theme honors reduced-motion settings.

## Platform

Shopify, for commerce correctness maintained by a non-developer: orders, deposits by draft order, EU and North American tax, gift cards for the two stockists. The theme is deliberately small: one layout, two JSON templates, a handful of sections, one stylesheet. Every growth device the platform offers by default (pop-ups, banners, reviews, recommendations engines) is absent from the theme, which is a feature the decision log records, not an oversight.

## Rejected, with reasons

- **A campaign film as the hero.** Rejected: the house has one photographer and a daylight discipline; a film would import Jacquemus's spectacle through the back door and slow the page that must load a full-length photograph well.
- **A reviews module.** Rejected as nonsensical for made-to-order: each garment is made once, for one person. Twelve pieces a season cannot accumulate meaningful reviews, and the module's empty state would argue against the house.
- **Hiding the lead time until checkout.** Rejected on the brief's own evidence: week-one cancellations from clients who did not understand the wait are the house's one real problem. The wait is printed beside the button, in the same size as the price.
- **A serif with more fashion drama (high-contrast Didone).** Rejected: it belongs to the larger houses' advertising register. Arlet's register is the workroom, and Garamond is the workroom's typeface.
- **Sale and outlet sections, even empty ones.** Rejected: the house does not discount. When a fabric is finished, the piece is finished, and the index says so.
