# Project intake

No project starts without this form completed. It takes fifteen minutes and prevents the two most common failure modes in web projects: designing before understanding, and designing toward a taste nobody stated.

## 1. The business

- Business name and one-line description of what it sells or does.
- Who buys it, in the client's words. Age, place, budget, and the moment they go looking for this business.
- Price position: budget, mid-market, premium, luxury. With one real price from the actual offering.
- Geography: where customers are, and whether the site serves one location or many.
- History and proof: years operating, numbers the client can stand behind (customers served, projects shipped, reviews and their average), names of notable clients if usable.
- Competitors: the three the client actually loses business to, not the three biggest in the world.

## 2. The references

Ask for two to five reference websites. For each one, the client answers one question: what do you like about it? Acceptable answers name something specific (the way the menu opens, the photography, the calm feeling, the pricing table). "It looks modern" is not an answer. Follow up until there is one.

Also ask for one anti-reference: a site in their industry they would be embarrassed to resemble, and why.

Record every URL exactly. References drive the analysis in `reference-analysis.md`.

## 3. Platform and constraints

- Preferred platform, or "no preference" (then the platform decision is made in Phase 6 of the workflow using the comparison notes in each `platforms/` module).
- Existing assets: domain, current site, logo files, brand guidelines, photography, product data, content management needs.
- Hard constraints: launch date, budget band, languages, legal or industry compliance (health claims, financial disclosures, accessibility mandates), integrations that must work (booking, payments, CRM, inventory).
- Who approves design, and who writes or supplies copy.

## 4. Pages and features

List the pages the site needs at launch, and mark each as: content exists, content to be written by client, content to be written by us. Features beyond pages get the same treatment: store, booking, membership, search, multilingual, blog, directory, dashboard.

Use the page library in `templates/pages/` as the checklist of candidates. A page nobody can state the purpose of does not get built.

## 5. Voice

Three adjectives for how the business talks, each with an example sentence the client approves. One sentence they would never say. This becomes the copy standard the read-aloud test in `core/anti-ai-slop.md` is judged against.

## 6. Success

What does the site need to make happen in its first ninety days, in numbers where possible: calls, bookings, orders, signups, qualified inquiries. This decides what the primary action is, and the primary action decides the layout more than taste does.

## Output of intake

A completed intake produces three artifacts stored in the project folder:

1. This form, filled.
2. The identity sentence (see `core/design-philosophy.md`, principle 1).
3. The reference list, ready for analysis.

Design work before these exist is not design work. It is decoration in search of a brief.
