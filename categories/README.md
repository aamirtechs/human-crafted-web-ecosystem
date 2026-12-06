# Website category playbooks

The core standards in `core/` say how every site in this system is designed. The playbooks in this folder say what changes when the site belongs to a specific category: who visits, what they came to do, which pages exist, what proof they believe, and the generic version of the site you must not build.

Each playbook has the same eight sections: who visits and what they came to do, pages and the job of each, layout and composition (including a layout signature), content, proof, and media, components and functionality, design considerations (including the category's characteristic AI-slop failure mode), trust and conversion, and SEO and accessibility notes where the category genuinely differs.

## The playbooks

- [SaaS](saas.md): subscription software evaluated by a champion who must also sell it internally, so pricing, security, and integration pages carry as much weight as the homepage.
- [Corporate](corporate.md): the official record of a company, read by procurement officers, journalists, regulators, and job seekers who cross-check it against filings.
- [Agency](agency.md): a studio or firm selling its own work, where the case study is the product page and outcomes matter more than mockups.
- [Portfolio](portfolio.md): one person's body of work, scanned in seconds by recruiters and commissioners who decide from captions and recency.
- [Personal brand](personal-brand.md): a named individual converting reputation into bookings, book sales, and course enrolments, in that order of value.
- [Ecommerce](ecommerce.md): a catalogue that must answer fit, stock, delivery cost, and returns at the exact moment a buyer decides.
- [Luxury](luxury.md): goods sold on provenance, reference numbers, and scarcity, where conversion is an appointment or an enquiry rather than a checkout.
- [Fashion](fashion.md): seasonal collections where fit information and fabric honesty on the product page decide the return rate.
- [Restaurant](restaurant.md): a minutes-long decision, usually on a phone: menu with prices, hours, location, and a booking path that works first time.
- [Hospitality](hospitality.md): hotels and stays fighting for the direct booking against the OTA tab the guest already has open.
- [Real estate](real-estate.md): a search tool first and an agent credibility check second, judged on achieved prices and current listings.
- [Education](education.md): courses and institutions judged on outcomes, total cost, and fit by applicants who are often researching for someone else.
- [Healthcare](healthcare.md): clinics and practitioners judged on registration, published fees, waiting times, and whether a frightened visitor can understand the page.
- [Financial services](financial-services.md): money products where the fee table, the conditions, and a regulator number that resolves on the register do the persuading.
- [Technology](technology.md): developer and technical products proven by documentation, runnable code, and benchmarks with methodology, not by claims.
- [Blog and editorial](blog-editorial.md): a publication whose archive is the product, where articles are the entry points and corrections are visible.
- [News](news.md): a ranked front page rebuilt daily, built for repeat visits, live coverage, and search spikes around breaking stories.
- [Nonprofit](nonprofit.md): two audiences through one front door: people seeking help, who come first, and people funding it.
- [Landing page](landing-page.md): one offer, one audience, one action, with proof placed beside each claim instead of collected at the bottom.
- [Directory and marketplace](directory-marketplace.md): listings and search, where trust comes from honest supply, current data, and filters that tell the truth.
- [Membership and community](membership-community.md): a paid or gated commons that has to feel alive and useful before a visitor will join it.
- [Web application](web-application.md): the product itself rather than a site about a product, judged on task completion, honest states, and keyboard access.

## Choosing a playbook

Choose by what the visitor is trying to get done and what counts as conversion, not by the client's industry label. An accountancy firm selling a fixed-fee subscription product to small businesses is a SaaS playbook with financial services trust requirements, whatever the client calls itself. A chef with a cookbook, a course, and a restaurant is three playbooks, and the site needs a decision about which one leads.

Ask three questions:

1. What does the visitor do in the first minute if the site works: book, buy, enquire, apply, join, read, or start a task.
2. What proof would make a sceptical visitor believe the central claim.
3. What is the generic version of this site that the visitor has already seen ten times.

If two playbooks answer those questions differently, the project is a combination, not a coin toss.

## Combining playbooks

Most real projects combine two, occasionally three. One playbook is primary: it sets the page list, the layout signature, and the conversion path. Secondary playbooks contribute sections, components, and trust requirements.

Combinations that recur:

- SaaS with landing pages for campaigns, and technology when the buyers are developers and the documentation is the real sales page.
- Ecommerce with fashion or luxury for apparel and goods, where the category playbook sets the product page and the sector playbook sets tone and proof.
- Hospitality with restaurant for a venue whose dining drives room bookings, or the reverse for a restaurant with rooms.
- Nonprofit with membership and community when supporters pay monthly and expect a place, not just a receipt.
- Agency with portfolio for a small studio where the founder is the draw.
- Corporate with financial services, healthcare, or education when the company operates under a regulator and the trust sections must satisfy compliance as well as visitors.

When two playbooks conflict, for example luxury restraint against ecommerce urgency tactics, the primary playbook wins and the decision is written into the project decision log with its reason. Never average two playbooks into a compromise that satisfies neither. If no playbook fits, work from `core/design-philosophy.md` and the reference analysis, and note the gap: a missing playbook is a contribution this repository wants.
