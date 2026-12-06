# Templates and patterns: the index

This folder holds page templates: the structure, section order, and content rules for each page type a project commonly needs. The interaction patterns the templates rely on live in [`../patterns/`](../patterns/) and are indexed here too, because a template is only usable alongside the patterns it names.

A template is a starting structure, not a finished page. It carries realistic, category-appropriate example content so layout decisions are made against real text lengths, per the placeholder rule in [`../core/anti-ai-slop.md`](../core/anti-ai-slop.md).

## Page templates

All files are in `pages/`.

| Template | What it is and when to reach for it |
| --- | --- |
| [Home](pages/home.md) | The front page: identity, the primary offer, and the routes into the rest of the site. Reach for it first in every project; its structure follows the reference analysis, not a fixed section order. |
| [About](pages/about.md) | The people, history, and facts behind the business. For when trust depends on who is actually behind the work. |
| [Services](pages/services.md) | A set of services presented for comparison and selection. For service businesses where the visitor is choosing between offers. |
| [Product](pages/product.md) | A marketing page for one product: what it does, proof, and the path to buy or try. For a single flagship offer. |
| [Pricing](pages/pricing.md) | Plans, prices, and the differences between them. Whenever money is compared, including the terms that usually hide in footnotes. |
| [Contact](pages/contact.md) | Ways to reach the business: form, phone, email, address, hours. For when the visit's purpose is starting a conversation. |
| [Portfolio](pages/portfolio.md) | A body of work presented as an index. For makers and agencies whose past work is the pitch. |
| [Case study](pages/case-study.md) | One project told in full: problem, process, result. The deep companion to a portfolio index entry. |
| [Blog listing](pages/blog-listing.md) | The index of articles: ordering, excerpts, and navigation into posts. |
| [Blog article](pages/blog-article.md) | A single article page: measure, hierarchy, and supporting elements that do not fight the text. |
| [Category](pages/category.md) | A commerce or content category landing page that groups a range and routes to items. |
| [Collection](pages/collection.md) | A curated set of products or items presented as one group, such as a seasonal edit or a bundle. |
| [Product detail](pages/product-detail.md) | One purchasable item: gallery, options, price, stock, and the buy action. The highest-scrutiny page in a store. |
| [Cart](pages/cart.md) | The basket review: items, quantities, totals, and the honest costs before checkout. |
| [Checkout](pages/checkout.md) | Payment and delivery details with validation and error handling. The page where trust is spent or kept. |
| [Login and register](pages/login-register.md) | Sign-in and account creation, including error and recovery paths. |
| [Dashboard](pages/dashboard.md) | The signed-in overview: status, key numbers, and entry points into tasks. |
| [Documentation](pages/documentation.md) | Reference and guide pages with navigation built for lookup, not browsing. |
| [FAQ](pages/faq.md) | Questions and answers organized by the visitor's problem, using the accordion pattern where it fits. |
| [Legal](pages/legal.md) | Terms, privacy, and policy pages: readable structure for text nobody enjoys but everybody should be able to scan. |
| [Error](pages/error.md) | Standalone error pages: 404, 500, and maintenance. Error presentation inside interfaces lives in the [error states pattern](../patterns/error-states.md) instead. |
| [Search results](pages/search-results.md) | The results page for site search, built on the search and filtering patterns. |
| [Thank you](pages/thank-you.md) | The confirmation page after an order, booking, or submission, carrying the reference and the next step. Its content rules come from the [confirmation states pattern](../patterns/confirmation-states.md). |

## Interaction patterns

All files are in [`../patterns/`](../patterns/). One line each: what it is and when to reach for it.

| Pattern | What it is and when to reach for it |
| --- | --- |
| [Navigation](../patterns/navigation.md) | Primary navigation structure and current-section indication. Every site, every page. |
| [Mega menu](../patterns/mega-menu.md) | Wide multi-column menus. When the catalog or sitemap is too deep for a simple dropdown. |
| [Mobile menu](../patterns/mobile-menu.md) | Small-screen navigation. Whenever the primary nav cannot fit the viewport. |
| [Dropdowns](../patterns/dropdowns.md) | Trigger-opened menus and selects. For compact option sets and account menus. |
| [Search interface](../patterns/search-interface.md) | Search field, suggestions, and submission. When visitors arrive knowing what they want. |
| [Filtering and sorting](../patterns/filtering-sorting.md) | Narrowing and ordering a list. Any listing long enough to need finding aids. |
| [Forms and validation](../patterns/forms-validation.md) | Form structure and validation timing. Every form, before its error states are written. |
| [Galleries](../patterns/galleries.md) | Image sets with thumbnails and zoom. Product pages, portfolios, property and venue pages. |
| [Carousels](../patterns/carousels.md) | Horizontally moving content with strict autoplay rules. Rarely; read the constraints first. |
| [Tabs](../patterns/tabs.md) | Tabbed panels with the full keyboard model. Parallel content of equal weight in a small space. |
| [Accordions](../patterns/accordions.md) | Expanding sections. Sequential content where most readers need only part, such as FAQ and documentation. |
| [Scroll interactions](../patterns/scroll-interactions.md) | Sticky headers, back-to-top, scroll progress. Long pages, with restraint. |
| [Micro-interactions](../patterns/micro-interactions.md) | Press feedback, toggles, copy, like and save, counters. Everywhere a small action needs an answer. |
| [Loading states](../patterns/loading-states.md) | Skeletons, spinners, progress, optimistic UI. Anywhere a request takes longer than 300 ms. |
| [Empty states](../patterns/empty-states.md) | First-run, no-results, and cleared-out screens. Any list, inbox, or dashboard that can be empty. |
| [Error states](../patterns/error-states.md) | Inline, form-level, region, and offline errors inside interfaces. Everywhere a request or input can fail. |
| [Confirmation states](../patterns/confirmation-states.md) | Success feedback, undo windows, destructive confirmation. Anywhere an action completes or destroys. |
| [Motion](../patterns/motion.md) | Durations, easing, choreography, and the reduced-motion contract. The system every other pattern defers to. |

## How to use a template

1. **Start from the analysis, not the template.** Complete the reference analysis in [`../core/reference-analysis.md`](../core/reference-analysis.md) and the category playbook for the project first. The template supplies the page's skeleton; the analysis and the playbook decide its identity, section order, and voice. Where they disagree with the template, they win, and the difference is recorded in the project's decision log.
2. **Adapt the structure.** Keep the sections that answer a real question for this visitor, cut the ones that do not, and reorder to match the order of the visitor's questions. A template section that survives only because it was in the template is slop by definition.
3. **Replace the example content with real content.** Names, prices, dates, and claims must be the business's own. Run the copy through the content checks: no filler headlines, no banned brochure verbs, no invented statistics.
4. **Build the patterns the template names** from their files in `../patterns/`, using the project's tokens from the design system. Do not improvise a pattern's behavior inside a page.
5. **Run QA.** The checklists in [`../qa/`](../qa/) (visual, content, and anti-slop) plus the ten tests in [`../core/anti-ai-slop.md`](../core/anti-ai-slop.md): squint, swap, source, read-aloud, removal, repetition, mobile, interaction, accessibility, evidence. A page that fails a test gets fixed, not waived.
