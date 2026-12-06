# Footers

## Purpose

The footer is the site's back office: everything a visitor might need that does not belong in the primary navigation, plus the legal and contact facts that establish the business as real. Visitors scroll to the footer with specific errands (find the address, check opening hours, find the returns policy, verify this is a legitimate company). The footer is designed for those errands, not as a second homepage.

## Anatomy

- **Identity block.** Business name or mark, a one-line statement of what the business is, and the contact facts that apply: address, phone, email. Real facts, formatted as text, not icons with tooltips.
- **Link columns.** Grouped by the visitor's errand, with plain-language group headings: "Shop", "Support", "Company", or the business's own categories.
- **Utility content (optional).** Newsletter signup, language or region selector, opening hours, certifications. Only what the business actually operates.
- **Legal row.** Copyright with the current year, privacy and terms links, company registration details where the jurisdiction expects them, payment or accessibility statements where relevant.

## Variants

- **Standard multi-column.** Identity block plus two to four link columns and a legal row. The default for most sites.
- **Single-row minimal.** Name, a few links, legal line. For landing pages, small brochure sites, and focused products where a large footer would outweigh the site.
- **Fat footer.** For content-rich sites (publications, large catalogs, institutions): more columns, a sitemap-like structure, possibly a search field. Justified by real depth, not by importance theater.
- **Application footer.** Minimal by design: version, status, legal, and support links. Applications put their weight in the sidebar, not the footer.

## States

Footers are static; the interactive elements inside them carry their own states:

- **Newsletter form** (when present): follows `forms.md` in full, including inline success and error states. A footer form that navigates away to report success has failed.
- **Links:** hover per the site's link treatment, focus with `shadow-focus`. Footer links are small; their focus states are checked explicitly because templates routinely skip them.
- **Back-to-top control** (optional): a real button, appearing in the footer or after scroll per project decision, never a floating element that follows the reader down the page unless the site is a long single page and the decision is logged.

## Spacing and token usage

- Footer top padding: `space-8` to `section`. The footer is a major region and gets major space.
- Background: `surface-sunken`, `neutral-900` to `950` inverted, or `bg` with a `border-strong` top rule. The footer must read as a distinct region from the page's last section; if the last section and the footer share a background, a rule separates them.
- Column gap: `space-6` to `space-8`. Link lists: `space-2` to `space-3` between items.
- Type: link columns in `body` or `small`; the legal row in `small` or `micro`, `text-secondary` (or its inverted equivalent). On dark footers, secondary text uses `neutral-400` at minimum against `neutral-900` to hold AA.
- In inverted footers, the accent and action colors are rechecked for contrast; `primary-300` replaces `primary-600` for links on dark grounds.

## Accessibility requirements

- One `footer` landmark (contentinfo). Link columns use `nav` elements with labels only when they are substantial navigation; minor link groups use headings and lists, to avoid landmark clutter.
- Group headings are real headings at the correct level or styled text where a heading would corrupt the page outline; pick deliberately per template.
- Contact details are text, copyable and readable by assistive technology. An address inside an image or a map screenshot does not count.
- Phone numbers and emails are links (`tel:`, `mailto:`) with the full value visible.
- Contrast on dark footers is verified, including hover and focus states and the legal row, which is where contrast quietly fails.

## Anti-patterns

- **The sitemap dump.** Every page on the site listed in six columns because the template generated them. Footer links are curated errands, not an inventory.
- **Social icons as the footer's main content**, or the only contact method offered. A business reachable only through Instagram is not reachable.
- **A newsletter block larger than the rest of the footer**, with a headline, a paragraph of persuasion, and a form, attached to a business that sends two emails a year. Scale the apparatus to the operation.
- **Fake trust furniture.** Certification badges, award logos, and payment marks the business does not hold. The footer is where credibility is checked; inventing it here is the fastest way to lose it.
- **"Quick links" as a column heading.** Name columns by their contents. "Quick" is a claim about the visitor's errand that the layout has not earned.
- **Copyright frozen at the build year** three years later, or a legal row with placeholder company names. Both mark the site as unmaintained. The year is generated; the names are checked at handover.
- **Duplicating the header nav exactly** plus everything else. Some repetition is expected (visitors look for main destinations in both places), but a footer that is the header with extras has no editorial decision in it.
