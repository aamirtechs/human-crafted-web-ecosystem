# Project intake

No project starts without this form completed. It takes fifteen minutes and prevents the two most common failure modes in web projects: designing before understanding, and designing toward a taste nobody stated.

## 1. The business

- Business name and one-line description of what it sells or does.
- Who buys it, in the client's words. Age, place, budget, and the moment they go looking for this business.
- Price position: budget, mid-market, premium, luxury. With one real price from the actual offering.
- Geography: where customers are, and whether the site serves one location or many.
- History and proof: years operating, numbers the client can stand behind (customers served, projects shipped, reviews and their average), names of notable clients if usable.
- Competitors: the three the client actually loses business to, not the three biggest in the world.
- Differentiation: why customers choose this business over the alternatives, in the client's own words. What it does better or differently, stated as facts, not slogans.
- Customer objections: the three most common reasons potential customers hesitate or do not buy. These decide which trust signals and proof the site must carry, and where.
- Customer questions: the information visitors need before they can confidently take action. These become content requirements, not FAQ filler.

## 2. The references

Ask for two to five reference websites. For each one, the client answers one question: what do you like about it? Acceptable answers name something specific (the way the menu opens, the photography, the calm feeling, the pricing table). "It looks modern" is not an answer. Follow up until there is one.

Also ask for one anti-reference: a site in their industry they would be embarrassed to resemble, and why.

Record every URL exactly. References drive the analysis in `reference-analysis.md`.

## 3. Platform and constraints

- Preferred platform, or "no preference" (then the platform decision is made in Phase 6 of the workflow using the comparison notes in each `platforms/` module).
- Existing assets: domain, current site, logo files, brand guidelines, photography, product data, content management needs.
- Existing brand rules: the colors, typography, logo usage, imagery rules, and other visual guidelines already in force, with the document or person they come from.
- Preservation requirements: for each existing asset and visual element, one of three rulings: must be preserved, may be improved, may be replaced. Nothing with an established recognition value (a logo, a brand color, a shopfront's look) is redesigned by accident.
- Hard constraints: launch date, budget band, languages, legal or industry compliance (health claims, financial disclosures, accessibility mandates), integrations that must work (booking, payments, CRM, inventory).
- Who approves design, and who writes or supplies copy.
- Missing information: anything this form asks for that the client has not provided or cannot yet verify, recorded here as missing rather than filled in by assumption. Assumptions made to keep work moving are listed with it, each marked as requiring client confirmation.

## 4. Pages and features

List the pages the site needs at launch, and mark each as: content exists, content to be written by client, content to be written by us. Features beyond pages get the same treatment: store, booking, membership, search, multilingual, blog, directory, dashboard.

Use the page library in `templates/pages/` as the checklist of candidates. A page nobody can state the purpose of does not get built.

For every requested page, record five things: its purpose in one sentence, its intended audience, the main question it must answer, its primary visitor action, and its required content and functionality. This record becomes the page inventory the build is checked against in Phase 8 of the workflow.

## 5. Voice and personality

Three adjectives for how the business talks, each with an example sentence the client approves. One sentence they would never say. This becomes the copy standard the read-aloud test in `core/anti-ai-slop.md` is judged against.

Then the visual half of personality, which the voice questions do not reach:

- How should the business feel to its audience? Use contrasts as prompts, not as a style menu: traditional or contemporary, approachable or authoritative, quiet or expressive, practical or aspirational.
- What three personality characteristics should the visual identity communicate?
- Are there visual styles or brand expressions that would feel wrong for this business, the way the never-say sentence is wrong in words?

These answers are evidence about character, not design instructions. The creative direction is still derived from the whole intake, the reference evidence, visitor needs, and feasibility, and a stated preference that conflicts with those is raised with the client, not silently obeyed or silently ignored.

## 6. Success

What does the site need to make happen in its first ninety days, in numbers where possible: calls, bookings, orders, signups, qualified inquiries. This decides what the primary action is, and the primary action decides the layout more than taste does.

## Output of intake

A completed intake produces four artifacts stored in the project folder:

1. This form, filled.
2. The identity sentence (see `core/design-philosophy.md`, principle 1).
3. The reference list, ready for analysis.
4. The open items list: unanswered questions and missing information; assumptions that require client confirmation; claims and proof points that require verification before they may appear on the site; and the assets and brand rules ruled "must be preserved" in Section 3.

The open items list is worked down during the project, and anything still on it at delivery is handed over in writing. A claim that sits on the verification list does not appear on the site until it leaves the list.

One distinction governs the whole form: the intake gathers the client's preferences, but a preference is evidence to evaluate, not an instruction to execute. Preferences are weighed against the business identity, the reference evidence, visitor needs, and technical feasibility, in that conversation the intake exists to start.

Design work before these exist is not design work. It is decoration in search of a brief.
