# QA record: Maison Arlet

Completed per Phase 12 of the workflow: the automated scan, then the five tests from `core/anti-ai-slop.md` by hand, then the checklists in summary.

## Automated checks

A scan of this example folder for the repository's automated rules (em dash characters, banned brochure phrases, placeholder text) returns zero hits. The JSON templates were parsed to confirm valid JSON, and every section referenced by a template exists with a matching schema name. Liquid was checked by reading: every form is a real product form, every image passes through the platform's image URL filters, and no setting referenced in markup is missing from its schema.

## The five tests

1. **Squint test. Pass.** One photograph fills the first viewport, with the house name small at the top and one sentence low on the page. On the product page, the eye goes to the garment, then to the column. Nothing else is competing, which is the entire design.
2. **Swap test. Pass.** Set another house's name in the header and the site collapses: the index is twelve numbered pieces with fabrics and a fabric-finished state, the product column states a seven-week wait and a deposit structure that belong to made-to-order, and the returns paragraph cites the house's own record since 2016. A ready-to-wear brand could not wear this theme without it arguing back.
3. **Source test. Pass.** The invisible chrome and small labels trace to The Row worksheet. The full-length photographic scale traces to Jacquemus. The letter column on the product page traces to the synthesis: it is the answer to the divergence, information placed where money is decided. The palette traces to the atelier's materials in the decision log.
4. **Read-aloud test. Pass, after one rewrite.** The first hero sentence called the collection "quietly iconic", which is two adverbs of nothing. It was replaced with the count and the fact: "Twelve pieces, made to order in Paris." All product-page copy was read against the brief's approved sentences; the fabric, construction, and time facts follow their pattern of naming materials, hours, and weeks.
5. **Removal test. Pass, with two removals made.** The theme as first drafted had a announcement bar (empty of anything to announce) and a "you may also like" recommendation block on the product page. Both were removed: the bar carried no information, and recommending other garments beside a made-to-order decision argues with the house's whole position. What remains is the fade on image load, which stays because a full-length photograph arriving in pieces looks broken, and the fade is the repair, not a decoration.

## Checklist summaries

- **Visual.** Radius zero everywhere, no shadows, no color beyond ivory, charcoal, taupe, and the garments themselves. The numbered index alternates offsets in a fixed rhythm (pieces 2, 5, 8, 11) so the sequence reads as composed rather than scattered. Space is spent at the same rate on the product page and footer as on the homepage, per the borrow list.
- **Content.** The homepage says almost nothing, on purpose and by the client's instruction. The product page says everything the brief requires before the button: fabric, construction, lead time, fitting, deposit, returns. Prices are the house's real prices from the brief. The waiting-list fact appears only on the coat's page in production, where it is relevant, and nowhere as a site-wide boast.
- **Technical.** Theme structure is valid Shopify: layout with the required content tags, JSON templates referencing existing sections, schemas that parse, the product form using the platform's form tag and variant IDs. Alt text falls back to product titles where the photographer supplied none. Focus rings are specified for ivory backgrounds, where the default would vanish. The hero image loads eagerly as the largest contentful element; index images lazy-load.
- **Commerce honesty.** No pop-ups, banners, countdowns, discount mechanics, or reviews exist in the theme. The absence is verified in the file list, not just intended: there is no section capable of rendering any of them.

## Known limitations, recorded honestly

- Product data, the collection, and photography live in the Shopify admin, so this example's theme renders completely only on a store with the autumn and winter collection created and the fabric, construction, and lead-time metafields (namespace `arlet`) filled. The sections degrade gracefully without the metafields, except lead time, which falls back to the section's default text.
- Deposits are handled by draft order in the studio's process, as the brief records. The theme's job is to state the terms before the order, which the product section does; a deposit-native checkout would need an app, and the house chose the letter and the draft order instead.
- Photography in a live build must be the house's own, shot full length in daylight per the identity sentence. The theme enforces the crop behavior; it cannot enforce the discipline, which is why the decision log states it.
